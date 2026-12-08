(function(){
  var C=window.ENDEMIK_CONTACT||{};
  var nav=document.querySelector('.nav');
  var isStatic=nav.classList.contains('nav--static');
  var onScroll=function(){if(!isStatic)nav.classList.toggle('is-solid',window.scrollY>40)};
  onScroll();window.addEventListener('scroll',onScroll,{passive:true});
  var t=document.querySelector('.nav__toggle');
  t.addEventListener('click',function(){var o=nav.classList.toggle('is-open');t.setAttribute('aria-expanded',o)});
  document.querySelectorAll('.nav__links a').forEach(function(a){a.addEventListener('click',function(){nav.classList.remove('is-open');t.setAttribute('aria-expanded',false)})});

  /* contact links */
  function wa(text){return 'https://wa.me/'+C.whatsapp+(text?'?text='+encodeURIComponent(text):'')}
  if(C.whatsapp){document.querySelectorAll('[data-wa]').forEach(function(a){a.href=wa("Hi ENDEMIK! I'd like to reserve a tee from the Lemur Drop.");a.target='_blank';a.rel='noopener'})}
  var ICON={
    whatsapp:'<svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.4a.5.5 0 0 0 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .1-1.3c0-.1-.2-.2-.5-.3Z"/></svg>',
    facebook:'<svg viewBox="0 0 24 24"><path fill="currentColor" d="M13.5 21v-7.5H16l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4a21 21 0 0 0-2.3-.1c-2.3 0-3.9 1.4-3.9 4V10.5H8v3h2.4V21h3.1Z"/></svg>',
    instagram:'<svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 7.3A4.7 4.7 0 1 0 16.7 12 4.7 4.7 0 0 0 12 7.3Zm0 7.7a3 3 0 1 1 3-3 3 3 0 0 1-3 3Zm6-7.9a1.1 1.1 0 1 1-1.1-1.1A1.1 1.1 0 0 1 18 7.1ZM21 7.2a5.4 5.4 0 0 0-1.5-3.8A5.4 5.4 0 0 0 15.8 2C14.3 2 9.7 2 8.2 2A5.4 5.4 0 0 0 4.4 3.4 5.4 5.4 0 0 0 3 7.2C2.9 8.7 2.9 13.3 3 14.8a5.4 5.4 0 0 0 1.4 3.8A5.4 5.4 0 0 0 8.2 20c1.5.1 6.1.1 7.6 0a5.4 5.4 0 0 0 3.8-1.4 5.4 5.4 0 0 0 1.4-3.8c.1-1.5.1-6.1 0-7.6Zm-2 9.3a3 3 0 0 1-1.7 1.7c-1.2.5-4 .4-5.3.4s-4.1.1-5.3-.4a3 3 0 0 1-1.7-1.7c-.5-1.2-.4-4-.4-5.3s-.1-4.1.4-5.3A3 3 0 0 1 6.7 4.2c1.2-.5 4-.4 5.3-.4s4.1-.1 5.3.4a3 3 0 0 1 1.7 1.7c.5 1.2.4 4 .4 5.3s.1 4.1-.4 5.3Z"/></svg>',
    email:'<svg viewBox="0 0 24 24"><path fill="currentColor" d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2Zm0 4.2-8 5-8-5V6l8 5 8-5Z"/></svg>'
  };
  var channels=[
    {k:'whatsapp',label:'WhatsApp',sub:'Fastest reply. Orders and sizes.',val:C.whatsappDisplay,href:C.whatsapp?wa('Hi ENDEMIK!'):'',cta:'Chat on WhatsApp'},
    {k:'facebook',label:'Facebook',sub:'News, drops and behind the scenes.',val:C.facebookName,href:C.facebook,cta:'Visit the page'},
    {k:'instagram',label:'Instagram',sub:'One species per post.',val:C.instagram?'@'+C.instagram:'',href:C.instagram?'https://instagram.com/'+C.instagram:'',cta:'Follow'},
    {k:'email',label:'Email',sub:'Wholesale, press and partners.',val:C.email,href:C.email?'mailto:'+C.email:'',cta:'Write to us'}
  ];
  var box=document.getElementById('channels');
  if(box){box.innerHTML=channels.map(function(c){
    var live=!!c.href;
    return '<'+(live?'a href="'+c.href+'" target="_blank" rel="noopener"':'div')+' class="channel channel--'+c.k+(live?'':' channel--soon')+'">'+
      '<span class="channel__icon">'+ICON[c.k]+'</span>'+
      '<span class="channel__label">'+c.label+'</span>'+
      '<span class="channel__val">'+(live?c.val:'Coming soon')+'</span>'+
      '<span class="channel__sub">'+c.sub+'</span>'+
      '<span class="channel__cta mono">'+(live?c.cta+' →':'Not live yet')+'</span>'+
    '</'+(live?'a':'div')+'>';}).join('');}
  var fs=document.getElementById('footer-social');
  if(fs){fs.innerHTML=channels.filter(function(c){return c.href}).map(function(c){return '<a href="'+c.href+'" target="_blank" rel="noopener" aria-label="'+c.label+'">'+ICON[c.k]+'</a>'}).join('')}

  var form=document.getElementById('order-form');
  if(form){form.addEventListener('submit',function(e){e.preventDefault();var f=new FormData(form);
    var msg="Hi ENDEMIK! I'm "+f.get('name')+". I'd like to reserve the "+f.get('tee')+", size "+f.get('size')+"."+(f.get('msg')?"\n"+f.get('msg'):'');
    if(C.whatsapp){window.open(wa(msg),'_blank','noopener')}});}

  /* reveal */
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('is-in');io.unobserve(e.target)}})},{threshold:.12});
  document.querySelectorAll('.reveal').forEach(function(el,i){el.style.transitionDelay=(i%4)*80+'ms';io.observe(el)});
  var y=document.getElementById('yr'); if(y) y.textContent=new Date().getFullYear();
})();
