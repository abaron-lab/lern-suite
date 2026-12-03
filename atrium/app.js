'use strict';
const paths={
 grid:'<rect x="3" y="3" width="7" height="7" rx="1.4"/><rect x="14" y="3" width="7" height="7" rx="1.4"/><rect x="3" y="14" width="7" height="7" rx="1.4"/><rect x="14" y="14" width="7" height="7" rx="1.4"/>',
 book:'<path d="M12 6c-3-2-6-2.5-10-1v14c4-1.5 7-1 10 1 3-2 6-2.5 10-1V5c-4-1.5-7-1-10 1Zm0 0v14"/>',
 temple:'<path d="m2 8 10-5 10 5H2Zm2 3h16M5 19h14M3 22h18M6 13v4m4-4v4m4-4v4m4-4v4"/>',
 chart:'<path d="M3 20h18M6 16v-5m6 5V6m6 10V3"/>',sound:'<path d="M4 9v6h4l5 4V5L8 9H4Zm12 0a4 4 0 0 1 0 6m2-9a8 8 0 0 1 0 12"/>',gear:'<path d="m10 3 .6-1h2.8l.6 2 2 .9 2-.5 1.9 2.2-.7 2 .8 2 1.8 1v2.4l-1.9 1-.7 1.8.5 2-1.9 1.9-2-.5-1.9.8-.9 1.9h-2.6l-.8-2-2-.8-2 .5L3.7 18l.6-2-.8-1.9-1.7-.8v-2.6l1.8-.9.7-2-.5-1.9 2-1.8 2 .5 2-.9Z" transform="translate(1 0) scale(.93)"/><circle cx="12" cy="12" r="3"/>',
 calendar:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 10h18"/>',
 sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',
 play:'<path d="m7 4 13 8-13 8Z" fill="currentColor" stroke="none"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>',
 stack:'<path d="m12 3 10 5-10 5L2 8l10-5Zm-10 9 10 5 10-5M2 16l10 5 10-5"/>',flame:'<path d="M12 2c1 5-4 6-3 11 2-1 4-3 4-5 5 3 7 7 5 11-2 4-10 5-13-1C2 12 9 9 12 2Z"/>',
 repeat:'<path d="M3 11a9 9 0 0 1 15.7-5.6L21 8m0-5v5h-5M21 13a9 9 0 0 1-15.7 5.6L3 16m0 5v-5h5"/>',
 check:'<path d="m4 12 5 5L20 6"/>',x:'<path d="m6 6 12 12m0-12L6 18"/>',plus:'<path d="M12 4v16M4 12h16"/>',cap:'<path d="m2 9 10-5 10 5-10 5-10-5Zm4 3v5q6 5 12 0v-5m4-3v7"/>',
 shield:'<path d="m12 2 8 3v7q0 6-8 10-8-4-8-10V5l8-3Z"/><path d="m8 12 3 3 5-6"/>',pencil:'<path d="m4 16 12-12 4 4L8 20l-5 1 1-5Zm10-10 4 4"/>'
};
const ic=n=>'<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+paths[n]+'</svg>';
const esc=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const main=document.querySelector('main'), modal=document.querySelector('dialog'), dlg=document.querySelector('#dialogcontent');
const storageKey='atrium.lernen.1';
let persistAccountProgress;
function readProgress(key){
  try{return JSON.parse(localStorage.getItem(key)||'null')}catch{return null}
}
function freshProgress(progress){
  return {lesson:9,scope:"mix",custom:[],cards:{},days:{},rounds:[],session:null,
    courseEdition:2,museumEdition:2,...progress};
}
const previousProgress=readProgress(storageKey);
let state=freshProgress(previousProgress);
if(previousProgress&&!previousProgress.museumEdition)delete state.museumEdition;
if(previousProgress&&!previousProgress.courseEdition){
  if(state.lesson===1)state.lesson=9;
  save();
}
function save(){
  if(persistAccountProgress){persistAccountProgress(state);return}
  storeProgress(storageKey,state);
}
function storeProgress(key,progress){
  try{localStorage.setItem(key,JSON.stringify(progress))}
  catch{document.querySelector('#notice').textContent='Dieser Browser kann den Lernstand gerade nicht speichern.'}
}
const today=(offset=0)=>{let d=new Date();d.setDate(d.getDate()+offset);return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')};
const longDate=()=>new Date().toLocaleDateString('de-DE',{weekday:'long',day:'numeric',month:'long'});
const bank=()=>[...vocabulary,...state.custom,...(state.museumWords||[]),...grammar,...sentences,...formCards()];
const available=()=>bank().filter(c=>c.lesson<=state.lesson);
const studyPool=()=>available().filter(c=>state.scope!=='current'||c.lesson===state.lesson);
const bandLabel=n=>n<=15?'Lektionen 1–15':'Lektionen 16–30';
const selectedLesson=()=>'<button class="lesson-picker" data-act="settings">'+ic('book')+'<span><small>Deine Unterrichtslektion</small><strong>L'+state.lesson+' · '+lessonTitles[state.lesson-1]+'</strong></span>'+ic('pencil')+'</button>';
const due=()=>studyPool().filter(c=>state.cards[c.id]?.due<=today());
const count=(n,one,many)=>n+' '+(n===1?one:many);
const mixed=a=>{const b=a.slice();for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b};
function streak(){let offset=state.days[today()]?0:-1,n=0;while(state.days[today(offset)]>0){n++;offset--}return n}
const pages=[['uebersicht','Übersicht','grid'],['vokabeln','Vokabeln','book'],['grammatik','Grammatik','temple'],['lernweg','Lernweg','cap'],['fortschritt','Fortschritt','chart']];
const getRoute=()=>decodeURI(location.hash.slice(1))||'uebersicht';
const go=page=>{if(getRoute()===page)render();else location.hash=page};
const cta=(name,act,icon='play')=>'<button class="btn" data-act="'+act+'">'+ic(icon)+name+'</button>';
const soft=(name,act,icon='')=>'<button class="soft" data-act="'+act+'">'+(icon?ic(icon):'')+name+'</button>';
function intro(title,sub,side=''){return '<section class="intro"><div><div class="eyebrow">ROMA A <i class="middot"></i> KLASSE 6</div><h1>'+title+'</h1><p>'+sub+'</p></div>'+side+'</section>'}
function week(){const day=(new Date().getDay()+6)%7;let labels=['Mo','Di','Mi','Do','Fr','Sa','So'];let n=Math.min(8,state.days[today()]||0);
return '<aside class="week"><div class="panel-title">'+ic('calendar')+'<h2>Deine Lernwoche</h2></div><div class="streak"><span class="flame">'+ic('flame')+'</span><div><strong>'+count(streak(),'Tag','Tage')+' in Folge</strong><small>'+((state.days[today()]||0)>0?'Heute schon gelernt':streak()?'Heute weiterlernen':'Heute beginnt deine Lernserie')+'</small></div></div><div class="days">'+labels.map((a,i)=>{let d=today(i-day),done=!!state.days[d];return '<div class="day '+(i===day?'today ':'')+(done?'done':'')+'" aria-label="'+a+(i===day?', heute':'')+(done?', gelernt':', offen')+'"><i>'+(done?ic('check'):'')+'</i>'+a+'</div>'}).join('')+'</div><div class="goal"><div class="goal-label"><span class="help-label">Tagesziel'+helpLink('tagesziel')+'</span><span>'+n+' / 8 Aufgaben</span></div><div class="track"><i style="width:'+n*12.5+'%"></i></div></div></aside>'}
function area(link,cls,icon,title,desc,foot){return '<a class="area '+cls+'" href="#'+link+'"><div class="tile">'+ic(icon)+'</div><h3>'+title+'</h3><p>'+desc+'</p><div class="card-foot">'+foot+'</div></a>'}
function overview(){let ongoing=state.session;const pool=studyPool();return intro('Dein Lernraum','Salve! Bereit für eine kleine Runde Latein?',selectedLesson())+examBanner()+'<div class="primary-grid"><section class="hero"><img class="art" src="assets/forum.webp" alt=""><div class="hero-content"><div class="eyebrow">'+ic('sun')+' Tägliches Training</div><h2>Deine Tagesrunde</h2><p>'+roundPreview(pool)+'</p><div class="meta"><span>'+ic('clock')+' ca. 6 Min.</span><span>'+ic('stack')+' 10 Aufgaben</span>'+(masteryLine()?'<span>'+ic('check')+' '+masteryLine()+'</span>':'')+'</div>'+cta(ongoing?'Runde fortsetzen':'Training starten',ongoing?'resume':'daily')+'</div></section>'+week()+'</div>'+rewardOverview()+'<div class="section-heading"><h2>Deine Lernbereiche</h2></div><div class="areas">'+area('vokabeln','','book','Vokabeln','Übe lateinische Wörter und ihre Bedeutungen.',count(pool.filter(c=>c.kind==='v').length,'Vokabel','Vokabeln')+' im Lernset')+area('grammatik','blue','temple','Grammatik','Entdecke Formen, Endungen und Satzbau.',(state.scope==='current'?'Lektion '+state.lesson:count(state.lesson,'Lektion','Lektionen')+' freigeschaltet'))+area('wiederholen','purple','repeat','Wiederholen','Festige, was du schon einmal gelernt hast.',count(due().length,'Aufgabe','Aufgaben')+' fällig')+'</div>'+togetherSection()+'<div class="statusline">'+ic('book')+' '+(state.scope==='current'?'Nur Lektion ':'Lernstoff bis Lektion ')+state.lesson+' <button class="textbtn" data-act="settings">Anpassen</button></div>'}
function vocab(){let words=studyPool().filter(c=>c.kind==='v').sort((a,b)=>b.lesson-a.lesson);return intro('Vokabeln','Grundwortschatz und eigene Wörter für deinen Lernstoff.',selectedLesson())+'<section class="sheet"><div class="row"><h2>Dein Wortschatz</h2><div class="actions">'+soft('Wort ergänzen','add','plus')+cta('Vokabeln üben','vtrain')+'</div></div><label class="field">Wort suchen<input class="filter" id="search" type="search" placeholder="Latein oder Deutsch"></label><div class="library" id="wordlist">'+wordList(words)+'</div></section>'}
function wordList(words){return words.map(w=>{const form=lernform(w);return '<div class="entry"><div><small class="word-lesson">Lektion '+w.lesson+'</small><strong lang="la">'+esc(w.latin)+'</strong>'+(form&&form!==w.latin?'<small class="lernform" lang="la">'+esc(form)+'</small>':'')+(derivativeOf(w)?'<small class="lernform">Merkhilfe: '+esc(derivativeOf(w))+'</small>':'')+'</div><span class="word-side">'+esc(w.de)+(canSpeak()?'<button type="button" class="listen-mini" data-speak="'+esc(bareLatin(w))+'" aria-label="Vorlesen: '+esc(w.latin)+'">'+ic('sound')+'</button>':'')+'</span></div>'}).join('')||'<p>Kein passendes Wort gefunden.</p>'}
function formsSheet(){
  const cards=formCards().filter(c=>state.scope!=='current'||c.lesson===state.lesson);
  if(!cards.length)return '';
  const groups=[...new Set(cards.map(c=>c.topic.split(' · ')[0]))];
  const sure=cards.filter(c=>(state.cards[c.id]?.level??0)>=3).length;
  return '<section class="sheet"><div class="row"><div><div class="help-label"><h2>Formen-Trainer</h2>'+helpLink('formen')+'</div><p>Bilde und bestimme Formen mit deinen Vokabeln. '+sure+' von '+cards.length+' Formen sitzen schon sicher.</p></div>'+cta('Formen üben','forms')+'</div><div class="chips">'+groups.map(g=>'<span class="chip">'+esc(g)+'</span>').join('')+'</div></section>';
}
function sentenceSheet(){
  const cards=sentences.filter(c=>c.lesson<=state.lesson&&(state.scope!=='current'||c.lesson===state.lesson));
  if(!cards.length)return '';
  const sure=cards.filter(c=>(state.cards[c.id]?.level??0)>=3).length;
  return '<section class="sheet"><div class="row"><div><div class="help-label"><h2>Satz-Werkstatt</h2>'+helpLink('saetze')+'</div><p>Prädikat und Subjekt finden, Übersetzungen bauen. '+sure+' von '+count(cards.length,'Satz','Sätzen')+' sitzen sicher.</p></div>'+cta('Sätze üben','sentences')+'</div></section>';
}
function gram(){return intro('Grammatik','Übe die Grammatik deiner Auswahl oder starte eine einzelne Lektion.',selectedLesson())+'<section class="sheet">'+chapterNote(state.lesson)+'</section>'+formsSheet()+sentenceSheet()+'<section class="sheet"><div class="row"><h2>Deine Lektionen</h2>'+cta('Grammatik üben','gtrain')+'</div><div class="library">'+lessons.slice(0,state.lesson).map((t,i)=>state.scope==='current'&&i+1!==state.lesson?'':'<button class="entry" data-act="lesson-'+(i+1)+'"><div><span>Lektion '+(i+1)+'</span><br><strong>'+lessonTitles[i]+'</strong><br><span>'+t+'</span></div>'+ic('play')+'</button>').reverse().join('')+'</div></section>'}
function review(){let items=due();return intro('Wiederholen','Hier findest du Wörter und Formen, die wieder an der Reihe sind.')+'<section class="sheet"><div class="row"><h2>'+count(items.length,'fällige Aufgabe','fällige Aufgaben')+'</h2>'+(items.length?cta('Wiederholung starten','review'):'')+'</div>'+(items.length?'<div class="library">'+items.map(c=>'<div class="entry"><strong>'+esc(c.latin||c.topic)+'</strong><span>'+(c.kind==='v'?'Vokabel':'Grammatik')+'</span></div>').join('')+'</div>':'<p class="empty">Alles aufgefrischt! Schwierige Aufgaben erscheinen hier direkt nach dem Üben. Richtig gelöste kommen mit etwas Abstand zurück.</p>'+cta('Tagesrunde starten','daily'))+'</section>'}
let chartWeek=0;
let chartDay;

function dailyAnswerResults(){
  if(state.dayResults)return state.dayResults;
  const results={};
  // Earlier versions only stored the completion date of a round.
  for(const round of state.rounds){
    const previous=results[round.date] ?? {correct:0,incorrect:0};
    if(previous.correct+previous.incorrect+round.n>(state.days[round.date] ?? 0))continue;
    results[round.date]={
      correct:previous.correct+round.score,
      incorrect:previous.incorrect+round.n-round.score
    };
  }
  return results;
}

function chartDate(day){
  return new Date(day+'T12:00:00').toLocaleDateString('de-DE',{day:'2-digit',month:'2-digit'});
}

function answerChart(){
  const results=dailyAnswerResults();
  const dates=Array.from({length:7},(_,i)=>today(i-6-7*chartWeek));
  const [first]=dates, last=dates.at(-1);
  const previous=Object.keys(state.days).some(day=>day<first);
  const rows=dates.map(day=>chartDayResults(day,results));
  const maximum=Math.max(4,2*Math.ceil(Math.max(...rows.map(row=>row.total))/2));
  const selected=rows.find(row=>row.day===chartDay) ?? rows.filter(row=>row.total>0).at(-1) ?? rows.at(-1);
  const kinds=[['correct','Richtig'],['incorrect','Falsch'],['unknown','Ohne Ergebnis']];
  const bars=rows.map(({day,total,correct,incorrect,unknown})=>{
    const segments=[correct,incorrect,unknown].map((n,i)=>
      n?'<span class="'+kinds[i][0]+'" style="height:'+100*n/maximum+'%"></span>':'').join('');
    return '<button type="button" class="chart-day" data-chart-day="'+day+'" aria-pressed="'+(day===selected.day)+
      '" aria-label="'+chartDate(day)+' · '+count(total,'Aufgabe','Aufgaben')+'">'+
      '<span class="chart-column" aria-hidden="true">'+segments+'</span><span class="chart-date" aria-hidden="true">'+chartDate(day)+'</span></button>';
  }).join('');
  return '<section class="sheet answer-chart" aria-labelledby="answer-chart-title">'+
    '<div class="chart-header"><h2 id="answer-chart-title">Antworten pro Tag</h2><div class="chart-nav">'+
      '<button type="button" class="soft" data-chart-shift="1" aria-label="Vorherige Woche" '+(previous?'':'disabled')+'>←</button>'+
      '<span>'+chartDate(first)+' – '+chartDate(last)+'</span>'+
      '<button type="button" class="soft" data-chart-shift="-1" aria-label="Neuere Woche" '+(chartWeek?'':'disabled')+'>→</button></div></div>'+
    '<div class="chart-plot"><div class="chart-scale" aria-hidden="true"><span>'+maximum+'</span><span>'+maximum/2+'</span><span>0</span></div>'+
    '<div class="chart-days">'+bars+'</div></div>'+
    '<ul class="answer-legend">'+kinds.map(([kind,label])=>
      '<li><span class="answer-key '+kind+'" aria-hidden="true"></span>'+label+'</li>').join('')+'</ul>'+
    '<p class="chart-detail" aria-live="polite">'+chartDayDetail(selected)+'</p>'+
    (rows.some(row=>row.unknown)?'<p class="chart-note">Bei manchen älteren Antworten ist nur die Zahl der Aufgaben gespeichert.</p>':'')+
    '</section>';
}

function chartDayResults(day,results){
  const total=state.days[day] ?? 0;
  const {correct=0,incorrect=0}=results[day] ?? {};
  return {day,total,correct,incorrect,unknown:Math.max(0,total-correct-incorrect)};
}

function chartDayDetail({day,total,correct,incorrect,unknown}){
  return '<strong>'+chartDate(day)+'</strong> · '+(total
    ? count(total,'Aufgabe','Aufgaben')+' · '+correct+' richtig · '+incorrect+' falsch'+(unknown?' · '+unknown+' ohne Ergebnis':'')
    : 'Keine Aufgaben bearbeitet');
}

function changeChart(button){
  const chart=button.closest('.answer-chart');
  if(button.dataset.chartDay){
    chartDay=button.dataset.chartDay;
    chart.querySelector('[aria-pressed="true"]').setAttribute('aria-pressed','false');
    button.setAttribute('aria-pressed','true');
    chart.querySelector('.chart-detail').innerHTML=chartDayDetail(chartDayResults(chartDay,dailyAnswerResults()));
    return;
  }
  const shift=Number(button.dataset.chartShift);
  chartWeek+=shift;
  chartDay=undefined;
  chart.outerHTML=answerChart();
  const updated=main.querySelector('.answer-chart');
  (updated.querySelector('[data-chart-shift="'+shift+'"]:enabled') ??
    updated.querySelector('[aria-pressed="true"]'))?.focus({preventScroll:true});
}
function progress(){let total=Object.values(state.days).reduce((a,b)=>a+b,0);return intro('Dein Fortschritt','Hier siehst du, was du schon sicher kannst und wie viel du geübt hast.')+reportSection()+masterySection()+weakSection()+answerChart()+'<div class="stats">'+[[Object.keys(state.days).length,'Lerntage'],[total,'Beantwortete Aufgaben'],[state.rounds.length,'Abgeschlossene Runden']].map(([n,t])=>'<div class="stat"><strong>'+n+'</strong><small>'+t+'</small></div>').join('')+'</div><div class="section-heading"><h2>Deine letzten Runden</h2></div><section class="sheet">'+(state.rounds.length?state.rounds.slice(-10).reverse().map(r=>'<div class="history"><div><strong>'+esc(r.title)+'</strong><br><span class="muted">'+new Date(r.date+'T12:00:00').toLocaleDateString('de-DE')+'</span></div><span>'+r.score+' / '+r.n+' richtig</span></div>').join(''):'<p>Nach deiner ersten Runde siehst du hier dein Ergebnis.</p><div class="spaced">'+cta('Training starten','daily')+'</div>')+'</section><div class="statusline">'+ic('shield')+' Dein Fortschritt wird in diesem Browser gespeichert.</div>'}
function showDialog(body){dlg.innerHTML='<div class="dialog-body">'+body+'</div>';if(!modal.open)modal.showModal()}
function dialogTitle(t){return '<div class="row"><h2>'+t+'</h2><button class="close" data-act="close" aria-label="Schließen">'+ic('x')+'</button></div>'}
const helpTopics={
  unterricht:['Wie stelle ich meine Unterrichtslektion ein?',
    'Tippe in der Übersicht auf „Deine Unterrichtslektion“. Wähle die Geschichte, bei der ihr gerade in der Klasse seid, und tippe auf „Lernstoff speichern“.'],
  saetze:['Was passiert in der Satz-Werkstatt?',
    'Hier übst du ganze Sätze zu den Grammatikthemen deiner Lektionen. Zuerst suchst du Prädikat und Subjekt. Später baust du die deutsche Übersetzung aus Wortkarten zusammen. Vorsicht: Unter den Karten sind auch Fallen.',
    'Mit „Anhören“ liest dir Atrium lateinische Wörter und Sätze vor. Das klappt, wenn dein Gerät eine Sprachausgabe hat.'],
  gemeinsam:['Gemeinsam lernen',
    'Beim Abfragen liest eine andere Person, zum Beispiel deine Mutter oder dein Vater, die Lösung und tippt auf „Gewusst“ oder „Nicht gewusst“. Das zählt wie eine normale Wiederholung.',
    'Beim Lateinduell spielt ihr abwechselnd an einem Gerät. Das Duell ist nur zum Spaß und verändert deinen Lernstand nicht.',
    'Unter Fortschritt findest du den Wochenbericht. Den kannst du teilen oder kopieren und deinen Eltern schicken.'],
  klassenarbeit:['Klassenarbeit planen',
    'Trage Datum und Lektionen der Arbeit ein. Atrium sorgt dann dafür, dass jede Vokabel und Form aus diesem Stoff spätestens am Tag vor der Arbeit noch einmal drankommt.',
    'Auf der Übersicht siehst du den Countdown und wie viele Wörter schon sicher sitzen. Wenn es 80 % sind, bist du bereit und bekommst '+examBonus+' Münzen fürs Wagenrennen (höchstens alle zwei Wochen).',
    'Nach dem Termin verschwindet der Plan von selbst.'],
  koennen:['Wann sitzt etwas sicher?',
    'Jede Aufgabe hat eine Stufe von 0 bis 5. Richtig gelöst steigt sie um eins, falsch gelöst fällt sie auf 0. Ab Stufe 3 sitzt ein Wort oder eine Form sicher. Dafür musst du sie an mindestens drei Tagen mit Abstand richtig lösen.',
    'Unter „Hier wackelt es noch“ stehen Aufgaben, die du zuletzt falsch gelöst hast. Übe sie gezielt, dann verschwinden sie von der Liste.'],
  formen:['Was übt der Formen-Trainer?',
    'Der Formen-Trainer nimmt Wörter aus deinem Wortschatz und lässt dich Formen bilden und bestimmen: zum Beispiel den Ablativ Plural von mons oder die 3. Person Plural Imperfekt von vocare.',
    'Er übt nur, was ihr bis zu deiner Unterrichtslektion gelernt habt. Wenn du eine Form sicher kannst, kommt sie seltener. In jeder Tagesrunde sind zwei Formen-Aufgaben dabei. Auch im Lektionscheck kommen Formen vor.'],
  wiederholen:['Was passiert, wenn ich falsch antworte?',
    'Atrium zeigt dir die richtige Lösung und erklärt sie dir. Am Ende der Runde bekommst du die Aufgabe noch einmal. Am nächsten Tag kommt sie wieder dran.',
    'Richtig gelöste Aufgaben kommen mit wachsendem Abstand zurück: nach 1, 3, 7, 14 und 30 Tagen. So bleibt das Gelernte lange im Gedächtnis.'],
  eintippen:['Warum muss ich manchmal tippen?',
    'Neue Wörter wählst du zuerst aus mehreren Antworten aus. Sobald du ein Wort zweimal gewusst hast, tippst du die Antwort selbst ein. Selbst aufschreiben trainiert dein Gedächtnis stärker als Ankreuzen.',
    'Groß- und Kleinschreibung, Artikel und kleine Tippfehler im Deutschen sind egal. Lateinische Wörter müssen richtig geschrieben sein. Wenn deine deutsche Bedeutung dasselbe meint, tippe auf „Meine Antwort meint dasselbe“.'],
  tagesziel:['Was ist ein Tagesziel?',
    'Beantworte an einem Tag acht Aufgaben. Auch falsche Antworten zählen. In der Übersicht siehst du bei „Deine Lernwoche“, wie viele Aufgaben dir heute noch fehlen.',
    'Morgen kannst du dir ein neues Tagesziel holen. Du kannst auch einen Tag Pause machen. Deine bisherigen Tagesziele bleiben erhalten.'],
  siegel:['Wie bekomme ich ein Lektionssiegel?',
    'Öffne den Lernweg, wähle eine Lektion und starte den Lektionscheck. Löse mindestens sechs von acht Aufgaben richtig. Dann bekommst du für diese Lektion ein Siegel.',
    'Jede Lektion hat ein eigenes Wappenbild. Mit dem Siegel leuchtet es golden, und ein Häkchen zeigt dir, dass du die Lektion geschafft hast.',
    'Sitzen danach 80 % der Wörter einer Lektion sicher, bekommt das Wappen einen Lorbeerkranz: Das ist das Meistersiegel. Ist das Wagenrennen schon freigeschaltet, bekommst du dafür fünf Münzen.',
    'Mit deinen Siegeln wächst auch deine Stadt Rom im Lernweg: vom kleinen Haus bis zum Pantheon. Jedes Meistersiegel setzt einen Stern an ihren Himmel.'],
  spiele:['Wie schalte ich ein Spiel frei?',
    'Schau auf die Spielkarten in der Schatzkammer. Dort steht zum Beispiel „5 Siegel oder 7 Tagesziele“. Sobald du fünf Siegel gesammelt oder an sieben Tagen dein Tagesziel erreicht hast, kannst du spielen.',
    'Für das Wagenrennen deckst du alle neun Fundstücke einer Vitrine auf. An jedem Tag mit vier beantworteten Aufgaben kannst du einen Fund aufdecken. Deine erste Fahrt ist gratis. Ab der Freischaltung bringt jede richtige Antwort beim ersten Versuch eine Münze, eine eingetippte sogar zwei. Hast du alle fälligen Aufgaben aufgefrischt, gibt es einmal am Tag drei Extramünzen. Jede weitere Fahrt kostet acht Münzen.']
};

function helpLink(topic){
  return '<button type="button" class="help-icon" data-help="'+topic+'" aria-label="'+helpTopics[topic][0]+'" title="'+helpTopics[topic][0]+'">?</button>';
}

function showHelp(topic){
  showDialog(dialogTitle('Hilfe')+'<div class="help-topics">'+Object.entries(helpTopics).map(([key,[title,...paragraphs]])=>
    '<details id="help-'+key+'" '+(key===topic?'open':'')+'><summary>'+title+'</summary>'+
      paragraphs.map(p=>'<p>'+p+'</p>').join('')+'</details>').join('')+'</div>');
  if(topic)dlg.querySelector('#help-'+topic+' summary').focus();
}
function lessonOptions(band,selected){
  return lessonTitles.map((t,i)=>(i<15?1:2)===band?'<option value="'+(i+1)+'" '+(selected===i+1?'selected':'')+'>L'+(i+1)+' · '+esc(t)+'</option>':'').join('');
}
function settings(){
  const n=state.lesson,b=n<=15?1:2;
  showDialog(dialogTitle('Deine Unterrichtslektion')+
    '<form id="prefs"><p>Wähle die Geschichte, bei der ihr in der Klasse seid.</p><label class="field">Lektionsbereich<select id="bookrange" class="filter select"><option value="1" '+(b===1?'selected':'')+'>ROMA A · Lektionen 1–15</option><option value="2" '+(b===2?'selected':'')+'>ROMA A · Lektionen 16–30</option></select></label>'+
    '<label class="field">Titel im Buch<select id="chapterpick" name="lesson" class="filter select">'+lessonOptions(b,n)+'</select></label><div class="chapter-topic"><small>Grammatik dieser Lektion</small><span id="chaptertopic">'+lessons[n-1]+'</span></div>'+
    '<label class="field">Lernstoff für deine Übungen<select name="scope" class="filter select"><option value="mix" '+(state.scope!=='current'?'selected':'')+'>Aktuelle Lektion mit Wiederholung</option><option value="current" '+(state.scope==='current'?'selected':'')+'>Nur die aktuelle Lektion</option></select></label>'+
    (state.session?'<p>Wenn du den Lernstoff wechselst, beginnt deine nächste Runde mit der neuen Auswahl. Beantwortete Aufgaben zählen weiter.</p>':'')+
    '<button class="btn">Lernstoff speichern</button><details class="source"><summary>Zum Lernstoff</summary><p>Eigene Übungen zu den Titeln und Grammatikthemen der 30 Lektionen. Der Wortschatz ist eine Auswahl für das Training, ergänzt um einzelne Übungswörter. Wörter aus dem Heft kannst du hinzufügen. <a href="https://www.ccbuchner.de/produkt/roma-a-textband-3028" target="_blank" rel="noopener">Arbeitspläne und Textlexika beim Verlag</a></p></details></form>');
}
document.addEventListener('change',e=>{
  if(e.target.id!=='bookrange'&&e.target.id!=='chapterpick')return;
  const pick=dlg.querySelector('#chapterpick');
  if(e.target.id==='bookrange'){
    const b=Number(e.target.value), selected=(state.lesson<=15?1:2)===b?state.lesson:b===1?1:16;
    pick.innerHTML=lessonOptions(b,selected);
  }
  dlg.querySelector('#chaptertopic').textContent=lessons[Number(pick.value)-1];
});
function addWord(){showDialog(dialogTitle('Eigene Vokabel')+'<form id="wordform"><p>Ergänze ein Wort aus deinem Buch oder Heft.</p><label class="field">Latein<input class="filter" name="latin" maxlength="90" required></label><label class="field">Deutsch<input class="filter" name="de" maxlength="140" required></label><label class="field">Lektion<select class="filter select" name="lesson">'+lessons.slice(0,state.lesson).map((t,i)=>'<option '+(i+1===state.lesson?'selected':'')+' value="'+(i+1)+'">'+(i+1)+'</option>').join('')+'</select></label><p class="form-error" role="alert" id="err"></p><button class="btn">Vokabel speichern</button></form>')}
function ordered(pool){return mixed(pool).sort((a,b)=>priority(a)-priority(b))}
function priority(c){let p=state.cards[c.id];if(!p)return 1;if(p.due<=today())return 0;return 2}
function makeQ(c,wordPool=studyPool()){if(c.kind==='f')return formQuestion(c);if(c.kind==='s')return sentenceQuestion(c);if(c.kind==='g')return {id:c.id,label:'Grammatik · Lektion '+c.lesson,prompt:c.prompt,answer:c.correct,options:mixed([c.correct,...c.wrong]),why:c.why};return vocabQuestion(c,wordPool)}
function begin(type){if(state.session){showDialog(dialogTitle('Runde fortsetzen?')+'<p>Du hast noch eine angefangene Runde. Bereits beantwortete Aufgaben zählen zu deinem Lernziel.</p><div class="actions">'+cta('Fortsetzen','resume')+soft('Neue Runde beginnen','replace-'+type)+'</div>');return}launch(type)}
function launch(type){const pool=type==='review'?available():studyPool();let chosen,title,maker;
if(type==='duel-setup'){state.session=null;save();duelDialog();return}
let checkLesson;
if(type.startsWith('check-')){
  checkLesson=Number(type.slice(6));if(!Number.isInteger(checkLesson)||checkLesson<1||checkLesson>30)return;
  const chapter=bank().filter(c=>c.lesson===checkLesson);
  // Die Formen werden mit dem Wortschatz bis zu dieser Lektion erzeugt.
  const savedLesson=state.lesson;state.lesson=checkLesson;
  const skills=ordered(formCards().filter(c=>c.lesson===checkLesson)).slice(0,2);
  const words=ordered(chapter.filter(c=>c.kind==='v')).slice(0,4);
  const forms=[...skills,...ordered(chapter.filter(c=>c.kind==='g')).slice(0,4-skills.length)];
  chosen=words.flatMap((w,i)=>[w,forms[i]]).filter(Boolean);title='Lektionscheck · L'+checkLesson;
  state.session={title,checkLesson,kind:type,dueAtStart:0,questions:chosen.map(c=>makeQ(c,bank().filter(w=>w.lesson===checkLesson))),index:0,answers:[]};
  state.lesson=savedLesson;save();go('training');return;
}
else if(type==='daily'){chosen=dailyRound(pool);title='Tagesrunde'}
else if(type==='weak'||type.startsWith('weak-')){chosen=weakRound(type);title='Wackelige Aufgaben'}
else if(type==='sentences'){chosen=pickForRound(pool.filter(c=>c.kind==='s'),{size:6,fresh:3});title='Satz-Werkstatt'}
else if(type==='forms'){chosen=pickForRound(pool.filter(c=>c.kind==='f'),{size:8,fresh:3});title='Formen-Trainer'}
else if(type==='oral'){chosen=pickForRound(pool.filter(c=>c.kind==='v'),{size:10,fresh:3});title='Abfrage';maker=oralQuestion}
else if(type==='exam'){chosen=pickForRound(examCards(),{size:10,fresh:4});title='Klassenarbeit üben'}
else{let single=type.startsWith('lesson-');let cards=type==='review'?due():pool.filter(w=>single?w.kind==='g'&&w.lesson===Number(type.slice(7)):w.kind===(type==='vtrain'?'v':'g'));chosen=ordered(cards).slice(0,type==='review'?10:8);title=single?'Grammatik · Lektion '+type.slice(7):({review:'Wiederholung',vtrain:'Vokabeltraining',gtrain:'Grammatiktraining'})[type]}
if(!chosen.length){go('wiederholen');return}const wordPool=checkLesson?bank().filter(c=>c.lesson===checkLesson):studyPool();state.session={title,checkLesson,kind:type,dueAtStart:due().length,questions:chosen.map(c=>maker?maker(c):makeQ(c,wordPool)),index:0,answers:[]};save();go('training')}
function training(){let s=state.session;if(!s)return overview();const answered=s.answers.length>s.index;
return '<div class="question-box"><button class="back" data-act="pause">Runde pausieren</button><section class="sheet"><div class="row"><span class="eyebrow">'+esc(s.title)+'</span><span class="muted">Aufgabe '+(s.index+1)+' / '+s.questions.length+'</span></div><div class="track"><i style="width:'+100*s.index/s.questions.length+'%"></i></div>'+questionView(s)+(answered?'<div class="actions training-actions">'+cta(s.index+1===s.questions.length?'Ergebnis ansehen':'Nächste Aufgabe','next','check')+rewardMilestone()+'</div>':'')+'</section></div>'}
function revealTrainingAction(button){
  if(!button)return;
  button.focus({preventScroll:true});
  const viewport=window.visualViewport;
  const bottom=viewport?viewport.offsetTop+viewport.height:window.innerHeight;
  const clearance=parseFloat(getComputedStyle(button).scrollMarginBottom);
  const overflow=button.getBoundingClientRect().bottom+clearance-bottom;
  if(overflow>0)window.scrollBy({top:overflow,behavior:'instant'});
}
function answer(i){
  const session=state.session;
  if(!session||session.answers.length>session.index)return;
  const question=session.questions[session.index], selected=question.options?.[i];
  if(selected===undefined)return;
  settleAnswer(selected,selected===question.answer);
}
function next(){let s=state.session;if(!s||s.answers.length!==s.index+1)return;if(s.index<s.questions.length-1){s.index++;save();render();return}recordRound(s);state.session=null;save();go('ergebnis')}
function result(){let r=state.rounds.at(-1);if(!r)return overview();
if(r.duel)return '<div class="question-box"><section class="sheet"><div class="eyebrow">'+ic('flame')+' Lateinduell</div><h1 class="result-title">Certamen finitum! Das Duell ist vorbei.</h1>'+duelResult(r)+'<p>Das Duell zählt nicht zu deinem Lernstand. Für deine Wiederholungen spiel eine Tagesrunde.</p><div class="actions spaced">'+cta('Revanche','duel-setup','repeat')+soft('Zur Übersicht','home','grid')+'</div></section></div>';
const retries=r.retries?'<p>Im zweiten Versuch hast du '+r.retryScore+' von '+r.retries+' Aufgaben richtig gelöst.</p>':'';
const masters=(r.newMasters||[]).map(n=>'<aside class="milestone"><span>'+emblem(n,'tiny')+' <strong>Meistersiegel für Lektion '+n+'!'+(raceUnlockProgress()===9?' +'+masterBonus+' Münzen':'')+'</strong></span>'+rewardButton('Ansehen','chapter:'+n,'textbtn')+'</aside>').join('');
const luck=r.fortune?'<aside class="milestone"><span>'+ic('sun')+' <strong>Fortuna lächelt dir zu: +'+count(r.fortune,'Münze','Münzen')+'</strong></span></aside>':'';
const cleared=r.cleared?'<aside class="milestone"><span>'+ic('sun')+' <strong>Alles aufgefrischt!'+(r.clearCoins?' +'+count(r.clearCoins,'Münze','Münzen')+' fürs Wagenrennen':'')+'</strong></span></aside>':'';
const more=studyPool().some(c=>isDue(c)||!cardOf(c));
const examReady=r.examReady?'<aside class="milestone"><span>'+ic('calendar')+' <strong>Bereit für die Klassenarbeit!'+(state.exam?.paid?' +'+examBonus+' Münzen':'')+'</strong></span></aside>':'';
return '<div class="question-box"><section class="sheet"><div class="eyebrow">'+ic('check')+' Runde abgeschlossen</div><h1 class="result-title">Bene factum! Gut gemacht.</h1><div class="result-score">'+r.score+' / '+r.n+'</div><p>Aufgaben beim ersten Versuch richtig gelöst. '+(r.score<r.n?'Schwierige Aufgaben kommen schon morgen wieder.':'Diese Aufgaben kommen mit etwas Abstand zur Wiederholung zurück.')+'</p>'+duelResult(r)+retries+checkResult(r)+examReady+masters+cleared+luck+rewardMilestone()+'<div class="actions spaced">'+cta('Zur Übersicht','home','grid')+(more&&!r.checkLesson?soft('Extrarunde','daily','plus'):'')+(due().length?soft('Wiederholen','review'):'')+'</div></section></div>'}
function render(reset=true){let r=getRoute();document.querySelector('#nav').innerHTML=pages.map(([url,t,icon])=>'<a href="#'+url+'" '+(url===r?'class="active" aria-current="page"':'')+'>'+ic(icon)+t+'</a>').join('');main.innerHTML=({uebersicht:overview,vokabeln:vocab,grammatik:gram,fortschritt:progress,schatzkammer:collection,lernweg:passport,wiederholen:review,training,ergebnis:result}[r]||overview)();if(reset){window.scrollTo({top:0,behavior:'instant'});main.focus({preventScroll:true});if(r==='training')revealTrainingAction(main.querySelector('[data-act="next"]'));main.querySelector('#reply:enabled')?.focus({preventScroll:true})}}
document.querySelector('#settings').innerHTML=ic('gear');document.querySelector('#settings').onclick=settings;
document.querySelector('.header-help').onclick=()=>showHelp();
document.addEventListener('click',event=>{
  const speakButton=event.target.closest('[data-speak]');
  if(speakButton)speakLatin(speakButton.dataset.speak);
  const helpButton=event.target.closest('[data-help]');
  if(helpButton)showHelp(helpButton.dataset.help);
  const chartButton=event.target.closest('[data-chart-shift], [data-chart-day]');
  if(chartButton)changeChart(chartButton);
});
document.addEventListener('click',e=>{let reward=e.target.closest('[data-prize]')?.dataset.prize;if(reward){handleReward(reward);return}let a=e.target.closest('[data-act]')?.dataset.act;if(!a)return;if(a==='close')modal.close();else if(a==='settings')settings();else if(a==='add')addWord();else if(a==='resume'){if(modal.open)modal.close();go('training')}else if(a==='pause'||a==='home')go('uebersicht');else if(a==='next')next();else if(a==='giveup')giveUp();else if(/^(pick-|unpick-|buildcheck)/.test(a))buildAct(a);else if(a==='overrule')overruleAnswer();else if(a.startsWith('oral-'))oralAct(a);else if(a==='exam-plan')examPlanner();else if(a==='exam-remove'){delete state.exam;save();modal.close();render()}else if(a==='share-report')shareReport();else if(a.startsWith('answer-'))answer(Number(a.slice(7)));else if(a.startsWith('replace-')){modal.close();launch(a.slice(8))}else begin(a)});
document.addEventListener('input',e=>{if(e.target.id==='search'){const term=e.target.value.trim().toLocaleLowerCase('de');document.querySelector('#wordlist').innerHTML=wordList(studyPool().filter(w=>w.kind==='v'&&(w.latin+' '+w.de).toLocaleLowerCase('de').includes(term)))}});
document.addEventListener('submit',e=>{e.preventDefault();let f=new FormData(e.target);if(e.target.id==='typed'){answerTyped(f.get('reply')||'');return}if(e.target.id==='duelform'){startDuel(f);return}if(e.target.id==='examform'){if(!saveExam(f))return}else if(e.target.id==='prefs'){const lesson=Number(f.get('lesson'));const scope=f.get('scope')==='current'?'current':'mix';if(lesson<1||lesson>lessonTitles.length)return;if(lesson!==state.lesson||scope!==state.scope)state.session=null;state.lesson=lesson;state.scope=scope}else if(e.target.id==='wordform'){const latin=f.get('latin').trim(),de=f.get('de').trim();if(!latin||!de){document.querySelector('#err').textContent='Bitte fülle beide Wörter aus.';return}if(bank().some(w=>w.latin?.toLowerCase()===latin.toLowerCase()&&w.de.toLowerCase()===de.toLowerCase())){document.querySelector('#err').textContent='Dieses Wortpaar ist schon vorhanden.';return}state.custom.push({id:'u'+crypto.randomUUID(),kind:'v',latin,de,lesson:Number(f.get('lesson'))})}else return;save();modal.close();render()});
modal.addEventListener('click',e=>{if(e.target===modal){const b=modal.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)modal.close()}});
upgradeMuseum();
connectRaceControls();
window.addEventListener('hashchange',()=>{if(modal.open)modal.close();render()});window.addEventListener('pageshow',()=>render(false));render(false);
