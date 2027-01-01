'use strict';
const fs=require('node:fs'), path=require('node:path'), vm=require('node:vm'), assert=require('node:assert/strict'), {webcrypto}=require('node:crypto');
const app=path.resolve(__dirname,'../app'), src=fs.readFileSync(path.join(app,'sw.js'),'utf8');
const scope='https://example.invalid/MoaMathema/', index=scope+'index.html';
const results=[];let total=0;
async function test(id,description,fn){
  total++;
  try{await fn();results.push({id,result:'PASS',observed:description});}
  catch(error){results.push({id,result:'FAIL',observed:description+' — '+error.message});}
}
function fixture(options={}){
  const handlers={}, stores=new Map(), stats={fetches:0,writes:0,claimed:0,skip:0};
  const opts={offline:false,wrong:null,failWrite:null,...options};
  const cacheName='moamathema-shell:'+scope+':0.126-20270101.1', oldName='moamathema-shell:'+scope+':0.125-20270101.1';
  const otherName='other-app'; stores.set(oldName,new Map([['previous',new Response('previous')]]));stores.set(otherName,new Map([['other',new Response('other')]]));
  const KEY=x=>typeof x==='string'?x:x.url;
  const caches={open:async name=>{
    if(!stores.has(name))stores.set(name,new Map());const store=stores.get(name);
    return {match:async key=>store.get(KEY(key))?.clone(),put:async(key,response)=>{if(opts.failWrite===KEY(key))throw Error('fixture quota failure');stats.writes++;store.set(KEY(key),response.clone());}};
  }};
  const self={registration:{scope},clients:{claim:async()=>{stats.claimed++;}},skipWaiting:async()=>{stats.skip++;},addEventListener:(type,fn)=>{handlers[type]=fn;}};
  const ctx={self,caches,crypto:webcrypto,URL,Request,Response,Uint8Array,Map,Array,console,fetch:async request=>{
    stats.fetches++;if(opts.offline)throw Error('network offline');
    const url=KEY(request);if(!url.startsWith(scope))throw Error('out of scope');
    const relative=url.slice(scope.length);if(opts.wrong===relative)return new Response('WRONG RELEASE');
    const p=path.join(app,relative);return fs.existsSync(p)?new Response(fs.readFileSync(p)):new Response('missing',{status:404});
  }};
  vm.createContext(ctx);vm.runInContext(src,ctx);
  function lifetime(type,event={}){
    let promise;handlers[type]({...event,waitUntil:p=>{promise=Promise.resolve(p);}});return promise;
  }
  function request(url,mode='cors',method='GET'){
    let response;
    handlers.fetch({request:{url,mode,method},respondWith:p=>{response=Promise.resolve(p);}});
    return response;
  }
  async function message(type,client=index){
    let answer;await lifetime('message',{source:{url:client},data:{type},ports:[{postMessage:x=>{answer=x;}}]});return answer;
  }
  return {opts,stores,stats,cacheName,oldName,otherName,lifetime,request,message};
}
(async()=>{
 await test('SW-MOCK-01','11개 자산 SHA-256 일치 후 설치 완료',async()=>{const f=fixture();await f.lifetime('install');assert.equal(f.stores.get(f.cacheName).size,11);assert.equal(f.stats.fetches,11)});
 await test('SW-MOCK-02','한 파일이라도 다른 버전이면 설치 거부, 새 캐시 작성 0건',async()=>{const f=fixture({wrong:'app.js'});await assert.rejects(f.lifetime('install'),/hash mismatch/);assert.equal(f.stats.writes,0);assert.ok(f.stores.has(f.oldName))});
 await test('SW-MOCK-03','일부 저장 실패 시 설치 거부, 이전 캐시·다른 앱 보존',async()=>{const f=fixture({failWrite:scope+'app.js'});await assert.rejects(f.lifetime('install'),/quota failure/);assert.ok(f.stores.has(f.oldName));assert.ok(f.stores.has(f.otherName));assert.equal(f.stats.claimed,0)});
 await test('SW-MOCK-04','설치 완료 뒤 활성화, 이전 캐시/다른 앱 유지',async()=>{const f=fixture();await f.lifetime('install');await f.lifetime('activate');assert.equal(f.stats.claimed,1);assert.equal(await f.stores.get(f.oldName).get('previous').text(),'previous');assert.equal(await f.stores.get(f.otherName).get('other').text(),'other')});
 await test('SW-MOCK-05','완전한 캐시로 네트워크 차단 상태에서 첫 화면·자산 제공',async()=>{const f=fixture();await f.lifetime('install');f.opts.offline=true;const r=await f.request(scope,'navigate');assert.equal(r.status,200);assert.ok((await r.text()).includes('v0.126'));const js=await f.request(scope+'app.js');assert.ok((await js.text()).includes('0.126-20270101.1'));assert.equal(f.stats.fetches,11)});
 await test('SW-MOCK-06','캐시 파일 누락 시 오프라인 페이지를 503으로 명시, 설정 삭제 없음',async()=>{const f=fixture();await f.lifetime('install');f.opts.offline=true;f.stores.get(f.cacheName).delete(scope+'app.js');const r=await f.request(index,'navigate');assert.equal(r.status,503);assert.ok((await r.text()).includes('개인 설정은 삭제하지 않았습니다'));assert.ok(f.stores.has(f.oldName))});
 await test('SW-MOCK-07','온라인에서 누락 파일은 정확한 버전으로 복구',async()=>{const f=fixture();await f.lifetime('install');f.stores.get(f.cacheName).delete(scope+'app.js');const r=await f.request(index,'navigate');assert.equal(r.status,200);assert.equal(f.stores.get(f.cacheName).size,11)});
 await test('SW-MOCK-08','서버의 새 버전 파일이 섞인 경우 응답 거부',async()=>{const f=fixture();await f.lifetime('install');f.stores.get(f.cacheName).delete(scope+'app.js');f.opts.wrong='app.js';const r=await f.request(index,'navigate');assert.equal(r.status,503);assert.ok(!f.stores.get(f.cacheName).has(scope+'app.js'))});
 await test('SW-MOCK-09','캐시 내용 변조 감지 및 상태 응답',async()=>{const f=fixture();await f.lifetime('install');let r=await f.message('CHECK_CACHE');assert.equal(r.build,'0.126-20270101.1');assert.equal(r.complete,true);f.stores.get(f.cacheName).set(scope+'app.js',new Response('corrupt'));r=await f.message('CHECK_CACHE');assert.equal(r.complete,false)});
 await test('SW-MOCK-10','명시적 캐시 복구에서 검증 후 완전히 복구, 타 캐시 보존',async()=>{const f=fixture();await f.lifetime('install');f.stores.get(f.cacheName).delete(scope+'styles.css');let r=await f.message('REPAIR_CACHE');assert.equal(r.complete,true);assert.ok(f.stores.has(f.oldName));assert.ok(f.stores.has(f.otherName))});
 await test('SW-MOCK-11','복구 서버가 잘못된 자산일 때 안전하게 실패',async()=>{const f=fixture();await f.lifetime('install');f.stores.get(f.cacheName).delete(scope+'styles.css');f.opts.wrong='styles.css';const r=await f.message('REPAIR_CACHE');assert.equal(r.complete,false);assert.ok(!f.stores.get(f.cacheName).has(scope+'styles.css'));assert.ok(f.stores.has(f.oldName))});
 await test('SW-MOCK-12','알 수 없는 경로·다른 도메인·POST 요청은 가로채지 않음',async()=>{const f=fixture();assert.equal(f.request('https://other.invalid/asset'),undefined);assert.equal(f.request('https://example.invalid/other-app/index.html','navigate'),undefined);assert.equal(f.request(scope+'unknown.js'),undefined);assert.equal(f.request(index,'navigate','POST'),undefined)});
 await test('SW-MOCK-13','사용자 적용 메시지 전까지 선제 skipWaiting 없음',async()=>{const f=fixture();await f.lifetime('install');assert.equal(f.stats.skip,0);await f.message('ACTIVATE');assert.equal(f.stats.skip,1)});
 await test('SW-MOCK-14','적용 시점 캐시 손상 시 skipWaiting 금지',async()=>{const f=fixture();await f.lifetime('install');f.stores.get(f.cacheName).delete(scope+'app.js');await f.message('ACTIVATE');assert.equal(f.stats.skip,0)});
 await test('SW-MOCK-15','다른 앱 경로의 클라이언트 유지보수 명령 무시',async()=>{const f=fixture();await f.lifetime('install');await f.message('ACTIVATE','https://example.invalid/other-app/index.html');assert.equal(f.stats.skip,0);assert.equal(await f.message('REPAIR_CACHE','https://example.invalid/other-app/index.html'),undefined)});
 await test('SW-MOCK-16','입문서 데이터도 캐시에 포함되어 오프라인 제공',async()=>{const f=fixture();await f.lifetime('install');f.opts.offline=true;const r=await f.request(scope+'guide-data.js');assert.equal(r.status,200);assert.ok((await r.text()).includes('수학적 사고의 탄생과 진화'))});
 await test('SW-MOCK-17','검증되지 않은 입문서 데이터는 혼합 빌드 설치 거부',async()=>{const f=fixture({wrong:'guide-data.js'});await assert.rejects(f.lifetime('install'),/hash mismatch/);assert.equal(f.stats.writes,0);assert.ok(f.stores.has(f.oldName))});
 await test('SW-MOCK-18','고전 데이터의 오프라인 읽기 파일 보존',async()=>{const f=fixture();await f.lifetime('install');f.opts.offline=true;const r=await f.request(scope+'classics-data.js');assert.equal(r.status,200);assert.ok((await r.text()).includes('euclid-elements'))});
 await test('SW-MOCK-19','고전 데이터 혼합 빌드 설치 거부',async()=>{const f=fixture({wrong:'classics-data.js'});await assert.rejects(f.lifetime('install'),/hash mismatch/);assert.equal(f.stats.writes,0);assert.ok(f.stores.has(f.oldName))});
 await test('SW-MOCK-20','작도 엔진 오프라인 캐시 제공',async()=>{const f=fixture();await f.lifetime('install');f.opts.offline=true;const r=await f.request(scope+'constructions.js');assert.equal(r.status,200);assert.ok((await r.text()).includes('MOA_CONSTRUCTIONS'))});
 await test('SW-MOCK-21','작도 엔진 혼합 빌드 거부',async()=>{const f=fixture({wrong:'constructions.js'});await assert.rejects(f.lifetime('install'),/hash mismatch/);assert.equal(f.stats.writes,0);assert.ok(f.stores.has(f.oldName))});
 const passed=results.filter(x=>x.result==='PASS').length;
 fs.writeFileSync(path.join(__dirname,'sw-results.json'),JSON.stringify({build:'0.126-20270101.1',environment:'Node.js '+process.version,scope:'Service worker and Cache API test doubles with real SHA-256',results},null,2));
 for(const r of results)console.log(r.result,r.id,r.observed);console.log(passed+'/'+total+' passed');if(passed!==total)process.exitCode=1;
})().catch(error=>{console.error(error);process.exitCode=1});
