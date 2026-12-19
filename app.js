'use strict';
const el = document.querySelector('#content');
const {brand,units} = window.STUDY_DATA;
const numbers = new Intl.NumberFormat('ar-EG');
const number = n => numbers.format(n);
const gradeName = {4:'الرابع',5:'الخامس',6:'السادس'};
const unitName = {1:'الأولى',2:'الثانية',3:'الثالثة'};
const tracks = [
  {id:'sa-primary',title:'علوم ابتدائي سعودي',detail:'الرابع والخامس والسادس، الفصل الدراسي الأول.',icon:'flask',ready:true},
  {id:'sa-middle',title:'علوم متوسط سعودي',detail:'الصفوف الأول والثاني والثالث المتوسط.',icon:'atom'},
  {id:'eg-science',title:'علوم المنهج المصري',detail:'المرحلتان الابتدائية والإعدادية.',icon:'book'},
  {id:'aptitude',title:'تأسيس القدرات',detail:'تدريبات تمهيدية في القسمين الكمي واللفظي.',icon:'spark'}
];
const icons = {
  flask:'<path d="M9 3h6m-5 0v6l-5 8a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-8V3M8 14h8"/>',
  atom:'<ellipse cx="12" cy="12" rx="10" ry="4"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)"/><circle cx="12" cy="12" r="1"/>',
  book:'<path d="M12 5v16M4 4h4l4 1 4-1h4v16h-4l-4 1-4-1H4z"/>',
  spark:'<path d="M12 2l2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5z"/>',
  left:'<path d="M20 12H4m7-7-7 7 7 7"/>',
  download:'<path d="M12 3v12m-5-5 5 5 5-5M5 16v5h14v-5"/>',
  quiz:'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="m8 12 2 2 5-5"/>',
};
const icon = n => `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${icons[n]}</svg>`;
const safe = s => String(s).replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const title = t => { document.title = t ? `${t} | ${brand}` : brand; };
const counter = unit => `${number(unit.quiz.length)} ${unit.quiz.length===8 ? 'أسئلة' : 'سؤالًا'} للاختيار من متعدد`;
const button = (label,href,{style='',img=null,download=false}={}) => `<a class="btn ${style}" href="${href}"${download ? ' download':''}>${img ? icon(img):''}${label}</a>`;
const pdfButton = unit => button('تحميل المراجعة PDF',unit.pdf,{style:'light',img:'download',download:true});
const quizButton = unit => button('ابدأ الاختبار',`#quiz/${unit.id}`,{img:'quiz'});
const sectionsLink = '<a href="#sections">الأقسام</a>';
const saLink = '<a href="#sa-primary">علوم ابتدائي سعودي</a>';
const gradeLink = unit => `<a href="#sa-primary/${unit.grade}">الصف ${gradeName[unit.grade]}</a>`;
const unitLink = unit => `<a href="#unit/${unit.id}">${safe(unit.title)}</a>`;
const trail = (...p) => `<nav aria-label="مسار التنقل" class="breadcrumb"><a href="#home">الرئيسية</a>${p.map(x=>`<span aria-hidden="true">‹</span>${x}`).join('')}</nav>`;
const heading = (t,sub,label) => `<header class="view-header">${label?`<div class="eyebrow">${label}</div>`:''}<h1 tabindex="-1" data-focus>${t}</h1><p>${sub}</p></header>`;
const unitCaption = unit => `الوحدة ${unitName[unit.unit]} · الصف ${gradeName[unit.grade]}`;
const card = unit => `<article class="unit"><span class="eyebrow">الوحدة ${unitName[unit.unit]}</span><h3>${safe(unit.title)}</h3><p>مراجعة للطباعة، شرح مختصر، واختبار اختيار من متعدد (${number(unit.quiz.length)} سؤالًا).</p><div class="buttons">${button('افتح الوحدة',`#unit/${unit.id}`,{img:'left'})}</div></article>`;
function home(){
  title();
  el.innerHTML = `<section class="hero" aria-labelledby="intro"><div><div class="eyebrow"><span class="bead"></span>علوم وتأسيس قدرات</div><h1 id="intro" tabindex="-1" data-focus>افهم الدرس،<span>واختبر نفسك.</span></h1><p>مراجعات قابلة للتحميل، شرح مبسّط واختبارات تفاعلية. ابدأ بمراجعات العلوم للصفوف الرابع والخامس والسادس في المنهج السعودي.</p>${button('ابدأ بالمراجعات','#sa-primary',{style:'lime',img:'left'})}</div><img class="hero-art" src="orbit.svg" width="440" height="330" alt=""></section>
  <section id="sections" class="content-section" aria-labelledby="sections-title"><div class="section-head"><div class="eyebrow">مسارات التعلّم</div><h2 id="sections-title" tabindex="-1">اختر القسم</h2><p>اختر المنهج والمرحلة للوصول إلى الشرح والمراجعة والتدريب.</p></div><div class="feature-grid">${tracks.map(t=>`<a class="feature ${t.ready?'ready':''}" href="#${t.id}"><div class="feature-head"><span class="tile-icon">${icon(t.icon)}</span><span class="pill ${t.ready?'active':''}">${t.ready?'متاح الآن':'قريبًا'}</span></div><h3>${t.title}</h3><p>${t.detail}</p><span class="more">${t.ready?'تصفّح الوحدات':'عرض القسم'}${icon('left')}</span></a>`).join('')}</div></section>`;
}
function primary(g){
  const grade=gradeName[g] ? Number(g) : 4;
  title('علوم ابتدائي سعودي');
  el.innerHTML=trail(sectionsLink, '<span>علوم ابتدائي سعودي</span>')+heading('علوم ابتدائي سعودي','مراجعات للطباعة، شرح مختصر، واختبارات تفاعلية.','الفصل الدراسي الأول · ١٤٤٨ هـ')+
    `<nav class="tabs" aria-label="اختر الصف">${Object.entries(gradeName).map(([k,v])=>`<a ${Number(k)===grade?'aria-current="true"':''} href="#sa-primary/${k}">الصف ${v}</a>`).join('')}</nav><section aria-labelledby="grade-title" class="grade-list"><div class="section-head" style="margin:0"><h2 id="grade-title">وحدات الصف ${gradeName[grade]}</h2><p>اختر واحدة من الوحدات الثلاث.</p></div><div class="unit-grid">${units.filter(u=>u.grade===grade).map(card).join('')}</div></section>`;
}
function placeholder(t){
  title(t.title);
  el.innerHTML=trail(sectionsLink,`<span>${t.title}</span>`)+heading(t.title,t.detail,'قريبًا')+
    `<div class="unit-grid">${[['مراجعات','ستجد هنا ملفات المراجعة عند إضافتها.'],['اختبارات','ستجد هنا تدريبات تفاعلية عند إضافتها.'],['شرح','ستجد هنا الشرح عند إضافته.']].map(([n,d])=>`<section class="placeholder"><h3>${n}</h3><p>${d}</p></section>`).join('')}</div>`;
}
function unitPage(unit){
  title(unit.title);
  el.innerHTML=trail(saLink,gradeLink(unit),`<span>${safe(unit.title)}</span>`)+heading(safe(unit.title),`الفصل الدراسي الأول · ${counter(unit)}`,unitCaption(unit))+
    `<div class="buttons unit-actions">${pdfButton(unit)}${quizButton(unit)}</div><section aria-labelledby="lesson-title"><div class="section-head"><div class="eyebrow">شرح الوحدة</div><h2 id="lesson-title">أفكار أساسية</h2><p>ملخص سريع قبل الاختبار. للمراجعة الكاملة، حمّل ملف الوحدة.</p></div><div class="summary-grid">${unit.summary.map(([h,p])=>`<article class="summary"><h3>${safe(h)}</h3><p>${safe(p)}</p></article>`).join('')}</div></section>`;
}
let attempt;
function quiz(unit,reset=false,focus=false){
  if(reset || !attempt || attempt.id!==unit.id) attempt={id:unit.id, pos:0, picks:Array(unit.quiz.length).fill(null), done:false};
  const {pos,picks,done}=attempt;
  title(`اختبار ${unit.title}`);
  el.innerHTML=`<div class="quiz-shell">${trail(saLink,unitLink(unit),'<span>اختبار</span>')}${heading(`اختبار: ${safe(unit.title)}`,`${counter(unit)} · لا تُحفظ النتيجة بعد مغادرة الاختبار.`,unitCaption(unit))}<section class="quiz-panel" id="panel"></section></div>`;
  const panel=document.querySelector('#panel');
  if(done){
    const correct=unit.quiz.filter((q,i)=>q.answer===picks[i]).length;
    panel.innerHTML=`<div class="score"><div class="eyebrow">نتيجة الاختبار</div><h2 tabindex="-1" id="score-title" aria-live="polite">${number(correct)} من ${number(unit.quiz.length)}</h2><p>افتح أي سؤال لمراجعة إجابتك والإجابة الصحيحة.</p></div>
      <div class="buttons"><button type="button" class="btn" id="restart">أعد الاختبار</button>${button('العودة للوحدة',`#unit/${unit.id}`,{style:'light'})}</div>
      <ol class="review-list">${unit.quiz.map((q,i)=>`<li><details><summary><span class="${q.answer===picks[i]?'good':'bad'}">${q.answer===picks[i]?'صحيح':'خطأ'}</span> ${safe(q.q)}</summary><p>إجابتك: ${safe(q.options[picks[i]])}</p><p>الإجابة الصحيحة: ${safe(q.options[q.answer])}</p></details></li>`).join('')}</ol>`;
    panel.querySelector('#restart').addEventListener('click',()=>quiz(unit,true,true));
    panel.querySelector('#score-title').focus();
    return;
  }
  const q=unit.quiz[pos];
  panel.innerHTML=`<div class="quiz-meta"><span>السؤال ${number(pos+1)} من ${number(unit.quiz.length)}</span></div><progress class="progress" max="${unit.quiz.length}" value="${pos+1}" aria-label="التقدم في الاختبار"></progress>
    <form id="question-form"><h2 class="question" id="question-title" tabindex="-1">${safe(q.q)}</h2><div class="choices" role="radiogroup" aria-labelledby="question-title">${q.options.map((a,j)=>`<label class="choice"><input type="radio" name="pick" value="${j}"${picks[pos]===j?' checked':''}><span class="answer-label"><span class="letter" aria-hidden="true">${'أبجد'[j]}</span>${safe(a)}</span></label>`).join('')}</div>
    <div class="quiz-actions"><button type="button" id="prev" class="btn light" ${pos===0?'disabled':''}>السابق</button><button type="submit" class="btn" id="next" ${picks[pos]===null?'disabled':''}>${pos===unit.quiz.length-1?'عرض النتيجة':'السؤال التالي'}</button></div></form>`;
  panel.querySelector('form').addEventListener('change',e=>{if(e.target.name==='pick'){picks[pos]=Number(e.target.value);panel.querySelector('#next').disabled=false;}});
  panel.querySelector('#prev').addEventListener('click',()=>{if(pos){attempt.pos--;quiz(unit,false,true);}});
  panel.querySelector('form').addEventListener('submit',e=>{e.preventDefault();if(picks[pos]===null)return;if(pos+1<unit.quiz.length){attempt.pos++;}else{attempt.done=true;}quiz(unit,false,true);});
  if(focus) panel.querySelector('#question-title').focus();
}
function route(){
  const [page,id]=location.hash.slice(1).split('/');
  if(page==='content'){el.focus();return;}
  if(page!=='quiz') attempt=undefined;
  const unit=units.find(u=>u.id===id);
  if(!page||page==='home'||page==='sections') home();
  else if(page==='sa-primary') primary(id);
  else if(page==='unit'&&unit) unitPage(unit);
  else if(page==='quiz'&&unit) quiz(unit,true);
  else if(tracks.some(t=>t.id===page)) placeholder(tracks.find(t=>t.id===page));
  else {title('الصفحة غير موجودة');el.innerHTML=trail()+heading('الصفحة غير موجودة','ارجع إلى الأقسام للعثور على المراجعات والاختبارات.')+button('عرض الأقسام','#sections');}
  if(page==='sections'){
    const target=document.querySelector('#sections-title');
    target.focus({preventScroll:true});
    document.querySelector('#sections').scrollIntoView();
  }else{
    window.scrollTo({top:0,behavior:'instant'});
    if(page) el.querySelector('[data-focus]')?.focus({preventScroll:true});
  }
}
document.querySelector('#skip-content').addEventListener('click',e=>{e.preventDefault();el.focus();});
document.querySelector('#brand-name').textContent=brand;
document.querySelector('#footer-brand').textContent=brand;
window.addEventListener('hashchange',route);
route();
