'use strict';

// Gemeinsam lernen und Klassenarbeiten vorbereiten.

const examBonus=5;

// Klassenarbeit
const examActive=()=>Boolean(state.exam&&state.exam.date>=today());
const inExam=c=>examActive()&&c.lesson>=state.exam.from&&c.lesson<=state.exam.to;
function daysUntil(date){
  return Math.round((new Date(date+'T12:00:00')-new Date(today()+'T12:00:00'))/864e5);
}
function examCards(){
  if(!examActive())return [];
  return [...vocabulary,...state.custom,...(state.museumWords||[]),...grammar,...sentences].filter(inExam)
    .concat(formCards().filter(inExam));
}
function examReadiness(){
  const words=examCards().filter(c=>c.kind==='v');
  const sure=words.filter(c=>(state.cards[c.id]?.level??0)>=sureLevel).length;
  return {sure,total:words.length,share:words.length?sure/words.length:0};
}
// Vor der Arbeit kommt jede Karte aus dem Prüfungsstoff spätestens am Vortag noch einmal dran.
function examDue(c,due){
  if(!inExam(c))return due;
  const last=state.exam.date>today()?addDays(state.exam.date,-1):state.exam.date;
  return due>last?last:due;
}
function addDays(date,offset){
  const d=new Date(date+'T12:00:00');d.setDate(d.getDate()+offset);
  return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
}
function examBanner(){
  if(!examActive())return '';
  const days=daysUntil(state.exam.date), r=examReadiness();
  const when=days===0?'heute':days===1?'morgen':'in '+days+' Tagen';
  return '<section class="sheet exam-banner"><div class="row"><div><div class="eyebrow">'+ic('calendar')+' Klassenarbeit '+when+'</div>'+
    '<div class="help-label"><h2>Lektion '+state.exam.from+(state.exam.to>state.exam.from?'–'+state.exam.to:'')+'</h2>'+helpLink('klassenarbeit')+'</div>'+
    '<p>'+r.sure+' von '+count(r.total,'Wort','Wörtern')+' sitzen sicher.'+(state.exam.ready?' Du bist bereit!':' Bei 80 % bist du bereit.')+'</p>'+masteryBar(r.share)+'</div>'+
    '<div class="actions">'+cta('Für die Arbeit üben','exam')+soft('Ändern','exam-plan','pencil')+'</div></div></section>';
}
function examPlanner(){
  const e=examActive()?state.exam:{date:addDays(today(),7),from:Math.max(1,state.lesson-2),to:state.lesson};
  const options=sel=>lessonTitles.map((t,i)=>'<option value="'+(i+1)+'" '+(sel===i+1?'selected':'')+'>L'+(i+1)+' · '+esc(t)+'</option>').join('');
  showDialog(dialogTitle('Klassenarbeit planen')+'<form id="examform"><p>Trage ein, wann die Arbeit ist und welche Lektionen drankommen. Atrium wiederholt diesen Stoff bis zum Vortag und zeigt dir, wie bereit du bist.</p>'+
    '<label class="field">Datum<input class="filter" type="date" name="date" min="'+today()+'" value="'+esc(e.date)+'" required></label>'+
    '<label class="field">Von Lektion<select class="filter select" name="from">'+options(e.from)+'</select></label>'+
    '<label class="field">Bis Lektion<select class="filter select" name="to">'+options(e.to)+'</select></label>'+
    '<p class="form-error" role="alert" id="examerr"></p><div class="actions"><button class="btn">Speichern</button>'+(state.exam?'<button type="button" class="soft" data-act="exam-remove">Entfernen</button>':'')+'</div></form>');
}
function saveExam(form){
  const date=String(form.get('date')||''), from=Number(form.get('from')), to=Number(form.get('to'));
  if(!/^\d{4}-\d{2}-\d{2}$/.test(date)||date<today()){dlg.querySelector('#examerr').textContent='Bitte wähle ein Datum ab heute.';return false}
  if(!(from>=1&&to<=30&&from<=to)){dlg.querySelector('#examerr').textContent='Die erste Lektion darf nicht nach der letzten liegen.';return false}
  const old=state.exam;
  state.exam={date,from,to};
  if(old?.ready&&old.date===date)state.exam.ready=old.ready;
  // Bereits geplante Wiederholungen rücken vor den Termin.
  for(const c of examCards()){const p=state.cards[c.id];if(p)p.due=examDue(c,p.due)}
  return true;
}
function examCheck(){
  if(!examActive()||state.exam.ready)return false;
  const r=examReadiness();
  if(r.total&&r.share>=masterShare){
    state.exam.ready=today();
    // Den Bonus gibt es höchstens alle zwei Wochen, damit ein neu eingetragener Termin keine Münzquelle wird.
    if(raceUnlockProgress()===9&&(!state.examPaid||daysUntil(state.examPaid)<=-14)){state.raceCoins=raceCoins()+examBonus;state.examPaid=today();state.exam.paid=true}
    return true;
  }
  return false;
}

// Abfragen lassen: Eine zweite Person liest die Lösung und tippt auf „Gewusst“ oder „Nicht gewusst“.
function oralQuestion(c){
  const form=lernform(c);
  return {id:c.id,type:'oral',label:'Abfrage · Lektion '+c.lesson,prompt:c.latin,answer:c.de,lernform:form&&form!==c.latin?form:'',speak:bareLatin(c),
    why:c.latin+' bedeutet „'+c.de+'“.'+(form&&form!==c.latin?' Lernform: '+form+'.':'')};
}
function oralView(session){
  const i=session.index, q=session.questions[i], answered=session.answers.length>i, shown=answered||session.revealed?.[i];
  return '<p class="muted">Sag die Bedeutung laut'+(q.lernform?' und die Lernform':'')+'. Die andere Person prüft.</p>'+
    (shown?'<div class="oral-solution"><strong>'+esc(q.answer)+'</strong>'+(q.lernform?'<span lang="la">'+esc(q.lernform)+'</span>':'')+'</div>':'')+
    (answered?'':shown?'<div class="actions">'+cta('Gewusst','oral-yes','check')+soft('Nicht gewusst','oral-no','x')+'</div>':'<div class="actions">'+cta('Lösung zeigen','oral-reveal','book')+'</div>');
}
function oralAct(act){
  const session=state.session;
  if(!session||session.answers.length>session.index)return;
  const q=session.questions[session.index];
  if(q.type!=='oral')return;
  if(act==='oral-reveal'){(session.revealed??={})[session.index]=true;save();render(false);main.querySelector('[data-act="oral-yes"]')?.focus({preventScroll:true});return}
  settleAnswer(act==='oral-yes'?'gewusst':'nicht gewusst',act==='oral-yes');
}

// Duell: zwei Personen beantworten abwechselnd je fünf Fragen. Das Duell verändert keinen Lernstand.
function duelDialog(){
  const names=state.duelNames||['',''];
  showDialog(dialogTitle('Lateinduell')+'<form id="duelform"><p>Zwei Personen spielen abwechselnd an diesem Gerät. Jede bekommt fünf Vokabelfragen aus deinem Lernstoff. Wer mehr richtig hat, gewinnt.</p>'+
    '<label class="field">Erste Person<input class="filter" name="p1" maxlength="20" value="'+esc(names[0])+'" placeholder="Du"></label>'+
    '<label class="field">Zweite Person<input class="filter" name="p2" maxlength="20" value="'+esc(names[1])+'" placeholder="Mitspieler"></label>'+
    '<button class="btn">Duell starten</button></form>');
}
function startDuel(form){
  const names=[String(form.get('p1')||'').trim()||'Du',String(form.get('p2')||'').trim()||'Mitspieler'];
  state.duelNames=names;
  const words=mixed(studyPool().filter(c=>c.kind==='v')).slice(0,10);
  if(words.length<2)return;
  const questions=words.map((c,i)=>{
    const q=vocabQuestionMC(c,studyPool());
    return {...q,player:i%2,label:'Duell · '+names[i%2]+' ist dran'};
  });
  state.session={title:'Lateinduell',kind:'duel',duel:{names,scores:[0,0]},questions,index:0,answers:[]};
  save();modal.close();go('training');
}
function vocabQuestionMC(c,pool){
  const reverse=Math.random()<.4, to=reverse?'latin':'de';
  return {id:c.id,prompt:reverse?'Wie heißt „'+c.de+'“ auf Latein?':'Was bedeutet „'+c.latin+'“?',answer:c[to],options:mixed([c[to],...distractorsFor(c,pool,to)]),why:c.latin+' bedeutet „'+c.de+'“.'};
}
function settleDuel(given,correct){
  const session=state.session, q=session.questions[session.index];
  session.answers.push(given);
  (session.results??=[])[session.index]=correct;
  if(correct)session.duel.scores[q.player]++;
  save();render(false);
  revealTrainingAction(main.querySelector('[data-act="next"]'));
}
function duelResult(r){
  if(!r.duel)return '';
  const [a,b]=r.duel.scores, [n1,n2]=r.duel.names;
  const verdict=a===b?'Unentschieden!':(a>b?n1:n2)+' gewinnt!';
  return '<div class="duel-score"><strong>'+esc(verdict)+'</strong><span>'+esc(n1)+' '+a+' : '+b+' '+esc(n2)+'</span></div>';
}

// Wochenbericht für Eltern
function weekReport(){
  const days=Array.from({length:7},(_,i)=>today(-i));
  const results=dailyAnswerResults();
  const learned=days.filter(d=>state.days[d]>0).length;
  const answers=days.reduce((n,d)=>n+(state.days[d]||0),0);
  const right=days.reduce((n,d)=>n+(results[d]?.correct||0),0), wrong=days.reduce((n,d)=>n+(results[d]?.incorrect||0),0);
  const sure=days.reduce((n,d)=>n+(state.sureLog?.[d]||0),0);
  const weak=weakAreas().slice(0,2).map(a=>a.name);
  return {learned,answers,right,wrong,sure,weak,quote:right+wrong?Math.round(100*right/(right+wrong)):0};
}
function reportText(r){
  return 'Atrium · Latein-Wochenbericht ('+new Date().toLocaleDateString('de-DE')+')\n'+
    '• An '+r.learned+' von 7 Tagen gelernt, '+r.answers+' Aufgaben beantwortet\n'+
    '• '+r.quote+' % richtig'+'\n• '+r.sure+' Wörter und Formen neu sicher gelernt\n'+
    '• Unterrichtslektion: L'+state.lesson+' · '+lessonTitles[state.lesson-1]+' ('+masteryLine().replace(/^L\d+: /,'')+')\n'+
    (r.weak.length?'• Übt gerade: '+r.weak.join(', ')+'\n':'')+
    (examActive()?'• Klassenarbeit am '+new Date(state.exam.date+'T12:00:00').toLocaleDateString('de-DE')+': '+examReadiness().sure+' von '+examReadiness().total+' Wörtern sicher\n':'');
}
function reportSection(){
  const r=weekReport();
  return '<section class="sheet"><div class="row"><h2>Diese Woche</h2><button class="soft" data-act="share-report">'+ic('stack')+'Bericht teilen</button></div>'+
    '<div class="week-report"><div><strong>'+r.learned+' / 7</strong><small>Lerntage</small></div><div><strong>'+r.answers+'</strong><small>Aufgaben</small></div><div><strong>'+r.quote+' %</strong><small>richtig</small></div><div><strong>'+r.sure+'</strong><small>neu sicher</small></div></div>'+
    '<p class="muted">Den Bericht kannst du deinen Eltern schicken oder zeigen.</p><p class="form-error" id="reportnote" role="status"></p></section>';
}
async function shareReport(){
  const text=reportText(weekReport());
  const note=document.querySelector('#reportnote');
  try{
    if(navigator.share){await navigator.share({title:'Latein-Wochenbericht',text});return}
    await navigator.clipboard.writeText(text);
    if(note)note.textContent='Der Bericht ist kopiert. Du kannst ihn jetzt in eine Nachricht einfügen.';
  }catch{
    if(note&&!navigator.share)note.textContent='Kopieren hat nicht geklappt. Hier ist der Text: '+text;
  }
}

function togetherSection(){
  return '<div class="section-heading"><div class="help-label"><h2>Gemeinsam lernen</h2>'+helpLink('gemeinsam')+'</div></div><div class="areas together">'+
    '<button class="area" data-act="oral"><div class="tile">'+ic('sound')+'</div><h3>Abfragen lassen</h3><p>Eine andere Person liest die Lösung und sagt dir, ob du es gewusst hast.</p><div class="card-foot">10 Vokabeln</div></button>'+
    '<button class="area blue" data-act="duel-setup"><div class="tile">'+ic('flame')+'</div><h3>Lateinduell</h3><p>Zu zweit abwechselnd antworten. Wer mehr weiß, gewinnt.</p><div class="card-foot">5 Fragen pro Person</div></button>'+
    '<button class="area purple" data-act="exam-plan"><div class="tile">'+ic('calendar')+'</div><h3>Klassenarbeit</h3><p>'+(examActive()?'Geplant für den '+new Date(state.exam.date+'T12:00:00').toLocaleDateString('de-DE')+'.':'Trage den Termin ein. Atrium plant die Wiederholung bis dahin.')+'</p><div class="card-foot">'+(examActive()?'Plan ändern':'Termin eintragen')+'</div></button></div>';
}
