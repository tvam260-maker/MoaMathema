'use strict';
const fs=require('node:fs'), vm=require('node:vm'), assert=require('node:assert/strict'), path=require('node:path'), crypto=require('node:crypto');
const root=path.resolve(__dirname,'..'), app=path.join(root,'app'), results=[];
function test(id,description,fn){try{fn();results.push({id,result:'PASS',observed:description});}catch(e){results.push({id,result:'FAIL',observed:description+' — '+e.message});}}
function source(file){return fs.readFileSync(path.join(app,file),'utf8');}
// Minimal DOM test double: verifies logic only, not CSS layout or browser API compliance.
function harness(stored,failStorage=false,fixture=null,guideStored=null,classicStored=null){
  class E{
    constructor(tag){this.tagName=tag;this.children=[];this.dataset={};this.attrs={};this.listeners={};this.value='';this.textContent='';}
    append(...nodes){this.children.push(...nodes)}
    replaceChildren(...nodes){this.children=[...nodes]}
    setAttribute(k,v){this.attrs[k]=v}
    removeAttribute(k){delete this.attrs[k]}
    addEventListener(k,f){this.listeners[k]=f}
    focus(){this.focused=true}
    fire(k,event={}){if(this.listeners[k])return this.listeners[k]({preventDefault(){},...event})}
    get texts(){return [this.textContent,...this.children.flatMap(n=>n.texts)]}
  }
  const html=new E('html'),body=new E('body'),all=[html,body];html.append(body);
  const elem=(tag,id,ds={})=>{const e=new E(tag);e.id=id;e.dataset=ds;body.append(e);return e};
  const screen=elem('div','screen'),notice=elem('div','notice'),banner=elem('section','update-banner'),main=elem('main','main-content'),skip=elem('a','skip',{i18n:'skip'});skip.className='skip-link';
  for(const id of ['top-nav','language-group','lang-ko','lang-en','connection-status'])elem('div',id);
  elem('a','nav-home',{route:'home',i18n:'navHome'});elem('a','nav-settings',{route:'settings',i18n:'navSettings'});
  const flatten=e=>[e,...e.children.flatMap(flatten)];
  const byId=id=>flatten(html).find(e=>e.id===id);
  const query=s=>s==='#screen'?screen:s==='#notice'?notice:s==='.skip-link'?skip:null;
  const queryAll=s=>flatten(html).filter(e=>s==='[data-i18n]'?e.dataset.i18n:s==='[data-route]'?e.dataset.route:false);
  const document={documentElement:html,querySelector:query,querySelectorAll:queryAll,getElementById:byId,createElement:t=>new E(t)};
  const location={hash:'#home',protocol:fixture?'https:':'file:',reload(){if(fixture)fixture.reloads++;}};const memory={raw:stored,guide:guideStored,classic:classicStored};const listeners={};
  const context={console,document,location,localStorage:{getItem:k=>{if(failStorage)throw Error('blocked');return k==='moamathema.guide.progress.v1'?memory.guide:k==='moamathema.classics.progress.v1'?memory.classic:memory.raw},setItem:(k,v)=>{if(failStorage)throw Error('blocked');if(k==='moamathema.guide.progress.v1')memory.guide=v;else if(k==='moamathema.classics.progress.v1')memory.classic=v;else memory.raw=v}},navigator:Object.assign({onLine:true},fixture?{serviceWorker:fixture.sw}:{}),matchMedia:()=>({matches:false,addEventListener(){}}),setTimeout:()=>1,clearTimeout(){},scrollTo(){},isSecureContext:!!fixture,MessageChannel:fixture?.MessageChannel,addEventListener:(k,f)=>{listeners[k]=f}};
  context.window=context;vm.createContext(context);vm.runInContext(source('locales.js'),context);vm.runInContext(source('guide-data.js'),context);vm.runInContext(source('classics-data.js'),context);vm.runInContext(source('app.js'),context);
  const goto=hash=>{location.hash=hash;listeners.hashchange()};
  return {context,byId,screen,notice,html,location,goto,memory,listeners,skip,main};
}
const h=harness();
test('UI-LOGIC-01','한국어 초기화, 8개 카드 및 계획 상태',()=>{assert.equal(h.html.lang,'ko');assert.equal(h.byId('area-grid').children.length,8);assert.equal(h.byId('area-grid').children.filter(c=>c.texts.includes('준비 중')).length,7);assert.equal(h.byId('area-grid').children.filter(c=>c.texts.includes('발췌 열람 가능')).length,1)});
test('UI-LOGIC-02','한영 UI 키·하위 키 1:1 일치',()=>{const {ko,en}=h.context.MOA_LOCALES;assert.deepEqual(Object.keys(ko).sort(),Object.keys(en).sort());for(const k of Object.keys(ko))if(typeof ko[k]==='object')assert.deepEqual(Object.keys(ko[k]).sort(),Object.keys(en[k]).sort())});
test('UI-LOGIC-03','EN 전환 및 한글 키워드 검색',()=>{h.byId('lang-en').fire('click');assert.equal(h.html.lang,'en');const input=h.byId('search-input');input.value='원론';input.fire('input');assert.equal(h.byId('area-grid').children.length,1);assert.ok(h.byId('area-grid').texts.includes('Classics'))});
test('SEC-LOGIC-01','HTML 문자열 검색은 일치하지 않으며 입력 실행 없음',()=>{const input=h.byId('search-input');input.value='<img src=x onerror=alert(1)>';input.fire('input');assert.ok(h.byId('area-grid').texts.includes('No matching areas.'))});
test('UI-LOGIC-04','상세 화면과 홈 탐색',()=>{h.goto('#modern');assert.ok(h.screen.texts.includes('Planned release: v0.50'));h.goto('#home');assert.ok(h.screen.texts.includes('Explore mathematics'))});
test('UI-LOGIC-05','설정 화면의 세 언어 선택 독립 동작 및 저장',()=>{h.goto('#settings');for(const [k,v] of [['translation','en'],['answer','ko'],['size','large'],['theme','dark']]){const s=h.byId('pref-'+k);s.value=v;s.fire('change')}const p=JSON.parse(h.memory.raw);assert.equal(p.lang,'en');assert.equal(p.translation,'en');assert.equal(p.answer,'ko');assert.equal(p.size,'large');assert.equal(p.theme,'dark')});
test('DB-LOGIC-01','저장 설정 재로딩',()=>{const second=harness(h.memory.raw);assert.equal(second.html.lang,'en');assert.equal(second.html.dataset.size,'large');assert.equal(second.html.dataset.theme,'dark')});
test('DB-LOGIC-02','잘못된 스키마/설정의 안전한 기본값',()=>{const bad=harness('{"schema":1,"lang":"xx","size":"invalid","theme":"weird","answer":"en"}');assert.equal(bad.html.lang,'ko');assert.equal(bad.html.dataset.size,'normal');bad.goto('#settings');assert.ok(bad.byId('pref-answer').children.some(x=>x.value==='en'&&x.selected))});
test('DB-LOGIC-03','저장소 차단 시 화면 동작 및 안내',()=>{const blocked=harness(null,true);assert.equal(blocked.html.lang,'ko');blocked.byId('lang-en').fire('click');assert.equal(blocked.html.lang,'en');assert.equal(blocked.notice.textContent,blocked.context.MOA_LOCALES.en.storeFail)});
test('SW-LOGIC-01','파일 미리보기에서 설치 불가 상태 표기',()=>{const local=harness();assert.ok(local.byId('connection-status').textContent.includes('오프라인 캐시 사용 불가'));return local.byId('install-button').fire('click')});
test('UI-LOGIC-06','본문 건너뛰기에서 라우트 변경 없이 포커스',()=>{h.skip.fire('click');assert.equal(h.main.focused,true);assert.equal(h.location.hash,'#settings')});
test('CT-01','허용된 고전 발췌만 카탈로그에 포함',()=>{const c=JSON.parse(fs.readFileSync(path.join(root,'content','catalog.json')));assert.equal(c.schemaVersion,1);assert.equal(c.published.length,1);assert.equal(c.published[0].id,'euclid-elements');assert.equal(c.published[0].translationReview,'editorial-draft')});
test('SW-STATIC-01','manifest 아이콘, start_url 및 스코프의 로컬 파일 확인',()=>{const manifest=JSON.parse(source('manifest.webmanifest'));assert.equal(manifest.scope,'./');assert.equal(manifest.display,'standalone');assert.ok(fs.existsSync(path.join(app,manifest.start_url.split('#')[0])));for(const i of manifest.icons)assert.ok(fs.existsSync(path.join(app,i.src)))});
test('SEC-STATIC-01','외부 스크립트, CDN, API·서비스 키 없음',()=>{const s=['index.html','app.js','locales.js','styles.css','sw.js'].map(source).join('\n');assert.ok(!/https?:\/\//.test(s));assert.ok(!/\b(eval|Function)\s*\(/.test(s));assert.ok(s.includes("connect-src 'self'"))});
test('SW-STATIC-02','명시적 캐시 범위·10개 파일의 SHA-256·기존 캐시 미삭제',()=>{const s=source('sw.js');assert.ok(s.includes('self.registration.scope'));assert.ok(s.includes('crypto.subtle.digest'));assert.ok(!s.includes('caches.delete'));const files=JSON.parse(s.match(/const ASSETS=(\{[\s\S]*?\});/)[1]);assert.equal(Object.keys(files).length,10);for(const [p,h] of Object.entries(files))assert.equal(crypto.createHash('sha256').update(fs.readFileSync(path.join(app,p))).digest('hex'),h)});
test('UI-LOGIC-07','미리보기 설정에서는 업데이트·캐시 검사·복구 버튼 비활성 및 안내',()=>{const local=harness();local.goto('#settings');assert.equal(local.byId('check-update').disabled,true);assert.equal(local.byId('check-cache').disabled,true);assert.equal(local.byId('repair-cache').disabled,true);assert.ok(local.byId('offline-state').textContent.includes('미리보기'))});
test('UI-LOGIC-08','NFKC 정규화 검색과 양언어 검색 유지',()=>{const local=harness();local.byId('search-input').value='Ｅｕｃｌｉｄ';local.byId('search-input').fire('input');assert.equal(local.byId('area-grid').children.length,2);local.byId('search-input').value='원론';local.byId('search-input').fire('input');assert.equal(local.byId('area-grid').children.length,1)});
// Dedicated guide navigation and data regression
test('GUIDE-01','홈 입문서 링크, 12장 목차·초고 안내',()=>{const ui=harness();assert.equal(ui.byId('open-guide').href,'#guide');ui.goto('#guide');assert.equal(ui.byId('guide-grid').children.length,12);assert.ok(ui.screen.texts.includes('편집 검토용 초고'));});
test('GUIDE-02','한영 전체 본문 검색, 없는 검색어 빈 상태',()=>{const ui=harness();ui.goto('#guide');const q=ui.byId('guide-search');q.value='플림프턴 322';q.fire('input');assert.equal(ui.byId('guide-grid').children.length,1);assert.equal(ui.byId('guide-grid').children[0].dataset.chapter,'ancient');q.value='Madhava';q.fire('input');assert.ok(ui.byId('guide-grid').children.some(c=>c.dataset.chapter==='asia'));q.value='ZZZnotpresent888';q.fire('input');assert.ok(ui.screen.texts.includes('일치하는 장이 없습니다.'));});
test('GUIDE-03','12개 장 모두 유효한 본문, 문제·숨은 해설·표·참조',()=>{const ui=harness();for(const c of ui.context.MOA_GUIDE.chapters){ui.goto('#guide-'+c.id);assert.ok(ui.screen.texts.includes(c.ko.title));assert.ok(ui.byId('guide-answer'));assert.ok(ui.byId('guide-table'));assert.ok(ui.screen.texts.includes('직접 탐구'));assert.ok(ui.screen.texts.includes('참고 출처'));}});
test('GUIDE-04','한영 본문 독립 전환 및 대조, UI 언어 유지',()=>{const ui=harness();ui.goto('#guide-proof');ui.byId('guide-mode-en').fire('click');assert.equal(ui.html.lang,'ko');assert.ok(ui.screen.texts.includes('What Does It Mean to Prove?'));ui.byId('guide-mode-both').fire('click');assert.ok(ui.screen.texts.includes('증명한다는 것은 무엇인가'));assert.ok(ui.screen.texts.includes('What Does It Mean to Prove?'));});
test('GUIDE-05','읽음 표시·최근 열람·모드 독립 저장 및 복원',()=>{const ui=harness('{"schema":1,"lang":"en"}');ui.goto('#guide-space');ui.byId('guide-mode-both').fire('click');ui.byId('guide-mark-read').fire('click');assert.equal(ui.byId('guide-mark-read').attrs['aria-pressed'],'true');assert.ok(ui.byId('guide-reader-progress').textContent.includes('1/12'));const next=harness(ui.memory.raw,false,null,ui.memory.guide);assert.equal(next.html.lang,'en');next.goto('#guide');assert.ok(next.screen.texts.includes('1/12 chapters marked as read'));next.goto('#guide-space');assert.equal(next.byId('guide-mode-both').attrs['aria-pressed'],'true');next.byId('guide-mark-read').fire('click');assert.ok(next.byId('guide-reader-progress').textContent.includes('0/12'));});
test('GUIDE-06','기존 환경설정 키·스키마 변경 없이 읽기 기록만 분리',()=>{const storage='{"schema":1,"lang":"ko","size":"large","translation":"en","answer":"ko","theme":"system"}';const ui=harness(storage);ui.goto('#guide-ai-judgment');ui.byId('guide-mode-both').fire('click');assert.equal(ui.memory.raw,storage);const g=JSON.parse(ui.memory.guide);assert.equal(g.last,'ai-judgment');assert.equal(g.mode,'both');});
test('GUIDE-07','잘못된 읽기 기록 스키마·항목 검증',()=>{const ui=harness(null,false,null,'{"schema":1,"mode":"bad","last":"missing","read":["proof","missing","proof"]}');ui.goto('#guide');assert.ok(ui.screen.texts.includes('1/12장 읽음'));ui.goto('#guide-proof');assert.equal(ui.byId('guide-mode-ko').attrs['aria-pressed'],'true');});
test('GUIDE-08','모든 인용 출처 ID 허용 및 12개 양언어 표 데이터 대응',()=>{const ui=harness();const g=ui.context.MOA_GUIDE;assert.equal(g.chapters.length,12);assert.equal(Object.keys(g.sources).length,34);for(const c of g.chapters){assert.equal(c.table.ko.rows.length,c.table.en.rows.length);for(const section of c.sections){assert.ok(section.ko.title&&section.en.title&&section.ko.text&&section.en.text);for(const r of section.sources)assert.ok(g.sources[r]);}}for(const v of Object.values(g.sources)){assert.ok(['mathshistory.st-andrews.ac.uk','plato.stanford.edu','lean-lang.org','deepmind.google','mitpress.mit.edu'].includes(new URL(v.url).hostname));}});
test('CL-01','서가 및 제1권 발췌 40개·고전 초고 표시',()=>{const u=harness();u.goto('#classics');assert.equal(u.byId('classic-shelf').children.length,1);u.goto('#classic-euclid-elements');assert.equal(u.byId('classic-passages').children.length,40);assert.ok(u.screen.texts.includes('번역 초고'));});
test('CL-02','그리스어 원문·한글·영어·대조 전환과 독립 UI',()=>{const u=harness();u.goto('#classic-euclid-elements');const p=u.context.MOA_CLASSICS.works[0].passages[0];u.byId('classic-mode-original').fire('click');assert.ok(u.screen.texts.includes(p.original));assert.ok(!u.screen.texts.includes(p.translation.ko));u.byId('classic-mode-en').fire('click');assert.ok(u.screen.texts.includes(p.translation.en));assert.equal(u.html.lang,'ko');u.byId('classic-mode-both').fire('click');assert.ok(u.screen.texts.includes(p.original));assert.ok(u.screen.texts.includes(p.translation.ko));const q=u.byId('classic-compare-lang');q.value='en';q.fire('change');assert.ok(u.screen.texts.includes(p.translation.en));assert.ok(u.screen.texts.includes(p.original));});
test('CL-03','그리스어 및 번역 검색과 공준 필터',()=>{const u=harness();u.goto('#classic-euclid-elements');const q=u.byId('classic-search');q.value='σημεῖόν';q.fire('input');assert.ok(u.byId('classic-passages').children.some(x=>x.dataset.passage==='i-def-1'));q.value='평행선 공준';q.fire('input');assert.equal(u.byId('classic-passages').children.length,1);q.value='';q.fire('input');const f=u.byId('classic-kind');f.value='post';f.fire('change');assert.equal(u.byId('classic-passages').children.length,5);});
test('CL-04','고전 전용 키 보존 및 모드 복원',()=>{const raw='{"schema":1,"lang":"ko","translation":"en","answer":"ko","size":"normal","theme":"system"}';const guide='{"schema":1,"mode":"ko","last":"proof","read":["proof"]}';const u=harness(raw,false,null,guide);u.goto('#classic-euclid-elements');u.byId('classic-mode-original').fire('click');assert.equal(u.memory.raw,raw);assert.equal(u.memory.guide,guide);const next=harness(raw,false,null,guide,u.memory.classic);next.goto('#classic-euclid-elements');assert.equal(next.byId('classic-mode-original').attrs['aria-pressed'],'true');});
test('CL-05','각 발췌 고유 ID·출전·저자·판본·데이터 조건 검증',()=>{const w=h.context.MOA_CLASSICS.works[0];assert.equal(w.sourceLicense,'CC BY-SA 4.0');assert.equal(w.originalReview,'digital-edition-checked');assert.equal(w.passages.length,new Set(w.passages.map(p=>p.id)).size);for(const p of w.passages){assert.ok(p.original&&p.translation.ko&&p.translation.en&&p.note.ko&&p.note.en);assert.equal(new URL(p.source).hostname,'beta.perseus.tufts.edu');}});

test('CL-06','공통개념 9개와 편집 삭제 표시, 정의 23개',()=>{const u=harness();u.goto('#classic-euclid-elements');const f=u.byId('classic-kind');f.value='def';f.fire('change');assert.equal(u.byId('classic-passages').children.length,23);f.value='comm_not';f.fire('change');assert.equal(u.byId('classic-passages').children.length,9);assert.ok(u.context.MOA_CLASSICS.works[0].passages.find(p=>p.id==='i-comm_not-4').original.startsWith('['));});
test('CL-07','명제 진술·작도 증명 별도 표시 및 원문 대조',()=>{const u=harness();u.goto('#classic-euclid-elements');const f=u.byId('classic-kind');f.value='prop';f.fire('change');assert.equal(u.byId('classic-passages').children.length,3);u.byId('classic-mode-both').fire('click');assert.ok(u.screen.texts.includes('명제 진술'));assert.ok(u.screen.texts.includes('작도와 증명 (원전)'));const p=u.context.MOA_CLASSICS.works[0].passages.find(p=>p.id==='i-prop-1');assert.ok(u.screen.texts.includes(p.proof.original.split('\n\n')[0]));});
test('CL-08','항목 바로 읽기·이전 다음·경계·선택 저장',()=>{const u=harness();u.goto('#classic-euclid-elements');const f=u.byId('classic-kind');f.value='prop';f.fire('change');const jump=u.byId('classic-item');jump.value='i-prop-2';jump.fire('change');assert.equal(u.byId('classic-passages').children[0].dataset.passage,'i-prop-2');assert.equal(u.byId('classic-passages').children.length,1);u.byId('classic-next').onclick();assert.equal(u.byId('classic-passages').children[0].dataset.passage,'i-prop-3');assert.equal(u.byId('classic-next').disabled,true);u.byId('classic-prev').onclick();assert.equal(u.byId('classic-passages').children[0].dataset.passage,'i-prop-2');const next=harness(null,false,null,null,u.memory.classic);next.goto('#classic-euclid-elements');assert.equal(next.byId('classic-item').value,'i-prop-2');});
test('CL-09','이전 고전 저장 스키마 호환 및 잘못된 권·항목 처리',()=>{for(const last of [{work:'euclid-elements'},{work:'euclid-elements',book:99,item:'invalid'}]){const u=harness(null,false,null,null,JSON.stringify({schema:1,mode:'en',last}));u.goto('#classic-euclid-elements');assert.equal(u.byId('classic-book').value,'1');assert.equal(u.byId('classic-item').value,'all');assert.equal(u.byId('classic-mode-en').attrs['aria-pressed'],'true');assert.equal(u.byId('classic-passages').children.length,40);}});
test('CL-10','증명 본문 검색·검색 결과 내 항목 선택',()=>{const u=harness();u.goto('#classic-euclid-elements');const q=u.byId('classic-search');q.value='원 KLG';q.fire('input');assert.equal(u.byId('classic-passages').children.length,1);assert.equal(u.byId('classic-passages').children[0].dataset.passage,'i-prop-2');assert.equal(u.byId('classic-item').children.length,2);});
// Async worker protocol testing via a separate message-channel double.
function workerFixture({build='0.121-20270101.1',complete=true,waiting=false}={}){
  const fixture={build,complete,reloads:0,messages:[],swEvents:{},regEvents:{}};
  fixture.MessageChannel=class{
    constructor(){this.port1={close(){}};this.port2={postMessage:data=>this.port1.onmessage?.({data})};}
  };
  const controller={postMessage(msg,ports){
    fixture.messages.push(msg.type);
    if(msg.type==='REPAIR_CACHE')fixture.complete=true;
    ports?.[0]?.postMessage({type:'CACHE_STATUS',build:fixture.build,complete:fixture.complete});
  }};
  const waitingWorker={postMessage(msg){fixture.messages.push(msg.type);}};
  const registration={waiting:waiting?waitingWorker:null,installing:null,update:async()=>{},addEventListener:(name,fn)=>{fixture.regEvents[name]=fn;}};
  fixture.sw={controller,register:async()=>registration,addEventListener:(name,fn)=>{fixture.swEvents[name]=fn;}};
  return fixture;
}
const settle=()=>new Promise(resolve=>setImmediate(resolve));
async function asyncTest(id,description,fn){try{await fn();results.push({id,result:'PASS',observed:description});}catch(e){results.push({id,result:'FAIL',observed:description+' — '+e.message});}}
(async()=>{
 await asyncTest('SW-UI-01','정확한 빌드·완전 캐시 응답 이후에만 준비 완료 표시',async()=>{const f=workerFixture(),ui=harness(null,false,f);await settle();assert.ok(ui.byId('connection-status').textContent.includes('준비 완료'));assert.ok(f.messages.includes('CHECK_CACHE'));});
 await asyncTest('SW-UI-02','다른 빌드 응답을 준비 완료로 표시하지 않음',async()=>{const f=workerFixture({build:'0.10-20270101.1'}),ui=harness(null,false,f);await settle();assert.ok(ui.byId('connection-status').textContent.includes('버전 확인 필요'));});
 await asyncTest('SW-UI-03','누락된 캐시 표시 및 사용자 복구 요청 경로',async()=>{const f=workerFixture({complete:false}),ui=harness(null,false,f);await settle();assert.ok(ui.byId('connection-status').textContent.includes('미완료'));ui.goto('#settings');ui.byId('repair-cache').fire('click');await settle();assert.ok(f.messages.includes('REPAIR_CACHE'));assert.ok(ui.byId('offline-state').textContent.includes('검증 완료'));});
 await asyncTest('SW-UI-04','새 버전이 대기하는 경우에만 적용 버튼, 요청 후 컨트롤러 교체 새로고침',async()=>{const f=workerFixture({waiting:true}),ui=harness(null,false,f);await settle();assert.equal(ui.byId('update-banner').hidden,false);ui.byId('apply-update').fire('click');assert.ok(f.messages.includes('ACTIVATE'));f.swEvents.controllerchange();assert.equal(f.reloads,1);});
const total=results.length,passed=results.filter(x=>x.result==='PASS').length;
fs.writeFileSync(path.join(__dirname,'logic-results.json'),JSON.stringify({build:'0.121-20270101.1',environment:'Node.js '+process.version,scope:'static and simulated DOM; not a real browser',results},null,2));
for(const row of results)console.log(row.result,row.id,row.observed);
console.log(passed+'/'+total+' passed');
if(passed!==total)process.exitCode=1;

})().catch(error=>{console.error(error);process.exitCode=1});
