(function(){var VAR=['rv-up','rv-wipe','rv-left','rv-scale','rv-right','rv-up'];
var fine=window.matchMedia('(hover:hover) and (pointer:fine)').matches;
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}})},{threshold:.12,rootMargin:'0px 0px -8% 0px'});
function grid(el){return Array.prototype.filter.call(el.querySelectorAll('div'),function(d){if(d.classList.contains('bi-row'))return false;var s=getComputedStyle(d);return s.display==='grid'&&d.children.length>1&&d.children.length<13})}
function tilt(el){if(!fine||el.dataset.tilt||!document.body.hasAttribute('data-tilt-cards'))return;el.dataset.tilt='1';
  var AMP=7,cur={rx:0,ry:0,s:1,z:0},tgt={rx:0,ry:0,s:1,z:0},raf=null,idle=0;
  el.style.transformStyle='preserve-3d';el.style.willChange='transform';
  function frame(){var k=.13,d=0;
    ['rx','ry','s','z'].forEach(function(p){var diff=tgt[p]-cur[p];cur[p]+=diff*k;d+=Math.abs(diff);});
    el.style.transform='perspective(900px) rotateX('+cur.rx.toFixed(3)+'deg) rotateY('+cur.ry.toFixed(3)+'deg) translateY('+(-cur.z).toFixed(2)+'px) scale('+cur.s.toFixed(4)+')';
    if(d<.0015){idle++}else{idle=0}
    if(idle>6){raf=null;if(tgt.rx===0&&tgt.ry===0&&tgt.s===1){el.style.transform='';}return;}
    raf=requestAnimationFrame(frame);}
  function run(){if(!raf){idle=0;raf=requestAnimationFrame(frame);}}
  el.addEventListener('pointermove',function(e){var r=el.getBoundingClientRect();
    tgt.ry=((e.clientX-r.left)/r.width-.5)*2*AMP;tgt.rx=-((e.clientY-r.top)/r.height-.5)*2*AMP;run();},{passive:true});
  el.addEventListener('pointerenter',function(){tgt.s=1.025;tgt.z=6;el.style.transition='box-shadow .24s cubic-bezier(.2,0,0,1)';el.style.boxShadow='var(--shadow-3)';run();},{passive:true});
  el.addEventListener('pointerleave',function(){tgt.rx=0;tgt.ry=0;tgt.s=1;tgt.z=0;el.style.boxShadow='';run();},{passive:true});}
function scan(){var main=document.querySelector('main');if(!main)return;
Array.prototype.forEach.call(main.children,function(sec,i){
  if(!sec.dataset.rv){sec.dataset.rv='1';if(i>0&&!sec.classList.contains('tick-row')){sec.classList.add('rv',VAR[(i-1)%VAR.length]);io.observe(sec);}}
  grid(sec).forEach(function(g){if(g.dataset.rv)return;g.dataset.rv='1';g.classList.add('rv-stagger');
    Array.prototype.forEach.call(g.children,function(c,ci){c.style.transitionDelay=(ci*70)+'ms';tilt(c);if(!fine||!document.body.hasAttribute('data-tilt-cards'))c.classList.add('hov-lift');});
    io.observe(g);});
});}
var t;new MutationObserver(function(){clearTimeout(t);t=setTimeout(scan,60)}).observe(document.getElementById('root')||document.body,{childList:true,subtree:true});
document.addEventListener('DOMContentLoaded',function(){setTimeout(scan,120)});setTimeout(scan,400);
var TXT='BACK TO TOP · BACK TO TOP · ';
var btn=document.createElement('button');btn.className='btt';btn.type='button';btn.setAttribute('aria-label','回到顶部');
var ring=document.createElement('div');ring.className='btt-ring';
Array.prototype.forEach.call(TXT,function(ch,i){var s=document.createElement('span');s.textContent=ch;
  var deg=(360/TXT.length)*i;s.style.transform='rotate('+deg+'deg) translate(0,-38px) translateX(-50%)';s.style.fontSize='11px';ring.appendChild(s);});
var disc=document.createElement('div');disc.className='btt-disc';
disc.innerHTML='<svg class="btt-arrow" viewBox="0 0 24 24" stroke-linecap="square"><path d="M12 19V5M6 11l6-6 6 6"/></svg>';
btn.appendChild(ring);btn.appendChild(disc);
btn.addEventListener('click',function(){window.scrollTo({top:0,behavior:'smooth'})});
document.addEventListener('DOMContentLoaded',function(){document.body.appendChild(btn)});
if(document.readyState!=='loading')document.body.appendChild(btn);
var onS=function(){btn.classList.toggle('show',window.scrollY>420)};onS();window.addEventListener('scroll',onS,{passive:true});

/* page transition: black circle wipe */
var reduce=window.matchMedia('(prefers-reduced-motion:reduce)').matches;
var pt=document.createElement('div');pt.className='pt instant cover';
function mountPT(){document.body.appendChild(pt);requestAnimationFrame(function(){pt.classList.remove('instant');requestAnimationFrame(function(){pt.classList.remove('cover')})});}
if(!reduce){if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',mountPT)}else{mountPT()}
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a');if(!a)return;
  var href=a.getAttribute('href');if(!href||href.charAt(0)==='#'||a.target==='_blank'||e.metaKey||e.ctrlKey||e.shiftKey)return;
  if(!/\.html(\?|#|$)/.test(href))return;
  e.preventDefault();pt.classList.add('cover');setTimeout(function(){location.href=href},480);});
window.addEventListener('pageshow',function(ev){if(ev.persisted){pt.classList.remove('cover')}});}

/* fluorescent red cursor with drag trail */
if(fine&&!reduce){document.documentElement.classList.add('has-cur');
  var cur=document.createElement('div');cur.className='cur';
  var mountC=function(){document.body.appendChild(cur)};
  if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',mountC)}else{mountC()}
  var down=false,last=0;
  document.addEventListener('pointermove',function(e){cur.classList.add('on');
    var hot=!!(e.target.closest&&e.target.closest('a,button,[role="button"],input,select,textarea,image-slot'));
    cur.classList.toggle('glow',hot);
    cur.style.transform=(down?'scale(.72)':'');
    cur.style.left=e.clientX+'px';cur.style.top=e.clientY+'px';
  },{passive:true});
  document.addEventListener('pointerdown',function(e){down=true;
    var n=3+Math.floor(Math.random()*4);
    for(var k=0;k<n;k++){(function(){
      var t=document.createElement('div');t.className='cur-b';
      var sz=4+Math.random()*6;t.style.width=sz+'px';t.style.height=sz+'px';
      t.style.left=e.clientX+(Math.random()*14-7)+'px';t.style.top=e.clientY+(Math.random()*6-3)+'px';
      t.style.setProperty('--fall',(36+Math.random()*54).toFixed(0)+'px');
      t.style.setProperty('--drift',(Math.random()*40-20).toFixed(0)+'px');
      t.style.animationDelay=(Math.random()*90).toFixed(0)+'ms';
      document.body.appendChild(t);setTimeout(function(){t.remove()},900);})();}
  },{passive:true});
  document.addEventListener('pointerup',function(){down=false},{passive:true});
  document.addEventListener('mouseleave',function(){cur.classList.remove('on')});
}})();