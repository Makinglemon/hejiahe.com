'use strict';
const root = document.querySelector('#site');
const modal = document.querySelector('#details');
const p = profile;
let lang = 0;
const initial = new URLSearchParams(location.search).get('lang');
let stored;
try { stored = localStorage.getItem('site-lang'); } catch {}
lang = (initial || stored || 'zh') === 'en' ? 1 : 0;
const L = (zh, en) => lang ? en : zh;
const tr = pair => pair[lang];
const date = job => job.id === 'gaoce' ? job.date + L(' – 至今',' – Present') : job.date;
const icons = {
   arrow:'<path d="M5 12h14m-6-6 6 6-6 6"/>',
   down:'<path d="M12 4v16m-7-7 7 7 7-7"/>',
   up:'<path d="M12 20V4m-7 7 7-7 7 7"/>',
   ne:'<path d="M5 19 19 5M6 5h13v13"/>',
   save:'<path d="M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5"/>',
   earth:'<circle cx="12" cy="12" r="9.5"/><ellipse cx="12" cy="12" rx="4.2" ry="9.5"/><path d="M3 12h18"/>',
   plus:'<path d="M5 12h14M12 5v14"/>',
   close:'<path d="m5 5 14 14M19 5 5 19"/>',
   pin:'<path d="M12 22S4 14 4 9a8 8 0 0 1 16 0c0 5-8 13-8 13Z"/><circle cx="12" cy="9" r="2.6"/>',
   copy:'<rect x="8" y="8" width="12" height="13" rx="2"/><path d="M16 5V3H4v14h1"/>',
   menu:'<path d="M2 8h20M2 16h20"/>',
   check:'<path d="M4 12l5 5 11-11"/>',
   search:'<circle cx="10.4" cy="10.4" r="7.5"/><path d="M16 16l6 6"/>',
   expand:'<path d="M3 9V3h6M15 3h6v6M21 15v6h-6M9 21H3v-6"/>'
};
const ic = (name,size=18) => `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${icons[name]}</svg>`;
const star = `<svg aria-hidden="true" width="26" height="26" viewBox="0 0 40 40" class="spark">${Array.from({length:6},(_,i)=>`<path stroke="currentColor" stroke-width="4.5" d="M20 0v40" transform="rotate(${30*i} 20 20)"/>`).join('')}</svg>`;
const logo=`<svg aria-hidden="true" class="monogram" width="54" height="35" viewBox="0 0 62 38"><path fill="currentColor" d="M6 1h18v24a12 12 0 0 1-24 0h8a4 4 0 0 0 8 0V9H6ZM27 1h8v14h10V1h8v36h-8V23H35v14h-8Z"/><circle cx="58.3" cy="33.3" r="3.6" fill="var(--accent)"/></svg>`;
const seal=`<svg viewBox="0 0 120 120" aria-hidden="true" class="seal">
  <defs><path id="ring" d="M60,60m-44,0a44,44 0 1,1 88,0a44,44 0 1,1 -88,0"/></defs>
  <circle cx="60" cy="60" r="60" fill="var(--accent)"/>
  <g class="orbit"><text fill="currentColor" font-size="10" font-weight="800" letter-spacing=".82"><textPath href="#ring" textLength="275">JOREN HE　•　BUSINESS DEVELOPMENT　•　</textPath></text></g>
  <g transform="rotate(-27 60 60)" fill="none" stroke="currentColor" stroke-width="1.85">
    <circle cx="60" cy="60" r="30"/><ellipse cx="60" cy="60" rx="15" ry="30"/><path d="M30 60h60M60 30v60M34 45Q60 54 86 45M34 75Q60 66 86 75"/>
  </g>
</svg>`;
const cvLink=()=>`<a class="pill border" href="./Joren-He-CV-${L('ZH','EN')}.pdf" download>${L('下载简历','Download CV')} ${ic('save')}</a>`;
const titles = () => ({
 home:L('关于我','About'), projects:L('项目精选','Projects'), experience:L('职业经历','Experience'), skills:L('教育与技能','Background'), contact:L('联系我','Contact')
});
const wordmarks=[
 '<b class="gc"><svg width="36" height="28" viewBox="0 0 42 32" fill="none" aria-hidden="true"><path fill="currentColor" d="M2 26 14 6h8L10 26zm10 0L24 6h8L20 26zm12 0L35 8l6 18H31l-1-4-2 4z"/></svg>GAOCE</b>',
 '<b class="mt">美团<span>Meituan</span></b>',
 '<b class="eb">ebay</b>',
 '<b class="zu">Zulution.ai</b>',
 '<b class="ye">YEEHAI<small>GLOBAL</small></b>'
];
function header(){
 const n=titles();
 return `<a class="skip" href="#home">${L('跳到正文','Skip to content')}</a>
 <header><div class="wrap bar">
  <a class="logo" aria-label="Joren He" href="#home">${logo}<span>Joren He</span></a>
  <nav id="nav">${['home','projects','experience','skills','contact'].map(id=>`<a href="#${id}" data-nav="${id}">${n[id]}</a>`).join('')}</nav>
  <div class="utility"><button type="button" class="language" data-act="lang" aria-label="${L('Switch to English','切换到中文')}">${ic('earth',18)} ${L('EN','中文')}</button>
  <a href="#contact" class="pill dark mini">${n.contact}${ic('ne',15)}</a>
  <button class="menu" aria-expanded="false" aria-controls="nav" aria-label="${L('导航','Navigation')}" data-act="menu">${ic('menu',22)}</button></div>
 </div></header>`;
}
function hero(){
 return `<section id="home" class="wrap">
 <div class="hero">
  <div class="intro">
   <div class="eyebrow">${star}${L('国际商务拓展经理','Business Development Manager')}</div>
   <h1>${L('<span>何嘉禾<i></i></span><em lang="en">Joren He</em>','<span>Joren</span><em>He<i></i></em>')}</h1>
   <p class="bio">${tr(p.bio)}</p>
   <div class="actions"><a href="#projects" class="pill dark">${L('查看项目','Explore work')} ${ic('down')}</a>${cvLink()}</div>
  </div>
  <figure>
   <div class="picture">
     <img src="./assets/kanas.jpg" alt="${L('何嘉禾在新疆喀纳斯','Joren He in Kanas, Xinjiang')}" width="1400" height="1050" fetchpriority="high">
     <div class="photoTag">${ic('pin',16)} ${L('新疆 · 喀纳斯','Kanas, Xinjiang')}</div>
     <button class="expand" data-act="photo" aria-label="${L('放大照片','Enlarge photo')}">${ic('expand',17)}</button>
   </div>${seal}
  </figure>
 </div>
 <div class="brands"><div class="brandsLabel">${L('任职与实习','Work history')}${ic('arrow',16)}</div>
 ${p.jobs.map((job,i)=>`<a href="#${job.id}" aria-label="${tr(job.org)} · ${tr(job.role)}">${wordmarks[i]}</a>`).join('')}</div>
 </section>`;
}
function secTitle(i,id,english){
 return `<div class="title"><span class="index">0${i}</span><h2>${titles()[id]}</h2>${lang?'':`<em>${english}</em>`}</div>`;
}
function projects(){
 return `<section id="projects" class="wrap chapter">
 ${secTitle(1,'projects','Selected work')}
 <div class="works">${p.studies.map((item,i)=>`<button type="button" class="case" data-act="case" data-id="${i}" aria-haspopup="dialog">
  <span class="art ${item.artwork}"><img src="./assets/${item.artwork}.svg" loading="lazy" width="480" height="360" alt=""><small>0${i+1} / 03</small><span class="openIcon">${ic('ne',20)}</span></span>
  <span class="meta">${item.name}<span></span>${tr(item.tag)}</span>
  <strong>${tr(item.title)}</strong>
 </button>`).join('')}</div></section>`;
}
function careerHistory(){
 return `<section id="experience" class="wrap chapter">
 <div class="sectionhead">${secTitle(2,'experience','Experience')}
 <button class="textLink" data-act="match" aria-haspopup="dialog">${ic('search',17)} ${L('按岗位查找相关经历','Match a job description')}${ic('ne',15)}</button></div>
 <div class="jobs">
 ${p.jobs.map((job,i)=>`<details id="${job.id}" ${!i?'open':''}>
 <summary><span class="dates">${date(job)}</span><h3>${tr(job.org)}</h3><span class="jobtitle">${tr(job.role)}${i?`<small>${L('实习','Internship')}</small>`:''}</span><span class="more">${ic('plus',21)}</span></summary>
 <div class="jobbody">
 <p>${tr(job.intro)}</p>
 <ul>${job.points.map(pt=>`<li><b>${pt[lang]}</b>${pt[lang+2]}</li>`).join('')}</ul>
 ${p.studies.map((s,k)=>s.job===i?`<button class="textLink" data-act="case" data-id="${k}">${s.name} · ${L('查看案例','View case')} ${ic('ne',14)}</button>`:'').join('')}
 </div></details>`).join('')}</div></section>`;
}
function background(){
 return `<section id="skills" class="wrap chapter">
 ${secTitle(3,'skills','Background')}
 <div class="background">
 <div class="education">
 <div class="dates">2022.09 – 2026.06</div>
 <h3>${tr(p.school)}</h3><p>${tr(p.degree)}</p>
 <div class="grades"><span>85<small> / 100</small></span><span>${L('前 30%','Top 30%')}</span></div>
 <p class="course">${tr(p.courses)}</p>
 <h4>${L('行业写作','Industry writing')}</h4>
 <p>${tr(p.article)}</p>
 <h4>${L('我的工作方式','How I work')}</h4>
 <p>${tr(p.perspective)}</p>
 </div>
 <div class="skillList">${p.skills.map(a=>`<div><h4>${a[lang]}</h4><p>${a[lang+2]||a[2]}</p></div>`).join('')}</div></div>
 </section>`;
}
function footer(){
 return `<footer id="contact"><div class="wrap">
 <div class="contactLead">${star}${L('联系我','Get in touch')}</div>
 <h2>${L('聊聊合作','Let’s talk')}<i></i></h2>
 <div class="contactrow"><a class="email" href="mailto:${p.email}">${p.email} ${ic('ne',26)}</a>
 <button data-act="copy" data-copy="${p.email}" aria-label="${L('复制邮箱','Copy email')}" class="copy">${ic('copy',18)}</button>
 ${cvLink()}</div>
 <div class="methods"><a href="tel:+86${p.phone}">+86 155 7491 5376</a>
 <button data-act="copy" data-copy="${p.phone}">${L('复制微信号','Copy WeChat ID')} ${ic('copy',15)}</button></div>
 <div class="footline"><span>© 2026 ${tr(p.name)}</span><a href="#home">${L('返回顶部','Back to top')} ${ic('up',16)}</a></div>
 </div></footer>`;
}
function render(){
 document.documentElement.lang=L('zh-CN','en');
 document.title=L('何嘉禾 Joren He · 国际商务拓展','Joren He · International Business Development');
 document.querySelector('meta[name=description]').content=tr(p.bio);
 root.innerHTML=header()+'<main>'+hero()+projects()+careerHistory()+background()+'</main>'+footer();
 setActive();
}
function showDialog(html,cls){
 modal.className=cls;
 modal.innerHTML=`<button class="close" data-act="close" aria-label="${L('关闭','Close')}">${ic('close',21)}</button>`+html;
 modal.showModal();
 document.body.classList.add('locked');
 modal.scrollTop=0;
}
function openCase(i){
 const s=p.studies[i];
 showDialog(`<div class="art ${s.artwork}"><img alt="" src="./assets/${s.artwork}.svg"></div>
 <div class="caseText"><div class="meta">${s.name}<span></span>${tr(s.tag)}</div><h2 id="modal-title">${tr(s.title)}</h2>
 ${s.story.map((para,k)=>`<h3>${L(['背景','我的做法','结果'][k],['Context','My approach','Outcome'][k])}</h3><p>${tr(para)}</p>`).join('')}
 <button class="textLink" data-act="next" data-id="${(i+1)%p.studies.length}">${L('下一个案例','Next case')} ${ic('arrow')}</button></div>`,'caseDialog');
}
function setMenu(open){
 const btn=root.querySelector('.menu');
 btn.setAttribute('aria-expanded',String(open));
 btn.innerHTML=ic(open?'close':'menu',22);
 root.querySelector('header').classList.toggle('expanded',open);
}
function setActive(){
 const sections=['home','projects','experience','skills','contact'];
 const top=window.innerHeight*.28;
 const id=sections.filter(k=>document.getElementById(k).getBoundingClientRect().top<=top).pop()||'home';
 root.querySelectorAll('[data-nav]').forEach(a=>{
  if(a.dataset.nav===id)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');
 });
}
function changeLanguage(){
 const all=[...document.querySelectorAll('main section, .jobs details,footer')];
 const anchor=all.filter(el=>el.getBoundingClientRect().top<=125).pop()||all[0];
 const y=anchor.getBoundingClientRect().top;
 const opened=Array.from(document.querySelectorAll('details[open]'),d=>d.id);
 lang=1-lang;
 try { localStorage.setItem('site-lang',L('zh','en')); }catch{}
 const url=new URL(location.href);
 url.searchParams.set('lang',L('zh','en'));
 try { history.replaceState(null,'',url.href); }catch{}
 render();
 document.querySelectorAll('details').forEach(d=>d.open=opened.includes(d.id));
 scrollBy({top:document.getElementById(anchor.id).getBoundingClientRect().top-y,behavior:'instant'});
 document.querySelector('.language').focus({preventScroll:true});
}
function jump(id){
 const el=document.getElementById(id); if(!el)return;
 if(el.tagName==='DETAILS')el.open=true;
 el.scrollIntoView({block:'start'});
}
let noticeTimer;
async function copy(text){
 const n=document.getElementById('notice');
 try{await navigator.clipboard.writeText(text);n.textContent=L('已复制','Copied');}
 catch{n.textContent=text;}
 n.classList.add('show');clearTimeout(noticeTimer);
 noticeTimer=setTimeout(()=>n.classList.remove('show'),2400);
}
document.addEventListener('click',e=>{
 const link=e.target.closest('a[href^="#"]');
 if(link){
  setMenu(false);
  const id=link.hash.slice(1);
  if(document.getElementById(id)?.tagName==='DETAILS'){
    e.preventDefault();jump(id);try{history.pushState(null,'',link.hash)}catch{}
  }
  return;
 }
 const target=e.target.closest('[data-act]');
 if(!target){
   if(!e.target.closest('header')&&root.querySelector('header.expanded'))setMenu(false);
   if(e.target===modal){const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close();}
   return;
 }
 const {act,id}=target.dataset;
 switch(act){
  case 'lang':changeLanguage();break;
  case 'menu':setMenu(target.getAttribute('aria-expanded')!=='true');break;
  case 'photo':showDialog(`<h2 class="sr" id="modal-title">${L('新疆喀纳斯','Kanas, Xinjiang')}</h2><img src="./assets/kanas.jpg" alt="Joren He">`,'photoDialog');break;
  case 'case':case 'next':openCase(Number(id));modal.querySelector('.close').focus({preventScroll:true});break;
  case 'match':openMatcher();break;
  case 'close':modal.close();break;
  case 'copy':copy(target.dataset.copy);break;
  case 'go':modal.close();requestAnimationFrame(()=>jump(id));break;
 }
});
modal.addEventListener('close',()=>document.body.classList.remove('locked'));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&root.querySelector('.expanded'))setMenu(false)});
addEventListener('hashchange',()=>jump(location.hash.slice(1)));
addEventListener('scroll',setActive,{passive:true});
render();
if(location.hash)requestAnimationFrame(()=>jump(location.hash.slice(1)));

// Keyword matching stays on the device. Results are evidence, not a fit score.
function openMatcher(){
 showDialog(`<h2 id="modal-title">${L('查找相关经历','Find relevant experience')}</h2><p>${L('输入岗位描述或关键词，查看对应经历。内容仅在此设备上处理。','Paste a job description or a few keywords. Matching runs only on this device.')}</p>
 <form><textarea maxlength="10000" required aria-label="${L('岗位描述','Job description')}" placeholder="${L('例如：供应商开发、工厂走访、交付协调','Try supplier development, factory visits or pricing')}"></textarea>
 <button class="pill dark" type="submit">${ic('search',17)} ${L('查找经历','Find experience')}</button></form>
 <div id="found" aria-live="polite"></div>`,'searchDialog');
 const input=modal.querySelector('textarea');
 input.focus();
 modal.querySelector('form').onsubmit=e=>{
  e.preventDefault();
  const text=input.value.trim().toLowerCase();
  const words=[
   ['商务拓展','Business development',/商务|大客户|客户开发|业务拓展|销售|b2b|\bbd\b|business development|account manag|client|partnership|sales/,[0,2]],
   ['商务谈判','Negotiation',/谈判|合同|报价|合作|negotiat|commercial|contracts?|terms/,[0,2]],
   ['生产与交付','Manufacturing & delivery',/土耳其|光伏|设备|制造|工厂|供应链|交付|排期|跨国|manufactur|factory|factories|delivery|supply chain|project manag|solar|türkiye|turkey|production|engineering/,[0]],
   ['英文沟通','English communication',/英语|英文|english|跨文化|cross.cultural/,[0]],
   ['家具供应商','Furniture suppliers',/电商|供应商|家具|家居|采购|家电|寻源|furniture|supplier|sourcing|vendor|e.?commerce|retail|merchandis|procurement/,[2]],
   ['选品定价','Pricing',/选品|促销|价格|折扣|品类|定价|pric(e|ing)|categor|promotion|assortment/,[2]],
   ['数据分析','Data analysis',/分析|数据|sql|analyt|analysis|data\b/,[1,2]],
   ['质量管理','Quality',/质量|质控|quality|标准|python|monitoring/,[1,3]],
   ['产品与评测','Product & evaluation',/产品|人工智能|模型|评测|\bai\b|\bllm|model|product development|product manag/,[3,1]],
   ['增长与营销','Growth & marketing',/营销|运营|市场推广|增长|内容|社媒|marketing|growth|content|ads|seo|sem|aso|social media/,[4,3]],
   ['海外业务','International business',/海外|出海|国际|跨境|overseas|international|cross.border|global market/,[0,2,4]]
  ];
  const results=p.jobs.map((job,i)=>{
   const tags=words.filter(w=>w[3].includes(i)&&w[2].test(text)).map(w=>w[lang]);
   if(job.org.some(name=>text.includes(name.toLowerCase())) || (i===0&&/tesla|kalyon|\bcw\b|高测/.test(text)) || (i===2&&/flexispot|乐歌|costway/.test(text)) || (i===3&&/museland/.test(text)) || (i===4&&/易海创腾|yeehai/.test(text)))tags.unshift(tr(job.role));
   return {job,tags};
  }).filter(x=>x.tags.length).sort((a,b)=>b.tags.length-a.tags.length);
  modal.querySelector('#found').innerHTML=results.map(x=>`<button data-act="go" data-id="${x.job.id}"><b>${tr(x.job.org)}</b><span>${x.tags.join(' · ')}</span>${ic('arrow')}</button>`).join('')||`<p>${L('没有找到相关关键词。试试“家具”“谈判”或“数据分析”。','No keywords matched. Try “furniture”, “negotiation” or “analytics”.')}</p>`;
 };
}
