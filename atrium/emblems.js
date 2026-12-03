'use strict';

// In Freischaltreihenfolge, mit horizontaler Position und maximaler Größe im Panorama.
const cityBuildings=[
  {name:'Casa',what:'ein kleines Haus',seals:1,art:'assets/rom-casa.webp',x:201,width:49,height:45},
  {name:'Insula',what:'ein Mietshaus',seals:3,art:'assets/rom-insula.webp',x:282,width:55,height:74},
  {name:'Säule',what:'eine Ehrensäule',seals:6,art:'assets/rom-saeule.webp',x:250,width:32,height:88},
  {name:'Tempel',what:'einen Tempel',seals:9,art:'assets/rom-tempel.webp',x:340,width:98,height:77},
  {name:'Triumphbogen',what:'einen Triumphbogen',seals:12,art:'assets/rom-triumphbogen.webp',x:110,width:73,height:75},
  {name:'Aquädukt',what:'eine Wasserleitung',seals:15,art:'assets/rom-aquaedukt.webp',x:550,width:95,height:66},
  {name:'Basilika',what:'eine Markthalle',seals:20,art:'assets/rom-basilika.webp',x:6,width:103,height:76},
  {name:'Kolosseum',what:'das Kolosseum',seals:25,art:'assets/rom-kolosseum.webp',x:440,width:108,height:79},
  {name:'Pantheon',what:'das Pantheon',seals:30,art:'assets/rom-pantheon.webp',x:646,width:70,height:70}
];
const cityStars=[[475,49],[532,50],[206,37],[656,51],[157,34],[563,54],[661,33],[621,44],[173,51],[27,48],[76,33],[48,38],[259,51],[346,46],[543,39],[690,34],[296,45],[576,34],[307,32],[83,50],[122,44],[407,34],[418,45],[356,34],[115,32],[510,37],[441,52],[229,32],[225,50],[507,50]];

// Die 30 Wappen stehen in Lektionsreihenfolge in einem Raster aus sechs Spalten und fünf Zeilen.
function emblem(n,size=''){
  const status=isMaster(n)?'master':state.seals?.[n]?'earned':'open';
  const index=n-1;
  const x=index%6*20;
  const y=Math.floor(index/6)*25;
  return '<span class="emblem '+status+(size?' '+size:'')+'"><span class="emblem-art" style="background-position:'+x+'% '+y+'%" aria-hidden="true"></span></span>';
}
function cityProgress(){
  const seals=sealCount(), built=cityBuildings.filter(b=>seals>=b.seals);
  const next=cityBuildings.find(b=>seals<b.seals);
  return {seals,built,next,stars:masterCount()};
}
function cityScene(){
  const c=cityProgress();
  const buildings=cityBuildings.map(b=>{
    const built=c.seals>=b.seals;
    const label=b.name+(built?'':' · ab '+b.seals+' Siegeln');
    return '<g class="'+(built?'built':'plan')+'"><title>'+esc(label)+'</title>'+
      '<image href="'+b.art+'" x="'+b.x+'" y="'+(147-b.height)+'" width="'+b.width+'" height="'+b.height+'" preserveAspectRatio="xMidYMax meet"'+
      (built?'':' filter="url(#city-outline)"')+'/></g>';
  }).join('');
  const stars=cityStars.slice(0,c.stars).map(([x,y])=>'<path class="star" d="M'+x+' '+(y-5)+' L'+(x+1.5)+' '+(y-1.5)+' L'+(x+5)+' '+y+' L'+(x+1.5)+' '+(y+1.5)+' L'+x+' '+(y+5)+' L'+(x-1.5)+' '+(y+1.5)+' L'+(x-5)+' '+y+' L'+(x-1.5)+' '+(y-1.5)+' Z"/>').join('');
  return '<section class="sheet city"><div class="row"><div><div class="eyebrow">'+ic('temple')+' Roma crescit</div><h2>Dein Rom wächst</h2></div><span class="muted">'+c.built.length+' von '+cityBuildings.length+' Bauwerken</span></div>'+
    '<svg class="city-art" viewBox="0 24 720 130" role="img" aria-label="Deine Stadt mit '+c.built.length+' von '+cityBuildings.length+' Bauwerken und '+count(c.stars,'Stern','Sternen')+'">'+
    '<defs><filter id="city-outline">'+
    '<feMorphology in="SourceAlpha" operator="dilate" radius="0.8" result="edge"/>'+
    '<feComposite in="edge" in2="SourceAlpha" operator="out" result="outline"/>'+
    '<feFlood flood-color="#d5aa80" flood-opacity="0.65"/>'+
    '<feComposite in2="outline" operator="in"/></filter></defs>'+stars+buildings+'</svg>'+
    '<p>'+(c.next?'Mit '+(c.next.seals-c.seals===1?'einem weiteren Siegel':(c.next.seals-c.seals)+' weiteren Siegeln')+' baust du '+c.next.what+'.':'Deine Stadt ist vollständig. Roma aeterna!')+' Jedes Meistersiegel setzt einen Stern an den Himmel'+(c.stars?' (bisher '+c.stars+')':'')+'.</p></section>';
}
// Für das Ergebnis: Welches Bauwerk ist mit dem neuen Siegel dazugekommen?
function newBuilding(sealsBefore){
  return cityBuildings.find(b=>sealsBefore<b.seals&&sealCount()>=b.seals);
}
