/* Smooth scroll (Lenis-style, no dependency): wheel input sets a target, the page eases toward it every
   frame with window.scrollTo, so sticky sections and every scroll listener see a smooth, continuous scroll.
   Off for touch, reduced motion, ctrl-zoom, and inside scrollable children / modals / [data-lenis-prevent]. */
(function(){
  if (!matchMedia('(hover:hover) and (pointer:fine)').matches || matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  var root=document.documentElement, LERP=.1, target=scrollY, cur=scrollY, raf=0, mine=false;
  root.style.scrollBehavior='auto';
  function max(){ return root.scrollHeight-innerHeight; }
  function scrollableParent(el){
    for(; el && el!==document.body; el=el.parentElement){
      if(el.hasAttribute && el.hasAttribute('data-lenis-prevent')) return true;
      var cs=getComputedStyle(el);
      if(/(auto|scroll)/.test(cs.overflowY) && el.scrollHeight>el.clientHeight+1) return true;
      if(cs.position==='fixed' && el.getAttribute('role')==='dialog') return true;
    }
    return false;
  }
  function loop(){
    cur+=(target-cur)*LERP;
    if(Math.abs(target-cur)<.4) cur=target;
    mine=true; scrollTo(0,cur);
    raf=cur===target?0:requestAnimationFrame(loop);
  }
  addEventListener('wheel',function(e){
    if(e.ctrlKey||e.defaultPrevented||root.classList.contains('reel-lock')||root.style.overflow==='hidden') return;
    if(scrollableParent(e.target)) return;
    e.preventDefault();
    var d=e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?innerHeight:1);
    if(!raf){ cur=scrollY; target=scrollY; }
    target=Math.max(0,Math.min(max(),target+d));
    if(!raf) raf=requestAnimationFrame(loop);
  },{passive:false});
  // keyboard, scrollbar drag, anchor jumps: stay in sync
  addEventListener('scroll',function(){ if(mine){ mine=false; return; } if(!raf){ cur=target=scrollY; } },{passive:true});
  // in-page links ease too
  document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('a[href^="#"]'); if(!a||e.defaultPrevented) return;
    var id=a.getAttribute('href').slice(1), el=id&&document.getElementById(id); if(!el) return;
    e.preventDefault(); cur=scrollY;
    target=Math.max(0,Math.min(max(),el.getBoundingClientRect().top+scrollY-96));
    history.pushState(null,'','#'+id); if(!raf) raf=requestAnimationFrame(loop);
  });
  addEventListener('resize',function(){ target=Math.min(target,max()); });
})();
