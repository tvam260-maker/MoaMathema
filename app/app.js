'use strict';
(() => {
  const BUILD='0.124-20270101.1', KEY='moamathema.preferences.v1';
  const GUIDE_KEY='moamathema.guide.progress.v1';
  const CLASSIC_KEY='moamathema.classics.progress.v1';
  const classicModes=['original','ko','en','both'];
  const classicalWorks=window.MOA_CLASSICS?.schemaVersion===1&&Array.isArray(window.MOA_CLASSICS.works)?window.MOA_CLASSICS.works:[];
  const classicById=new Map(classicalWorks.map(w=>[w.id,w]));
  let classicPrefs={schema:1,mode:null,last:null},classicQuery='',classicKind='all',classicBook=1,classicItem='all';
  const guide=window.MOA_GUIDE?.schemaVersion===1?window.MOA_GUIDE:null;
  const chapters=Array.isArray(guide?.chapters)?guide.chapters:[];
  const chapterById=new Map(chapters.map(c=>[c.id,c]));
  const guideModes=['ko','en','both'];
  let guidePrefs={schema:1,mode:null,last:null,read:[]}, guideQuery='';
  const areas=['classics','modern','problems','lab','history','mathematicians','philosophy','notes'];
  const defaults={schema:1,lang:'ko',translation:'ko',answer:'ko',size:'normal',theme:'system'};
  const allowed={lang:['ko','en'],translation:['ko','en'],answer:['ko','en'],size:['normal','large'],theme:['system','light','dark']};
  let storageOK=true, prefs={...defaults}, query='', promptEvent=null, offlineState='offlinePending', message='', timer=0;
  let registration=null, updateMessage='', cacheBusy=false, activating=false, watched=null, hadController=false, cacheOp=0;
  const offlineSupported=()=>window.MOA_PREVIEW!==true&&location.protocol!=='file:'&&window.isSecureContext&&'serviceWorker' in navigator;
  const screen=document.querySelector('#screen'), notice=document.querySelector('#notice');
  const $=id=>document.getElementById(id);
  const T=()=>window.MOA_LOCALES[prefs.lang];
  try {
    const raw=localStorage.getItem(KEY);
    if(raw){
      const parsed=JSON.parse(raw);
      if(parsed && parsed.schema===1) for(const [k,values] of Object.entries(allowed)) if(values.includes(parsed[k])) prefs[k]=parsed[k];
    }
  } catch { storageOK=false; }
  try{
    const stored=JSON.parse(localStorage.getItem(GUIDE_KEY)||'null');
    if(stored?.schema===1){
      if(guideModes.includes(stored.mode))guidePrefs.mode=stored.mode;
      if(chapterById.has(stored.last))guidePrefs.last=stored.last;
      if(Array.isArray(stored.read))guidePrefs.read=[...new Set(stored.read.filter(id=>chapterById.has(id)))];
    }
  }catch{}
  try{
    const saved=JSON.parse(localStorage.getItem(CLASSIC_KEY)||'null');
    if(saved?.schema===1){if(classicModes.includes(saved.mode))classicPrefs.mode=saved.mode;if(classicById.has(saved.last?.work)){const w=classicById.get(saved.last.work);const book=w.books.find(b=>b.number===saved.last.book)||w.books[0];const item=w.passages.find(p=>p.book===book.number&&p.id===saved.last.item);classicPrefs.last={work:w.id,book:book.number,item:item?.id||'all'};classicBook=book.number;classicItem=classicPrefs.last.item;}}
  }catch{}
  function persistClassic(){try{localStorage.setItem(CLASSIC_KEY,JSON.stringify(classicPrefs));return true;}catch{return false;}}
  function persistGuide(){
    try{localStorage.setItem(GUIDE_KEY,JSON.stringify(guidePrefs));return true;}catch{return false;}
  }
  const systemTheme=matchMedia('(prefers-color-scheme: dark)');
  function theme(){document.documentElement.dataset.theme=prefs.theme==='system'?(systemTheme.matches?'dark':'light'):prefs.theme;document.documentElement.dataset.size=prefs.size;document.querySelectorAll('.construction-canvas').forEach(c=>c.redrawDiagram?.());}
  systemTheme.addEventListener?.('change',theme);
  function persist(){
    try{localStorage.setItem(KEY,JSON.stringify(prefs));storageOK=true;return true;}catch{storageOK=false;return false;}
  }
  function el(tag,cls,text){
    const n=document.createElement(tag); if(cls)n.className=cls; if(text!==undefined)n.textContent=text;return n;
  }
  function btn(text,cls,fn){const b=el('button',cls,text);b.type='button';b.addEventListener('click',fn);return b;}
  function announce(text){message=text;notice.textContent=message;notice.hidden=false;clearTimeout(timer);timer=setTimeout(()=>{notice.hidden=true;message='';},5500);}
  function link(text,href,cls){const a=el('a',cls,text);a.href=href;return a;}
  function route(){const hash=decodeSafe(location.hash.slice(1));return ['home','settings','guide',...areas].includes(hash)||hash.startsWith('guide-')&&chapterById.has(hash.slice(6))||hash.startsWith('classic-')&&classicById.has(hash.slice(8))?hash:'home';}
  function decodeSafe(s){try{return decodeURIComponent(s);}catch{return '';}}
  function updateStatus(){
    $('connection-status').textContent=(navigator.onLine?T().networkOnline:T().networkOffline)+' · '+T()[offlineState];
    refreshOfflineUI();
  }
  function applyLanguage(){
    document.documentElement.lang=prefs.lang;
    document.title=prefs.lang==='ko'?'모아마테마 · MoaMathema':'MoaMathema';
    document.querySelectorAll('[data-i18n]').forEach(n=>{n.textContent=T()[n.dataset.i18n];});
    $('top-nav').setAttribute('aria-label',T().navLabel);$('language-group').setAttribute('aria-label',T().languageLabel);
    for(const lang of ['ko','en']) $('lang-'+lang).setAttribute('aria-pressed',String(prefs.lang===lang));
    theme();updateStatus();
  }
  function setPref(k,v){
    if(!allowed[k]?.includes(v))return;
    prefs[k]=v;const saved=persist();
    if(k==='lang'){const focused=document.activeElement?.id;applyLanguage();render();if(focused)$(focused)?.focus();}else{theme();}
    announce(saved?T().saved:T().storeFail);
  }
  document.querySelector('.skip-link').addEventListener('click',e=>{e.preventDefault();$('main-content').focus();});
  $('lang-ko').addEventListener('click',()=>setPref('lang','ko'));
  $('lang-en').addEventListener('click',()=>setPref('lang','en'));
  function card(id){
    const copy=T()[id], a=link('', '#'+id,'area-card');a.dataset.area=id;
    const top=el('div','area-top');
    const symbol=el('span','symbol',copy.symbol);symbol.setAttribute('aria-hidden','true');
    const ready=id==='classics'&&classicalWorks.length>0;top.append(symbol,el('span',ready?'available':'pending',ready?T().classicAvailable:T().pending));a.append(top,el('h3','',copy.title),el('p','',copy.desc),el('span','area-link',(ready?T().classicOpen:T().details)+' →'));
    return a;
  }
  function filterGrid(){
    const grid=$('area-grid'), count=$('result-count');if(!grid)return;
    const q=query.trim().normalize('NFKC').toLocaleLowerCase();
    const matches=areas.filter(id=>!q||['ko','en'].some(lang=>{const c=window.MOA_LOCALES[lang][id];return [c.title,c.desc,c.keywords].join(' ').normalize('NFKC').toLocaleLowerCase().includes(q);}));
    grid.replaceChildren(...matches.map(card));count.textContent=T().results(matches.length);
    if(!matches.length)grid.append(el('p','empty',T().noResults));
  }
  function renderHome(){
    const hero=el('section','hero'), head=el('div');head.append(el('span','preview-label',T().preview),el('h1','',T().title),el('p','',T().heroLead));
    const mark=el('div','math-mark','∞');mark.setAttribute('aria-hidden','true');hero.append(head,mark);screen.append(hero);
    const info=el('div','status-panel');info.append(el('strong','',T().aboutTitle),el('p','',T().previewText));screen.append(info);
    const entry=el('section','guide-entry'); 
    const entryCopy=el('div','guide-entry-copy');
    entryCopy.append(el('span','guide-status',T().guideDraft),el('h2','',T().guideTitle),el('p','guide-entry-subtitle',T().guideSubtitle),el('p','',T().guideDescription));
    const open=link(T().guideOpen+' →','#guide','primary button-link');open.id='open-guide';entry.append(entryCopy,open);screen.append(entry);
    const heading=el('div','section-heading');heading.append(el('h2','',T().explore));
    const search=el('div','search'), label=el('label','',T().searchLabel);label.htmlFor='search-input';
    const input=el('input');input.id='search-input';input.type='search';input.placeholder=T().searchPlaceholder;input.value=query;input.autocomplete='off';
    const clear=btn(T().clear,'',()=>{query='';input.value='';filterGrid();input.focus();});
    input.addEventListener('input',()=>{query=input.value;filterGrid();});
    search.append(label,input,clear);heading.append(search);screen.append(heading);
    const count=el('p','count','');count.id='result-count';count.setAttribute('role','status');screen.append(count);
    const grid=el('div','area-grid');grid.id='area-grid';screen.append(grid);filterGrid();
    const lower=el('div','lower-grid'), reading=el('section','box'), install=el('section','box');
    reading.append(el('h2','',T().reading));
    const recent=chapterById.get(guidePrefs.last);
    if(classicPrefs.last&&classicById.has(classicPrefs.last.work)){const w=classicById.get(classicPrefs.last.work);reading.append(el('p','',w.title[prefs.lang]),link(T().guideContinue,'#classic-'+w.id,'secondary button-link'));}
    if(recent){reading.append(el('p','',T().guideChapter(recent.number)+' · '+recent[prefs.lang].title),link(T().guideContinue,'#guide-'+recent.id,'secondary button-link'));}
    else reading.append(el('p','',T().readingEmpty));
    reading.append(el('p','',T().readingHelp));
    install.append(el('h2','',T().install),el('p','',T().installLead));
    const installButton=btn(T().install,'primary',installApp);installButton.id='install-button';install.append(installButton);
    const help=el('p','', '');help.id='install-help';help.setAttribute('role','status');install.append(help);
    lower.append(reading,install);screen.append(lower);
    if(matchMedia('(display-mode: standalone)').matches || navigator.standalone===true){installButton.disabled=true;help.textContent=T().installDone;}
  }
  function renderSettings(){
    const root=el('section','settings');root.append(el('h1','',T().settingsTitle),el('p','',T().settingsLead));
    const panel=el('div','box settings-group');
    const labels={lang:'interfaceLang',translation:'translationLang',answer:'answerLang',size:'fontSize',theme:'contrast'};
    const names={ko:'korean',en:'english',normal:'normal',large:'large',system:'system',light:'light',dark:'dark'};
    for(const key of Object.keys(allowed)){
      const row=el('div','setting-row'), lab=el('label','',T()[labels[key]]), select=el('select');select.id='pref-'+key;lab.htmlFor=select.id;
      for(const val of allowed[key]){const option=el('option','',T()[names[val]]);option.value=val;option.selected=prefs[key]===val;select.append(option);}
      select.addEventListener('change',()=>setPref(key,select.value));
      row.append(lab,select);panel.append(row);
      if(key==='answer')panel.append(el('p','setting-hint',T().laterLang));
    }
    panel.append(btn(T().reset,'secondary',()=>{prefs={...defaults};const saved=persist();applyLanguage();render();announce(saved?T().resetDone:T().storeFail);}));
    const privacy=el('section','box');privacy.append(el('h2','',T().privacy),el('p','',T().privacyText));
    const offline=el('section','box offline-settings');offline.append(el('h2','',T().updateTitle),el('p','',T().updateLead));
    const actions=el('div','offline-actions');
    const updateButton=btn(T().checkUpdate,'secondary',checkForUpdate);updateButton.id='check-update';
    const checkButton=btn(T().checkCache,'secondary',()=>verifyCache('CHECK_CACHE',true));checkButton.id='check-cache';
    const repairButton=btn(T().repairCache,'secondary',()=>verifyCache('REPAIR_CACHE',true));repairButton.id='repair-cache';
    actions.append(updateButton,checkButton,repairButton);offline.append(actions);
    const state=el('p','setting-hint','');state.id='offline-state';state.setAttribute('role','status');offline.append(state);
    root.append(panel,privacy,offline);screen.append(root);refreshOfflineUI();
  }
  function renderDetail(id){
    const area=T()[id], root=el('section','detail');root.append(link('← '+T().returnHome,'#home','back'));
    const header=el('div','detail-header'), icon=el('span','symbol',area.symbol), title=el('div');
    icon.setAttribute('aria-hidden','true');title.append(el('span','pending',T().pending),el('h1','',area.title));header.append(icon,title);
    root.append(header,el('p','',area.desc),el('p','',T().sectionIntro));
    const panel=el('section','box');panel.append(el('h2','',T().nextSteps),el('p','',area.detail),el('p','',T().plannedVersion+': '+area.version));
    root.append(panel);
    if(guide&&chapters.some(c=>c.related.includes(id))){
      const related=el('section','box');related.append(el('h2','',T().guideTitle));
      const list=el('div','guide-related-links');
      for(const c of chapters.filter(c=>c.related.includes(id)))list.append(link(T().guideChapter(c.number)+' · '+c[prefs.lang].title,'#guide-'+c.id,'guide-related-link'));
      related.append(list);root.append(related);
    }
    screen.append(root);
  }
  function guideMode(){return guideModes.includes(guidePrefs.mode)?guidePrefs.mode:prefs.lang;}
  function sectionLabel(kind){return ({history:T().guideHistory,concept:T().guideConcept,example:T().guideExample,reflection:T().guideReflection,exercise:T().guideExercise,answer:T().guideAnswer})[kind]||'';}
  function guideChapterCard(c){
    const a=link('','#guide-'+c.id,'guide-chapter-card');a.dataset.chapter=c.id;
    const top=el('div','guide-chapter-top');
    top.append(el('span','guide-number',T().guideChapter(c.number)));
    if(guidePrefs.read.includes(c.id))top.append(el('span','guide-readmark',T().guideMarked));
    a.append(top,el('h3','',c[prefs.lang].title),el('p','',c[prefs.lang].summary));return a;
  }
  function filterGuide(){
    const grid=$('guide-grid'),count=$('guide-result-count');if(!grid)return;
    const key=guideQuery.trim().normalize('NFKC').toLocaleLowerCase();
    const matches=chapters.filter(c=>{
      if(!key)return true;
      const corpus=[c.tags,c.ko.title,c.ko.summary,c.en.title,c.en.summary,...c.sections.flatMap(s=>[s.ko.title,s.ko.text,s.en.title,s.en.text])].join(' ').normalize('NFKC').toLocaleLowerCase();
      return corpus.includes(key);
    });
    grid.replaceChildren(...matches.map(guideChapterCard));count.textContent=T().guideMatches(matches.length);
    if(!matches.length)grid.append(el('p','empty',T().guideNone));
  }
  function guideNotice(){
    const box=el('div','status-panel guide-review');
    box.append(el('strong','',T().guideDraft),el('p','',T().guideReview));return box;
  }
  function renderGuide(){
    const root=el('section','guide-index');
    const header=el('div','guide-index-header');header.append(el('span','guide-status',T().guideDraft),el('h1','',T().guideTitle),el('p','guide-subtitle',T().guideSubtitle),el('p','',T().guideOverview));root.append(header);
    if(!guide||!chapters.length){root.append(el('p','empty',T().guideUnavailable));screen.append(root);return;}
    root.append(guideNotice());
    const summary=el('div','guide-progress');
    summary.append(el('span','',T().guideRead(guidePrefs.read.length)));
    const recent=chapterById.get(guidePrefs.last);
    if(recent)summary.append(link(T().guideContinue+' · '+T().guideChapter(recent.number),'#guide-'+recent.id,'primary button-link'));
    root.append(summary);
    const searchRow=el('div','section-heading');searchRow.append(el('h2','',T().guideContents));
    const search=el('div','search'),label=el('label','',T().guideSearchLabel);label.htmlFor='guide-search';
    const input=el('input');input.id='guide-search';input.type='search';input.placeholder=T().guideSearch;input.value=guideQuery;input.autocomplete='off';
    input.addEventListener('input',()=>{guideQuery=input.value;filterGuide();});
    search.append(label,input,btn(T().clear,'',()=>{guideQuery='';input.value='';filterGuide();input.focus();}));searchRow.append(search);
    const count=el('p','count','');count.id='guide-result-count';count.setAttribute('role','status');
    const grid=el('div','guide-grid');grid.id='guide-grid';root.append(searchRow,count,grid);screen.append(root);filterGuide();
  }
  function externalSource(id,num){
    const source=guide?.sources?.[id];if(!source||!/^https:\/\//.test(source.url))return null;
    const a=link(num?String(num):source.title,source.url,num?'source-number':'source-title');a.target='_blank';a.rel='noopener noreferrer';a.setAttribute('aria-label',source.title+' — '+source.publisher);return a;
  }
  function guideBody(s,mode,sourceNumbers){
    const wrapper=el('article','guide-section');wrapper.dataset.section=s.id;
    wrapper.append(el('span','guide-kind',sectionLabel(s.kind)));
    const grid=el('div','guide-section-grid'+(mode==='both'?' parallel':''));
    const languages=mode==='both'?['ko','en']:[mode];
    for(const language of languages){
      const body=el('div','guide-language');body.setAttribute('lang',language);
      if(mode==='both')body.append(el('span','guide-language-label',language==='ko'?'한국어':'English'));
      body.append(el('h2','',s[language].title));for(const p of s[language].text.split(/\n+/).filter(Boolean))body.append(el('p','',p));grid.append(body);
    }
    wrapper.append(grid);
    if(s.sources.length){
      const citations=el('div','guide-citations');citations.append(el('span','',T().guideSource+':'));
      for(const id of s.sources){const a=externalSource(id,sourceNumbers.get(id));if(a)citations.append(a);}
      wrapper.append(citations);
    }
    return wrapper;
  }
  function guideTable(c,mode){
    const wrapper=el('section','guide-section guide-table-section');wrapper.id='guide-table';
    const grid=el('div','guide-section-grid'+(mode==='both'?' parallel':''));
    for(const lang of mode==='both'?['ko','en']:[mode]){
      const data=c.table[lang],body=el('div','guide-language');body.setAttribute('lang',lang);
      if(mode==='both')body.append(el('span','guide-language-label',lang==='ko'?'한국어':'English'));
      const table=el('table','guide-concept-table');const caption=el('caption','',data.title);table.append(caption);
      const thead=el('thead'),tr=el('tr');for(const column of data.columns){const th=el('th','',column);th.setAttribute('scope','col');tr.append(th);}thead.append(tr);table.append(thead);
      const tbody=el('tbody');for(const row of data.rows){const tr=el('tr');for(const cell of row)tr.append(el('td','',cell));tbody.append(tr);}table.append(tbody);
      body.append(table);grid.append(body);
    }
    wrapper.append(grid);return wrapper;
  }
  function renderGuideChapter(id){
    const c=chapterById.get(id);if(!c){renderGuide();return;}
    if(guidePrefs.last!==id){guidePrefs.last=id;persistGuide();}
    const root=el('article','guide-reader');root.append(link('← '+T().guideBack,'#guide','back'));
    const header=el('div','guide-reader-header');
    header.append(el('span','guide-status',T().guideDraft+' · '+T().guideChapter(c.number)));
    const mode=guideMode();
    header.append(el('h1','',c[mode==='both'?prefs.lang:mode].title));
    if(mode==='both')header.append(el('p','guide-subtitle',c[prefs.lang==='ko'?'en':'ko'].title));
    header.append(el('p','',c[mode==='both'?prefs.lang:mode].summary));root.append(header);
    const toolbar=el('div','guide-reader-toolbar');
    const group=el('div','guide-mode');group.setAttribute('role','group');group.setAttribute('aria-label',T().guideMode);
    for(const [value,label] of [['ko',T().guideKo],['en',T().guideEn],['both',T().guideBoth]]){
      const b=btn(label,'secondary',()=>{
        guidePrefs.mode=value;const saved=persistGuide();render();$('guide-mode-'+value)?.focus();if(!saved)announce(T().storeFail);
      });b.id='guide-mode-'+value;b.setAttribute('aria-pressed',String(mode===value));group.append(b);
    }
    const marker=btn(guidePrefs.read.includes(id)?T().guideUnmark:T().guideMark,'secondary',()=>{
      const read=guidePrefs.read.includes(id);
      guidePrefs.read=read?guidePrefs.read.filter(x=>x!==id):[...guidePrefs.read,id];const saved=persistGuide();
      marker.textContent=guidePrefs.read.includes(id)?T().guideUnmark:T().guideMark;
      marker.setAttribute('aria-pressed',String(guidePrefs.read.includes(id)));
      const progress=$('guide-reader-progress');if(progress)progress.textContent=T().guideRead(guidePrefs.read.length);
      announce(saved?(read?T().guideUnmarked:T().guideMarked):T().storeFail);
    });marker.id='guide-mark-read';marker.setAttribute('aria-pressed',String(guidePrefs.read.includes(id)));
    toolbar.append(group,marker);root.append(toolbar);
    const progress=el('p','count',T().guideRead(guidePrefs.read.length));progress.id='guide-reader-progress';root.append(progress,guideNotice());
    const refs=[...new Set(c.sections.flatMap(s=>s.sources))],sourceNumbers=new Map(refs.map((r,i)=>[r,i+1]));
    for(const s of c.sections){
      if(s.kind==='exercise'&&c.table)root.append(guideTable(c,mode));
      if(s.kind==='answer'){const details=el('details','guide-answer');details.id='guide-answer';details.append(el('summary','',T().guideAnswer),guideBody(s,mode,sourceNumbers));root.append(details);}
      else root.append(guideBody(s,mode,sourceNumbers));
    }
    if(refs.length){
      const reference=el('section','box guide-references');reference.append(el('h2','',T().guideReferences),el('p','',T().guideExternal));
      const list=el('ol','source-list');
      for(const id of refs){const item=el('li','');const a=externalSource(id,0);if(a)item.append(a,el('span','source-publisher',' — '+guide.sources[id].publisher));list.append(item);}
      reference.append(list,el('p','setting-hint',T().guideSourceFooter));root.append(reference);
    }
    const related=el('section','box guide-related');related.append(el('h2','',T().guideRelated));
    const links=el('div','guide-related-links');
    for(const a of c.related.filter(x=>areas.includes(x)))links.append(link(T()[a].title,'#'+a,'guide-related-link'));related.append(links);root.append(related);
    const nav=el('nav','guide-pager');nav.setAttribute('aria-label',T().guideContents);
    if(c.number>1){const prev=chapters[c.number-2];nav.append(link('← '+T().guidePrev+' · '+prev[prefs.lang].title,'#guide-'+prev.id,'secondary button-link'));}
    nav.append(link(T().guideBack,'#guide','secondary button-link'));
    if(c.number<chapters.length){const next=chapters[c.number];nav.append(link(T().guideNext+' · '+next[prefs.lang].title+' →','#guide-'+next.id,'primary button-link'));}
    root.append(nav);screen.append(root);
  }
  // Independent classical-text workspace. No remote request is made by the reader.
  function classicMode(){return classicModes.includes(classicPrefs.mode)?classicPrefs.mode:prefs.translation;}
  function classicKinds(){return [['all',T().classicAll],['def',T().classicDefinition],['post',T().classicPostulate],['comm_not',T().classicCommon],['prop',T().classicProposition]];}
  function classicRef(p){return (prefs.lang==='ko'?'제'+p.book+'권 ':'Book '+p.book+' · ')+(classicKinds().find(([k])=>k===p.kind)?.[1]||p.kind)+' '+p.number;}
  function saveClassicPosition(w){classicPrefs.last={work:w.id,book:classicBook,item:classicItem};if(!persistClassic())announce(T().storeFail);}

  function classicExternal(label,url){
    if(!url||!url.startsWith('https'+':'+'//'))return null;
    const a=link(label,url,'source-title');a.target='_blank';a.rel='noopener noreferrer';return a;
  }
  function renderClassics(){
    const root=el('section','guide-index');root.append(link('← '+T().returnHome,'#home','back'),el('h1','',T().classics.title),el('p','setting-hint',T().classicIntro));
    if(!classicalWorks.length){root.append(el('p','empty',T().classicUnavailable));screen.append(root);return;}
    const grid=el('div','guide-grid classic-shelf');grid.id='classic-shelf';
    for(const w of classicalWorks){
      const a=link('','#classic-'+w.id,'guide-chapter-card');a.dataset.work=w.id;
      a.append(el('span','guide-status',T().classicAvailable),el('h3','',w.title[prefs.lang]),el('p','',w.scope[prefs.lang]),el('p','',T().classicCount(w.passages.length)));grid.append(a);
    }
    root.append(grid);
    if(classicPrefs.last&&classicById.has(classicPrefs.last.work)){
      const recent=classicById.get(classicPrefs.last.work);root.append(link(T().guideContinue+' · '+recent.title[prefs.lang],'#classic-'+recent.id,'primary button-link classic-continue'));
    }
    root.append(el('p','setting-hint',T().classicMore),link(T().guideTitle,'#guide','guide-related-link'));screen.append(root);
  }
  function filterClassic(w){
    const root=$('classic-passages'),count=$('classic-result-count'),jump=$('classic-item');if(!root||!count||!jump)return;
    const q=classicQuery.trim().normalize('NFKC').toLocaleLowerCase();
    const matches=w.passages.filter(p=>p.book===classicBook&&(classicKind==='all'||p.kind===classicKind)&&(!q||[p.reference,classicRef(p),p.original,p.translation.ko,p.translation.en,p.title.ko,p.title.en,p.proof?.original,p.proof?.translation.ko,p.proof?.translation.en].join(' ').normalize('NFKC').toLocaleLowerCase().includes(q)));
    if(classicItem!=='all'&&!matches.some(p=>p.id===classicItem))classicItem='all';
    const options=[['all',T().classicAll],...matches.map(p=>[p.id,classicRef(p)+' · '+p.title[prefs.lang]])];
    jump.replaceChildren(...options.map(([value,label])=>{const o=el('option','',label);o.value=value;o.selected=classicItem===value;return o;}));
    jump.value=classicItem;
    const shown=classicItem==='all'?matches:matches.filter(p=>p.id===classicItem);
    root.replaceChildren(...shown.map(p=>classicPassage(w,p)));count.textContent=classicItem==='all'?T().classicCount(matches.length):T().classicPosition(matches.findIndex(p=>p.id===classicItem)+1,matches.length);
    if(!matches.length)root.append(el('p','empty',T().classicNone));
    const index=matches.findIndex(p=>p.id===classicItem);
    const prev=$('classic-prev'),next=$('classic-next');prev.disabled=index<=0;next.disabled=!matches.length||(index>=0&&index===matches.length-1);
    prev.onclick=()=>{if(index>0){classicItem=matches[index-1].id;saveClassicPosition(w);filterClassic(w);}};
    next.onclick=()=>{if(index< matches.length-1){classicItem=matches[index+1].id;saveClassicPosition(w);filterClassic(w);}};
  }
  function classicTextGrid(w,p){
    const mode=classicMode(),grid=el('div','guide-section-grid'+(mode==='both'?' parallel':''));
    const original=el('div','guide-language');original.append(el('span','guide-language-label',T().classicGreek));
    for(const text of p.original.split('\n\n')){const gr=el('p','classic-original',text);gr.setAttribute('lang',w.language);original.append(gr);}
    if(mode==='original'||mode==='both')grid.append(original);
    if(mode!=='original'){
      const langs=mode==='both'?[prefs.translation]:[mode];
      for(const lang of langs){const body=el('div','guide-language');body.setAttribute('lang',lang);
        body.append(el('span','guide-language-label',T().classicDraft+' · '+(lang==='ko'?'한국어':'English')));
        for(const text of p.translation[lang].split('\n\n'))body.append(el('p','',text));grid.append(body);}
    }
    return grid;
  }
  // Standalone diagram renderer; geometry and bilingual stage descriptions are independent.
  const diagramPositions=new Map();
  function drawConstruction(canvas,model){
    const ctx=canvas.getContext?.('2d');if(!ctx)return false;
    const W=440,H=360,scale=2;canvas.width=W*scale;canvas.height=H*scale;
    ctx.setTransform(scale,0,0,scale,0,0);
    const dark=document.documentElement.dataset.theme==='dark';
    const color=dark?{bg:'#17262c',ink:'#f2f7f7',given:'#e5eff0',built:'#99d7de',extension:'#839ca4',circleA:'#e8b96d',circleB:'#93c3e9',result:'#76e5b6'}:{bg:'#f2f7f7',ink:'#173a43',given:'#263d49',built:'#146b7c',extension:'#526c75',circleA:'#97580b',circleB:'#315c9e',result:'#007850'};
    ctx.fillStyle=color.bg;ctx.fillRect(0,0,W,H);
    const [x0,y0,x1,y1]=model.bounds,k=Math.min((W-44)/(x1-x0),(H-40)/(y1-y0));
    const px=p=>({x:W/2+(p.x-(x0+x1)/2)*k,y:H/2-(p.y-(y0+y1)/2)*k});
    ctx.lineCap='round';ctx.lineJoin='round';
    for(const fill of model.fills||[]){const v=fill.vertices.map(px);ctx.beginPath();ctx.fillStyle=color[fill.style]+'26';ctx.moveTo(v[0].x,v[0].y);for(const p of v.slice(1))ctx.lineTo(p.x,p.y);ctx.lineTo(v[0].x,v[0].y);ctx.fill();}
    for(const c of model.circles){const p=px(c.center);ctx.beginPath();ctx.strokeStyle=color[c.style];ctx.lineWidth=1.6;ctx.setLineDash(c.style==='circleA'?[7,5]:[2,5]);ctx.arc(p.x,p.y,c.r*k,0,Math.PI*2);ctx.stroke();}
    for(const line of model.lines){const a=px(line.a),b=px(line.b);ctx.beginPath();ctx.strokeStyle=color[line.style];ctx.lineWidth=line.style==='result'?4.3:line.style==='extension'?1.5:2.7;ctx.setLineDash(line.style==='extension'?[6,5]:[]);ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();}
    ctx.setLineDash([]);
    for(const arc of model.arcs||[]){const a=px(arc.a),v=px(arc.v),b=px(arc.b),start=Math.atan2(a.y-v.y,a.x-v.x),end=Math.atan2(b.y-v.y,b.x-v.x),delta=(end-start+3*Math.PI)%(2*Math.PI)-Math.PI;ctx.beginPath();ctx.strokeStyle=color[arc.style];ctx.lineWidth=2.4;ctx.arc(v.x,v.y,arc.r,start,start+delta,delta<0);ctx.stroke();}
    for(const p of Object.values(model.points)){const v=px(p);ctx.fillStyle=color.ink;ctx.beginPath();ctx.arc(v.x,v.y,3.0,0,Math.PI*2);ctx.fill();}
    ctx.font='700 17px system-ui,sans-serif';ctx.textBaseline='middle';ctx.lineWidth=4;ctx.strokeStyle=color.bg;ctx.fillStyle=color.ink;
    for(const label of model.labels){const p=px(label.p),x=p.x+label.dx,y=p.y+label.dy;ctx.strokeText(label.name,x,y);ctx.fillText(label.name,x,y);}
    return true;
  }
  function classicConstruction(p){
    const api=window.MOA_CONSTRUCTIONS;
    if(!api?.catalog[p.id])return null;
    const model=api.catalog[p.id],state=diagramPositions.get(p.id)||{step:0,length:api.initial};
    diagramPositions.set(p.id,state);const isAngle=api.control(p.id)==='angle';
    const section=el('section','construction-panel');section.dataset.diagram=p.id;
    const heading=el('h3','classic-part-title construction-heading',T().constructionTitle),sub=el('p','setting-hint construction-notice',T().constructionNotice);
    const canvas=el('canvas','construction-canvas');canvas.setAttribute('role','img');canvas.id='diagram-'+p.id;canvas.width=880;canvas.height=720;
    const text=el('div','construction-description'),status=el('p','construction-status');status.setAttribute('role','status');status.setAttribute('aria-live','polite');
    const explanation=el('p','construction-explanation'),refs=el('p','construction-refs'),measure=el('p','construction-measure'),fallback=el('p','setting-hint',T().constructionFallback);
    text.append(explanation,refs,measure,fallback);
    const control=el('div','construction-control'),prev=btn('← '+T().constructionPrev,'secondary',()=>change(-1)),next=btn(T().constructionNext+' →','primary',()=>change(1)),reset=btn(T().constructionReset,'secondary',()=>{state.step=0;state.length=api.initial;update();});
    prev.id='diagram-prev-'+p.id;next.id='diagram-next-'+p.id;reset.id='diagram-reset-'+p.id;
    const rangeBox=el('div','construction-range'),label=el('label','',isAngle?T().constructionAngle:T().constructionLength),range=el('input'),value=el('output','construction-value');
    range.id='diagram-length-'+p.id;label.htmlFor=range.id;range.type='range';range.min=String(api.min);range.max=String(api.max);range.step='5';range.value=String(state.length);value.setAttribute('for',range.id);
    range.addEventListener('input',()=>{state.length=Number(range.value);update();});
    const change=d=>{state.step=Math.max(0,Math.min(model.length-1,state.step+d));update();};
    const update=()=>{
      const g=api.geometry(p.id,state.step,state.length),desc=g.description;state.step=g.index;state.length=Math.round(g.length*100);
      status.textContent=T().constructionStep(g.index+1,g.steps)+' · '+desc.title[prefs.lang];
      explanation.textContent=desc.text[prefs.lang];
      refs.textContent=T().constructionRefs+': '+desc.refs.join(' · ');
      const numeric=g.measure.map(([n,v,unit=''])=>n+' = '+v.toFixed(2)+unit),measurement=g.measurement==='angle'?T().constructionNumericalAngle:g.measurement==='mixed'?T().constructionNumericalMixed:T().constructionNumerical;
      measure.hidden=!numeric.length;measure.textContent=numeric.length?measurement+': '+numeric.join(' · '):'';
      range.value=String(state.length);value.textContent=isAngle?state.length+'°':g.length.toFixed(2);
      range.setAttribute('aria-valuetext',isAngle?state.length+' '+T().constructionDegrees:g.length.toFixed(2)+' '+T().constructionUnits);
      canvas.setAttribute('aria-label',desc.title[prefs.lang]+'. '+desc.text[prefs.lang]);
      try{fallback.hidden=drawConstruction(canvas,g);}catch{fallback.hidden=false;}canvas.hidden=!fallback.hidden;
      prev.disabled=g.index===0;next.disabled=g.index===g.steps-1;
    };
    control.append(prev,next,reset);rangeBox.append(label,range,value);section.append(heading,sub,status,control,rangeBox,canvas,text);canvas.redrawDiagram=update;update();
    return section;
  }

  function classicPassage(w,p){
    const section=el('article','guide-section classic-passage');section.dataset.passage=p.id;
    section.append(el('span','guide-kind',classicRef(p)),el('h2','classic-title',p.title[prefs.lang]));
    if(p.proof) section.append(el('h3','classic-part-title',T().classicStatement));
    section.append(classicTextGrid(w,p));
    if(p.proof){
      const diagram=classicConstruction(p);if(diagram)section.append(diagram);
      const proof=el('section','classic-proof');proof.append(el('h3','classic-part-title',T().classicProof),classicTextGrid(w,p.proof));section.append(proof);
      section.append(el('p','setting-hint',T().classicDiagramNotice));
    }
    const note=el('details','classic-note');note.append(el('summary','',T().classicNote),el('p','',p.note[prefs.lang]));section.append(note);
    const cite=el('div','guide-citations');cite.append(el('span','',T().guideSource+': '+p.reference));const a=classicExternal(T().classicSource,p.source);if(a)cite.append(a);section.append(cite);
    return section;
  }
  function renderClassicWork(id){
    const w=classicById.get(id);if(!w){renderClassics();return;}
    if(classicPrefs.last?.work!==id){classicBook=w.books[0].number;classicItem='all';classicKind='all';classicQuery='';saveClassicPosition(w);}
    const root=el('article','guide-reader classic-reader');root.append(link('← '+T().classics.title,'#classics','back'));
    const head=el('div','guide-reader-header');head.append(el('span','guide-status',T().classicAvailable),el('h1','',w.title[prefs.lang]),el('p','guide-subtitle',w.scope[prefs.lang]));root.append(head);
    const notice=el('div','status-panel guide-review');notice.append(el('strong','',T().classicDraft),el('p','',T().classicReview));root.append(notice);
    const info=el('details','box classic-edition');info.append(el('summary','',T().classicEdition),el('p','',w.edition),el('p','',w.sourceProvider),el('p','',T().classicLicenseNote));
    for(const [label,url] of [[T().classicSource,w.passages[0].source],['Perseus Digital Library',w.sourceHome],['XML · PerseusDL',w.sourceRepo],[w.sourceLicense,w.sourceLicenseUrl]]){const a=classicExternal(label,url);if(a)info.append(a);}
    root.append(info,el('p','setting-hint',T().classicEditorial));
    const toolbar=el('div','guide-reader-toolbar');const g=el('div','guide-mode');g.setAttribute('role','group');g.setAttribute('aria-label',T().guideMode);
    const mode=classicMode();
    for(const [value,label] of [['original',T().classicGreek],['ko',T().guideKo],['en',T().guideEn],['both',T().classicCompare]]){
      const b=btn(label,'secondary',()=>{classicPrefs.mode=value;const ok=persistClassic();render();$('classic-mode-'+value)?.focus();if(!ok)announce(T().storeFail);});
      b.id='classic-mode-'+value;b.setAttribute('aria-pressed',String(mode===value));g.append(b);
    }
    toolbar.append(g);root.append(toolbar);
    if(mode==='both'){
      const row=el('div','classic-compare-settings');const label=el('label','',T().classicCompareLanguage);label.htmlFor='classic-compare-lang';
      const select=el('select');select.id='classic-compare-lang';for(const v of ['ko','en']){const opt=el('option','',v==='ko'?T().guideKo:T().guideEn);opt.value=v;opt.selected=prefs.translation===v;select.append(opt);}
      select.addEventListener('change',()=>{if(allowed.translation.includes(select.value)){prefs.translation=select.value;const ok=persist();render();$('classic-compare-lang')?.focus();if(!ok)announce(T().storeFail);}});
      row.append(label,select);root.append(row);
    }
    const controls=el('div','section-heading');const filter=el('select');filter.id='classic-kind';filter.setAttribute('aria-label',T().classicFilter);
    for(const [v,t] of classicKinds()){const o=el('option','',t);o.value=v;o.selected=v===classicKind;filter.append(o);}
    filter.addEventListener('change',()=>{classicKind=filter.value;classicItem='all';saveClassicPosition(w);filterClassic(w);});
    const search=el('div','search'),input=el('input'),lab=el('label','',T().classicSearch);lab.htmlFor='classic-search';input.id='classic-search';input.type='search';input.placeholder=T().classicSearch;input.autocomplete='off';input.value=classicQuery;
    input.addEventListener('input',()=>{classicQuery=input.value;classicItem='all';saveClassicPosition(w);filterClassic(w);});
    search.append(lab,input,btn(T().clear,'',()=>{classicQuery='';input.value='';classicItem='all';saveClassicPosition(w);filterClassic(w);input.focus();}));controls.append(filter,search);root.append(controls);
    const nav=el('div','classic-navigation');
    const bookLabel=el('label','',T().classicBook),book=el('select');book.id='classic-book';bookLabel.htmlFor=book.id;
    for(const b of w.books){const o=el('option','',b.title[prefs.lang]);o.value=String(b.number);o.selected=b.number===classicBook;book.append(o);}
    book.disabled=w.books.length===1;book.value=String(classicBook);
    book.addEventListener('change',()=>{const selected=w.books.find(b=>String(b.number)===book.value);if(selected){classicBook=selected.number;classicItem='all';saveClassicPosition(w);filterClassic(w);}});
    const jumpLabel=el('label','',T().classicJump),jump=el('select');jump.id='classic-item';jumpLabel.htmlFor=jump.id;
    jump.addEventListener('change',()=>{classicItem=jump.value;saveClassicPosition(w);filterClassic(w);});
    const move=el('div','classic-pager'),prev=el('button','secondary','← '+T().classicPrev),next=el('button','secondary',T().classicNext+' →');
    prev.id='classic-prev';next.id='classic-next';prev.type=next.type='button';
    move.append(prev,next);nav.append(bookLabel,book,jumpLabel,jump,move);root.append(nav);

    const count=el('p','count','');count.id='classic-result-count';count.setAttribute('role','status');const body=el('div');body.id='classic-passages';root.append(count,body);
    root.append(link(T().classicRelated,'#guide-proof','guide-related-link'),link(T().classics.title,'#classics','secondary button-link classic-continue'));screen.append(root);filterClassic(w);
  }

  function render(){
    const r=route();screen.replaceChildren();
    document.querySelectorAll('[data-route]').forEach(a=>{if(a.dataset.route===r||(a.dataset.route==='guide'&&r.startsWith('guide-')))a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});
    if(r==='settings')renderSettings();else if(r==='guide')renderGuide();else if(r.startsWith('guide-'))renderGuideChapter(r.slice(6));else if(r==='classics')renderClassics();else if(r.startsWith('classic-'))renderClassicWork(r.slice(8));else if(areas.includes(r))renderDetail(r);else renderHome();
    refreshOfflineUI();
  }
  async function installApp(){
    const help=$('install-help');
    if(location.protocol==='file:'||window.MOA_PREVIEW===true){help.textContent=T().installFile;announce(T().installFile);return;}
    if(!promptEvent){help.textContent=T().installManual;announce(T().installManual);return;}
    const event=promptEvent;promptEvent=null;
    try{
      announce(T().installPrompt);await event.prompt();const choice=await event.userChoice;
      const text=choice.outcome==='accepted'?T().installAccepted:T().installDismissed;
      if($('install-help'))$('install-help').textContent=text;announce(text);
    }catch{if($('install-help'))$('install-help').textContent=T().installManual;announce(T().installManual);}
  }
  window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();promptEvent=e;});
  window.addEventListener('appinstalled',()=>{promptEvent=null;render();announce(T().installDone);});
  window.addEventListener('hashchange',()=>{render();$('main-content').focus();window.scrollTo(0,0);});
  window.addEventListener('online',()=>{updateStatus();if(offlineSupported())verifyCache('CHECK_CACHE',false);});window.addEventListener('offline',updateStatus);
  function refreshOfflineUI(){
    const banner=$('update-banner');
    const waiting=!!(registration?.waiting && navigator.serviceWorker?.controller);
    if(banner){
      if(waiting){
        banner.hidden=false;
        const apply=btn(T().applyUpdate,'primary',applyWaitingUpdate);apply.id='apply-update';apply.disabled=activating;
        banner.replaceChildren(el('p','',activating?T().updateApplying:T().updateAvailable),apply);
      }else{banner.hidden=true;banner.replaceChildren();}
    }
    const supported=offlineSupported();
    if($('offline-state'))$('offline-state').textContent=!supported?(window.MOA_PREVIEW===true||location.protocol==='file:'?T().previewCache:T().offlineUnavailable):(updateMessage?T()[updateMessage]:T()[offlineState]);
    if($('check-update'))$('check-update').disabled=!supported||!registration||activating;
    if($('check-cache'))$('check-cache').disabled=!supported||!navigator.serviceWorker?.controller||cacheBusy||activating;
    if($('repair-cache'))$('repair-cache').disabled=!supported||!navigator.serviceWorker?.controller||cacheBusy||activating||!navigator.onLine;
  }
  function watchInstaller(){
    const worker=registration?.installing;if(!worker||worker===watched)return;watched=worker;
    worker.addEventListener('statechange',()=>{
      if(worker.state==='installed'){
        updateMessage=navigator.serviceWorker.controller?'updateAvailable':'';
      }else if(worker.state==='redundant'){
        updateMessage='updateFailed';if(!navigator.serviceWorker.controller)offlineState='offlineUnavailable';
      }
      updateStatus();
    });
  }
  async function checkForUpdate(){
    if(!registration||!offlineSupported()||activating)return;
    if(registration.waiting){updateMessage='updateAvailable';refreshOfflineUI();return;}
    updateMessage='updateChecking';refreshOfflineUI();
    try{
      await registration.update();watchInstaller();
      updateMessage=registration.waiting?'updateAvailable':registration.installing?'updateChecking':'updateCurrent';
    }catch{updateMessage='updateFailed';}
    refreshOfflineUI();
  }
  function workerRequest(worker,type){
    return new Promise((resolve,reject)=>{
      const channel=new MessageChannel();
      const timeout=setTimeout(()=>{channel.port1.close();reject(new Error('Worker did not respond'));},type==='REPAIR_CACHE'?20000:5000);
      channel.port1.onmessage=event=>{clearTimeout(timeout);channel.port1.close();resolve(event.data);};
      try{worker.postMessage({type},[channel.port2]);}catch(error){clearTimeout(timeout);channel.port1.close();reject(error);}
    });
  }
  async function verifyCache(type,manual){
    if(!offlineSupported()||cacheBusy)return;
    const worker=navigator.serviceWorker.controller;
    if(!worker){offlineState='offlinePending';updateStatus();return;}
    const token=++cacheOp;cacheBusy=true;
    if(manual)updateMessage='cacheChecking';refreshOfflineUI();
    try{
      const data=await workerRequest(worker,type);
      if(token!==cacheOp||worker!==navigator.serviceWorker.controller)return;
      if(data?.type!=='CACHE_STATUS'||data.build!==BUILD){
        offlineState='versionMismatch';if(manual)updateMessage='versionMismatch';
      }else{
        offlineState=data.complete===true?'offlineReady':'offlineIncomplete';
        if(manual)updateMessage=data.complete===true?'cacheRepaired':'cacheFailed';
      }
    }catch{
      if(token!==cacheOp||worker!==navigator.serviceWorker.controller)return;
      offlineState='offlineIncomplete';if(manual)updateMessage='cacheFailed';
    }finally{
      if(token===cacheOp){cacheBusy=false;updateStatus();}
    }
  }
  function applyWaitingUpdate(){
    if(!registration?.waiting||activating)return;
    activating=true;updateMessage='updateApplying';refreshOfflineUI();
    try{
      registration.waiting.postMessage({type:'ACTIVATE'});
      setTimeout(()=>{if(activating){activating=false;updateMessage='updateManual';refreshOfflineUI();}},15000);
    }catch{activating=false;updateMessage='updateManual';refreshOfflineUI();}
  }
  async function initOffline(){
    if(!offlineSupported()){offlineState='offlineUnavailable';updateStatus();return;}
    const sw=navigator.serviceWorker;hadController=!!sw.controller;
    sw.addEventListener('controllerchange',()=>{
      const wasControlled=hadController;hadController=!!sw.controller;
      if(wasControlled&&hadController){location.reload();return;}
      ++cacheOp;cacheBusy=false;offlineState='offlinePending';updateStatus();
      if(hadController)verifyCache('CHECK_CACHE',false);
    });
    try{
      registration=await sw.register('./sw.js');
      registration.addEventListener('updatefound',watchInstaller);
      watchInstaller();
      if(registration.waiting&&sw.controller)updateMessage='updateAvailable';
      updateStatus();
      if(sw.controller&&!cacheBusy)verifyCache('CHECK_CACHE',false);
    }catch{
      offlineState='offlineUnavailable';updateStatus();
    }
  }
  applyLanguage();render();if(!storageOK)announce(T().storeFail);initOffline();
})();
