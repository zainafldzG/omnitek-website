/* Logika interaksi halaman (router #hash, katalog, detail, blog, animasi).
   Dipanggil sekali oleh App.jsx setelah semua komponen tampil. */
import { CATS, PRODUCTS } from '../data/products.js';
import { ARTS } from '../data/articles.js';
import { SVC } from '../data/services.js';
import { T } from '../data/translations.js';
import { IMAGES } from '../images.js';

Object.assign(T, {
  'Solusi menyeluruh untuk integrasi jaringan, server, dan keamanan siber yang dikelola secara profesional dalam satu kemitraan.':
    'End-to-end solutions for network, server, and cybersecurity integration, professionally managed through a single partnership.',
  'PT Omni Teknologi Persada (OMNITEK) adalah perusahaan Teknologi Informasi dan Komunikasi (TIK) yang menyediakan':
    'PT Omni Teknologi Persada (OMNITEK) is an Information and Communication Technology (ICT) company providing',
  'solusi teknologi menyeluruh': 'comprehensive technology solutions',
  'andal, aman, mudah dikembangkan, dan berkelanjutan':
    'reliable, secure, scalable, and sustainable',
  'Cara Kami Bekerja': 'How We Work',
  'Konsultasi': 'Consult',
  'Perancangan': 'Design',
  'Implementasi': 'Implementation',
  'Dukungan': 'Support',
  'Tahap memetakan kebutuhan bisnis, masalah, serta kondisi sistem saat ini untuk menentukan arah solusi yang paling tepat.':
    'The stage of mapping business needs, challenges, and current system conditions to determine the most suitable solution direction.',
  'Tahap merancang cetak biru arsitektur teknologi yang aman, efisien, dan sesuai dengan target perusahaan Anda.':
    'The stage of designing a secure, efficient technology architecture blueprint aligned with your company goals.',
  'Tahap membangun, memasang, dan mengintegrasikan sistem hingga siap digunakan tanpa mengganggu operasional harian.':
    'The stage of building, installing, and integrating systems until they are ready to use without disrupting daily operations.',
  'Tahap mengelola dan memantau sistem secara rutin agar layanan teknologi Anda selalu stabil dan bebas kendala.':
    'The stage of routinely managing and monitoring systems to keep your technology services stable and free from issues.',
  'Tahap mengevaluasi dan menyempurnakan performa sistem secara berkala agar terus relevan dengan pertumbuhan bisnis.':
    'The stage of regularly evaluating and improving system performance so it remains aligned with business growth.',
  'Produk Terbaru': 'Latest Products',
  'Produk lainnya': 'More products',
  'Kenali kami': 'Get to know us',
  'Pelajari Layanan': 'Learn More',
  'Jaringan, Server, dan Keamanan Sistem':
    'Network, Server, and Security Systems',
  'Layanan Digital oleh OMNITEK': 'Digital Services by OMNITEK',
  'Helpdesk, Pemantauan, dan Manajemen Perangkat':
    'Helpdesk, Monitoring, and Device Management',
  'Jaringan, Server, dan Sistem Keamanan':
    'Networking, Servers, and Security Systems',
  'Perancangan dan penerapan': 'Design and implementation of',
  'infrastruktur jaringan, server, dan keamanan terintegrasi':
    'integrated network, server, and security infrastructure',
  'mulai dari asesmen hingga siap digunakan.':
    'from assessment through deployment.',
  'Kontroler Akses Pengenalan Wajah 4,3 Inci':
    '4.3-Inch Face Recognition Access Controller',
  'Pengendali Akses Pengenalan Wajah': 'Face Recognition Access Controller',
  'Kamera PTZ Smart Dual 8+4MP': '8+4MP Smart Dual PTZ Camera',
  'Kamera PTZ Panoramik & Detail': 'Panoramic & Detail PTZ Camera',
  'Infrastruktur Jaringan': 'Network Infrastructure',
  'Infrastruktur Server': 'Server Infrastructure',
  'Sistem Keamanan': 'Security System',
  'Layar Interaktif': 'Interactive Display',
  'Lingkungan TI': 'IT Environment',
});

var CATEGORY_LABELS = {
  'Network Infrastructure': 'Infrastruktur Jaringan',
  'Server Infrastructure': 'Infrastruktur Server',
  'Security System': 'Sistem Keamanan',
  'Interactive Display': 'Layar Interaktif',
  'IT Environment': 'Lingkungan TI',
};
function categoryLabel(category) {
  return CATEGORY_LABELS[category] || category;
}

let started = false;

export function initSite() {
if (started) return;
started = true;
const { gsap, ScrollTrigger, Lenis } = window;
;(function(){
var tb=document.querySelectorAll('.tabs button'),ps=document.querySelectorAll('.panel');
tb.forEach(function(b,i){b.addEventListener('click',function(){tb.forEach(function(x,j){x.setAttribute('aria-selected',j===i);ps[j].classList.toggle('on',j===i)})})});
var P={network:'<circle cx="12" cy="5" r="2"/><circle cx="5" cy="19" r="2"/><circle cx="19" cy="19" r="2"/><path d="M12 7v5M5 17v-5h14v5"/>',server:'<rect x="3" y="4" width="18" height="6" rx="1.5"/><rect x="3" y="14" width="18" height="6" rx="1.5"/><path d="M7 7h.01M7 17h.01"/>',security:'<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',dc:'<ellipse cx="12" cy="6" rx="8" ry="3"/><path d="M4 6v6c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6"/>',cloud:'<path d="M7 18a4 4 0 010-8 5 5 0 019.6-1A4 4 0 0117 18z"/><path d="M12 12v5M9.5 14.5L12 12l2.5 2.5"/>',backup:'<path d="M4 12a8 8 0 108-8M4 4v4h4"/><path d="M12 8v4l3 2"/>',fw:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M3 15h18M9 4v6M15 10v5M9 15v5"/>',vm:'<rect x="3" y="3" width="10" height="10" rx="1.5"/><rect x="11" y="11" width="10" height="10" rx="1.5"/>',storage:'<path d="M4 8l2-4h12l2 4v10a2 2 0 01-2 2H6a2 2 0 01-2-2z"/><path d="M4 8h16M8 14h.01M12 14h4"/>',help:'<path d="M4 14v-2a8 8 0 0116 0v2"/><rect x="3" y="14" width="4" height="6" rx="1.5"/><rect x="17" y="14" width="4" height="6" rx="1.5"/>',mon:'<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M7 11l3-3 3 2 3-4M9 20h6M12 16v4"/>',dev:'<rect x="3" y="5" width="13" height="10" rx="1.5"/><rect x="14" y="9" width="7" height="11" rx="1.5"/>',patch:'<path d="M12 3v12M7 10l5 5 5-5M5 20h14"/>',sla:'<path d="M6 3h9l3 3v15H6z"/><path d="M9 11h6M9 15h6"/>',asset:'<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>'};
var D={si:'Network|network,Server|server,Security|security,Data Center|dc,Cloud Migration|cloud,Backup &amp; DR|backup,Firewall|fw,Virtualization|vm,Storage|storage',ms:'Helpdesk|help,Monitoring|mon,Device Management|dev,Patch Management|patch,SLA Report|sla,Asset Management|asset'};
document.querySelectorAll('.icons').forEach(function(c){c.innerHTML=D[c.dataset.set].split(',').map(function(x){var a=x.split('|');return '<button class="ib" aria-expanded="false" aria-label="'+a[0]+'"><svg viewBox="0 0 24 24" aria-hidden="true">'+P[a[1]]+'</svg><span>'+a[0]+'</span></button>'}).join('');
c.addEventListener('click',function(e){var b=e.target.closest('.ib');if(!b)return;var o=b.getAttribute('aria-expanded')==='true';c.querySelectorAll('.ib').forEach(function(x){x.setAttribute('aria-expanded','false')});b.setAttribute('aria-expanded',String(!o))})});
document.querySelectorAll('.mq div').forEach(function(t,i){var b=[].slice.call(t.children).slice(0,Math.floor(t.children.length/2)).map(function(n){return n.outerHTML}).join('');t.innerHTML=b;var h=t.offsetWidth||900,k=Math.ceil(2800/h),half='';for(var n=0;n<k;n++)half+=b;t.innerHTML=half+half;var w=(t.offsetWidth/2)||h,dur=w/60;t.style.animationDuration=dur+'s';t.style.animationDelay=-(dur*(i?.62:.37))+'s'});
document.querySelectorAll('.sc[data-tab]').forEach(function(c){c.addEventListener('click',function(){var t=tb[+c.dataset.tab];if(t)t.click()})});
function fitWm(){var w=document.querySelector('.wm'),s=w&&w.firstElementChild;if(!s)return;w.style.fontSize='100px';var f=100*(w.clientWidth*.96)/s.getBoundingClientRect().width;w.style.fontSize=Math.min(f,380)+'px'}
fitWm();window.addEventListener('resize',fitWm);window.addEventListener('load',fitWm);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fitWm);
var root=document.documentElement,thm=document.querySelector('.thm'),lb=[].slice.call(document.querySelectorAll('.lang button'));
function setTheme(t,sv){root.setAttribute('data-theme',t);document.querySelectorAll('[data-theme-art]').forEach(function(img){img.src=img.getAttribute(t==='light'?'data-light-src':'data-dark-src')});thm.setAttribute('aria-label',t==='light'?'Ganti ke mode gelap':'Ganti ke mode terang');thm.setAttribute('aria-pressed',String(t==='light'));if(sv)try{localStorage.setItem('omni-theme',t)}catch(e){}}
thm.addEventListener('click',function(){setTheme(root.getAttribute('data-theme')==='light'?'dark':'light',1)});
setTheme(root.getAttribute('data-theme')==='light'?'light':'dark',0);

function setLang(l,sv){root.lang=l;lb.forEach(function(b){b.setAttribute('aria-pressed',String(b.dataset.l===l))});var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),n;while(n=w.nextNode()){var pn=n.parentNode.nodeName;if(pn==='SCRIPT'||pn==='STYLE')continue;if(n.__o===undefined)n.__o=n.nodeValue;var k=n.__o.trim();if(!k)continue;var t=l==='en'?T[k]:null;n.nodeValue=t?n.__o.replace(k,function(){return t}):n.__o}if(sv){try{localStorage.setItem('omni-lang',l)}catch(e){}fitWm();relayout()}}
function relayout(){if(!window.ScrollTrigger)return;var d=document.documentElement,y=window.scrollY||0;d.style.scrollBehavior='auto';var run=function(){fitWm();ScrollTrigger.refresh();try{if(lenis)lenis.resize()}catch(e){}if(Math.abs((window.scrollY||0)-y)>2)jump(y)};run();requestAnimationFrame(function(){run();requestAnimationFrame(function(){d.style.scrollBehavior=''})});setTimeout(run,350)}
lb.forEach(function(b){b.addEventListener('click',function(){setLang(b.dataset.l,1)})});
var sl='id';try{sl=localStorage.getItem('omni-lang')||'id'}catch(e){}
if(sl==='en')setLang('en',0);
var bt=document.querySelector('.burger'),mn=document.querySelector('.mmenu');
function menu(o){bt.setAttribute('aria-expanded',String(o));bt.setAttribute('aria-label',o?'Tutup menu':'Buka menu');mn.classList.toggle('open',o);mn.setAttribute('aria-hidden',String(!o))}
bt.addEventListener('click',function(){menu(bt.getAttribute('aria-expanded')!=='true')});
mn.addEventListener('click',function(e){if(e.target.closest('a'))menu(false)});
document.addEventListener('keydown',function(e){if(e.key==='Escape')menu(false)});
document.addEventListener('click',function(e){if(!e.target.closest('header'))menu(false)});
window.addEventListener('resize',function(){if(window.innerWidth>900)menu(false)});
function mkSlider(c,sel){var s=document.createElement('i');s.className='sl';c.insertBefore(s,c.firstChild);function pos(){var a=c.querySelector(sel);if(!a||!a.offsetWidth)return;s.style.width=a.offsetWidth+'px';s.style.height=a.offsetHeight+'px';s.style.transform='translate('+a.offsetLeft+'px,'+a.offsetTop+'px)'}pos();requestAnimationFrame(function(){requestAnimationFrame(function(){s.classList.add('on')})});return pos}
var posT=mkSlider(document.querySelector('.tabs'),'[aria-selected=true]'),posL=mkSlider(document.querySelector('.lang'),'[aria-pressed=true]');
tb.forEach(function(b){b.addEventListener('click',posT)});
lb.forEach(function(b){b.addEventListener('click',function(){posL();posT()})});
window.addEventListener('resize',function(){posT();posL()});window.addEventListener('load',function(){posT();posL()});
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){posT();posL()});
var hooks={},pending=null,rm=window.matchMedia('(prefers-reduced-motion:reduce)').matches;
/* ===== DATA E-KATALOG: tambah/ubah produk di sini =====
   b = principal, m = model (boleh kosong), n = nama produk, c = kategori,
   i = URL foto (opsional), u = URL halaman spesifikasi/datasheet (opsional) */
var ICO={'Network Infrastructure':'<circle cx="12" cy="5" r="2"/><circle cx="5" cy="19" r="2"/><circle cx="19" cy="19" r="2"/><path d="M12 7v5M5 17v-5h14v5"/>','Server Infrastructure':'<rect x="3" y="4" width="18" height="6" rx="1.5"/><rect x="3" y="14" width="18" height="6" rx="1.5"/><path d="M7 7h.01M7 17h.01"/>','Security System':'<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>','Interactive Display':'<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M9 20h6M12 16v4"/>','IT Environment':'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 7h6M9 11h6M9 15h3"/>'};
var PS=12,lim=PS,cat='all';
var bySlug={};function slug(t){return String(t).toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'')}
PRODUCTS.forEach(function(p,i){var k=p.s||slug(p.m||p.n);if(bySlug[k])k+='-'+(i+1);p.s=k;bySlug[k]=p;p.i=IMAGES.produk[k]||''});
function esc(t){return String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
var pg=document.getElementById('pg'),rail=document.getElementById('rail'),prin=document.getElementById('prin'),qi=document.getElementById('q'),srt=document.getElementById('sort'),shown=document.getElementById('shown'),tot=document.getElementById('tot'),emp=document.querySelector('.empty'),lm=document.getElementById('lm'),rst=document.querySelector('.reset'),ind=rail.querySelector('.rl-ind'),fb=document.querySelector('.fbtn'),sd=document.getElementById('side');
pg.innerHTML=PRODUCTS.map(function(p){var img=p.i?'<img src="'+esc(p.i)+'" alt="'+esc(p.b+' '+p.m+' '+p.n)+'" loading="lazy">':'<svg viewBox="0 0 24 24" aria-hidden="true">'+(ICO[p.c]||ICO['IT Environment'])+'</svg><span>'+esc(p.b)+'</span>';
return '<a class="pc" href="#produk/'+esc(p.s)+'"><div class="pc-img"><div class="pc-obj">'+img+'</div><div class="pc-pod" aria-hidden="true"><i></i></div></div><div class="pc-b"><span class="pc-m">'+esc(p.b+(p.m?' · '+p.m:''))+'</span><h3>'+esc(p.n)+'</h3><span class="pc-cat">'+esc(categoryLabel(p.c))+'</span><div class="pc-f"><span>Lihat spesifikasi</span><span class="pc-a" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span></div></div></a>'}).join('');
var cards=[].slice.call(pg.children);
document.getElementById('newpg').innerHTML=cards.slice(0,3).map(function(el){return el.outerHTML}).join('');
cards.forEach(function(el,i){var p=PRODUCTS[i];el._p=p;el._i=i;el._t=(p.b+' '+p.m+' '+p.n+' '+p.c).toLowerCase()});
rail.insertAdjacentHTML('beforeend',['all'].concat(CATS).map(function(c){return '<button class="rl'+(c==='all'?' on':'')+'" type="button" data-c="'+esc(c)+'"><span>'+(c==='all'?'Semua produk':esc(categoryLabel(c)))+'</span><b></b></button>'}).join(''));
var rb=[].slice.call(rail.querySelectorAll('.rl'));
var brands=[];PRODUCTS.forEach(function(p){if(brands.indexOf(p.b)<0)brands.push(p.b)});brands.sort();
prin.innerHTML=brands.map(function(b){return '<label class="chk"><input type="checkbox" value="'+esc(b)+'"><span>'+esc(b)+'</span><b></b></label>'}).join('');
var chks=[].slice.call(prin.querySelectorAll('input'));
function placeCat(anim){var a=rail.querySelector('.rl.on');if(!a||!a.offsetHeight)return;if(!anim)ind.classList.remove('go');ind.style.height=a.offsetHeight+'px';ind.style.transform='translateY('+a.offsetTop+'px)';if(!anim){void ind.offsetWidth;ind.classList.add('go')}}
function apply(anim,keep){if(!keep)lim=PS;
var v=qi.value.trim().toLowerCase(),pr=chks.filter(function(c){return c.checked}).map(function(c){return c.value}),m=srt.value;
function oq(el){return !v||el._t.indexOf(v)>-1}function oc(el,c){return c==='all'||el._p.c===c}function op(el){return !pr.length||pr.indexOf(el._p.b)>-1}
rb.forEach(function(b){var c=b.dataset.c,n=cards.filter(function(el){return oq(el)&&op(el)&&oc(el,c)}).length;b.lastElementChild.textContent=n;b.disabled=n===0&&c!==cat});
chks.forEach(function(c){var n=cards.filter(function(el){return oq(el)&&oc(el,cat)&&el._p.b===c.value}).length;c.nextElementSibling.nextElementSibling.textContent=n;c.disabled=!n&&!c.checked});
var arr=cards.slice().sort(function(a,b){if(m==='az')return a._p.n.localeCompare(b._p.n);if(m==='prin')return a._p.b.localeCompare(b._p.b)||a._p.m.localeCompare(b._p.m);return a._i-b._i});
arr.forEach(function(el){pg.appendChild(el);el.hidden=true});
var f=arr.filter(function(el){return oq(el)&&oc(el,cat)&&op(el)}),vis=f.slice(0,lim);vis.forEach(function(el){el.hidden=false});
shown.textContent=f.length?'1–'+vis.length:'0';tot.textContent=f.length;emp.hidden=f.length>0;lm.parentNode.hidden=f.length<=lim;rst.hidden=!(v||pr.length||cat!=='all'||m!=='def');
if(anim&&window.gsap&&!rm&&vis.length)gsap.fromTo(vis,{opacity:0},{opacity:1,duration:.35,stagger:.03,ease:'power1.out',overwrite:true})}
qi.addEventListener('input',function(){apply(1)});srt.addEventListener('change',function(){apply(1)});
chks.forEach(function(c){c.addEventListener('change',function(){apply(1)})});
rail.addEventListener('click',function(e){var b=e.target.closest('.rl');if(!b||b.disabled)return;cat=b.dataset.c;rb.forEach(function(x){x.classList.toggle('on',x===b)});placeCat(1);apply(1)});
lm.addEventListener('click',function(){lim+=PS;apply(0,true)});
rst.addEventListener('click',function(){qi.value='';srt.value='def';chks.forEach(function(c){c.checked=false});cat='all';rb.forEach(function(x){x.classList.toggle('on',x.dataset.c==='all')});placeCat(1);apply(1)});
fb.addEventListener('click',function(){var o=fb.getAttribute('aria-expanded')!=='true';fb.setAttribute('aria-expanded',String(o));sd.classList.toggle('open',o)});
lb.forEach(function(b){b.addEventListener('click',function(){placeCat()})});
window.addEventListener('resize',function(){placeCat()});if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){placeCat()});
apply(0);if(root.lang==='en')setLang('en',0);
var HI={gauge:'<path d="M4 18a8 8 0 1116 0"/><path d="M12 18l4-5"/>',ports:'<rect x="3" y="7" width="18" height="10" rx="2"/><path d="M7 11v3M10 11v3M14 11v3M17 11v3"/>',lock:'<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/>',power:'<path d="M13 3L5 14h6l-1 7 8-11h-6z"/>'};
var AR='<svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
function dRow(a,b){return '<div class="sr"><dt>'+esc(a)+'</dt><dd>'+esc(b)+'</dd></div>'}
function related(p){var o=PRODUCTS.filter(function(x){return x!==p}),a=o.filter(function(x){return x.b===p.b}),r=o.filter(function(x){return x.c===p.c&&x.b!==p.b});return a.concat(r).slice(0,3)}
var dvIO=null,dvTick=0;
function dvSpy(){if(!document.body.classList.contains('det'))return;var it=document.querySelectorAll('#dv .dv-nav button'),cur=0;it.forEach(function(b,i){var el=document.getElementById(b.dataset.to);if(el&&el.getBoundingClientRect().top<=Math.max(170,innerHeight*.4))cur=i});it.forEach(function(b,i){b.classList.toggle('on',i===cur)})}
window.addEventListener('scroll',function(){if(dvTick)return;dvTick=1;requestAnimationFrame(function(){dvTick=0;dvSpy()})},{passive:true});
function hl(s,q){if(!q)return esc(s);var o='',i=0,l=s.toLowerCase(),k;while((k=l.indexOf(q,i))>-1){o+=esc(s.slice(i,k))+'<mark>'+esc(s.slice(k,k+q.length))+'</mark>';i=k+q.length}return o+esc(s.slice(i))}

function init3D(box,p){
var host=box.querySelector('#v3');if(!host)return;
if(window.__v3raf)cancelAnimationFrame(window.__v3raf);
host.innerHTML='<p class="v3-hint">Seret untuk memutar 180°</p><div class="v3-stage"><div class="v3-sh"></div><div class="v3-obj" id="v3o"></div></div><div class="v3-ctl"><span>Depan</span><input type="range" min="0" max="180" step="1" value="0" aria-label="Putar produk 0 sampai 180 derajat"><span>Belakang</span><b class="v3-deg">0°</b><button class="v3-pl" type="button" aria-pressed="false" aria-label="Putar otomatis"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4l14 8-14 8z"/></svg></button></div>';
var obj=host.querySelector('#v3o'),st=host.querySelector('.v3-stage'),sl=host.querySelector('input'),dg=host.querySelector('.v3-deg'),pl=host.querySelector('.v3-pl');
if(p.i){obj.className='v3-obj v3-img';var N=16,gap=3.2,i,im;
for(i=0;i<N;i++){im=new Image();im.className='v3-l';im.alt=i===N-1?p.n:'';im.draggable=false;im.src=p.i;im.style.transform='translateZ('+((i-(N-1)/2)*gap).toFixed(2)+'px)';im.style.filter=i===N-1?'none':(i===0?'brightness(.4)':'brightness(.62)');obj.appendChild(im)}
}else{obj.className='v3-obj v3-cb';
var pr='<span class="v3-prt"><i></i><i></i><i></i><i></i><i></i><i></i></span>';
obj.innerHTML='<div class="v3-f f"><div><small>'+esc(p.b)+'</small><b>'+esc(p.m||p.n)+'</b></div><div class="v3-led"><i></i><i></i>'+pr+'</div></div><div class="v3-f k"><small>'+esc(p.b)+' · Rear</small>'+pr+'</div><div class="v3-f l"></div><div class="v3-f r"></div><div class="v3-f t"></div><div class="v3-f u"></div>'}
var rmq=window.matchMedia('(prefers-reduced-motion:reduce)').matches,tgt=0,cur=0,auto=false,dir=1,drag=false,sx=0,sa=0,touched=false;
function clamp(v){return Math.max(0,Math.min(180,v))}
function loop(){if(!document.body.contains(host))return;
if(auto&&!drag){tgt+=dir*.9;if(tgt>=180){tgt=180;dir=-1}if(tgt<=0){tgt=0;dir=1}}
cur+=(tgt-cur)*.14;if(Math.abs(tgt-cur)<.01)cur=tgt;
obj.style.transform='rotateX(-9deg) rotateY('+cur.toFixed(2)+'deg)';
sl.value=Math.round(cur);dg.textContent=Math.round(cur)+'°';
window.__v3raf=requestAnimationFrame(loop)}
function stop(){touched=true;auto=false;pl.setAttribute('aria-pressed','false')}
st.addEventListener('pointerdown',function(e){stop();drag=true;sx=e.clientX;sa=tgt;host.classList.add('drag');try{st.setPointerCapture(e.pointerId)}catch(x){}});
st.addEventListener('pointermove',function(e){if(drag)tgt=clamp(sa+(e.clientX-sx)*.6)});
function up(){drag=false;host.classList.remove('drag')}
st.addEventListener('pointerup',up);st.addEventListener('pointercancel',up);
sl.addEventListener('input',function(){stop();tgt=+sl.value});
pl.addEventListener('click',function(){touched=true;auto=!auto;pl.setAttribute('aria-pressed',String(auto));if(auto)dir=tgt>=180?-1:1});
if(!rmq){tgt=45;setTimeout(function(){if(!touched)tgt=0},1100)}
loop()}
function renderDetail(p){
var en=root.lang==='en',id=p.b+(p.m?' '+p.m:''),ico=ICO[p.c]||ICO['IT Environment'];
var media='<div class="dv-3d" id="v3"></div>';
var h='<a class="back" href="#katalog">← Kembali ke e-katalog</a><div class="dv-head"><div><h1>'+esc(p.n)+'</h1><div class="dv-id"><span>'+esc(p.b)+'</span>'+(p.m?'<span>'+esc(p.m)+'</span>':'')+'<span>'+esc(p.c)+'</span>'+(p.m?'<button class="dv-copy" type="button" data-copy="'+esc(id)+'"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 012-2h9"/></svg><span>Salin model</span></button>':'')+'</div></div><div class="dv-cta"><a class="pill p" href="#cta">Minta penawaran</a><a class="pill" href="#cta">Konsultasikan konfigurasi</a><button class="pill" type="button" data-share><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="M8.2 10.8l7.6-4.6M8.2 13.2l7.6 4.6"/></svg><span>Bagikan</span></button></div></div>';
var rl=related(p),nav=[['dv-ov','Ringkasan']];
if(p.d)nav.push(['dv-ds','Deskripsi']);if(p.sp)nav.push(['dv-sp','Spesifikasi']);if(rl.length)nav.push(['dv-rel','Produk terkait']);
var m='<div class="dv-ov" id="dv-ov">'+media+(p.h?'<div class="dv-hl'+(p.h.some(function(x){return x.v})?'':' txt')+'">'+p.h.map(function(x){return '<div>'+(x.v?'<b>'+esc(x.v)+'</b><p>':'<p class="hl-t">')+esc(x.t)+'</p></div>'}).join('')+'</div>':'<div><p class="dv-p">Detail spesifikasi produk ini sedang dilengkapi. Hubungi tim kami untuk datasheet dan konfigurasi.</p></div>')+'</div>';
if(p.d)m+='<section class="dv-sec" id="dv-ds"><h2>'+esc(p.dh||'Dirancang untuk kebutuhan jaringan Anda.')+'</h2><p class="dv-p">'+esc(p.d)+'</p></section>';
var tot=0,multi=!!(p.sp&&p.sp.length>1);
if(p.sp){p.sp.forEach(function(g){tot+=g.r.length});
m+='<section class="dv-sec" id="dv-sp"><h2>Spesifikasi utama</h2><div class="sp-tools"><label class="sp-search"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg><input id="sp-q" type="search" autocomplete="off" placeholder="'+(en?'Search specifications':'Cari spesifikasi')+'" aria-label="'+(en?'Search specifications':'Cari spesifikasi')+'"></label>'+(multi?'<div class="sp-tabs">'+p.sp.map(function(g,i){return '<button type="button"'+(i?'':' class="on"')+' data-g="'+i+'">'+esc(g.g)+'</button>'}).join('')+'</div>':'')+'<p class="sp-count" aria-live="polite"><span>Menampilkan</span> <b id="sp-n">'+tot+'</b> <span>dari</span> <b>'+tot+'</b> <span>spesifikasi</span></p></div><div class="sp-body" id="sp-body"></div>'+(p.note?'<p class="dv-note">'+esc(p.note)+'</p>':'')+'</section>'}
m+='<div class="dv-act"><a class="pill p" href="#cta">Minta penawaran</a><button class="pill" type="button" data-share><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="M8.2 10.8l7.6-4.6M8.2 13.2l7.6 4.6"/></svg><span>Bagikan</span></button>'+(p.u?'<a class="dv-ref" href="'+esc(p.u)+'" target="_blank" rel="noopener">'+(p.u.indexOf('dahuasecurity.com')>-1?'Referensi principal':'Datasheet')+' ↗</a>':'')+'</div>';
if(rl.length)m+='<section class="dv-rel" id="dv-rel"><h2>Produk terkait</h2><div class="dv-rl">'+rl.map(function(x){return '<a href="#produk/'+esc(x.s||'')+'"><small>'+esc(x.b+(x.m?' · '+x.m:''))+'</small><b>'+esc(x.n)+'</b>'+AR+'</a>'}).join('')+'</div></section>';
var nm=p.m||p.n;
h+='<div class="dv-body"><aside class="dv-rail"><div class="dv-nav" role="navigation">'+nav.map(function(x,i){return '<button type="button"'+(i?'':' class="on"')+' data-to="'+x[0]+'">'+x[1]+'</button>'}).join('')+'</div><div class="dv-q"><small>Minta penawaran untuk</small><b>'+esc(nm)+'</b><a class="pill p" href="#cta">Minta penawaran</a></div></aside><div class="dv-main">'+m+'</div></div>';
h+='<div class="pf-end"><p class="pf-q">Tertarik dengan produk ini?</p><div class="pf-cta"><p>Tim kami siap membantu konfigurasi dan penawaran sesuai kebutuhan Anda.</p><a class="pill p ab-main" href="#cta"><span>Minta penawaran</span><i class="ab-ar" aria-hidden="true">→</i></a></div></div>';
h+='<div class="dv-bar"><div><small>Minta penawaran untuk</small><b>'+esc(nm)+'</b></div><a class="pill p" href="#cta">Minta penawaran</a></div>';
var box=document.getElementById('dv');box.classList.remove('past');box.innerHTML=h;init3D(box,p);
if(p.sp){var sg=multi?0:-1,sq='',body=document.getElementById('sp-body'),cn=document.getElementById('sp-n'),inp=document.getElementById('sp-q'),tabs=box.querySelectorAll('.sp-tabs button');
function spRender(){var o='',n=0;p.sp.forEach(function(g,gi){if(!sq&&sg>-1&&sg!==gi)return;var rows=g.r.filter(function(r){return !sq||(g.g+' '+r[0]+' '+r[1]).toLowerCase().indexOf(sq)>-1});if(!rows.length)return;n+=rows.length;o+='<div class="spg">'+(multi?'<h3>'+hl(g.g,sq)+'</h3>':'')+'<dl>'+rows.map(function(r){return '<div class="sr"><dt>'+hl(r[0],sq)+'</dt><dd>'+hl(r[1],sq)+'</dd></div>'}).join('')+'</dl></div>'});
body.innerHTML=o||'<div class="sp-empty"><p>Tidak ada spesifikasi yang cocok.</p><button type="button" class="pill" data-spclear>Hapus pencarian</button></div>';cn.textContent=n;if(en)setLang('en',0)}
inp.addEventListener('input',function(){sq=inp.value.trim().toLowerCase();spRender()});
tabs.forEach(function(b){b.addEventListener('click',function(){sg=+b.dataset.g;tabs.forEach(function(x){x.classList.toggle('on',x===b)});spRender()})});
body.addEventListener('click',function(e){if(e.target.closest('[data-spclear]')){inp.value='';sq='';sg=multi?0:-1;tabs.forEach(function(x,i){x.classList.toggle('on',i===0)});spRender();inp.focus()}});
spRender()}
if(dvIO)dvIO.disconnect();var cta=box.querySelector('.dv-cta');
if(cta&&'IntersectionObserver' in window){dvIO=new IntersectionObserver(function(es){var e=es[0];box.classList.toggle('past',!e.isIntersecting&&e.boundingClientRect.top<0)},{rootMargin:'-80px 0px 0px 0px'});dvIO.observe(cta)}
if(en)setLang('en',0)}
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-copy]');if(!b)return;var sp=b.querySelector('span'),o=sp.textContent;try{navigator.clipboard.writeText(b.dataset.copy).then(function(){sp.textContent=root.lang==='en'?'Copied':'Tersalin';setTimeout(function(){sp.textContent=o},1800)},function(){})}catch(x){}});
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-share]');if(!b)return;
var sp=b.querySelector('span'),url=location.href;
function manual(){window.prompt(root.lang==='en'?'Copy this link:':'Salin tautan ini:',url)}
function copy(){if(!navigator.clipboard){manual();return}navigator.clipboard.writeText(url).then(function(){var o=root.lang==='en'?'Share':'Bagikan';sp.textContent=root.lang==='en'?'Link copied':'Tautan disalin';setTimeout(function(){sp.textContent=o},2000)},manual)}
if(navigator.share){navigator.share({title:document.title,url:url}).catch(function(x){if(!x||x.name!=='AbortError')copy()});return}
copy()});


var curS=null,OUT={network:"Koneksi stabil di seluruh lokasi|Trafik terkelola dan aman|Gangguan terdeteksi lebih dini",server:"Aplikasi lebih cepat dan responsif|Data terlindungi dan bisa dipulihkan|Kapasitas siap bertumbuh",security:"Area terpantau tanpa celah|Akses tercatat dan terkontrol|Respons insiden lebih cepat",vm:"Rapat dan presentasi lebih lancar|Informasi tersampaikan konsisten|Pengalaman pengunjung lebih baik",dc:"Perangkat tetap hidup saat listrik padam|Risiko suhu dan kebocoran terdeteksi|Umur perangkat lebih panjang",help:"Keluhan pengguna tertangani tepat waktu|Biaya dan lisensi terpetakan jelas|Evaluasi layanan berbasis data",mon:"Gangguan dicegah sebelum terasa|Penanganan insiden terstruktur|Backup terbukti bisa dipulihkan",patch:"Celah keamanan cepat tertutup|Perangkat seragam dan terkelola|Pembaruan tanpa ganggu jam kerja"};
function svPick(i){var d=curS.d[i],z=function(x){return (x<9?'0':'')+(x+1)};
document.getElementById('sv-box').innerHTML='<div class="sv-pn"><div class="sv-ph"><div class="sv-ic"><svg viewBox="0 0 24 24" aria-hidden="true">'+P[d.k]+'</svg></div><div><div class="sv-k">'+esc(d.n)+'</div><h2>'+esc(d.h)+'</h2><p class="sub">'+esc(d.p)+'</p></div></div><div class="sv-caps">'+d.i.map(function(x,j){x=x.split('|');return '<div class="sv-cap"><h3>'+esc(x[0])+'</h3><p>'+esc(x[1])+'</p><div class="sv-tg">'+x[2].split(',').map(function(t){return '<i>'+esc(t)+'</i>'}).join('')+'</div></div>'}).join('')+'</div><div class="sv-out"><h4>Hasil yang Anda dapatkan</h4><ul>'+OUT[d.k].split('|').map(function(o){return '<li>'+esc(o)+'</li>'}).join('')+'</ul></div></div>';
document.querySelectorAll('.sv-rb,.sv-ly').forEach(function(b){b.classList.toggle('on',+b.dataset.d===i)});if(root.lang==='en')setLang('en',0)}
function renderSvc(S){curS=S;var u=function(l){return S.d.length+' '+l},h='<a class="back" href="#layanan">← Kembali ke layanan</a><div class="sv-hero"><div><div class="eb">Layanan OMNITEK</div><h1>'+esc(S.h)+'</h1><p class="lead">'+esc(S.l)+'</p><div class="sv-cta"><button class="pill p" type="button" data-sv="sv-ex">Jelajahi kapabilitas</button><a class="pill" href="#cta">Diskusikan kebutuhan</a></div></div>';
h+='<div class="sv-stack">'+S.d.map(function(d,i){return '<button class="sv-ly" type="button" data-d="'+i+'" data-go="1" style="--i:'+i+'"><span class="sv-ic"><svg viewBox="0 0 24 24" aria-hidden="true">'+P[d.k]+'</svg></span>'+esc(d.n)+'<small>'+d.i.length+'</small></button>'}).join('')+'</div></div>';
h+='<div class="sv-st">'+S.st.map(function(x){x=x.split('|');return '<div><b>'+esc(x[0])+'</b><span>'+esc(x[1])+'</span></div>'}).join('')+'</div>';
h+='<div class="sv-ex" id="sv-ex"><div class="sv-rail" role="tablist">'+S.d.map(function(d,i){return '<button class="sv-rb" type="button" data-d="'+i+'"><span><b>'+esc(d.n)+'</b><small>'+d.i.length+' layanan</small></span></button>'}).join('')+'</div><div id="sv-box"></div></div>';
h+='<div class="sv-pr"><h2>Cara kami bekerja</h2><div class="sv-ps">'+[["Assess","Memetakan kondisi, kebutuhan, dan risiko yang ada."],["Design","Merancang arsitektur dan rencana yang bertahap."],["Implement","Memasang, mengonfigurasi, menguji, lalu serah terima."],["Support","Memantau, merawat, dan mengoptimalkan berkelanjutan."]].map(function(x,i){return '<div class="sv-s"><span>0'+(i+1)+'</span><b>'+x[0]+'</b><p>'+x[1]+'</p></div>'}).join('')+'</div></div>';
h+='<div class="cstrip"><div><h3>Belum yakin mulai dari mana?</h3><p>Ceritakan kondisi TI Anda saat ini. Kami bantu petakan prioritas dan langkah pertamanya.</p></div><a class="pill p" href="#cta">Diskusikan kebutuhan</a></div>';
document.getElementById('sv').innerHTML=h;svPick(0)}
function svSpy(){}
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-d]');if(!b||!curS)return;svPick(+b.dataset.d);if(b.dataset.go){var el=document.getElementById('sv-ex');try{if(lenis)lenis.scrollTo(el,{offset:-100,duration:1.1});else el.scrollIntoView({behavior:rm?'auto':'smooth'})}catch(x){el.scrollIntoView()}}});
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-sv]');if(!b)return;var el=document.getElementById(b.dataset.sv);if(!el)return;try{if(lenis)lenis.scrollTo(el,{offset:-100,duration:1.1});else el.scrollIntoView({behavior:rm?'auto':'smooth'})}catch(x){el.scrollIntoView()}});
T["Pelajari Layanan"]="Learn More";T["Hasil yang Anda dapatkan"]="What you get";T["Cara kami bekerja"]="How we work";T["← Kembali ke layanan"]="← Back to services";T["Layanan OMNITEK"]="OMNITEK Services";T["Jelajahi kapabilitas"]="Explore capabilities";T["Belum yakin mulai dari mana?"]="Not sure where to start?";T["Ceritakan kondisi TI Anda saat ini. Kami bantu petakan prioritas dan langkah pertamanya."]="Tell us about your current IT setup. We will help map priorities and the first step.";
var blTag='Semua',blQ='';
function blThumb(a){var u=IMAGES.blog[a.s];return u?'<div class="bl-th has-img"><img class="slot-img" src="'+esc(u)+'" alt=""></div>':'<div class="bl-th"><svg viewBox="0 0 24 24" aria-hidden="true">'+P[a.k]+'</svg></div>'}
function blCard(a,f){return '<a class="bl-card'+(f?' bl-feat':'')+'" href="#artikel/'+a.s+'">'+blThumb(a)+''+(f?'<div style="display:flex;flex-direction:column;gap:12px">':'')+'<span class="bl-tag">'+esc(a.g)+'</span><h3>'+esc(a.t)+'</h3><p>'+esc(a.e)+'</p><div class="bl-meta">'+a.d+' · '+a.r+' menit baca</div>'+(f?'</div>':'')+'</a>'}
function blList(){var q=blQ.toLowerCase(),l=ARTS.filter(function(a){return (blTag==='Semua'||a.g===blTag)&&(!q||(a.t+' '+a.e).toLowerCase().indexOf(q)>-1)});
document.getElementById('bl-res').innerHTML=l.length?'<div class="bl-grid">'+l.map(function(a,i){return blCard(a,i===0&&blTag==='Semua'&&!q)}).join('')+'</div>':'<div class="bl-none">Artikel tidak ditemukan. Coba kata kunci lain.</div>';
document.querySelectorAll('.bl-tags button').forEach(function(b){b.classList.toggle('on',b.dataset.t===blTag)})}
function renderBlog(sl){var h,a=ARTS.filter(function(x){return x.s===sl})[0];
if(!a){blTag='Semua';blQ='';var tg=['Semua'];ARTS.forEach(function(x){if(tg.indexOf(x.g)<0)tg.push(x.g)});
h='<a class="back" href="#">← Kembali ke beranda</a><div class="eb">Blog OMNITEK</div><h1>Wawasan untuk infrastruktur TI yang lebih tangguh.</h1><p class="lead">Panduan praktis seputar jaringan, keamanan, cloud, dan layanan terkelola dari tim OMNITEK.</p><div class="bl-bar"><div class="bl-tags">'+tg.map(function(t){return '<button type="button" data-t="'+esc(t)+'">'+esc(t)+'</button>'}).join('')+'</div><input class="bl-q" type="search" placeholder="Cari artikel…" aria-label="Cari artikel"></div><div id="bl-res"></div>';
document.getElementById('bgv').innerHTML=h;blList();return}
var hs=[],body=a.b.map(function(x){if(x.indexOf('h:')===0){hs.push(x.slice(2));return '<h2 id="bh-'+(hs.length-1)+'">'+esc(x.slice(2))+'</h2>'}if(x.indexOf('l:')===0)return '<ul>'+x.slice(2).split('|').map(function(i){return '<li>'+esc(i)+'</li>'}).join('')+'</ul>';return '<p>'+esc(x)+'</p>'}).join('');
var rel=ARTS.filter(function(x){return x.s!==a.s}).sort(function(x,y){return (y.g===a.g)-(x.g===a.g)}).slice(0,3);
h='<a class="back" href="#artikel">← Semua artikel</a><div class="bl-hd"><span class="bl-tag">'+esc(a.g)+'</span><h1>'+esc(a.t)+'</h1><p class="lead">'+esc(a.e)+'</p><div class="bl-meta">'+a.d+' · '+a.r+' menit baca · Tim OMNITEK</div></div><div class="bl-hero">'+blThumb(a)+'</div>'
+'<div class="bl-art"><div class="bl-body">'+body+'</div><aside class="bl-side"><div class="bl-box"><h4>Di artikel ini</h4>'+hs.map(function(x,i){return '<button class="t" type="button" data-to="bh-'+i+'">'+esc(x)+'</button>'}).join('')+'</div><div class="bl-box"><h4>Butuh diskusi?</h4><p>Tim kami siap membantu menerapkan hal ini di lingkungan Anda.</p><a class="pill p" href="#cta">Hubungi tim kami</a></div><button class="pill" type="button" data-share><span>Bagikan</span></button></aside></div>'
+'<h2 class="bl-more">Artikel lainnya</h2><div class="bl-grid">'+rel.map(function(x){return blCard(x)}).join('')+'</div>';
document.getElementById('bgv').innerHTML=h}
document.addEventListener('click',function(e){var t=e.target.closest&&e.target.closest('[data-t]');if(t&&t.closest('.bl-tags')){blTag=t.dataset.t;blList();return}
var o=e.target.closest&&e.target.closest('[data-to]');if(o){var el=document.getElementById(o.dataset.to);if(el){try{if(lenis)lenis.scrollTo(el,{offset:-100,duration:1});else el.scrollIntoView({behavior:rm?'auto':'smooth'})}catch(x){el.scrollIntoView()}}return}
var c=e.target.closest&&e.target.closest('.blog article');if(c&&!e.target.closest('a')){var a=c.querySelector('a[href^="#artikel"]');if(a)location.hash=a.getAttribute('href')}});
document.addEventListener('input',function(e){if(e.target.classList&&e.target.classList.contains('bl-q')){blQ=e.target.value;blList()}});
T["← Semua artikel"]="← All articles";T["Di artikel ini"]="In this article";T["Artikel lainnya"]="More articles";T["Butuh diskusi?"]="Want to talk?";
T["Kenali kami"]="Get to know us";T["Profil lengkap"]="Full profile";T["Profil singkat perusahaan"]="A quick company profile";T["Arah dan nilai yang kami pegang"]="Our direction and values";T["Tiga pilar bisnis OMNITEK"]="OMNITEK's three business pillars";T["Cara kami bekerja bersama pelanggan"]="How we work with customers";T["Alasan memilih OMNITEK"]="Why choose OMNITEK";
var PFS=['overview','business','delivery','vision','why'];
function renderPf(){var ic=function(k){return '<svg viewBox="0 0 24 24" aria-hidden="true">'+P[k]+'</svg>'};
var pil=[['cloud','Digital Service Provider'],['network','System Integrator'],['help','IT Managed Services']];
var vals=[['Reliable','mampu mendukung kebutuhan operasional secara konsisten.'],['Secure','mempertimbangkan aspek keamanan sebagai bagian dari lingkungan teknologi.'],['Scalable','dapat berkembang mengikuti perubahan kebutuhan organisasi.'],['Manageable','dirancang agar dapat dikelola dan dioperasikan secara efektif.'],['Sustainable','memberikan nilai jangka panjang bagi operasional dan pengembangan teknologi pelanggan.']];
// Isi halaman Visi, Misi & Nilai-Nilai. Kosongkan visi untuk menyembunyikan blok Visi.
// TODO: tambahkan teks Visi, misi ke-5 ("Mengembangkan Kapabilitas Secara ..." belum lengkap), dan nilai-nilai versi halaman omnitek.id.
var VMV={visi:'',misi:['Menghadirkan Teknologi dengan Integritas','Menciptakan Nilai Berkelanjutan bagi Pelanggan','Menerapkan Teknologi dan Best Practices','Membangun Kemitraan Jangka Panjang']};
var steps=['Konsultasi dan perencanaan','Implementasi','Operasional','Continuous optimization'];
var nav=[['overview','PT Omni Teknologi Persada'],['business','Tiga pilar bisnis'],['delivery','Siklus teknologi'],['vision','Visi, Misi & Nilai']];
var h='<a class="back" href="#">← Beranda</a><div class="pf-top"><h1>Profil Perusahaan</h1><p class="lead">PT Omni Teknologi Persada (OMNITEK) adalah perusahaan Information and Communication Technology (ICT) yang menyediakan solusi dan layanan teknologi secara end-to-end untuk membantu organisasi membangun lingkungan digital yang andal, aman, scalable, dan berkelanjutan.</p></div>'
+'<div class="pf-lay"><div class="pf-nav" role="navigation" aria-label="Isi halaman">'+nav.map(function(x){return '<button type="button" data-to="pf-'+x[0]+'">'+x[1]+'</button>'}).join('')+'</div><div>'
+'<section class="pf-sec" id="pf-overview"><h2>PT Omni Teknologi Persada</h2><p class="pf-sub">Mitra Teknologi Strategis untuk Pertumbuhan Bisnis</p><p>Sebagai <b>Strategic Technology Partner</b>, OMNITEK bekerja bersama pelanggan untuk memahami kebutuhan operasional, tujuan bisnis, serta tantangan teknologi yang dihadapi. Kapabilitas kami diwujudkan melalui tiga pilar bisnis utama:</p></section>'
+'<section class="pf-sec" id="pf-business"><h2>Tiga pilar bisnis utama</h2><div class="pf-pil">'+pil.map(function(x){return '<div>'+ic(x[0])+'<b>'+x[1]+'</b></div>'}).join('')+'</div><p>Pendekatan OMNITEK tidak hanya berfokus pada penyediaan produk atau teknologi secara terpisah. Kami merancang dan menghadirkan solusi terintegrasi yang menghubungkan infrastruktur, teknologi, dan operasional untuk menciptakan nilai yang terukur dan berkelanjutan bagi pelanggan.</p></section>'
+'<section class="pf-sec" id="pf-delivery"><h2>Mendukung di sepanjang siklus teknologi</h2><p>Melalui kapabilitas di bidang digital infrastructure, technology integration, dan managed operations, OMNITEK mendukung pelanggan di sepanjang siklus teknologi, mulai dari konsultasi dan perencanaan, implementasi, operasional, hingga continuous optimization.</p><div class="pf-loop"><ol>'+steps.map(function(x,i){return '<li><small>0'+(i+1)+'</small>'+x+'</li>'}).join('')+'</ol><span class="pf-ret" aria-hidden="true"></span></div></section>'
+'<section class="pf-sec" id="pf-vision"><h2>Visi, Misi &amp; Nilai</h2><p>Kami percaya bahwa teknologi seharusnya tidak hanya mendukung operasional, tetapi juga menjadi bagian penting dalam membantu organisasi <b>bertumbuh, beradaptasi, dan bergerak maju</b>.</p>'
+(VMV.visi?'<div class="pf-blk"><h3>Visi</h3><div class="pf-visi">'+VMV.visi+'</div></div>':'')
+'<div class="pf-blk"><h3>Misi</h3><ul class="pf-misi">'+VMV.misi.map(function(x){return '<li>'+x+'</li>'}).join('')+'</ul></div>'
+'<div class="pf-blk"><h3>Nilai</h3><div><p id="pf-why">Dengan menggabungkan pemahaman terhadap kebutuhan pelanggan, kompetensi teknis, serta ekosistem teknologi yang luas, OMNITEK berkomitmen menghadirkan solusi yang:</p><dl class="pf-vals">'+vals.map(function(x){return '<div><dt>'+x[0]+'</dt><dd>'+x[1]+'</dd></div>'}).join('')+'</dl></div></div>'
+'</section>'
+'</div></div><div class="pf-end"><p class="pf-q">Empowering Business Growth Through Optimized Technology.</p><div class="pf-cta"><p>Tim kami siap membantu menyusun solusi teknologi yang sesuai dengan bisnis Anda.</p><a class="pill p ab-main" href="#cta"><span>Diskusikan kebutuhan</span><i class="ab-ar" aria-hidden="true">→</i></a></div></div>';
document.getElementById('pfv').innerHTML=h;if(root.lang==='en')setLang('en',0)}
function pfGo(sl){var el=sl&&document.getElementById('pf-'+sl);try{if(lenis)lenis.scrollTo(el||0,{offset:-100,duration:1.1});else if(el)el.scrollIntoView({behavior:rm?'auto':'smooth'});else window.scrollTo(0,0)}catch(x){if(el)el.scrollIntoView()}}
window.addEventListener('scroll',function(){if(view!=='pf')return;var cur=-1;['overview','business','delivery','vision'].forEach(function(k,i){var e=document.getElementById('pf-'+k);if(e&&e.getBoundingClientRect().top<innerHeight*.4)cur=i});document.querySelectorAll('.pf-nav button').forEach(function(b,i){b.classList.toggle('on',i===cur)})},{passive:true});
T["Profil Perusahaan"]="Company Profile";T["Visi, Misi & Nilai"]="Vision, Mission & Values";T["Misi"]="Mission";T["Nilai"]="Values";T["Visi"]="Vision";T["Menghadirkan Teknologi dengan Integritas"]="Delivering Technology with Integrity";T["Menciptakan Nilai Berkelanjutan bagi Pelanggan"]="Creating Sustainable Value for Customers";T["Menerapkan Teknologi dan Best Practices"]="Applying Technology and Best Practices";T["Membangun Kemitraan Jangka Panjang"]="Building Long-Term Partnerships";T["Ringkasan"]="Overview";T["Deskripsi"]="Description";T["Spesifikasi"]="Specifications";T["Minta penawaran untuk"]="Request a quote for";T["Semua"]="All";T["Menampilkan"]="Showing";T["dari"]="of";T["spesifikasi"]="specifications";T["Tidak ada spesifikasi yang cocok."]="No matching specifications.";T["Hapus pencarian"]="Clear search";T["Salin model"]="Copy model";T["OMNITEK · Profil & kapabilitas"]="OMNITEK · Profile & capabilities";T["← Beranda"]="← Home";T["Diskusikan kebutuhan"]="Discuss your needs";
function go(h){var el=h&&h.length>1?document.querySelector(h):null;if(!el)return;try{if(lenis)lenis.scrollTo(el,{offset:-90,duration:1.2});else el.scrollIntoView({behavior:rm?'auto':'smooth'})}catch(e){el.scrollIntoView()}}
T["Depan"]="Front";T["Belakang"]="Back";T["Seret untuk memutar 180°"]="Drag to rotate 180°";
var view='home',detSlug='',catY=0;
try{if('scrollRestoration' in history)history.scrollRestoration='manual'}catch(e){}
function jump(y){var d=document.documentElement,pr=d.style.scrollBehavior;d.style.scrollBehavior='auto';try{if(lenis){lenis.resize();lenis.scrollTo(y,{immediate:true,force:true})}}catch(e){}window.scrollTo(0,y);d.style.scrollBehavior=pr}
function parse(){var h=location.hash;if(h==='#profil'||h.indexOf('#profil/')===0)return{v:'pf',s:h.slice(8)};if(h==='#artikel')return{v:'bg',s:''};if(h.indexOf('#artikel/')===0)return{v:'bg',s:h.slice(9)};if(h.indexOf('#layanan/')===0)return{v:'svc',s:h.slice(9)};if(h==='#katalog')return{v:'cat'};if(h.indexOf('#produk/')===0){var sl=h.slice(8);try{sl=decodeURIComponent(sl)}catch(x){}return{v:'det',s:sl}}return{v:'home'}}
function route(first){var r=parse(),v=r.v,p=null;if(first&&v==='home')return;
if(v==='svc'&&!SVC[r.s]){try{history.replaceState(null,'','#layanan')}catch(x){}v='home'}
if(v==='pf'&&PFS.indexOf(r.s)<0)r.s='';
if(v==='pf'&&view==='pf'){pfGo(r.s);return}
if(v==='bg'&&r.s&&!ARTS.some(function(x){return x.s===r.s})){try{history.replaceState(null,'','#artikel')}catch(x){}r.s=''}
if(v==='det'){p=bySlug[r.s];if(!p){v='cat';try{history.replaceState(null,'','#katalog')}catch(x){}}}
if(v===view&&((v!=='det'&&v!=='svc'&&v!=='bg')||(v==='det'?p.s:r.s)===detSlug))return;
var was=view,b=document.body;
if(was==='cat'&&v==='det')catY=window.scrollY||0;
var y=(v==='cat'&&was==='det')?catY:0;
if(y===0)jump(0);
if(was==='home'&&hooks.stop)hooks.stop();
b.classList.toggle('cat',v==='cat');b.classList.toggle('det',v==='det');b.classList.toggle('svp',v==='svc');b.classList.toggle('bgp',v==='bg');b.classList.toggle('pfp',v==='pf');view=v;
if(v==='bg'){detSlug=r.s;renderBlog(r.s)}
if(v==='pf'){detSlug=r.s;renderPf();var pe=r.s&&document.getElementById('pf-'+r.s);y=pe?Math.max(0,pe.getBoundingClientRect().top+(window.scrollY||0)-110):0}
if(v==='svc'){detSlug=r.s;renderSvc(SVC[r.s]);svSpy()}
if(v==='det'){detSlug=p.s;renderDetail(p)}
placeCat();
document.title=v==='pf'?'Profil Perusahaan – OMNITEK':v==='bg'?(r.s?ARTS.filter(function(x){return x.s===r.s})[0].t+' – OMNITEK':'Blog – OMNITEK'):v==='svc'?SVC[r.s].t+' – OMNITEK':v==='det'?p.n+' – OMNITEK':v==='cat'?'E-Katalog Produk – OMNITEK':'OMNITEK – Satukan Infrastruktur TI';
jump(y);
if(v==='cat'&&was!=='det'){if(window.gsap&&!rm)gsap.from('#catalog .back,#catalog h1,#catalog .ch-sub,#catalog .side-in>*,#catalog .srch,#catalog .tbar,#catalog .pc:not([hidden]),#catalog .cstrip',{opacity:0,y:14,duration:.7,stagger:.04,ease:'power3.out',clearProps:'transform'})}
else if(v==='det'){if(window.gsap&&!rm)gsap.from('#detail .back,#detail h1,#detail .dv-id,#detail .dv-cta',{opacity:0,y:14,duration:.7,stagger:.05,ease:'power3.out',clearProps:'transform'})}
else if(v==='svc'){if(window.gsap&&!rm)gsap.from('#sv .back,#sv .eb,#sv h1,#sv .lead,#sv .sv-cta,#sv .sv-st>*',{opacity:0,y:14,duration:.7,stagger:.05,ease:'power3.out',clearProps:'transform'})}
else if(v==='bg'){if(window.gsap&&!rm)gsap.from('#bgv .back,#bgv .eb,#bgv h1,#bgv .lead,#bgv .bl-hd>*,#bgv .bl-bar,#bgv .bl-hero,#bgv .bl-card',{opacity:0,y:14,duration:.7,stagger:.05,ease:'power3.out',clearProps:'transform'})}
else if(v==='pf'){if(window.gsap&&!rm)gsap.from('#pfv .back,#pfv h1,#pfv .lead',{opacity:0,y:14,duration:.7,stagger:.05,ease:'power3.out',clearProps:'transform'})}
else if(v==='home'&&hooks.start)hooks.start();
fitWm();if(window.ScrollTrigger)ScrollTrigger.refresh();
if(v!=='home'){var again=function(){if(view===v&&Math.abs((window.scrollY||0)-y)>2)jump(y)};jump(y);requestAnimationFrame(function(){again();requestAnimationFrame(again)});setTimeout(again,150);setTimeout(again,400)}
if(v==='home'&&pending){var t=pending;pending=null;setTimeout(function(){go(t)},160)}}
window.addEventListener('hashchange',function(){route()});
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href^="#"]');if(!a)return;var h=a.getAttribute('href');var bc=document.body.classList;if(h==='#katalog'||h.indexOf('#produk/')===0||h.indexOf('#layanan/')===0||h.indexOf('#artikel')===0||h.indexOf('#profil')===0||!(bc.contains('cat')||bc.contains('det')||bc.contains('svp')||bc.contains('bgp')||bc.contains('pfp')))return;e.preventDefault();e.stopPropagation();pending=h.length>1?h:null;menu(false);location.hash=''},true);
if(!window.gsap||!window.ScrollTrigger){route(true);return}
gsap.registerPlugin(ScrollTrigger);
var calm=window.matchMedia('(prefers-reduced-motion:reduce)').matches,lenis=null;
if(!calm&&window.Lenis){lenis=new Lenis({duration:1.15,easing:function(t){return Math.min(1,1.001-Math.pow(2,-10*t))}});lenis.on('scroll',ScrollTrigger.update);gsap.ticker.add(function(t){lenis.raf(t*1000)});gsap.ticker.lagSmoothing(0)}
document.querySelectorAll('a[href^="#"]').forEach(function(a){a.addEventListener('click',function(e){var id=a.getAttribute('href');if(id.length<2){e.preventDefault();if(lenis)lenis.scrollTo(0,{duration:1.4});else window.scrollTo({top:0,behavior:calm?'auto':'smooth'});return}var el;try{el=document.querySelector(id)}catch(x){return}if(!el)return;e.preventDefault();if(lenis)lenis.scrollTo(el,{offset:-90,duration:1.4});else el.scrollIntoView({behavior:calm?'auto':'smooth'})})});
tb.forEach(function(b,i){b.addEventListener('click',function(){if(calm)return;var p=ps[i];gsap.fromTo(p.children,{opacity:0,y:28},{opacity:1,y:0,duration:.8,stagger:.12,ease:'power3.out',overwrite:true,clearProps:'transform'});gsap.fromTo(p.querySelectorAll('.ib'),{opacity:0,scale:.6},{opacity:1,scale:1,duration:.6,stagger:.05,delay:.25,ease:'back.out(1.6)',clearProps:'transform'})})});
var mmI,homeFn=function(ctx){
if(!ctx.conditions.ok)return;
var desk=ctx.conditions.desk;
var tl=gsap.timeline({defaults:{ease:'power4.out'}});
tl.from('.bar',{y:-30,opacity:0,duration:1})
.from('.eb',{opacity:0,y:16,duration:.9},.15)
.from('.hero .ln>span',{yPercent:115,duration:1.3,stagger:.12},.25)
.from('.hero p',{opacity:0,y:24,duration:1.1},.75)
.from('.hero .vis',{opacity:0,y:60,scale:.95,duration:1.5},.3)
.from('.orb',{opacity:0,duration:2.2,stagger:.2,ease:'power2.out'},.1);
gsap.to('.hero .vis',{yPercent:-6,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});
var box=document.querySelector('.hww'),steps=gsap.utils.toArray('.step');
var all=gsap.utils.toArray('.trust small,.mq,.note,.svc .sc,.about .lbl,.about .ph,.about h2,.about p,.about .btns,.sec-t,.tabs,.panel.on,.prod .ph,.more,.blog article,.cta,.ct-eb,.contact h2,.ct-sub,.ci,.mapc');
var pre=[],post=[];
all.forEach(function(el){(box.compareDocumentPosition(el)&Node.DOCUMENT_POSITION_FOLLOWING?post:pre).push(el)});
if(!desk){gsap.set(steps,{opacity:0,y:44});post=steps.concat(post)}
gsap.set(all,{opacity:0,y:44});
var batch=function(a){if(a.length)ScrollTrigger.batch(a,{start:'top 90%',once:true,onEnter:function(b){gsap.to(b,{opacity:1,y:0,duration:1.1,ease:'power3.out',stagger:.12,overwrite:true,clearProps:'transform'})}})};
batch(pre);
if(desk){
var tr=document.querySelector('.track'),vp=document.querySelector('.vp'),th=[];
var d=function(){return Math.max(0,tr.scrollWidth-vp.clientWidth)};
var tls=steps.map(function(s){gsap.set(s.children,{opacity:0,y:30});return gsap.timeline({paused:true}).to(s.children,{opacity:1,y:0,duration:.8,stagger:.12,ease:'power3.out'}).to(s.querySelector('.num'),{'--sp':1,duration:.5},0)});
var calc=function(){var l0=tr.getBoundingClientRect().left;th=steps.map(function(s){return Math.min(.97,Math.max(0,(s.getBoundingClientRect().left-l0-vp.clientWidth*.6)/Math.max(1,d())))})};
var check=function(p){steps.forEach(function(s,i){if(p>=th[i]-.001)tls[i].play();else tls[i].reverse()})};
calc();check(0);
gsap.from('.hww h2',{opacity:0,x:-30,duration:1,ease:'power3.out',scrollTrigger:{trigger:box,start:'top 70%'}});
gsap.to(tr,{x:function(){return -d()},ease:'none',scrollTrigger:{trigger:box,start:'center center',pin:true,anticipatePin:1,scrub:1,end:function(){return '+='+d()},invalidateOnRefresh:true,onRefresh:function(self){calc();check(self.progress)},onUpdate:function(self){check(self.progress)}}});
}
batch(post);
gsap.fromTo('.wm',{yPercent:35,opacity:0},{yPercent:0,opacity:1,ease:'none',scrollTrigger:{trigger:'footer',start:'top bottom',end:'bottom bottom',scrub:true}});
};
function startHome(){mmI=gsap.matchMedia();mmI.add({desk:'(min-width:901px)',ok:'(prefers-reduced-motion:no-preference)'},homeFn)}
function stopHome(){if(mmI){mmI.revert();mmI=null}}
hooks.start=startHome;hooks.stop=stopHome;startHome();
window.addEventListener('load',function(){ScrollTrigger.refresh()});
route(true);
})();
// Pas-kan judul artikel satu baris di layar lebar
(function(){var v=document.getElementById('bgv');if(!v)return;
function fit(){var h=v.querySelector('.bl-hd h1');if(!h)return;
h.style.fontSize=h.style.whiteSpace=h.style.width='';
if(window.innerWidth<901)return;var W=h.parentNode.clientWidth;if(!W)return;
h.style.whiteSpace='nowrap';h.style.width='max-content';h.style.fontSize='50px';
var w=h.offsetWidth;h.style.fontSize=(Math.floor(50*W/w*10)/10)+'px';h.style.width=''}
new MutationObserver(fit).observe(v,{childList:true});
if(window.ResizeObserver){var last=0;new ResizeObserver(function(){if(v.clientWidth!==last){last=v.clientWidth;fit()}}).observe(v)}
window.addEventListener('resize',fit);if(document.fonts)document.fonts.ready.then(fit);fit()})();
if (document.readyState === 'complete' && ScrollTrigger) ScrollTrigger.refresh();
}
