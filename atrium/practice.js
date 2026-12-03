'use strict';

// Lernlogik der Übungsrunden: Dosierung, Antwortauswahl, Eintippen und Bewertung.

const roundPlan={v:{size:5,fresh:4},s:{size:1,fresh:1},g:{size:2,fresh:1},f:{size:2,fresh:1}};
const reviewDays=[0,1,3,7,14,30];
const typedFromLevel=2;
const clearBonus=3;

const cardOf=c=>state.cards[c.id];
const isDue=c=>Boolean(cardOf(c)&&cardOf(c).due<=today());
const isRetry=q=>Boolean(q.retry);

// Fällige Karten zuerst, dann wenige neue, zuletzt Karten mit der niedrigsten Stufe.
function pickForRound(pool,{size,fresh:freshCap}){
  const dueCards=mixed(pool.filter(isDue)).sort((a,b)=>cardOf(a).due.localeCompare(cardOf(b).due)||cardOf(a).level-cardOf(b).level);
  const unseen=pool.filter(c=>!cardOf(c));
  const fresh=[...mixed(unseen.filter(c=>c.lesson===state.lesson)),...mixed(unseen.filter(c=>c.lesson!==state.lesson)).sort((a,b)=>a.lesson-b.lesson)];
  const freshSlots=Math.min(fresh.length,dueCards.length>=size?1:Math.min(freshCap,size-dueCards.length));
  const chosen=[...dueCards.slice(0,size-freshSlots),...fresh.slice(0,freshSlots)];
  if(chosen.length<size){
    const ids=new Set(chosen.map(c=>c.id));
    const refresh=mixed(pool.filter(c=>cardOf(c)&&!ids.has(c.id))).sort((a,b)=>cardOf(a).level-cardOf(b).level||cardOf(a).due.localeCompare(cardOf(b).due));
    chosen.push(...refresh.slice(0,size-chosen.length));
    // Ohne Karten zum Auffrischen füllen neue Aufgaben die Runde auf, etwa beim ersten Start.
    chosen.push(...fresh.slice(freshSlots,freshSlots+size-chosen.length));
  }
  return mixed(chosen);
}
function dailyRound(pool){
  const said=pickForRound(pool.filter(c=>c.kind==='s'),roundPlan.s);
  const words=pickForRound(pool.filter(c=>c.kind==='v'),{...roundPlan.v,size:roundPlan.v.size+roundPlan.s.size-said.length});
  // Der Satz kommt in die Mitte der Runde, wenn die ersten Wörter wach gemacht haben.
  words.splice(2,0,...said);
  const skills=pickForRound(pool.filter(c=>c.kind==='f'),roundPlan.f);
  const questions=pickForRound(pool.filter(c=>c.kind==='g'),{...roundPlan.g,size:roundPlan.g.size+roundPlan.f.size-skills.length});
  // Grammatik und Formen abwechselnd zwischen die Vokabeln setzen.
  const grammarSide=[];
  for(let i=0;i<Math.max(questions.length,skills.length);i++){
    if(questions[i])grammarSide.push(questions[i]);
    if(skills[i])grammarSide.push(skills[i]);
  }
  const round=[];
  for(let i=0;i<Math.max(words.length,grammarSide.length);i++){
    if(words[i])round.push(words[i]);
    if(grammarSide[i])round.push(grammarSide[i]);
  }
  return round;
}
function roundPreview(pool){
  const dueCount=pool.filter(isDue).length, unseen=pool.filter(c=>!cardOf(c)).length;
  if(dueCount)return count(dueCount,'Aufgabe ist','Aufgaben sind')+' zum Wiederholen fällig.';
  if(unseen)return 'Heute lernst du neue Wörter und Formen kennen.';
  return 'Frische deine Vokabeln auf und übe die Grammatik deiner Lektion.';
}

// Wortart grob aus dem Eintrag ableiten, damit falsche Antworten nicht schon über die Wortart auffallen.
function wordClass(w){
  const de=w.de.trim().toLowerCase(), la=w.latin.replace(/\(.*?\)/g,'').trim().toLowerCase();
  const article=de.match(/^(der|die|das)\s/);
  if(article)return 'n:'+article[1];
  if(/(are|ere|ire|ari|eri|iri|sse|ferre|velle|nolle|malle|fieri|qui|uti|odi|fore)$/.test(la))return 'v';
  if(/^(per|ex|semper|inter|propter|praeter|super|subter|pariter|mox|satis|nuper|magis|foris|minus|prius|potius|aliter|iterum|vix|rursus|prorsus|intus|funditus|penitus)$/.test(la))return 'o';
  if(!la.includes(' ')&&/(us|er|is|ns|x|ior|ax)$/.test(la)&&!/^(sich|ich|du|er|wir|ihr)\b/.test(de))return 'a';
  return 'o';
}
function editDistance(a,b){
  if(a===b)return 0;
  let row=Array.from({length:b.length+1},(_,i)=>i);
  for(let i=1;i<=a.length;i++){
    const next=[i];
    for(let j=1;j<=b.length;j++)next[j]=Math.min(row[j]+1,next[j-1]+1,row[j-1]+(a[i-1]===b[j-1]?0:1));
    row=next;
  }
  return row[b.length];
}
const senseList=text=>text.toLowerCase().split(/[,;]/).map(s=>s.replace(/\(.*?\)/g,'').trim()).filter(Boolean);
function distractorsFor(c,pool,to,n=3){
  const own=senseList(c.de);
  const candidates=pool.filter(w=>w.kind==='v'&&w.id!==c.id&&w[to]!==c[to]&&w.latin!==c.latin&&!senseList(w.de).some(s=>own.includes(s)));
  const kind=wordClass(c), family=kind.split(':')[0];
  const exact=candidates.filter(w=>wordClass(w)===kind);
  const sameFamily=candidates.filter(w=>wordClass(w).split(':')[0]===family);
  const base=exact.length>=n?exact:sameFamily.length>=n?sameFamily:candidates;
  const limit=Math.max(1,Math.floor(c.latin.length/3));
  const lookAlikes=mixed(base.filter(w=>editDistance(w.latin.toLowerCase(),c.latin.toLowerCase())<=limit));
  const picked=[];
  for(const w of [...lookAlikes.slice(0,1),...mixed(base)]){
    if(picked.length>=n)break;
    if(!picked.some(p=>p[to]===w[to]))picked.push(w);
  }
  return picked.map(w=>w[to]);
}

// Eingetippte Antworten tolerant vergleichen: Groß- und Kleinschreibung, Umlaute, Artikel und kleine Tippfehler.
function foldAnswer(text,lang){
  let s=String(text).toLowerCase().replace(/\(.*?\)/g,' ').replace(/ä/g,'ae').replace(/ö/g,'oe').replace(/ü/g,'ue').replace(/ß/g,'ss');
  s=s.normalize('NFD').replace(/[̀-ͯ]/g,'');
  if(lang==='la')s=s.replace(/j/g,'i');
  return s.replace(/[^a-z0-9 ]+/g,' ').replace(/\s+/g,' ').trim();
}
function answerVariants(text,lang){
  const parts=lang==='la'?String(text).split(/[\/,;]/):String(text).split(/[,;\/]/);
  const variants=new Set();
  for(const part of parts){
    const folded=foldAnswer(part,lang);
    if(!folded)continue;
    variants.add(folded);
    if(lang==='de'){
      const bare=folded.replace(/^(der|die|das|den|dem|ein|eine|einen) /,'');
      variants.add(bare);variants.add(bare.replace(/^sich /,''));
    }
  }
  return [...variants];
}
function gradeTyped(question,reply){
  const parts=String(reply).split(/[,;\/]/).filter(part=>foldAnswer(part,question.lang));
  if(parts.length>1){
    const grades=parts.map(part=>gradeSingle(question,part));
    if(grades.every(g=>g==='right'))return 'right';
    if(grades.every(g=>g!=='wrong'))return 'close';
  }
  return gradeSingle(question,reply);
}
function gradeSingle(question,reply){
  const given=foldAnswer(reply,question.lang);
  if(!given)return 'wrong';
  const tries=question.lang==='de'?[given,given.replace(/^(der|die|das|den|dem|ein|eine|einen) /,'')]:[given];
  const variants=answerVariants(question.accept||question.answer,question.lang);
  if(tries.some(t=>variants.includes(t)))return 'right';
  const close=tries.some(t=>variants.some(v=>{
    const allowed=v.length>=9?2:v.length>=4?1:0;
    return allowed&&editDistance(t,v)<=allowed;
  }));
  return close?'close':'wrong';
}

function vocabQuestion(c,wordPool){
  const level=cardOf(c)?.level??0;
  const typed=level>=typedFromLevel;
  const reverse=Math.random()<(level>=3?.5:typed?.3:.28);
  const from=reverse?'de':'latin', to=reverse?'latin':'de';
  const form=lernform(c);
  const hint=derivativeOf(c);
  const base={id:c.id,label:'Vokabeln · Lektion '+c.lesson,answer:c[to],speak:bareLatin(c),speakAfter:reverse,
    why:c.latin+' bedeutet „'+c.de+'“.'+(form&&form!==c.latin?' Lernform: '+form+'.':'')+(hint?' Merkhilfe: '+hint+'.':'')};
  // Bekannte Wörter fragen manchmal nach der Lernform: Genitiv, Genus oder Perfekt.
  const formAsk=level>=1&&Math.random()<.35?lernformQuestion(c):null;
  if(formAsk)return {...base,label:'Lernform · Lektion '+c.lesson,...formAsk};
  if(typed)return {...base,type:'input',lang:reverse?'la':'de',
    prompt:reverse?'Schreibe auf Latein: „'+c.de+'“':'Was bedeutet „'+c.latin+'“? Schreibe es auf Deutsch.'};
  return {...base,prompt:reverse?'Wie heißt „'+c.de+'“ auf Latein?':'Was bedeutet „'+c.latin+'“?',
    options:mixed([c[to],...distractorsFor(c,wordPool,to)])};
}

function isRight(session,i){
  const result=session.results?.[i];
  if(result!==undefined&&result!==null)return result;
  return session.answers[i]===session.questions[i].answer;
}
function coinValue(question,correct){
  if(!correct||isRetry(question))return 0;
  return question.type==='input'||question.type==='build'?2:1;
}
function firstTryScore(session){
  return session.questions.reduce((sum,q,i)=>sum+(!isRetry(q)&&i<session.answers.length&&isRight(session,i)?1:0),0);
}

// Speichert eine Antwort, aktualisiert den Karteikasten und reiht falsche Aufgaben am Rundenende noch einmal ein.
function settleAnswer(given,correct,note){
  const session=state.session, i=session.index, question=session.questions[i];
  if(session.duel)return settleDuel(given,correct);
  session.answers.push(given);
  (session.results??=[])[i]=correct;
  if(note)(session.notes??={})[i]=note;
  const oldLevel=state.cards[question.id]?.level??0;
  (session.before??={})[i]=oldLevel;
  if(raceUnlockProgress()===9)state.raceCoins=raceCoins()+coinValue(question,correct);
  const level=correct?Math.min(oldLevel+1,5):0;
  scheduleCard(question.id,level,oldLevel);
  if(!correct&&!isRetry(question)){
    session.questions.push({...question,retry:true,...(question.options?{options:mixed(question.options)}:{})});
  }
  const day=today();
  state.dayResults??=dailyAnswerResults();
  const results=state.dayResults[day]??={correct:0,incorrect:0};
  results[correct?'correct':'incorrect']++;
  state.days[day]=(state.days[day]||0)+1;
  save();
  render(false);
  revealTrainingAction(main.querySelector('[data-act="next"]'));
}
// Speichert den neuen Lernstand. Vor einer Klassenarbeit rückt die nächste Wiederholung vor den Termin.
function scheduleCard(id,level,oldLevel){
  const card=typeof examActive==='function'&&examActive()?bank().find(c=>c.id===id):null;
  const due=today(reviewDays[level]);
  state.cards[id]={level,due:card?examDue(card,due):due};
  if(level>=sureLevel&&oldLevel<sureLevel){const day=today();(state.sureLog??={})[day]=(state.sureLog[day]||0)+1}
}
function answerTyped(reply){
  const session=state.session;
  if(!session||session.answers.length>session.index)return;
  const question=session.questions[session.index];
  if(question.type!=='input')return;
  const grade=gradeTyped(question,reply);
  // Bei deutschen Bedeutungen zählt ein Tippfehler als richtig, beim lateinischen Wort entscheidet die Schreibweise.
  const correct=grade==='right'||(grade==='close'&&question.lang==='de');
  settleAnswer(String(reply).trim(),correct,grade==='close'?'close':'');
}
// Eine eigene deutsche Bedeutung kann das Kind als richtig werten. Münzen gibt es dafür nur eine.
function overruleAnswer(){
  const session=state.session;
  if(!session)return;
  const i=session.index, question=session.questions[i];
  if(question?.type!=='input'||question.lang!=='de'||session.results?.[i]!==false||session.overruled?.[i]||session.answers.length!==i+1)return;
  session.results[i]=true;
  (session.overruled??={})[i]=true;
  const retry=session.questions.findIndex((q,j)=>j>i&&isRetry(q)&&q.id===question.id);
  if(retry>=0)session.questions.splice(retry,1);
  const level=Math.min((session.before?.[i]??0)+1,5);
  scheduleCard(question.id,level,session.before?.[i]??0);
  const results=state.dayResults?.[today()];
  if(results&&results.incorrect>0){results.incorrect--;results.correct++}
  if(raceUnlockProgress()===9&&!isRetry(question))state.raceCoins=raceCoins()+1;
  save();
  render(false);
  revealTrainingAction(main.querySelector('[data-act="next"]'));
}

function questionView(session){
  const i=session.index, q=session.questions[i], answered=session.answers.length>i;
  const retryTag=isRetry(q)?'<span class="smalltag retry-tag">'+ic('repeat')+' Zweiter Versuch</span>':'';
  let body;
  if(q.type==='oral')body=oralView(session);
  else if(q.type==='build')body=buildView(session);
  else if(q.type==='input'){
    const given=session.answers[i], right=answered&&isRight(session,i);
    body='<form id="typed" class="typed-answer" autocomplete="off"><label class="sr-only" for="reply">Deine Antwort</label>'+
      '<input id="reply" name="reply" class="filter typed-input'+(answered?(right?' right':' wrong'):'')+'" lang="'+q.lang+'" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="done" maxlength="120" '+
      (answered?'value="'+esc(given)+'" disabled':'autofocus')+' placeholder="'+(q.lang==='la'?'Lateinisches Wort':'Deutsche Bedeutung')+'">'+
      (answered?'':'<div class="actions"><button class="btn">'+ic('check')+'Prüfen</button><button type="button" class="soft" data-act="giveup">Lösung zeigen</button></div>')+'</form>';
  }else{
    const selected=session.answers[i];
    body='<div class="choices">'+q.options.map((o,j)=>'<button class="choice '+(answered?(o===q.answer?'right':o===selected?'wrong':''):'')+'" data-act="answer-'+j+'" '+(answered?'disabled':'')+'>'+esc(o)+'</button>').join('')+'</div>';
  }
  const listen=q.speak&&canSpeak()&&(!q.speakAfter||answered)?'<button type="button" class="soft listen" data-speak="'+esc(q.speak)+'" aria-label="Lateinisch vorlesen: '+esc(q.speak)+'">'+ic('sound')+'Anhören</button>':'';
  return '<span class="smalltag">'+esc(q.label)+'</span>'+retryTag+'<h1>'+esc(q.prompt)+'</h1>'+listen+body+(answered?feedbackView(session):'');
}
function feedbackView(session){
  const i=session.index, q=session.questions[i], right=isRight(session,i), note=session.notes?.[i];
  const retryLater=!right&&!isRetry(q)&&!session.duel;
  let head;
  if(right&&session.overruled?.[i])head='Als richtig gewertet.';
  else if(right&&note==='close')head='Richtig! Achte auf die Schreibweise: „'+esc(q.answer)+'“.';
  else if(right)head=q.type==='input'?'Richtig eingetippt!':'Richtig gelöst!';
  else if(note==='close')head='Fast! Richtig geschrieben heißt es „'+esc(q.answer)+'“.';
  else head='Die richtige Antwort lautet „'+esc(q.answer)+'“.';
  const overrule=!right&&q.type==='input'&&q.lang==='de'&&session.answers[i]?'<button type="button" class="textbtn" data-act="overrule">Meine Antwort meint dasselbe</button>':'';
  return '<div class="feedback" role="status"><strong>'+head+'</strong><p>'+esc(q.why)+(retryLater?' Diese Aufgabe kommt am Ende der Runde noch einmal.':'')+'</p>'+overrule+'</div>';
}

function giveUp(){
  const session=state.session;
  if(!session||session.answers.length>session.index)return;
  const q=session.questions[session.index];
  if(q.type==='build')settleAnswer('',false);
  else answerTyped('');
}

// Vorlesen über die Sprachausgabe des Browsers. Lateinische Stimmen gibt es selten, eine italienische kommt der Schulaussprache nahe.
const canSpeak=()=>'speechSynthesis' in window&&typeof SpeechSynthesisUtterance==='function';
function speakLatin(text){
  if(!canSpeak())return;
  const synth=window.speechSynthesis;
  synth.cancel();
  const utterance=new SpeechSynthesisUtterance(text);
  const voices=synth.getVoices();
  const voice=voices.find(v=>/^la/i.test(v.lang))||voices.find(v=>/^it/i.test(v.lang));
  if(voice){utterance.voice=voice;utterance.lang=voice.lang}else utterance.lang='it-IT';
  utterance.rate=.85;
  synth.speak(utterance);
}
