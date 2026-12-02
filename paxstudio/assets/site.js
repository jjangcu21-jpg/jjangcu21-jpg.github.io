(function(){
  var d=document, root=d.documentElement;
  root.classList.remove('no-js');

  // header border on scroll
  var top=d.querySelector('.top');
  if(top){addEventListener('scroll',function(){top.classList.toggle('scrolled',scrollY>8)},{passive:true})}

  // products dropdown
  d.querySelectorAll('.menu>button').forEach(function(b){
    b.addEventListener('click',function(e){e.stopPropagation();var m=b.parentNode;var o=m.classList.toggle('open');b.setAttribute('aria-expanded',o)});
  });
  d.addEventListener('click',function(){d.querySelectorAll('.menu.open').forEach(function(m){m.classList.remove('open');m.querySelector('button').setAttribute('aria-expanded','false')})});

  // mobile nav
  var burger=d.querySelector('.burger'), mnav=d.querySelector('.mnav');
  if(burger&&mnav){burger.addEventListener('click',function(){var o=mnav.classList.toggle('open');burger.setAttribute('aria-expanded',o);d.body.style.overflow=o?'hidden':''})}

  // reveal
  var els=d.querySelectorAll('.rv');
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.08,rootMargin:'0px 0px -40px 0px'});
    els.forEach(function(el){io.observe(el)});
  }else{els.forEach(function(el){el.classList.add('in')})}

  // featured reel
  var reel=d.querySelector('.feature-reel');
  if(reel){
    var slides=reel.querySelectorAll('.slide'), dots=reel.querySelectorAll('.reel-dots button'), i=0, timer;
    var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
    function show(n){slides[i].classList.remove('on');dots[i].classList.remove('on');i=(n+slides.length)%slides.length;slides[i].classList.add('on');void dots[i].offsetWidth;dots[i].classList.add('on')}
    function play(){clearInterval(timer);if(!reduce)timer=setInterval(function(){show(i+1)},6000)}
    dots.forEach(function(b,n){b.addEventListener('click',function(){show(n);play()})});
    reel.addEventListener('mouseenter',function(){clearInterval(timer)});
    reel.addEventListener('mouseleave',play);
    play();
  }

  // gallery scroll buttons
  d.querySelectorAll('[data-scroll]').forEach(function(b){
    b.addEventListener('click',function(){var g=d.getElementById(b.dataset.scroll);g.scrollBy({left:(b.dataset.dir==='l'?-1:1)*g.clientWidth*.8,behavior:'smooth'})});
  });

  // lightbox
  var lb=d.querySelector('.lb');
  if(lb){
    var img=lb.querySelector('img'), cnt=lb.querySelector('.count'), set=[], k=0;
    function open(list,n){set=list;k=n;draw();lb.classList.add('on');d.body.style.overflow='hidden'}
    function draw(){img.src=set[k].dataset.full;img.alt=set[k].querySelector('img').alt;cnt.textContent=(k+1)+' / '+set.length}
    function close(){lb.classList.remove('on');d.body.style.overflow=''}
    d.querySelectorAll('.gallery').forEach(function(g){
      var items=[].slice.call(g.querySelectorAll('button[data-full]'));
      items.forEach(function(b,n){b.addEventListener('click',function(){open(items,n)})});
    });
    lb.querySelector('.x').addEventListener('click',close);
    lb.querySelector('.pv').addEventListener('click',function(e){e.stopPropagation();k=(k-1+set.length)%set.length;draw()});
    lb.querySelector('.nx').addEventListener('click',function(e){e.stopPropagation();k=(k+1)%set.length;draw()});
    lb.addEventListener('click',function(e){if(e.target===lb)close()});
    addEventListener('keydown',function(e){if(!lb.classList.contains('on'))return;if(e.key==='Escape')close();if(e.key==='ArrowLeft')lb.querySelector('.pv').click();if(e.key==='ArrowRight')lb.querySelector('.nx').click()});
  }

  // video
  d.querySelectorAll('.video-card').forEach(function(c){
    c.addEventListener('click',function(){
      if(c.dataset.yt){var f=d.createElement('iframe');f.src='https://www.youtube-nocookie.com/embed/'+c.dataset.yt+'?autoplay=1&rel=0';f.allow='autoplay; encrypted-media; picture-in-picture';f.allowFullscreen=true;f.title=c.getAttribute('aria-label')||'Trailer';c.replaceChildren(f)}
      else if(c.dataset.src){var v=d.createElement('video');v.src=c.dataset.src;v.controls=true;v.autoplay=true;v.playsInline=true;if(c.dataset.poster)v.poster=c.dataset.poster;c.replaceChildren(v)}
      c.style.cursor='default';
    },{once:true});
  });
})();
