'use strict';

// Formen-Trainer: erzeugt Aufgaben zu Deklination, Konjugation und KNG aus den Lernformen des Wortschatzes.
// Jede Fertigkeit (z. B. „3. Deklination · Ablativ“) ist eine Karteikarte. Das Wort wählt Atrium bei jeder Frage neu.

const caseNames=['Nominativ','Genitiv','Dativ','Akkusativ','Ablativ'];
const caseKeys=['nom','gen','dat','acc','abl'];
const caseLesson={nom:1,acc:2,dat:3,abl:4,gen:5};
const declNames={a:'a-Deklination',o:'o-Deklination',on:'o-Deklination (Neutra)','3':'3. Deklination','3n':'3. Deklination (Neutra)',u:'u-Deklination',e:'e-Deklination'};
const declLesson={a:1,o:1,on:5,'3':7,'3n':7,e:13,u:16};
const personNames=['1. Person Singular','2. Person Singular','3. Person Singular','1. Person Plural','2. Person Plural','3. Person Plural'];
const tenseNames={praes:'Präsens',impf:'Imperfekt',fut:'Futur',perf:'Perfekt',plqpf:'Plusquamperfekt',imp:'Imperativ',
  ppraes:'Präsens Passiv',pimpf:'Imperfekt Passiv',pfut:'Futur Passiv',pperf:'Perfekt Passiv'};
const tenseLesson={praes:1,imp:3,impf:8,perf:8,plqpf:10,fut:11,ppraes:13,pimpf:13,pperf:14,pfut:22};
const groupNames={a:'a-Konjugation',e:'e-Konjugation',i:'i-Konjugation',k:'konsonantische Konjugation',esse:'esse und posse',ire:'ire und Komposita',velle:'velle, nolle, malle',ferre:'ferre und Komposita'};
const groupLesson={a:1,e:1,i:1,k:1,esse:1,ire:12,velle:4,ferre:16};
const groupTenses={a:Object.keys(tenseNames),e:Object.keys(tenseNames),i:Object.keys(tenseNames),k:Object.keys(tenseNames),
  esse:['praes','impf','fut','perf','plqpf'],ire:['praes','impf','fut'],velle:['praes','impf','fut','perf'],ferre:['praes','impf','fut','perf','plqpf']};

// Deklination
function nounGroup(info){
  if(info.decl==='o')return info.gender==='n'?'on':'o';
  if(info.decl==='3')return info.gender==='n'?'3n':'3';
  return info.decl;
}
function nounParadigm(info){
  const {lemma,gen,flags}=info, group=nounGroup(info), i=flags.includes('i');
  let sg,pl;
  if(group==='a'){const s=gen.slice(0,-2);sg=[lemma,s+'ae',s+'ae',s+'am',s+'a'];pl=[s+'ae',s+'arum',s+'is',s+'as',s+'is']}
  else if(group==='o'){const s=gen.slice(0,-1);sg=[lemma,s+'i',s+'o',s+'um',s+'o'];pl=[s+'i',s+'orum',s+'is',s+'os',s+'is']}
  else if(group==='on'){const s=gen.slice(0,-1);sg=[lemma,s+'i',s+'o',lemma,s+'o'];pl=[s+'a',s+'orum',s+'is',s+'a',s+'is']}
  else if(group==='3'){const s=gen.slice(0,-2);sg=[lemma,gen,s+'i',s+'em',s+'e'];pl=[s+'es',s+(i?'ium':'um'),s+'ibus',s+'es',s+'ibus']}
  else if(group==='3n'){const s=gen.slice(0,-2);sg=[lemma,gen,s+'i',lemma,s+(i?'i':'e')];pl=[s+(i?'ia':'a'),s+(i?'ium':'um'),s+'ibus',s+(i?'ia':'a'),s+'ibus']}
  else if(group==='u'){const s=gen.slice(0,-2);sg=[lemma,gen,s+'ui',s+'um',s+'u'];pl=[s+'us',s+'uum',s+'ibus',s+'us',s+'ibus']}
  else {const s=gen.slice(0,-2);sg=[lemma,gen,s+'ei',s+'em',s+'e'];pl=[s+'es',s+'erum',s+'ebus',s+'es',s+'ebus']}
  return {sg,pl};
}
const formVocabulary=()=>[...vocabulary,...state.custom].filter(c=>c.lesson<=state.lesson);
const nounWords=()=>formVocabulary().map(w=>({w,info:nounInfo(w)})).filter(({info})=>info&&!info.flags.includes('x')&&!info.flags.includes('p'));

// Konjugation
// Diese Verben haben ein Supinum, bilden aber kein persönliches Passiv.
const intransitive=new Set(['venire','currere','cedere','discedere','accedere','convenire','pervenire','respondere','occurrere','contendere','stare','servire','persuadere','instare','redire','exire','ridere','vivere','studere','parcere','resistere','consistere','considere']);
function verbGroup(info){
  if(info.deponent)return null;
  if(['a','e','i'].includes(info.conj))return info.conj;
  if(info.conj==='k'||info.conj==='ki')return 'k';
  if(info.conj==='esse')return 'esse';
  if(info.conj==='ire')return 'ire';
  if(['volo','nolo','malo'].includes(info.conj))return 'velle';
  if(info.conj==='ferre')return 'ferre';
  return null;
}
const endings={
  perf:['i','isti','it','imus','istis','erunt'],plqpf:['eram','eras','erat','eramus','eratis','erant'],
  ba:['bam','bas','bat','bamus','batis','bant'],bo:['bo','bis','bit','bimus','bitis','bunt'],am:['am','es','et','emus','etis','ent'],
  bar:['bar','baris','batur','bamur','bamini','bantur'],bor:['bor','beris','bitur','bimur','bimini','buntur'],ar:['ar','eris','etur','emur','emini','entur'],
  esse:['sum','es','est','sumus','estis','sunt']
};
const withEnd=(stem,list)=>list.map(e=>stem+e);
function verbParadigm(info){
  const {inf,parts,conj}=info, first=parts[0], forms={};
  const perfect=parts[1]&&parts[1]!=='–'&&!/ii$/.test(parts[1])&&!/ sum$/.test(parts[1])?parts[1]:'';
  if(perfect){forms.perf=withEnd(perfect.slice(0,-1),endings.perf);forms.plqpf=withEnd(perfect.slice(0,-1),endings.plqpf)}
  if(conj==='esse'){
    const pre=first.slice(0,-3);
    if(first==='possum'){
      forms.praes=['possum','potes','potest','possumus','potestis','possunt'];
      forms.impf=withEnd('pot',['eram','eras','erat','eramus','eratis','erant']);
      forms.fut=withEnd('pot',['ero','eris','erit','erimus','eritis','erunt']);
    }else{
      forms.praes=endings.esse.map(e=>pre+e);
      forms.impf=['eram','eras','erat','eramus','eratis','erant'].map(e=>pre+e);
      forms.fut=['ero','eris','erit','erimus','eritis','erunt'].map(e=>pre+e);
    }
    return forms;
  }
  if(conj==='ire'){
    const pre=first.slice(0,-2);
    forms.praes=['eo','is','it','imus','itis','eunt'].map(e=>pre+e);
    forms.impf=withEnd(pre+'i',endings.ba);
    forms.fut=withEnd(pre+'i',endings.bo);
    return forms;
  }
  if(conj==='volo'){forms.praes=['volo','vis','vult','volumus','vultis','volunt'];forms.impf=withEnd('vole',endings.ba);forms.fut=withEnd('vol',endings.am).map((f,i)=>i?f:'volam');return forms}
  if(conj==='nolo'){forms.praes=['nolo','non vis','non vult','nolumus','non vultis','nolunt'];forms.impf=withEnd('nole',endings.ba);forms.fut=withEnd('nol',endings.am).map((f,i)=>i?f:'nolam');return forms}
  if(conj==='malo'){forms.praes=['malo','mavis','mavult','malumus','mavultis','malunt'];forms.impf=withEnd('male',endings.ba);forms.fut=withEnd('mal',endings.am).map((f,i)=>i?f:'malam');return forms}
  if(conj==='ferre'){
    const pre=first.slice(0,-4);
    forms.praes=['fero','fers','fert','ferimus','fertis','ferunt'].map(e=>pre+e);
    forms.impf=withEnd(pre+'fere',endings.ba);
    forms.fut=withEnd(pre+'fer',endings.am);
    return forms;
  }
  const stem=inf.slice(0,-2), root=inf.slice(0,-3);
  if(conj==='a'||conj==='e'){
    forms.praes=[first,stem+'s',stem+'t',stem+'mus',stem+'tis',stem+'nt'];
    forms.impf=withEnd(stem,endings.ba);forms.fut=withEnd(stem,endings.bo);
    forms.imp=[stem,stem+'te'];
    forms.ppraes=[first+'r',stem+'ris',stem+'tur',stem+'mur',stem+'mini',stem+'ntur'];
    forms.pimpf=withEnd(stem,endings.bar);forms.pfut=withEnd(stem,endings.bor);
  }else if(conj==='i'){
    forms.praes=[first,stem+'s',stem+'t',stem+'mus',stem+'tis',stem+'unt'];
    forms.impf=withEnd(stem+'e',endings.ba);forms.fut=withEnd(stem,endings.am);
    forms.imp=[stem,stem+'te'];
    forms.ppraes=[first+'r',stem+'ris',stem+'tur',stem+'mur',stem+'mini',stem+'untur'];
    forms.pimpf=withEnd(stem+'e',endings.bar);forms.pfut=withEnd(stem,endings.ar);
  }else{
    const ki=conj==='ki', s=ki?root+'i':root;
    forms.praes=[first,root+'is',root+'it',root+'imus',root+'itis',s+'unt'];
    forms.impf=withEnd(s+'e',endings.ba);forms.fut=withEnd(s,endings.am);
    if(!/(dic|duc|fac)ere$/.test(inf))forms.imp=[root+'e',root+'ite'];
    forms.ppraes=[first+'r',root+'eris',root+'itur',root+'imur',root+'imini',s+'untur'];
    forms.pimpf=withEnd(s+'e',endings.bar);forms.pfut=withEnd(s,endings.ar);
  }
  const ppp=parts[2]&&parts[2]!=='–'&&/um$/.test(parts[2])&&!intransitive.has(inf)?parts[2].slice(0,-2):'';
  if(ppp)forms.pperf=endings.esse.map((e,i)=>ppp+(i<3?'us ':'i ')+e);
  else{delete forms.ppraes;delete forms.pimpf;delete forms.pfut}
  // Verben ohne PPP haben im Unterricht meist kein Passiv; unpersönliche Formen bleiben draußen.
  if(/^(accidit)$/.test(first))return {};
  return forms;
}
const verbWords=()=>formVocabulary().map(w=>({w,info:verbInfo(w)})).filter(({info})=>info&&verbGroup(info));

// KNG: Adjektive der a- und o-Deklination
function adjectiveParadigm(form){
  const parts=form.replace(/\s*\(.*?\)/,'').split(', ');
  if(parts.length!==3||!/a$/.test(parts[1])||!/um$/.test(parts[2]))return null;
  const s=parts[1].slice(0,-1);
  return {m:nounParadigm({lemma:parts[0],gen:s+'i',flags:'',decl:'o',gender:'m'}),f:nounParadigm({lemma:parts[1],gen:s+'ae',flags:'',decl:'a',gender:'f'}),n:nounParadigm({lemma:parts[2],gen:s+'i',flags:'',decl:'o',gender:'n'}),lemma:parts[0]};
}
const kngAdjectives=()=>formVocabulary().map(w=>({w,info:adjectiveInfo(w)})).filter(({w,info})=>info&&!/Gen\./.test(info.form)&&!['alius','ceteri','plerique'].includes(w.latin)&&adjectiveParadigm(info.form));

// Die Fertigkeiten
const formSkillList=[];
for(const g of Object.keys(declNames))for(const c of caseKeys){
  formSkillList.push({id:'fx:n:'+g+':'+c,kind:'f',lesson:Math.max(declLesson[g],caseLesson[c]),topic:declNames[g]+' · '+caseNames[caseKeys.indexOf(c)],family:'n',group:g,part:c});
}
for(const g of Object.keys(groupNames))for(const t of groupTenses[g]){
  formSkillList.push({id:'fx:v:'+g+':'+t,kind:'f',lesson:Math.max(groupLesson[g],tenseLesson[t]),topic:groupNames[g]+' · '+tenseNames[t],family:'v',group:g,part:t});
}
formSkillList.push({id:'fx:kng',kind:'f',lesson:6,topic:'Adjektive · KNG-Kongruenz',family:'kng'});

function skillWords(skill){
  if(skill.family==='n')return nounWords().filter(({info})=>nounGroup(info)===skill.group);
  if(skill.family==='v')return verbWords().filter(({info})=>verbGroup(info)===skill.group&&verbParadigm(info)[skill.part]&&(skill.group!=='esse'||info.parts[0]!=='possum'||state.lesson>=7)&&(info.conj!=='malo'||state.lesson>=25));
  return kngAdjectives().length&&nounWords().length?[1]:[];
}
let formCache={key:'',cards:[]};
function formCards(){
  const key=state.lesson+':'+state.custom.length;
  if(formCache.key!==key){
    formCache={key,cards:[]};
    formCache.cards=formSkillList.filter(s=>s.lesson<=state.lesson&&skillWords(s).length);
  }
  return formCache.cards;
}

// Fragen erzeugen
const pick=list=>list[Math.floor(Math.random()*list.length)];
const meaning=w=>w.de.split(',')[0].replace(/\s*\(.*?\)/g,'').trim();
function distractorLabels(all,valid,correct,n=3){
  const wrong=mixed(all.filter(l=>!valid.includes(l)));
  const near=wrong.filter(l=>l.split(' ').some(part=>correct.includes(part)));
  return [...new Set([...near.slice(0,2),...wrong])].slice(0,n);
}
function nounQuestion(skill,build){
  const {w,info}=pick(skillWords(skill));
  const table=nounParadigm(info), ci=caseKeys.indexOf(skill.part);
  const taught=caseKeys.filter(c=>caseLesson[c]<=state.lesson);
  // Nominativ und Genitiv Singular stehen schon in der Lernform, darum fragt das Bilden dort den Plural.
  const number=build&&ci<2?'pl':Math.random()<.5?'sg':'pl', form=table[number][ci];
  const label=caseNames[ci]+' '+(number==='sg'?'Singular':'Plural');
  const ref=lernform(w)+' ('+meaning(w)+')';
  if(build)return {type:'input',lang:'la',prompt:'Bilde den '+label+' von '+ref+'.',answer:form,why:'Der '+label+' von '+info.lemma+' lautet '+form+'.'};
  const all=[], valid=[];
  for(const num of ['sg','pl'])taught.forEach(c=>{const l=caseNames[caseKeys.indexOf(c)]+' '+(num==='sg'?'Singular':'Plural');all.push(l);if(table[num][caseKeys.indexOf(c)]===form)valid.push(l)});
  const also=valid.filter(l=>l!==label);
  return {prompt:'Bestimme „'+form+'“ (von '+ref+').',answer:label,options:mixed([label,...distractorLabels(all,valid,label)]),
    why:form+' ist '+label+(also.length?'. Dieselbe Form kann auch '+also.join(' oder ')+' sein':'')+'.'};
}
function verbLabel(tense,i){
  if(tense==='imp')return 'Imperativ '+(i?'Plural':'Singular');
  return personNames[i]+' '+tenseNames[tense];
}
function verbQuestion(skill,build){
  const {w,info}=pick(skillWords(skill));
  const table=verbParadigm(info), tense=skill.part;
  let persons=tense==='imp'?[0,1]:[0,1,2,3,4,5];
  if(tense==='praes'&&state.lesson<2)persons=[2,5];
  const i=pick(persons), form=table[tense][i], label=verbLabel(tense,i);
  const ref=info.inf+' ('+meaning(w)+')';
  if(build){
    const accept=tense==='pperf'?[form,form.replace(/us /,'a ').replace(/i (sumus|estis|sunt)$/,'ae $1'),form.replace(/us /,'um ').replace(/i (sumus|estis|sunt)$/,'a $1')].join(' / '):undefined;
    return {type:'input',lang:'la',prompt:'Bilde die '+label+' von '+ref+'.',answer:form,accept,why:'Die '+label+' von '+info.inf+' lautet '+form+'. Stammformen: '+lernform(w)+'.'};
  }
  const all=[], valid=[];
  for(const t of Object.keys(table))if(tenseLesson[t]<=state.lesson)table[t].forEach((f,j)=>{const l=verbLabel(t,j);all.push(l);if(f===form)valid.push(l)});
  const also=valid.filter(l=>l!==label);
  return {prompt:'Bestimme „'+form+'“ (von '+ref+').',answer:label,options:mixed([label,...distractorLabels(all,valid,label)]),
    why:form+' ist die '+label+(also.length?'. Dieselbe Form kann auch '+also.join(' oder ')+' sein':'')+'. Stammformen: '+lernform(w)+'.'};
}
function kngQuestion(){
  const {w:aw,info:ainfo}=pick(kngAdjectives());
  const adj=adjectiveParadigm(ainfo.form);
  const {w,info}=pick(nounWords().filter(({info})=>info.gender!=='m/f'));
  const taught=caseKeys.filter(c=>caseLesson[c]<=state.lesson);
  const c=caseKeys.indexOf(pick(taught)), number=Math.random()<.5?'sg':'pl';
  const nounForm=nounParadigm(info)[number][c], answer=adj[info.gender][number][c];
  const pool=[];
  for(const g of ['m','f','n'])for(const num of ['sg','pl'])taught.forEach(k=>pool.push(adj[g][num][caseKeys.indexOf(k)]));
  const wrong=mixed([...new Set(pool)].filter(f=>f!==answer)).slice(0,3);
  const label=caseNames[c]+' '+(number==='sg'?'Singular':'Plural')+' '+{m:'Maskulinum',f:'Femininum',n:'Neutrum'}[info.gender];
  return {prompt:'Welche Form von '+adj.lemma+' ('+meaning(aw)+') passt zu „'+nounForm+'“?',answer,options:mixed([answer,...wrong]),
    why:nounForm+' ('+lernform(w)+') steht im '+label+'. Das Adjektiv übernimmt Kasus, Numerus und Genus: '+nounForm+' '+answer+'.'};
}
function formQuestion(skill){
  const level=state.cards[skill.id]?.level??0;
  const build=skill.family!=='kng'&&level>=1&&Math.random()<.6;
  const q=skill.family==='n'?nounQuestion(skill,build):skill.family==='v'?verbQuestion(skill,build):kngQuestion();
  return {id:skill.id,label:'Formen · '+skill.topic,...q};
}
