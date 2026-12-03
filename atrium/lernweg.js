'use strict';

let passBand=null;
function chapterNote(n){
  const note=lessonNotes[n-1];
  return '<article class="lesson-note"><div class="eyebrow">'+ic('book')+' Merkkarte · L'+n+'</div><h3>'+esc(lessons[n-1])+'</h3><p>'+esc(note.rule)+'</p><blockquote><strong lang="la">'+esc(note.example)+'</strong><span>'+esc(note.translation)+'</span></blockquote><p>'+esc(note.tip)+'</p></article>';
}
function inspectChapter(n){
  if(!Number.isInteger(n)||n<1||n>30)return;
  const passed=state.seals?.[n];
  showDialog(dialogTitle('L'+n+' · '+lessonTitles[n-1])+'<div class="chapter-emblem">'+emblem(n,'large')+'<p>'+(isMaster(n)?'Dein Wappen trägt den Lorbeer des Meistersiegels.':passed?'Dein Wappen für diese Lektion leuchtet. Mit 80 % sicheren Wörtern bekommt es den Lorbeerkranz.':'Mit dem Siegel leuchtet dieses Wappen in Gold.')+'</p></div>'+chapterNote(n)+
    '<p>Beim Lektionscheck übst du vier Wörter und vier Aufgaben zu Grammatik und Formen aus dieser Lektion. Ab sechs richtigen Antworten bekommst du dein Siegel.</p>'+
    (passed?'<p class="seal-info">'+ic('check')+' Siegel erhalten am '+shortDay(passed)+'</p>':'')+masterInfo(n)+
    '<div class="actions">'+rewardButton('Lektionscheck starten','check:'+n,'btn')+rewardButton('Als Unterrichtslektion wählen','select:'+n)+'</div>');
}
function masterInfo(n){
  const m=lessonMastery(n);
  if(!m.total)return '';
  if(isMaster(n))return '<p class="seal-info master-info">'+ic('shield')+' Meistersiegel seit '+shortDay(state.masters[n])+' · '+m.sure+' von '+m.total+' Wörtern sitzen sicher</p>';
  const need=Math.ceil(m.total*masterShare)-m.sure;
  return '<p>'+m.sure+' von '+count(m.total,'Wort','Wörtern')+' sitzen sicher. '+(state.seals?.[n]?'Noch '+count(Math.max(need,0),'sicheres Wort','sichere Wörter')+' bis zum Meistersiegel.':'Mit dem Siegel und 80 % sicheren Wörtern bekommst du das Meistersiegel.')+'</p>';
}
function passport(){
  const band=passBand??(state.lesson>15?2:1),start=(band-1)*15;
  const cards=lessonTitles.slice(start,start+15).map((title,i)=>{
    const n=start+i+1,passed=state.seals?.[n];
    return '<button class="entry course-entry" data-prize="chapter:'+n+'"><span class="emblem-wrap" '+(isMaster(n)?'title="Meistersiegel"':passed?'title="Siegel"':'')+'>'+emblem(n)+(passed?'<span class="emblem-badge">'+ic(isMaster(n)?'shield':'check')+'</span>':'')+'</span><span><small>Lektion '+n+(n===state.lesson?' · Im Unterricht':'')+'</small><strong>'+esc(title)+'</strong><small>'+esc(lessons[n-1])+'</small></span></button>';
  }).join('');
  return intro('Dein Lektionspass','Wähle eine Geschichte, lies die Merkkarte und sammle dein Lektionssiegel.')+
    '<section class="sheet course-status"><div><div class="eyebrow">Dein Kursstand</div><div class="help-label"><h2>'+sealCount()+' von 30 Siegeln</h2>'+helpLink('siegel')+'</div><p>Sechs richtige Antworten in einem Lektionscheck bringen dir ein Siegel. Sitzen danach 80 % der Wörter einer Lektion sicher, wird es zum Meistersiegel'+(masterCount()?' (bisher '+masterCount()+')':'')+'. Du kannst überall einsteigen.</p></div>'+rewardButton('Zu L'+state.lesson+' · '+lessonTitles[state.lesson-1],'chapter:'+state.lesson,'btn')+'</section>'+cityScene()+
    '<div class="section-heading"><h2>Die Lektionen</h2></div><div class="actions pass-tabs">'+[1,2].map(b=>'<button class="soft" aria-pressed="'+(b===band)+'" data-prize="band:'+b+'">'+(b===1?'Lektionen 1–15':'Lektionen 16–30')+'</button>').join('')+'</div><div class="library">'+cards+'</div>';
}
function recordRound(s){
  const firstTries=s.questions.filter(q=>!isRetry(q)).length;
  const retries=s.questions.map((q,i)=>[q,i]).filter(([q])=>isRetry(q));
  const round={title:s.title,n:firstTries,score:firstTryScore(s),date:today()};
  if(retries.length){round.retries=retries.length;round.retryScore=retries.filter(([,i])=>isRight(s,i)).length}
  const score=round.score;
  // Ein Duell verändert keinen Lernstand und bringt keine Belohnungen.
  if(s.duel){round.duel={names:s.duel.names,scores:s.duel.scores};state.rounds.push(round);return}
  if((s.kind==='daily'||s.kind==='review')&&s.dueAtStart>0&&!due().length&&state.clearedDay!==today()){
    state.clearedDay=today();round.cleared=true;
    if(raceUnlockProgress()===9){state.raceCoins=raceCoins()+clearBonus;round.clearCoins=clearBonus}
  }
  if(s.checkLesson){
    round.checkLesson=s.checkLesson;round.passed=score>=6;
    if(round.passed){
      state.seals??={};
      if(!state.seals[s.checkLesson]){
        const before=openAdventures(), sealsBefore=sealCount();
        state.seals[s.checkLesson]=today();round.newSeal=true;
        round.unlocked=openAdventures().filter(id=>!before.includes(id));
        const building=newBuilding(sealsBefore);if(building)round.building=building.name;
        if(sealCount()===30)state.courseFinished=today();
      }
    }
  }
  round.newMasters=awardMasters();
  if(!round.newMasters.length)delete round.newMasters;
  if(!s.checkLesson){const coins=fortune(round);if(coins)round.fortune=coins}
  if(examCheck())round.examReady=true;
  state.rounds.push(round);
}
function checkResult(r){
  if(!r.checkLesson)return '';
  const n=r.checkLesson;
  const games=(r.unlocked||[]).map(id=>{const a=adventures.find(g=>g.id===id);return rewardButton('Neu · '+a.name,'game:'+id,'btn')}).join('');
  const built=r.building?cityBuildings.find(b=>b.name===r.building):null;
  const art=r.newSeal?'<div class="check-emblem">'+emblem(n,'large')+'<span>Dein Wappen für „'+esc(lessonTitles[n-1])+'“ leuchtet jetzt.</span></div>':'';
  const city=built?'<aside class="milestone"><span>'+ic('temple')+' <strong>Neues Bauwerk in deinem Rom: '+esc(built.name)+'</strong></span>'+rewardButton('Ansehen','passport','textbtn')+'</aside>':'';
  return art+city+'<div class="check-result"><strong>'+(r.passed?(r.newSeal?'Neues Siegel für Lektion '+n+'!':'Lektionscheck erneut bestanden.'):'Für dein Siegel brauchst du sechs richtige Antworten.')+'</strong><div class="actions">'+games+rewardButton(r.passed?'Zum Lektionspass':'Merkkarte ansehen',r.passed?'passport':'chapter:'+n)+'</div></div>';
}
