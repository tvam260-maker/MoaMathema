#!/usr/bin/env python3
"""Run real Chromium tests against an isolated local fixture; no external network."""
import json, os, sys, threading, tempfile, shutil, functools
from pathlib import Path
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[1]
results=[]
def check(id, detail, condition=True):
    results.append({'id':id,'result':'PASS' if condition else 'FAIL','observed':detail})
    if not condition: print('FAIL',id,detail,flush=True)
def run():
  with tempfile.TemporaryDirectory() as tmp:
    root=Path(tmp); shutil.copytree(ROOT/'app',root/'MoaMathema')
    class Quiet(SimpleHTTPRequestHandler):
        def log_message(self,*args): pass
    server=ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=tmp))
    threading.Thread(target=server.serve_forever,daemon=True).start()
    url=f'http://127.0.0.1:{server.server_port}/MoaMathema/'
    with sync_playwright() as p:
      browser=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/usr/bin/chromium'),headless=True,args=['--no-sandbox'])
      ctx=browser.new_context(viewport={'width':1365,'height':900})
      page=ctx.new_page(); errors=[]; external=[]
      page.on('pageerror',lambda error: errors.append(str(error)))
      ctx.on('request',lambda req:external.append(req.url) if not req.url.startswith(url) else None)
      page.goto(url);page.wait_for_selector('.area-card')
      check('UI-01a','한국어 기본 화면 및 8개 계획 카드',page.locator('.area-card').count()==8 and page.locator('html').get_attribute('lang')=='ko')
      # ensure all cards clearly marked pending
      check('CT-01a','고전 발췌 1개 분야 열람, 나머지 7개 분야 준비 중',page.locator('.area-card .pending').all_text_contents()==['준비 중']*7 and page.locator('.area-card .available').count()==1)
      page.screenshot(path=str(ROOT/'tests'/'desktop-preview.png'),full_page=True)
      page.locator('#open-guide').click();page.wait_for_url('**/#guide')
      check('GUIDE-BR-01','12장 목차 및 편집 초고 표시',page.locator('.guide-chapter-card').count()==12 and '초고' in page.locator('.guide-review').inner_text())
      page.locator('[data-chapter=proof]').click();page.wait_for_url('**/#guide-proof')
      check('GUIDE-BR-02','독립 영어 및 한영 대조 읽기',page.locator('h1').inner_text()=='증명한다는 것은 무엇인가')
      page.locator('#guide-mode-both').click()
      check('GUIDE-BR-03','한영 대조 본문과 출처 링크 및 해설',page.locator('.guide-language[lang=en]').count()>0 and page.locator('.source-title').count()>0 and page.locator('#guide-answer').is_visible())
      page.locator('#guide-answer summary').click();check('GUIDE-BR-04','해설 펼침',page.locator('#guide-answer').get_attribute('open') is not None)
      page.locator('#guide-mark-read').click();page.reload();page.wait_for_selector('#guide-mark-read')
      check('GUIDE-BR-05','읽음 표시·대조 저장 유지',page.locator('#guide-mark-read').get_attribute('aria-pressed')=='true' and page.locator('#guide-mode-both').get_attribute('aria-pressed')=='true')
      page.locator('[data-route=home]').click();page.wait_for_url('**/#home')
      page.locator('#lang-en').click()
      check('UI-01b','영어 UI·8개 영문 제목·영문 탐색',page.locator('html').get_attribute('lang')=='en' and page.locator('.area-card h3').all_text_contents()==['Classics','Modern Mathematics','Problems','Math Lab','History','Mathematicians','Philosophy','Research Notes'])
      equal=page.evaluate("""() => {const a=window.MOA_LOCALES.ko,b=window.MOA_LOCALES.en;return Object.keys(a).sort().join()===Object.keys(b).sort().join() && Object.keys(a).every(k=>typeof a[k]!=='object'||Object.keys(a[k]).sort().join()===Object.keys(b[k]).sort().join())}""")
      check('UI-01c','ko/en 최상위 키 및 분야별 하위 키 일치',equal)
      page.locator('#search-input').fill('원론')
      check('UI-01d','영어 UI에서 한글 키워드 검색 1건',page.locator('.area-card').count()==1 and page.locator('.area-card h3').inner_text()=='Classics')
      page.locator('#search-input').fill('<script>alert(1)</script>')
      check('SEC-01a','HTML 검색 입력이 실행되지 않고 0건 표시',page.locator('.area-card').count()==0 and page.locator('.empty').is_visible())
      page.get_by_role('button',name='Clear',exact=True).click()
      check('UI-01e','검색 지우기 8개 복원',page.locator('.area-card').count()==8)
      page.locator('[data-area=classics]').click();page.wait_for_url('**/#classics')
      check('UI-01f','고전 서가 1종 이동',page.locator('h1').inner_text()=='Classics' and page.locator('[data-work=euclid-elements]').count()==1)
      page.locator('[data-work=euclid-elements]').click();page.wait_for_url('**/#classic-euclid-elements')
      check('CL-BR-01','발췌 62개와 초고 표시',page.locator('.classic-passage').count()==62 and 'Draft translation' in page.locator('.guide-review').inner_text())
      page.locator('#classic-mode-both').click()
      check('CL-BR-02','그리스어 원문 및 대조 번역',page.locator('.classic-passage [lang=grc]').count()>=62)
      page.locator('#classic-compare-lang').select_option('en')
      check('CL-BR-03','대조 번역 영어 전환',page.locator('.guide-language[lang=en]').count()==87)
      page.locator('#classic-kind').select_option('post')
      check('CL-BR-04','공준 5건 필터',page.locator('.classic-passage').count()==5)
      page.locator('#classic-kind').select_option('all')
      page.locator('#classic-search').fill('σημεῖόν')
      check('CL-BR-05','그리스어 본문 검색',page.locator('[data-passage=i-def-1]').count()==1)
      page.locator('#classic-search').fill('')
      page.locator('#classic-kind').select_option('prop')
      page.locator('#classic-item').select_option('i-prop-2')
      check('CL-BR-06','명제 2와 작도 증명 구분',page.locator('[data-passage=i-prop-2]').count()==1 and page.locator('.classic-proof').count()==1)
      page.locator('#classic-next').click()
      check('CL-BR-07','다음 명제 이동',page.locator('[data-passage=i-prop-3]').count()==1 and not page.locator('#classic-next').is_disabled())
      check('CON-BR-01','명제 3 작도 캔버스 표시',page.locator('#diagram-i-prop-3').is_visible())
      for i in range(3): page.locator('#diagram-next-i-prop-3').click()
      check('CON-BR-02','최종 단계 측정과 버튼 경계',page.locator('#diagram-next-i-prop-3').is_disabled() and 'AE = 1.00' in page.locator('.construction-measure').inner_text())
      page.locator('#diagram-length-i-prop-3').focus();page.keyboard.press('End')
      check('CON-BR-03','키보드 길이 조절 및 C<AB 유지','AE = 1.25' in page.locator('.construction-measure').inner_text() and 'AB = 2.60' in page.locator('.construction-measure').inner_text())
      page.locator('#diagram-reset-i-prop-3').click()
      check('CON-BR-04','단계 초기화',page.locator('#diagram-prev-i-prop-3').is_disabled() and page.locator('#diagram-length-i-prop-3').input_value()=='100')
      page.locator('#classic-item').select_option('i-prop-15')
      for i in range(4): page.locator('#diagram-next-i-prop-15').click()
      page.locator('#diagram-length-i-prop-15').focus();page.keyboard.press('End')
      check('CON-BR-05','맞꼭지각 125/55도 및 전체 합 360도',page.locator('#diagram-next-i-prop-15').is_disabled() and '125.00°' in page.locator('.construction-measure').inner_text() and '55.00°' in page.locator('.construction-measure').inner_text() and '360.00°' in page.locator('.construction-measure').inner_text())
      page.locator('#classic-item').select_option('i-prop-20')
      for i in range(4): page.locator('#diagram-next-i-prop-20').click()
      page.locator('#diagram-length-i-prop-20').focus();page.keyboard.press('End')
      check('CON-BR-06','삼각부등식의 세 변 합 표시 및 단계 경계',page.locator('#diagram-i-prop-20').is_visible() and page.locator('#diagram-next-i-prop-20').is_disabled() and all(x in page.locator('.construction-measure').inner_text() for x in ['AB+AC','AB+BC','BC+AC']))
      for n in range(21,26):
        pid=f'i-prop-{n}'
        page.locator('#classic-item').select_option(pid)
        next_btn=page.locator('#diagram-next-'+pid)
        for _ in range(10):
          if next_btn.is_disabled(): break
          next_btn.click()
        page.locator('#diagram-length-'+pid).focus();page.keyboard.press('End')
        check(f'CON-BR-{n}',f'I.{n} 단계 종료 및 측정값',next_btn.is_disabled() and page.locator('#diagram-'+pid).is_visible() and page.locator('.construction-measure').is_visible())
      page.locator('a.back').click();page.wait_for_url('**/#classics')
      page.get_by_role('link',name='← Back to Home').click();page.wait_for_url('**/#home')
      check('UI-01g','홈 복귀',page.locator('.area-card').count()==8)
      page.locator('[data-route=settings]').click();page.wait_for_url('**/#settings')
      page.locator('#pref-translation').select_option('en');page.locator('#pref-answer').select_option('ko');page.locator('#pref-size').select_option('large');page.locator('#pref-theme').select_option('dark')
      page.reload();page.wait_for_selector('#pref-theme')
      check('DB-01a','언어·번역/답변 기본언어 독립 저장, 크기·테마 새로고침 유지',page.locator('html').get_attribute('lang')=='en' and page.locator('#pref-translation').input_value()=='en' and page.locator('#pref-answer').input_value()=='ko' and page.locator('html').get_attribute('data-size')=='large' and page.locator('html').get_attribute('data-theme')=='dark')
      page.locator('#pref-lang').select_option('ko');page.wait_for_function("document.documentElement.lang==='ko'")
      check('UI-01h','설정 내 UI 언어 전환 및 다른 언어 설정 유지',page.locator('#pref-translation').input_value()=='en' and page.locator('#pref-answer').input_value()=='ko')
      page.get_by_role('button',name='설정 초기화').click()
      check('DB-01b','설정 기본값 복원',page.locator('#pref-size').input_value()=='normal' and page.locator('#pref-theme').input_value()=='system' and page.locator('#pref-translation').input_value()=='ko')
      page.locator('[data-route=home]').click();page.wait_for_url('**/#home')
      page.wait_for_function("navigator.serviceWorker.controller !== null",timeout=20000)
      page.wait_for_function("document.getElementById('connection-status').textContent.includes('준비 완료')",timeout=15000)
      cache_info=page.evaluate("""async()=>{const keys=await caches.keys();const c=await caches.open(keys.find(k=>k.startsWith('moamathema-shell:')));return (await c.keys()).length}""")
      check('SW-01a',f'서비스 워커 제어·캐시 항목 {cache_info}개',cache_info==10 and '준비 완료' in page.locator('#connection-status').inner_text())
      manifest=page.evaluate("async()=>await (await fetch('./manifest.webmanifest')).json()")
      check('SW-01b','manifest scope/start_url/아이콘 3종',manifest['scope']=='./' and manifest['display']=='standalone' and len(manifest['icons'])==3)
      # Deliberately evict a shell file in this isolated test profile and verify explicit repair.
      page.locator('[data-route=settings]').click();page.wait_for_url('**/#settings')
      page.evaluate("""async()=>{const keys=await caches.keys();const cache=await caches.open(keys.find(k=>k.startsWith('moamathema-shell:')));await cache.delete(new URL('./styles.css',document.baseURI).href)}""")
      page.locator('#check-cache').click()
      page.wait_for_function("document.getElementById('offline-state').textContent.includes('실패')")
      check('SW-01g','캐시 일부 누락 상태를 실패로 표시', '실패' in page.locator('#offline-state').inner_text())
      page.locator('#repair-cache').click()
      page.wait_for_function("document.getElementById('offline-state').textContent.includes('검증 완료')")
      check('SW-01h','명시적 캐시 복구 후 검증 성공','검증 완료' in page.locator('#offline-state').inner_text())
      page.locator('[data-route=home]').click();page.wait_for_url('**/#home')
      ctx.set_offline(True); page.reload();page.wait_for_selector('.area-card')
      page.wait_for_function("document.getElementById('connection-status').textContent.includes('오프라인')")
      check('SW-01c','네트워크 차단 상태 새로고침 후 8개 카드 표시',page.locator('.area-card').count()==8 and '오프라인' in page.locator('#connection-status').inner_text())
      page.locator('#lang-en').click()
      check('SW-01d','오프라인에서도 언어 전환 작동',page.locator('html').get_attribute('lang')=='en')
      ctx.set_offline(False);page.locator('#lang-ko').click()
      check('SEC-01b',f'외부 요청 {len(external)}건 / JS 오류 {len(errors)}건',not external and not errors)
      # Test subpath isolation
      check('SW-01e','하위 디렉터리에서 스코프 격리',page.evaluate("navigator.serviceWorker.controller.scriptURL").endswith('/MoaMathema/sw.js'))
      # All mobile sizes including large English text
      mob=browser.new_context(viewport={'width':390,'height':844},is_mobile=True,has_touch=True,device_scale_factor=2)
      m=mob.new_page();m.goto(url);m.wait_for_selector('.area-card')
      m.screenshot(path=str(ROOT/'tests'/'mobile-preview.png'),full_page=True)
      for width in (320,360,390,412,768):
        m.set_viewport_size({'width':width,'height':844})
        for lang in ('ko','en'):
          m.locator('#lang-'+lang).click()
          m.locator('[data-route=settings]').click();m.wait_for_url('**/#settings')
          m.locator('#pref-size').select_option('large')
          m.locator('[data-route=home]').click();m.wait_for_url('**/#home')
          h=m.evaluate('document.documentElement.scrollWidth <= window.innerWidth')
          check(f'UI-01-mobile-{width}-{lang}',f'{width}px / {lang} / 큰 글씨 / 가로 넘침 없음',h)
      m.locator('#lang-en').click();m.locator('[data-route=settings]').click();m.wait_for_url('**/#settings');m.locator('#pref-theme').select_option('dark')
      check('UI-01i','모바일에서 영어·다크테마 설정 접근',m.locator('html').get_attribute('data-theme')=='dark')
      # Keyboard operation on desktop
      page.locator('body').click(position={'x':1,'y':1});page.keyboard.press('Tab')
      focused=page.evaluate('document.activeElement.className')
      check('UI-01j','키보드 Tab 포커스 이동',bool(focused))
      page.locator('#search-input').focus();page.keyboard.type('lab')
      check('UI-01k','키보드 검색 작동',page.locator('.area-card').count()==1)
      # A separate origin/context with file protocol: preview works, no false offline/installation claim.
      filepage=browser.new_page();filepage.goto((ROOT/'app'/'index.html').as_uri());filepage.wait_for_selector('.area-card')
      filepage.locator('#install-button').click()
      check('SW-01f','file:// 미리보기 정상, 설치 불가 안내',filepage.locator('.area-card').count()==8 and '설치할 수 없습니다' in filepage.locator('#install-help').inner_text())
      # direct check no unapproved contents
      content=json.loads((ROOT/'content'/'catalog.json').read_text())
      check('CT-01b','콘텐츠 스키마 v1, 승인된 디지털 발췌 1종',content['schemaVersion']==1 and len(content['published'])==1 and content['published'][0]['id']=='euclid-elements')
      browser.close()
    server.shutdown()
  return results
if __name__=='__main__':
    try: run()
    except Exception as e:
        results.append({'id':'RUNTIME','result':'FAIL','observed':repr(e)})
        raise
    finally:
        (ROOT/'tests'/'results.json').write_text(json.dumps({'build':'0.126-20270101.1','engine':'Chromium headless','results':results},ensure_ascii=False,indent=2))
        print(f"{sum(x['result']=='PASS' for x in results)}/{len(results)} checks passed",flush=True)
    sys.exit(0 if all(x['result']=='PASS' for x in results) else 1)
