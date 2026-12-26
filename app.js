{
const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
const spot=(i,n)=>(n<=1?0:i*100/(n-1))+'% 0';
const img=(file,i,n)=>'background-image:url(img/'+file+'.webp);background-position:'+spot(i,n);
const photoOf=(im,i)=>'img/w/'+im+'-'+i+'.webp', warm=src=>{new Image().src=src};

/* القائمة */
const menu=$('#menu'),nav=$('#nav');
const toggleMenu=open=>{nav.classList.toggle('open',open);menu.setAttribute('aria-expanded',String(open))};
menu.onclick=()=>toggleMenu(!nav.classList.contains('open'));
document.addEventListener('click',e=>{if(!menu.contains(e.target))toggleMenu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){toggleMenu(false);menu.focus()}});
let queued=false;
const updateNav=()=>{
 queued=false;let current=0;const navLinks=all('nav a');
 navLinks.forEach((a,i)=>{if($(a.hash).getBoundingClientRect().top<=150)current=i});
 const before=$('#contact').getBoundingClientRect().top>150;
 navLinks.forEach((a,i)=>{const on=current===i&&before;a.classList.toggle('active',on);if(on)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')});
};
addEventListener('scroll',()=>{if(!queued){queued=true;requestAnimationFrame(updateNav)}},{passive:true});

/* تصاميم الواجهة: كل شوي زاوية بتتبدّل لحالها، والتصميم الجديد بطلع من ورا إشارة # */
const designs=[['c01',12],['p13',1],['n00',2],['c02',2],['p04',0],['p14',0],['c00',0],['n03',1],['p12',1],['n03',6],['p02',0],['c00',2],['c03',8],['n04',0],['p12',2],['p00',2],['c04',1],['n00',4],['c03',1],['n03',3],['p14',1]];
const corners=all('.mosaic .work'),calm=matchMedia('(prefers-reduced-motion:reduce)');
let next=0,turn=0,held=false,seen=true;
const show=(i,still)=>{
 const el=new Image();el.alt='';el.src=photoOf(...designs[next++%designs.length]);
 const ready=still?Promise.resolve():el.decode();
 ready.then(()=>{
  const c=corners[i],old=c.lastElementChild;
  while(c.children.length>1)c.firstElementChild.remove();
  c.append(el);
  if(!old)return;
  if(calm.matches){old.remove();return}
  const from=i<2?100:-100,time={duration:800,easing:'cubic-bezier(.65,0,.2,1)',fill:'both'};
  el.animate([{transform:'translateY('+from+'%)'},{transform:'none'}],time);
  old.animate([{transform:'none'},{transform:'translateY('+-from+'%)'}],time).onfinish=()=>old.remove();
 }).catch(()=>{});
};
corners.forEach((c,i)=>show(i,true));
addEventListener('load',()=>warm(photoOf(...designs[next])));
new IntersectionObserver(e=>{seen=e[0].isIntersecting}).observe($('.mosaic'));
setInterval(()=>{
 if(held||!seen||document.hidden||calm.matches)return;
 show([0,1,3,2][turn++%4]);warm(photoOf(...designs[next%designs.length]));
},1800);
$('#shuffle').onclick=()=>corners.forEach((c,i)=>setTimeout(show,i*90,i));
const hold=$('#hold');
hold.onclick=()=>{
 held=!held;$('.mosaic').classList.toggle('held',held);
 hold.setAttribute('aria-label',held?'تشغيل حركة التصاميم':'إيقاف حركة التصاميم');
 hold.querySelector('path').setAttribute('d',held?'M4 2L21 12L4 22Z':'M4 3H10V21H4ZM14 3H20V21H14Z');
};

/* الشريط */
const skills=['استشارات تسويقية','إدارة الحملات','صناعة المحتوى','تصميم الهوية','تطوير المواقع','متاجر إلكترونية','تطوير الأعمال','إدارة الحسابات'];
const strip=skills.map(s=>'<span dir="rtl">'+s+'</span><svg viewBox="0 0 166 160" aria-hidden="true"><use href="#hash"/></svg>').join('');
const belt=$('.belt');belt.innerHTML='<div>'+strip+'</div><div aria-hidden="true">'+strip+'</div>';
const pause=$('#pause');
pause.onclick=()=>{
 const stopped=belt.style.animationPlayState==='paused';
 belt.style.animationPlayState=stopped?'':'paused';
 pause.setAttribute('aria-label',stopped?'إيقاف الشريط':'تشغيل الشريط');
 pause.querySelector('path').setAttribute('d',stopped?'M4 3H10V21H4ZM14 3H20V21H14Z':'M4 2L21 12L4 22Z');
};

/* المشاريع */
const cats=['الجمعيات والمؤسسات','التعليم','المهن والخدمات','البوتيكات','العيادات'];
const cards=$('#cards'),viewer=$('#viewer'),more=$('#more');
const colors=['#27c0da','#0b5468','#ff7a6b','#c9f1f8','#082e3b','#27c0da'];
/* بصمة هاشتاغ: إطار # حول الشعارات، وختم # فوق التصاميم */
const bar=(x,y,w,h)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="4"/>';
const bars=bar(14.5,-1,8,102)+bar(77.5,-1,8,102)+bar(-12,14.5,124,8)+bar(-12,77.5,124,8);
const frame='<svg viewBox="0 0 100 100" aria-hidden="true"><g fill="#b85a00" transform="translate(1.1 1.5)">'+bars+'</g><g fill="#ffb21f">'+bars+'</g><path d="M16.8 3v9M16.8 26v48M16.8 88v9M79.8 3v9M79.8 26v48M79.8 88v9M-8 16.8h20M26 16.8h48M88 16.8h20M-8 79.8h20M26 79.8h48M88 79.8h20" stroke="#ffe39a" stroke-width="1.3" stroke-linecap="round"/></svg>';
const stamp='<svg class="stamp" viewBox="0 0 175 175" aria-hidden="true"><use href="#hash" x="5" y="8" fill="#b85a00"/><use href="#hash" fill="url(#gold)"/><path d="M26 55q1-6 10-6h19M64 27q0-13 10-11m40 10q1-12 10-10M16 108q1-7 10-7h18m83-52h17" stroke="#fff0b4" stroke-width="4" fill="none" stroke-linecap="round"/></svg>';
let filtered=order,shown=0;
const appendBatch=focus=>{
 const first=cards.children.length,batch=filtered.slice(shown,shown+6),k=batch.length;
 batch.forEach((id,i)=>{
  const w=works[id],card=document.createElement('button');
  const big=k===6&&i===0,half=k===4||k<3||(k===5&&i<2),wide=(k%2&&!i)||(k===6&&(!i||i===5));
  card.className='card'+(big?' big':half?' half':'')+(wide?' wide':'');card.setAttribute('aria-haspopup','dialog');
  const piece=(c,n)=>'<img class="piece '+c+'" src="'+photoOf(w.im,n)+'" width="880" height="880" loading="lazy" decoding="async" alt="">';
  const art=w.logo?'<span class="tag"><span style="background:'+(w.cell||'#fff')+'"><img src="img/'+w.logo+'.jpg" loading="lazy" alt=""></span>'+frame+'</span>':(big&&w.n>2?piece('c',2):'')+(w.n>1?piece('b',1):'')+piece('a',0)+stamp;
  card.innerHTML='<span class="tile'+(w.logo?' logo-tile':'')+'" style="background-color:'+colors[(shown+i)%colors.length]+'">'+art+'</span><span class="meta">'+cats[w.cat]+'</span><strong dir="auto">'+w.name+'</strong>';
  card.onclick=()=>openProject(id);cards.append(card);
 });
 shown=cards.children.length;more.hidden=shown>=filtered.length;
 $('#count').textContent='عرض '+shown+' من '+filtered.length+' مشروعًا';
 if(focus&&cards.children[first])cards.children[first].focus({preventScroll:true});
};
more.onclick=()=>appendBatch(true);
const filterBy=cat=>{
 all('.filters button').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.cat===cat)));
 filtered=order.filter(i=>cat===-1||works[i].cat===cat);cards.replaceChildren();shown=0;appendBatch(false);
};
[-1,0,1,4,2,3].forEach(cat=>{const b=document.createElement('button');b.textContent=cat===-1?'الكل':cats[cat];b.dataset.cat=cat;b.onclick=()=>filterBy(cat);$('.filters').append(b)});

/* نافذة المشروع */
let item,photo=0;const big=$('#large');
const showSlide=step=>{
 photo=(photo+step+item.n)%item.n;big.style.backgroundImage='url('+photoOf(item.im,photo)+')';if(item.n>1)warm(photoOf(item.im,(photo+1)%item.n));
 $('#current').textContent=(photo+1)+' / '+item.n;
 big.setAttribute('aria-label',item.name+'، صورة '+(photo+1)+' من '+item.n);
};
const openProject=id=>{
 const w=item=works[id];photo=0;$('#sector').textContent=cats[w.cat];$('#projectName').textContent=w.name;
 $('#controls').hidden=!w.n||w.n===1;big.className='piece';big.style.cssText='';
 if(w.logo){
  big.style.backgroundImage='url(img/'+w.logo+'.jpg)';big.style.maxWidth='300px';big.setAttribute('aria-label','شعار '+w.name);
  $('#details').innerHTML='<p>'+w.desc+'</p>'+(w.url?'<a class="btn dark" rel="noopener noreferrer" target="_blank" href="'+w.url+'">زيارة الصفحة على '+(w.logo==='dantel'?'إنستغرام':'فيسبوك')+'</a>':'');
 }else{
  showSlide(0);
  $('#details').innerHTML=[...new Set(w.details)].map(t=>'<p>'+t+'</p>').join('')+w.video.map(([url,caption,x])=>'<a class="vid" href="'+url+'" target="_blank" rel="noopener"><span class="videos" style="background-position:'+x+'% 0"></span>'+caption+'</a>').join('');
 }
 viewer.showModal();viewer.scrollTop=0;
};
$('#close').onclick=()=>viewer.close();
viewer.addEventListener('click',e=>{if(e.target===viewer){const r=viewer.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)viewer.close()}});
$('#prev').onclick=()=>showSlide(-1);$('#next').onclick=()=>showSlide(1);
viewer.addEventListener('keydown',e=>{if(item.n>1&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();showSlide(e.key==='ArrowLeft'?1:-1)}});
let startX=0;big.ontouchstart=e=>startX=e.touches[0].clientX;
big.ontouchend=e=>{const d=e.changedTouches[0].clientX-startX;if(item.n>1&&Math.abs(d)>42)showSlide(d>0?1:-1)};
filterBy(-1);

/* الإعلام */
$('#podcast').href=articles[0];
$('.wave').innerHTML=Array.from({length:72},(_,i)=>'<i style="height:'+Math.round(14+62*Math.abs(Math.sin(i*.47)*Math.cos(i*.19+.6))+16*Math.abs(Math.sin(i*1.9)))+'%"></i>').join('');
const press=[[1,'التسويق الإلكتروني وآفاقه على قناة مساواة','نوفمبر ٢٠٢٢',0],[2,'محاضرة «إنستغرام ريلز» مع نساء يتحدثن بزنس','أكتوبر ٢٠٢٢',1],[4,'المؤتمر السنوي لدائرة تعميق المساواة بالهستدروت','يونيو ٢٠٢٢',2],[3,'قراءة في الحملات الرقمية لمناهضة العنف ضد النساء','يوليو ٢٠٢٢'],[5,'دورة رقمية عبر منصة إكساب','ديسمبر ٢٠٢١']];
$('#press').innerHTML=press.map(([i,t,d,p])=>'<a href="'+articles[i]+'" target="_blank" rel="noopener"'+(p>=0?'><span style="background-position:'+spot(p,3)+'"></span>':' class="text">')+'<small>'+d+'</small><b>'+t+'</b></a>').join('');

/* نموذج التواصل: فقاعات الخدمات، وبعدها واتساب مباشر أو ترك التفاصيل */
const form=$('form'),ways=$('#ways'),lead=$('#lead'),leave=$('#leave'),direct=$('#direct'),other='إشي ثاني';
const needs=()=>new FormData(form).getAll('need');
const wa=lines=>form.action+'?text='+encodeURIComponent(lines.filter(Boolean).join('\n'));
const bring=el=>el.scrollIntoView({block:'nearest',behavior:calm.matches?'auto':'smooth'});
function pick(){
 const all=needs(),known=all.filter(n=>n!==other),was=ways.hidden;
 form.classList.toggle('picked',all.length>0);
 ways.hidden=!all.length&&lead.hidden;
 direct.href=wa(['مرحبًا هاشتاج، '+(known.length?'بدي أحكي معكم عن: '+known.join('، ')+(all.includes(other)?'، وإشي ثاني':''):'عندي استفسار')]);
 if(was&&!ways.hidden)bring(ways);
}
leave.onclick=()=>{
 lead.hidden=!lead.hidden;leave.setAttribute('aria-expanded',!lead.hidden);
 if(!lead.hidden){form.elements.sender.focus({preventScroll:true});bring(lead)}else pick();
};
form.noValidate=true;
form.onsubmit=e=>{
 e.preventDefault();
 const f=form.elements,name=f.sender.value.trim(),tel=f.phone.value.trim(),note=f.note.value.trim();
 const stop=(field,msg)=>{field.setCustomValidity(msg);field.reportValidity()};
 if(!name)return stop(f.sender,'اكتب اسمك عشان نعرف مع مين منحكي');
 if(tel&&!/^\+?[\d\s()-]{9,}$/.test(tel))return stop(f.phone,'تأكد من رقم التلفون');
 const a=document.createElement('a');a.target='_blank';a.rel='noopener noreferrer';
 a.href=wa(['مرحبًا هاشتاج، هاي تفاصيلي:','الاسم: '+name,needs().length&&'بحتاج: '+needs().join('، '),tel&&'تلفون: '+tel,note&&'تفاصيل: '+note]);
 document.body.append(a);a.click();a.remove();
};
form.oninput=e=>{e.target.setCustomValidity('');if(e.target.name==='need')pick()};
pick();
updateNav();
}
