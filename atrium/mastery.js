'use strict';

// Können sichtbar machen: was sicher sitzt, was noch wackelt, und Belohnungen für echtes Können.

const sureLevel=3;
const masterShare=.8;
const masterBonus=5;
const fortuneBonus=2;

function lessonWords(n){
  return [...vocabulary,...state.custom].filter(w=>w.lesson===n);
}
function lessonMastery(n){
  const words=lessonWords(n);
  const sure=words.filter(w=>(state.cards[w.id]?.level??0)>=sureLevel).length;
  return {sure,total:words.length,share:words.length?sure/words.length:0};
}
function formMastery(){
  const cards=formCards();
  return {sure:cards.filter(c=>(state.cards[c.id]?.level??0)>=sureLevel).length,total:cards.length};
}
const isMaster=n=>Boolean(state.masters?.[n]);
const masterCount=()=>Object.keys(state.masters||{}).length;

// Ein Meistersiegel gibt es, wenn das Lektionssiegel da ist und 80 % der Wörter der Lektion sicher sitzen.
function awardMasters(){
  const fresh=[];
  for(let n=1;n<=30;n++){
    if(isMaster(n)||!state.seals?.[n])continue;
    const m=lessonMastery(n);
    if(m.total&&m.share>=masterShare){(state.masters??={})[n]=today();fresh.push(n)}
  }
  if(fresh.length&&raceUnlockProgress()===9)state.raceCoins=raceCoins()+masterBonus*fresh.length;
  return fresh;
}
// Unerwartete Belohnung nach einer starken Runde. Überraschungen schaden der Lust am Lernen nicht.
function fortune(round){
  if(round.n<6||round.score/round.n<.8||raceUnlockProgress()!==9||Math.random()>=.3)return 0;
  state.raceCoins=raceCoins()+fortuneBonus;
  return fortuneBonus;
}

function areaOf(c){
  if(c.kind==='f')return 'Formen · '+c.topic;
  if(c.kind==='g')return 'Grammatik · '+c.topic;
  return 'Vokabeln · Lektion '+c.lesson;
}
// Wackelig ist eine Aufgabe, die zuletzt falsch beantwortet wurde (Stufe 0 nach einem Versuch).
function shakyCards(){
  return available().filter(c=>state.cards[c.id]&&state.cards[c.id].level===0);
}
function weakAreas(){
  const groups=new Map();
  for(const c of shakyCards()){
    const key=areaOf(c);
    groups.set(key,[...(groups.get(key)||[]),c]);
  }
  return [...groups.entries()].map(([name,cards])=>({name,cards})).sort((a,b)=>b.cards.length-a.cards.length||a.name.localeCompare(b.name)).slice(0,4);
}

function masteryBar(share){
  return '<div class="track mastery-track"><i style="width:'+Math.round(share*100)+'%"></i></div>';
}
function masterySection(){
  const rows=[], untouched=[];
  for(let n=state.lesson;n>=1;n--){
    const m=lessonMastery(n);
    if(!m.total)continue;
    if(n!==state.lesson&&!lessonWords(n).some(w=>state.cards[w.id])){untouched.push(n);continue}
    rows.push('<button class="mastery-row" data-prize="chapter:'+n+'">'+emblem(n,'tiny')+'<span><small>L'+n+(isMaster(n)?' · Meistersiegel':state.seals?.[n]?' · Siegel':'')+'</small><strong>'+esc(lessonTitles[n-1])+'</strong></span>'+
      '<span class="mastery-count">'+m.sure+' / '+m.total+'</span>'+masteryBar(m.share)+'</button>');
  }
  const f=formMastery();
  return '<section class="sheet"><div class="help-label"><h2>Das kannst du sicher</h2>'+helpLink('koennen')+'</div>'+
    '<p>Ein Wort oder eine Form sitzt sicher, wenn du sie mehrmals mit Abstand richtig gelöst hast.</p>'+
    (f.total?'<div class="mastery-forms"><span>Formen-Trainer</span><span class="mastery-count">'+f.sure+' / '+f.total+'</span>'+masteryBar(f.total?f.sure/f.total:0)+'</div>':'')+
    '<div class="mastery-list">'+rows.join('')+'</div>'+(untouched.length?'<p class="spaced">Noch nicht geübt: '+untouched.sort((a,b)=>a-b).map(n=>'L'+n).join(', ')+'. Die Tagesrunde nimmt diese Wörter nach und nach dazu.</p>':'')+'</section>';
}
function weakSection(){
  const areas=weakAreas();
  if(!areas.length)return '<section class="sheet"><h2>Hier wackelt es noch</h2><p class="empty">Gerade wackelt nichts. Falsch gelöste Aufgaben erscheinen hier, bis du sie wieder richtig löst.</p></section>';
  return '<section class="sheet"><div class="row"><h2>Hier wackelt es noch</h2>'+cta('Alles Wackelige üben','weak','repeat')+'</div>'+
    '<div class="library">'+areas.map((a,i)=>'<button class="entry" data-act="weak-'+i+'"><div><strong>'+esc(a.name)+'</strong><br><span>'+count(a.cards.length,'Aufgabe wackelt','Aufgaben wackeln')+'</span></div>'+ic('play')+'</button>').join('')+'</div></section>';
}
function weakRound(type){
  const areas=weakAreas();
  const cards=type==='weak'?shakyCards():areas[Number(type.slice(5))]?.cards||[];
  return mixed(cards).slice(0,8);
}
function masteryLine(){
  const m=lessonMastery(state.lesson);
  return m.total?'L'+state.lesson+': '+m.sure+' von '+count(m.total,'Wort','Wörtern')+' sicher':'';
}
