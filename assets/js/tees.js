/* T-shirt mockups for Drop 01. Each tee is drawn as SVG: front artwork and back field label. */
(function(){
  /* Oversized boxy cut: dropped shoulders, wide elbow-length sleeves, straight longer body. */
  var SHIRT='M160 30 Q200 58 240 30 L312 50 Q348 62 364 102 L390 188 L312 214 L304 192 L306 440 Q200 448 94 440 L96 192 L88 214 L10 188 L36 102 Q52 62 88 50 Z';
  var tees=[
    {id:'maky',name:'Maky tee',latin:'Lemur catta',common:'Ring-tailed lemur · Maky',status:'EN',fabric:'#E8D9BF',ink:'#161616',
     range:'South and southwest',fact:'It spends more time on the ground than any other lemur.',
     front:function(){return ''+
      '<path d="M200 300 C196 236 140 214 156 160 C168 120 236 116 240 156 C243 184 210 190 204 170" fill="none" stroke="#161616" stroke-width="30" stroke-linecap="round"/>'+
      '<path d="M200 300 C196 236 140 214 156 160 C168 120 236 116 240 156 C243 184 210 190 204 170" fill="none" stroke="#F6F3EC" stroke-width="24" stroke-dasharray="13 13" stroke-linecap="butt"/>'+
      '<text x="200" y="352" text-anchor="middle" font-family="Archivo Black" font-size="46" fill="#161616" letter-spacing="2">MAKY</text>'+
      tag(366,'EN','Lemur catta','#161616');}},
    {id:'ayeaye',name:'Stay Nosy tee',latin:'Daubentonia madagascariensis',common:'Aye-aye',status:'EN',fabric:'#161616',ink:'#F6F3EC',
     range:'East, north and west',fact:'It taps on wood and listens for grubs.',
     front:function(){return ''+
      '<path d="M128 170 Q120 112 168 124 Q170 156 150 186 Z" fill="none" stroke="#E8D9BF" stroke-width="4"/>'+
      '<path d="M272 170 Q280 112 232 124 Q230 156 250 186 Z" fill="none" stroke="#E8D9BF" stroke-width="4"/>'+
      '<circle cx="172" cy="208" r="30" fill="#FC7F3F"/><circle cx="228" cy="208" r="30" fill="#FC7F3F"/>'+
      '<circle cx="172" cy="208" r="11" fill="#161616"/><circle cx="228" cy="208" r="11" fill="#161616"/>'+
      '<circle cx="177" cy="202" r="4" fill="#F6F3EC"/><circle cx="233" cy="202" r="4" fill="#F6F3EC"/>'+
      '<path d="M200 244 L200 262" stroke="#E8D9BF" stroke-width="4" stroke-linecap="round"/>'+
      '<text x="200" y="318" text-anchor="middle" font-family="Archivo Black" font-size="40" fill="#F6F3EC">STAY</text>'+
      '<text x="200" y="358" text-anchor="middle" font-family="Archivo Black" font-size="40" fill="#F6F3EC">NOSY.</text>'+
      tag(374,'EN','Daubentonia madagascariensis','#E8D9BF');}},
    {id:'sifaka',name:'Sifaka tee',latin:'Propithecus verreauxi',common:"Verreaux's sifaka",status:'CR',fabric:'#1F4D3A',ink:'#F6F3EC',
     range:'South and southwest',fact:'On open ground it crosses in sideways leaps.',
     front:function(){return ''+
      '<circle cx="200" cy="190" r="70" fill="#B5432A"/>'+
      '<path d="M118 262 q22 -46 44 0 q22 -46 44 0 q22 -46 44 0 q22 -46 44 0" fill="none" stroke="#E8D9BF" stroke-width="5" stroke-linecap="round"/>'+
      '<text x="200" y="222" text-anchor="middle" font-family="Archivo Black" font-size="34" fill="#F6F3EC">SIFAKA</text>'+
      '<text x="200" y="318" text-anchor="middle" font-family="Archivo Black" font-size="22" fill="#E8D9BF">SIDEWAYS</text>'+
      '<text x="200" y="344" text-anchor="middle" font-family="Archivo Black" font-size="22" fill="#E8D9BF">BY NATURE.</text>'+
      tag(364,'CR','Propithecus verreauxi','#E8D9BF');}},
    {id:'ruffed',name:'Ruffed tee',latin:'Varecia variegata',common:'Black-and-white ruffed lemur',status:'CR',fabric:'#F6F3EC',ink:'#161616',
     range:'Eastern rainforests',fact:'Its loud group calls carry far through the rainforest.',
     front:function(){var r='';for(var i=0;i<28;i++){var a=i/28*Math.PI*2,x1=200+Math.cos(a)*62,y1=200+Math.sin(a)*62,x2=200+Math.cos(a)*(84+(i%2)*10),y2=200+Math.sin(a)*(84+(i%2)*10);r+='<line x1="'+x1.toFixed(1)+'" y1="'+y1.toFixed(1)+'" x2="'+x2.toFixed(1)+'" y2="'+y2.toFixed(1)+'" stroke="#161616" stroke-width="6" stroke-linecap="round"/>';}
      return r+'<circle cx="200" cy="200" r="56" fill="#161616"/>'+
      '<circle cx="180" cy="194" r="12" fill="#FC7F3F"/><circle cx="220" cy="194" r="12" fill="#FC7F3F"/>'+
      '<circle cx="180" cy="194" r="5" fill="#161616"/><circle cx="220" cy="194" r="5" fill="#161616"/>'+
      '<text x="200" y="338" text-anchor="middle" font-family="Archivo Black" font-size="42" fill="#161616">VARECIA</text>'+
      tag(356,'CR','Varecia variegata','#161616');}}
  ];
  // Back view: flat-lay blank tees (previous mockups).
  var FLAT={maky:{id:'1651761179569-4ba2aa054997',tint:'#E8D9BF',x:30,y:26,w:40,tone:'light'},ayeaye:{id:'1610502778270-c5c6f4c7d575',tint:'',x:32,y:32,w:36,tone:'dark'},sifaka:{id:'1706550633351-293b55daccf4',tint:'',x:37,y:28,w:33,tone:'dark'},ruffed:{id:'1778671394516-8270eac13c42',tint:'',x:31,y:31,w:38,tone:'light'}};
  // Front view: people wearing plain tees. x/y/w are % of the 4:5 frame.
  var MODEL={
    maky:{id:'1745450056204-49a9cd52db91',crop:'focalpoint&fp-x=.55&fp-y=.66&fp-z=1.6',x:31,y:40,w:30,tone:'light',shade:.1,
          patch:{x:28,y:46,w:32,h:21,c:'204,178,155'}},
    ayeaye:{id:'1793518808366-9711a4b0b703',crop:'center',x:34,y:36,w:32,tone:'dark'},
    sifaka:{id:'1656613070958-d95f43885f99',crop:'center',x:38.5,y:56,w:25,tone:'dark'},
    ruffed:{id:'1688990982651-a5d751773eff',crop:'center',x:37.5,y:32,w:28,tone:'light'}
  };
  // Slight fabric warp plus speckled ink, applied to every print.
  if(!document.getElementById('endemik-ink')){
    document.body.insertAdjacentHTML('beforeend','<svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="endemik-ink" x="-5%" y="-5%" width="110%" height="110%">'+
      '<feTurbulence type="fractalNoise" baseFrequency=".012 .02" numOctaves="2" seed="7" result="w"/>'+
      '<feDisplacementMap in="SourceGraphic" in2="w" scale="9" xChannelSelector="R" yChannelSelector="G" result="d"/>'+
      '<feTurbulence type="fractalNoise" baseFrequency="1.2" numOctaves="1" seed="3" result="g"/>'+
      '<feColorMatrix in="g" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -2.4 0 0 0 2.25" result="m"/>'+
      '<feComposite in="d" in2="m" operator="in"/></filter></svg>');
  }
  function mock(t,side){
    var isBack=side==='back', P=isBack?FLAT[t.id]:MODEL[t.id];
    var src='https://images.unsplash.com/photo-'+P.id+'?auto=format&fit=crop&crop='+(P.crop||'center')+'&w=800&h=1000&q=80';
    var art= isBack
      ? '<svg viewBox="100 84 200 320" preserveAspectRatio="xMidYMin meet">'+back(t)+'</svg>'
      : '<svg viewBox="96 100 208 312" preserveAspectRatio="xMidYMin meet">'+t.front()+'</svg>';
    var w=isBack?P.w*.92:P.w, pa=P.patch;
    return '<div class="mock mock--'+P.tone+(isBack?' mock--back':'')+'">'+
      '<img class="mock__photo" src="'+src+'" alt="'+t.name+' '+side+', photo mockup" loading="lazy">'+
      (P.tint?'<span class="mock__tint" style="background:'+P.tint+'"></span>':'')+
      (pa?'<span class="mock__patch" style="left:'+pa.x+'%;top:'+pa.y+'%;width:'+pa.w+'%;height:'+pa.h+'%;background:radial-gradient(closest-side,rgb('+pa.c+') 62%,rgba('+pa.c+',0) 100%)"></span>':'')+
      '<div class="mock__print" style="left:'+(P.x+(P.w-w)/2)+'%;top:'+P.y+'%;width:'+w+'%">'+art+'</div>'+
      '<img class="mock__shade" src="'+src+'" alt="" aria-hidden="true" loading="lazy"'+(P.shade!=null?' style="opacity:'+P.shade+'"':'')+'>'+
    '</div>';
  }
  var CHIP={EN:'#D81E05',CR:'#8C1304'};
  function tag(y,s,latin,fill){return chip(182,y,s)+'<text x="200" y="'+(y+40)+'" text-anchor="middle" font-family="IBM Plex Mono" font-size="11" fill="'+fill+'" font-style="italic">'+latin+'</text>';}
  function chip(x,y,s){return '<rect x="'+x+'" y="'+y+'" width="36" height="22" rx="6" fill="'+CHIP[s]+'"/><text x="'+(x+18)+'" y="'+(y+16)+'" text-anchor="middle" font-family="Archivo Black" font-size="12" fill="#fff">'+s+'</text>';}
  function dark(hex){var n=parseInt(hex.slice(1),16);return ((n>>16)*.3+((n>>8)&255)*.59+(n&255)*.11)<90;}
  function shirt(t,inner,side){
    var k=t.id+'-'+side, d=dark(t.fabric), sh=d?'#000':'#3a2a12', hi=d?'#fff':'#fff';
    var so=d?.55:.15, ho=d?.07:.12;
    var neck = side==='front'
      ? '<path d="M160 30 Q200 16 240 30 Q200 58 160 30 Z" fill="'+sh+'" opacity="'+(d?.6:.22)+'"/>'+
        '<path d="M160 30 Q200 58 240 30 L247 34 Q200 72 153 34 Z" fill="'+t.fabric+'"/>'+
        '<path d="M160 30 Q200 58 240 30 L247 34 Q200 72 153 34 Z" fill="'+sh+'" opacity="'+(d?.25:.08)+'"/>'+
        '<path d="M154 37 Q200 74 246 37" fill="none" stroke="'+sh+'" stroke-opacity="'+(d?.6:.25)+'" stroke-width="1" stroke-dasharray="3 3"/>'
      : '<path d="M160 30 Q200 40 240 30 L247 34 Q200 48 153 34 Z" fill="'+sh+'" opacity="'+(d?.3:.1)+'"/>'+
        '<path d="M154 38 Q200 52 246 38" fill="none" stroke="'+sh+'" stroke-opacity="'+(d?.6:.25)+'" stroke-width="1" stroke-dasharray="3 3"/>';
    return '<svg viewBox="0 0 400 470" role="img" aria-label="'+t.name+', '+side+'">'+
      '<defs>'+
        '<clipPath id="c-'+k+'"><path d="'+SHIRT+'"/></clipPath>'+
        '<filter id="b-'+k+'" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="7"/></filter>'+
        '<filter id="n-'+k+'"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="4"/><feColorMatrix values="0 0 0 0 .5  0 0 0 0 .5  0 0 0 0 .5  0 0 0 .09 0"/></filter>'+
        '<linearGradient id="g-'+k+'" x1="0" x2="1"><stop offset="0" stop-color="'+sh+'" stop-opacity="'+(so*.7)+'"/><stop offset=".22" stop-color="'+sh+'" stop-opacity="0"/><stop offset=".78" stop-color="'+sh+'" stop-opacity="0"/><stop offset="1" stop-color="'+sh+'" stop-opacity="'+(so*.8)+'"/></linearGradient>'+
        '<radialGradient id="h-'+k+'" cx=".5" cy=".32" r=".5"><stop offset="0" stop-color="'+hi+'" stop-opacity="'+ho+'"/><stop offset="1" stop-color="'+hi+'" stop-opacity="0"/></radialGradient>'+
      '</defs>'+
      '<ellipse cx="200" cy="452" rx="150" ry="10" fill="#000" opacity=".5" filter="url(#b-'+k+')"/>'+
      '<path d="'+SHIRT+'" fill="'+t.fabric+'"/>'+
      '<g clip-path="url(#c-'+k+')">'+
        '<g transform="translate(0,8)">'+inner+'</g>'+
        '<rect width="400" height="470" fill="url(#g-'+k+')"/>'+
        '<rect width="400" height="470" fill="url(#h-'+k+')"/>'+
        '<g fill="'+sh+'" filter="url(#b-'+k+')" opacity="'+so+'">'+
          '<path d="M96 196 Q128 250 112 330 L100 330 Z"/><path d="M304 196 Q272 250 288 330 L300 330 Z"/>'+
          '<path d="M30 120 Q60 150 84 200 L60 200 Z"/><path d="M370 120 Q340 150 316 200 L340 200 Z"/>'+
          '<path d="M150 440 Q160 400 170 440 Z"/><path d="M236 440 Q248 392 262 440 Z"/>'+
          '<path d="M96 58 Q100 120 98 192 L106 192 Q108 120 104 56 Z" opacity=".6"/><path d="M304 58 Q300 120 302 192 L294 192 Q292 120 296 56 Z" opacity=".6"/>'+
        '</g>'+
        '<g fill="'+hi+'" filter="url(#b-'+k+')" opacity="'+(d?.06:.18)+'">'+
          '<path d="M126 230 Q150 300 136 400 L146 400 Q160 300 136 230 Z"/><path d="M270 236 Q250 300 262 400 L254 400 Q240 300 262 236 Z"/>'+
        '</g>'+
        '<rect width="400" height="470" filter="url(#n-'+k+')"/>'+
      '</g>'+
      '<g fill="none" stroke="'+sh+'" stroke-opacity="'+(d?.55:.22)+'" stroke-width="1">'+
        '<path d="M92 52 Q102 120 97 192"/><path d="M308 52 Q298 120 303 192"/>'+
        '<path d="M14 176 L86 201" stroke-dasharray="3 3"/><path d="M386 176 L314 201" stroke-dasharray="3 3"/>'+
        '<path d="M96 430 Q200 438 304 430" stroke-dasharray="3 3"/>'+
      '</g>'+
      neck+
      '<path d="'+SHIRT+'" fill="none" stroke="'+(d?'#fff':sh)+'" stroke-opacity="'+(d?.16:.16)+'" stroke-width="1.2"/>'+
      '</svg>';
  }
  function back(t){
    var c=t.ink, m='IBM Plex Mono';
    return chip(182,88,t.status)+
      '<text x="200" y="156" text-anchor="middle" font-family="'+m+'" font-size="11" fill="'+c+'" letter-spacing="2">SPECIMEN · DROP 01 · ALA</text>'+
      '<text x="200" y="192" text-anchor="middle" font-family="Archivo Black" font-size="'+(t.latin.length>20?17:26)+'" fill="'+c+'" font-style="italic"'+(t.latin.length>20?' textLength="196" lengthAdjust="spacingAndGlyphs"':'')+'>'+t.latin+'</text>'+
      '<text x="200" y="216" text-anchor="middle" font-family="'+m+'" font-size="11" fill="'+c+'">'+t.common+'</text>'+
      '<line x1="130" y1="234" x2="270" y2="234" stroke="'+c+'" stroke-dasharray="3 4" stroke-width="1"/>'+
      '<text x="200" y="256" text-anchor="middle" font-family="'+m+'" font-size="10" fill="'+c+'">Madagascar · '+t.range+'</text>'+
      '<text x="200" y="274" text-anchor="middle" font-family="'+m+'" font-size="10" fill="'+c+'" opacity=".75">Only here.</text>'+
      '<text x="200" y="398" text-anchor="middle" font-family="Archivo Black" font-size="15" fill="'+c+'" opacity=".9">ENDEMIK mg</text>';
  }
  window.ENDEMIK_TEE=function(id,side){var t=tees.filter(function(x){return x.id===id})[0];return t?shirt(t,side==='back'?back(t):t.front(),side||'front')+'':'';};
  document.querySelectorAll('[data-tee]').forEach(function(el){var t=tees.filter(function(x){return x.id===el.dataset.tee})[0];if(t)el.innerHTML=mock(t,'front')});
  var grid=document.getElementById('tee-grid'); if(!grid) return;
  grid.innerHTML=tees.map(function(t,i){
    return '<article class="tee reveal" data-side="front">'+
      '<div class="tee__stage">'+
        '<div class="tee__side tee__front">'+mock(t,'front')+'</div>'+
        '<div class="tee__side tee__back">'+mock(t,'back')+'</div>'+
        '<span class="chip chip--'+t.status.toLowerCase()+' tee__chip">'+t.status+'</span>'+
        '<span class="tee__no mono">0'+(i+1)+'</span>'+
        '<div class="tee__toggle" role="group" aria-label="View"><button class="is-on" data-v="front">Front</button><button data-v="back">Back</button></div>'+
      '</div>'+
      '<div class="tee__info">'+
        '<h3>'+t.name+'</h3>'+
        '<span class="tee__swatch" style="background:'+t.fabric+'" title="Fabric colour"></span>'+
      '</div>'+
      '<p class="mono tee__latin">'+t.latin+' · '+t.common+'</p>'+
      '<p class="tee__fact">'+t.fact+'</p>'+
      '<p class="mono tee__meta">Oversized · 100% cotton · S–XXL</p>'+
    '</article>';
  }).join('');
  grid.addEventListener('click',function(e){
    var b=e.target.closest('.tee__toggle button'); if(!b) return;
    var card=b.closest('.tee'); card.dataset.side=b.dataset.v;
    card.querySelectorAll('.tee__toggle button').forEach(function(x){x.classList.toggle('is-on',x===b)});
  });
})();
