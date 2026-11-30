
(function(){
var EN=document.documentElement.lang==='en';function L(es,en){return EN?en:es}
var BASE=(document.currentScript||document.querySelector('script[src$="sitio.js"]')).src.replace(/sitio\.js.*$/,'');
var hd=document.querySelector('.hd'),last=0,hero=document.querySelector('.hero,.pd-hero');
function onS(){var y=scrollY;var lim=hero?hero.offsetHeight-90:10;hd.classList.toggle('solid',y>lim||!hero);
if(y>last&&y>300&&!document.querySelector('.menu.open'))hd.classList.add('hide');else hd.classList.remove('hide');last=y}
addEventListener('scroll',onS,{passive:true});onS();
var m=document.querySelector('.menu'),b=document.querySelector('.burger'),x=document.querySelector('.menu .x');
function op(v){m.classList.toggle('open',v);b.setAttribute('aria-expanded',v);document.body.style.overflow=v?'hidden':'';if(v)x.focus();else b.focus()}
b.addEventListener('click',function(){op(true)});x.addEventListener('click',function(){op(false)});
addEventListener('keydown',function(e){if(e.key==='Escape'&&m.classList.contains('open'))op(false)});
m.querySelectorAll('nav a').forEach(function(a){a.addEventListener('click',function(){m.classList.remove('open');document.body.style.overflow=''})});
var io=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target)}})},{rootMargin:'0px 0px -8% 0px'});
document.querySelectorAll('.rv').forEach(function(el){io.observe(el)});
setTimeout(function(){document.querySelectorAll('.rv').forEach(function(el){if(el.getBoundingClientRect().top<innerHeight)el.classList.add('in')})},2500);
// hero slider
var sl=document.querySelectorAll('.hero .slide'),bars=document.querySelectorAll('.hero .bars button'),cap=document.querySelector('.hero .cap .t'),i=0,tm;
function go(n){if(!sl.length)return;sl[i].classList.remove('on');bars[i].classList.remove('on');i=(n+sl.length)%sl.length;sl[i].classList.add('on');void bars[i].offsetWidth;bars[i].classList.add('on');if(cap){cap.style.opacity=0;setTimeout(function(){cap.textContent=sl[i].dataset.cap;cap.style.opacity=1},500)}clearTimeout(tm);if(!matchMedia('(prefers-reduced-motion:reduce)').matches)tm=setTimeout(function(){go(i+1)},6000)}
bars.forEach(function(bt,k){bt.addEventListener('click',function(){go(k)})});if(sl.length)go(0);
// sound (off by default; only plays after the visitor clicks)
var sb=document.querySelector('.snd');if(sb){var au=null;sb.addEventListener('click',function(){if(!au){au=new Audio(BASE+'media/ambiente.mp3');au.loop=true;au.volume=.35}var on=sb.getAttribute('aria-pressed')!=='true';sb.setAttribute('aria-pressed',on);sb.setAttribute('aria-label',on?L('Pausar música de fondo','Pause background music'):L('Activar música de fondo','Turn on background music'));if(on){au.play().catch(function(){})}else{au.pause()}})}
// fab
var fab=document.querySelector('.fab');if(fab){var fb2=fab.querySelector('.fab-b');fb2.addEventListener('click',function(){var o=fab.classList.toggle('open');fb2.setAttribute('aria-expanded',o)});document.addEventListener('click',function(ev){if(!fab.contains(ev.target)){fab.classList.remove('open');fb2.setAttribute('aria-expanded','false')}})}
// counters
var cs=document.querySelectorAll('[data-to]');var cio=new IntersectionObserver(function(es){es.forEach(function(en){if(!en.isIntersecting)return;var el=en.target,to=+el.dataset.to,t0=performance.now();cio.unobserve(el);if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;(function f(t){var k=Math.min(1,(t-t0)/1600);el.textContent=Math.round(to*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(f)})(t0)})},{threshold:.6});cs.forEach(function(c){cio.observe(c)});
// before/after
document.querySelectorAll('.ba input').forEach(function(r){r.addEventListener('input',function(){r.parentNode.style.setProperty('--p',r.value+'%')})});
document.querySelectorAll('[data-ba]').forEach(function(b){b.addEventListener('click',function(){document.querySelectorAll('[data-ba]').forEach(function(x){x.setAttribute('aria-selected',x===b)});document.querySelectorAll('[data-pane]').forEach(function(p){p.hidden=p.dataset.pane!==b.dataset.ba})})});
// project modal
function openP(id){var dl=document.getElementById(id);if(dl&&dl.showModal&&!dl.open){dl.showModal();dl.scrollTop=0}}
function hp(){var h=location.hash.slice(1);if(h.indexOf('p-')===0)openP(h)}
document.querySelectorAll('dialog.pm').forEach(function(dl){dl.querySelector('.pm-x').addEventListener('click',function(){dl.close()});dl.addEventListener('click',function(ev){if(ev.target===dl)dl.close()});dl.addEventListener('close',function(){if(location.hash==='#'+dl.id)history.replaceState(null,'',location.pathname)})});
if(document.querySelector('dialog.pm')){addEventListener('hashchange',hp);hp()}
// filters
var fb=document.querySelectorAll('[data-filter]');
function filt(f){fb.forEach(function(x){x.setAttribute('aria-pressed',x.dataset.filter===f)});document.querySelectorAll('.grid .pc').forEach(function(c){c.hidden=!(f==='todos'||c.dataset.cat.split(' ').indexOf(f)>-1)})}
fb.forEach(function(x){x.addEventListener('click',function(){filt(x.dataset.filter);history.replaceState(null,'',x.dataset.filter==='todos'?location.pathname:'#'+x.dataset.filter)})});
if(fb.length){var h=location.hash.slice(1);filt(h&&h.indexOf('p-')!==0&&document.querySelector('[data-filter="'+h+'"]')?h:'todos');addEventListener('hashchange',function(){var h=location.hash.slice(1);if(document.querySelector('[data-filter="'+h+'"]'))filt(h)})}
// contact form
var f=document.querySelector('form[data-mail]');
if(f){var q=new URLSearchParams(location.search).get('tipo');if(q){var r=f.querySelector('input[name=tipo][value="'+q+'"]');if(r)r.checked=true}
f.addEventListener('submit',function(ev){ev.preventDefault();var o=f.querySelector('.err');o.classList.remove('ok');
var n=f.nombre.value.trim(),c=f.correo.value.trim(),t=f.querySelector('input[name=tipo]:checked'),msg=f.mensaje.value.trim();
if(!n){o.textContent=L('Escriba su nombre.','Please enter your name.');f.nombre.focus();return}
if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(c)){o.textContent=L('Escriba un correo válido.','Please enter a valid email.');f.correo.focus();return}
if(!t){o.textContent=L('Elija qué necesita.','Please choose what you need.');f.querySelector('input[name=tipo]').focus();return}
if(!msg){o.textContent=L('Cuéntenos un poco del proyecto.','Tell us a little about the project.');f.mensaje.focus();return}
var et=f.querySelector('input[name=etapa]:checked');
var K=EN?['Name','Company','Email','Phone','I need','Stage','Location']:['Nombre','Empresa','Correo','Teléfono','Necesito','Etapa','Ubicación'];
var body=K[0]+': '+n+'\n'+K[1]+': '+(f.empresa.value||'-')+'\n'+K[2]+': '+c+'\n'+K[3]+': '+(f.tel.value||'-')+'\n'+K[4]+': '+t.dataset.label+'\n'+K[5]+': '+(et?et.dataset.label:'-')+'\n'+K[6]+': '+(f.ubic.value||'-')+'\n\n'+msg;
location.href='mailto:ana@dynamicpanamabuilders.com?subject='+encodeURIComponent(L('Proyecto: ','Project: ')+t.dataset.label+' — '+n)+'&body='+encodeURIComponent(body);
o.classList.add('ok');o.textContent=L('Se abrió su correo con el mensaje listo. Si no se abrió, escríbanos a ','Your email app opened with the message ready. If it did not open, write to us at ')+'ana@dynamicpanamabuilders.com.'})}
})();
