(function(){
  var nav=document.querySelector('.nav');
  var onScroll=function(){nav.classList.toggle('is-solid',window.scrollY>40)};
  onScroll();window.addEventListener('scroll',onScroll,{passive:true});
  var t=document.querySelector('.nav__toggle');
  t.addEventListener('click',function(){var o=nav.classList.toggle('is-open');t.setAttribute('aria-expanded',o)});
  document.querySelectorAll('.nav__links a').forEach(function(a){a.addEventListener('click',function(){nav.classList.remove('is-open');t.setAttribute('aria-expanded',false)})});
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('is-in');io.unobserve(e.target)}})},{threshold:.12});
  document.querySelectorAll('.reveal').forEach(function(el,i){el.style.transitionDelay=(i%4)*80+'ms';io.observe(el)});
  document.getElementById('yr').textContent=new Date().getFullYear();
})();
