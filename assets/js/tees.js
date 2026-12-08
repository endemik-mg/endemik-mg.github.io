/* T-shirt mockups for Drop 01. Each tee is drawn as SVG: front artwork and back field label. */
(function(){
  var SHIRT='M128 34 L164 20 Q200 52 236 20 L272 34 L372 86 L346 168 L304 150 L304 424 Q200 436 96 424 L96 150 L54 168 L28 86 Z';
  var NECK_F='M164 20 Q200 60 236 20';
  var NECK_B='M164 20 Q200 34 236 20';
  var tees=[
    {id:'maky',name:'Maky tee',latin:'Lemur catta',common:'Ring-tailed lemur · Maky',status:'EN',fabric:'#E8D9BF',ink:'#161616',
     range:'South and southwest',fact:'It spends more time on the ground than any other lemur.',
     front:function(){return ''+
      '<path d="M200 300 C196 236 140 214 156 160 C168 120 236 116 240 156 C243 184 210 190 204 170" fill="none" stroke="#161616" stroke-width="30" stroke-linecap="round"/>'+
      '<path d="M200 300 C196 236 140 214 156 160 C168 120 236 116 240 156 C243 184 210 190 204 170" fill="none" stroke="#F6F3EC" stroke-width="24" stroke-dasharray="13 13" stroke-linecap="butt"/>'+
      '<text x="200" y="352" text-anchor="middle" font-family="Archivo Black" font-size="46" fill="#161616" letter-spacing="2">MAKY</text>'+
      chip(166,366,'EN')+'<text x="210" y="382" font-family="IBM Plex Mono" font-size="11" fill="#161616" font-style="italic">Lemur catta</text>';}},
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
      chip(122,374,'EN')+'<text x="166" y="390" font-family="IBM Plex Mono" font-size="10" fill="#E8D9BF" font-style="italic">Daubentonia madagascariensis</text>';}},
    {id:'sifaka',name:'Sifaka tee',latin:'Propithecus verreauxi',common:"Verreaux's sifaka",status:'CR',fabric:'#1F4D3A',ink:'#F6F3EC',
     range:'South and southwest',fact:'On open ground it crosses in sideways leaps.',
     front:function(){return ''+
      '<circle cx="200" cy="190" r="70" fill="#B5432A"/>'+
      '<path d="M118 262 q22 -46 44 0 q22 -46 44 0 q22 -46 44 0 q22 -46 44 0" fill="none" stroke="#E8D9BF" stroke-width="5" stroke-linecap="round"/>'+
      '<text x="200" y="222" text-anchor="middle" font-family="Archivo Black" font-size="34" fill="#F6F3EC">SIFAKA</text>'+
      '<text x="200" y="318" text-anchor="middle" font-family="Archivo Black" font-size="22" fill="#E8D9BF">SIDEWAYS</text>'+
      '<text x="200" y="344" text-anchor="middle" font-family="Archivo Black" font-size="22" fill="#E8D9BF">BY NATURE.</text>'+
      chip(140,364,'CR')+'<text x="184" y="380" font-family="IBM Plex Mono" font-size="10" fill="#E8D9BF" font-style="italic">Propithecus verreauxi</text>';}},
    {id:'ruffed',name:'Ruffed tee',latin:'Varecia variegata',common:'Black-and-white ruffed lemur',status:'CR',fabric:'#F6F3EC',ink:'#161616',
     range:'Eastern rainforests',fact:'Its loud group calls carry far through the rainforest.',
     front:function(){var r='';for(var i=0;i<28;i++){var a=i/28*Math.PI*2,x1=200+Math.cos(a)*62,y1=200+Math.sin(a)*62,x2=200+Math.cos(a)*(84+(i%2)*10),y2=200+Math.sin(a)*(84+(i%2)*10);r+='<line x1="'+x1.toFixed(1)+'" y1="'+y1.toFixed(1)+'" x2="'+x2.toFixed(1)+'" y2="'+y2.toFixed(1)+'" stroke="#161616" stroke-width="6" stroke-linecap="round"/>';}
      return r+'<circle cx="200" cy="200" r="56" fill="#161616"/>'+
      '<circle cx="180" cy="194" r="12" fill="#FC7F3F"/><circle cx="220" cy="194" r="12" fill="#FC7F3F"/>'+
      '<circle cx="180" cy="194" r="5" fill="#161616"/><circle cx="220" cy="194" r="5" fill="#161616"/>'+
      '<text x="200" y="338" text-anchor="middle" font-family="Archivo Black" font-size="42" fill="#161616">VARECIA</text>'+
      chip(150,356,'CR')+'<text x="194" y="372" font-family="IBM Plex Mono" font-size="10" fill="#161616" font-style="italic">Varecia variegata</text>';}}
  ];
  var CHIP={EN:'#FC7F3F',CR:'#D81E05'};
  function chip(x,y,s){return '<rect x="'+x+'" y="'+y+'" width="36" height="22" rx="6" fill="'+CHIP[s]+'"/><text x="'+(x+18)+'" y="'+(y+16)+'" text-anchor="middle" font-family="Archivo Black" font-size="12" fill="'+(s==='CR'?'#fff':'#161616')+'">'+s+'</text>';}
  function shirt(t,inner,neck){
    return '<svg viewBox="0 0 400 450" role="img" aria-label="'+t.name+'">'+
      '<defs><linearGradient id="sh-'+t.id+'" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity=".10"/><stop offset=".2" stop-color="#000" stop-opacity="0"/><stop offset=".8" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".12"/></linearGradient></defs>'+
      '<path d="'+SHIRT+'" fill="'+t.fabric+'" stroke="rgba(0,0,0,.18)" stroke-width="1.5"/>'+
      '<path d="'+SHIRT+'" fill="url(#sh-'+t.id+')"/>'+
      '<path d="'+neck+'" fill="none" stroke="rgba(0,0,0,.25)" stroke-width="7"/>'+
      '<path d="M96 150 L96 168 M304 150 L304 168" stroke="rgba(0,0,0,.12)" stroke-width="1.5"/>'+
      '<path d="M54 168 L28 86 M346 168 L372 86" stroke="rgba(0,0,0,.0)"/>'+
      inner+'</svg>';
  }
  function back(t){
    var c=t.ink, m='IBM Plex Mono';
    return chip(182,56,t.status)+
      '<text x="200" y="150" text-anchor="middle" font-family="'+m+'" font-size="11" fill="'+c+'" letter-spacing="2">SPECIMEN · DROP 01 · ALA</text>'+
      '<text x="200" y="186" text-anchor="middle" font-family="Archivo Black" font-size="'+(t.latin.length>20?19:26)+'" fill="'+c+'" font-style="italic">'+t.latin+'</text>'+
      '<text x="200" y="210" text-anchor="middle" font-family="'+m+'" font-size="11" fill="'+c+'">'+t.common+'</text>'+
      '<line x1="130" y1="228" x2="270" y2="228" stroke="'+c+'" stroke-dasharray="3 4" stroke-width="1"/>'+
      '<text x="200" y="250" text-anchor="middle" font-family="'+m+'" font-size="10" fill="'+c+'">Madagascar · '+t.range+'</text>'+
      '<text x="200" y="268" text-anchor="middle" font-family="'+m+'" font-size="10" fill="'+c+'" opacity=".75">Only here.</text>'+
      '<text x="200" y="398" text-anchor="middle" font-family="Archivo Black" font-size="15" fill="'+c+'" opacity=".9">ENDEMIK mg</text>';
  }
  var grid=document.getElementById('tee-grid'); if(!grid) return;
  grid.innerHTML=tees.map(function(t){
    return '<article class="tee reveal" data-side="front">'+
      '<div class="tee__stage" style="--fabric:'+t.fabric+'">'+
        '<div class="tee__side tee__front">'+shirt(t,t.front(),NECK_F)+'</div>'+
        '<div class="tee__side tee__back">'+shirt(t,back(t),NECK_B)+'</div>'+
        '<span class="chip chip--'+t.status.toLowerCase()+' tee__chip">'+t.status+'</span>'+
      '</div>'+
      '<div class="tee__info">'+
        '<div><h3>'+t.name+'</h3><p class="mono tee__latin">'+t.latin+' · '+t.common+'</p></div>'+
        '<div class="tee__toggle" role="group" aria-label="View"><button class="is-on" data-v="front">Front</button><button data-v="back">Back</button></div>'+
      '</div>'+
      '<p class="tee__fact">'+t.fact+'</p>'+
      '<p class="mono tee__meta">100% cotton · S to XXL · Price at launch</p>'+
    '</article>';
  }).join('');
  grid.addEventListener('click',function(e){
    var b=e.target.closest('.tee__toggle button'); if(!b) return;
    var card=b.closest('.tee'); card.dataset.side=b.dataset.v;
    card.querySelectorAll('.tee__toggle button').forEach(function(x){x.classList.toggle('is-on',x===b)});
  });
})();
