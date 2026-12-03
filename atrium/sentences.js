'use strict';

// Satz-Werkstatt: kurze Sätze zu den Grammatikthemen jeder Lektion.
// Spalten: Lektion | Latein | Deutsch | Prädikat (Wortnummern ab 0) | Subjekt (Wortnummern, leer wenn nur in der Endung) | Fallen-Wörter für den Satzbau

const sentenceLines = `
1|Servus clamat.|Der Sklave ruft.|1|0|rufen,Die Sklaven
1|Amica et servus clamant.|Die Freundin und der Sklave rufen.|3|0,2|ruft,das
1|Puella non audit.|Das Mädchen hört nicht.|2|0|hören,sieht
2|Amicum video.|Ich sehe den Freund.|1||sieht,der
2|Dominus servos vocat.|Der Herr ruft die Sklaven.|2|0|rufen,den
2|Amicas laudamus.|Wir loben die Freundinnen.|1||lobt,Freundin
3|Marce, amico pecuniam da!|Marcus, gib dem Freund Geld!|3||gebt,den
3|Filia domino paret.|Die Tochter gehorcht dem Herrn.|2|0|gehorchen,den
3|Audite, amici!|Hört, Freunde!|0||Hör,Freund
4|Servus cum gladio venit.|Der Sklave kommt mit dem Schwert.|3|0|kam,das
4|Puellae ex villa venire nolunt.|Die Mädchen wollen nicht aus dem Landhaus kommen.|3,4|0|will,Das
4|Dominus gladium habere vult.|Der Herr will ein Schwert haben.|2,3|0|wollen,hat
5|Verba domini audimus.|Wir hören die Worte des Herrn.|2||hört,Wort
5|Filia servi templum spectat.|Die Tochter des Sklaven schaut den Tempel an.|3|0|schauen,der
5|Dona in foro sunt.|Die Geschenke sind auf dem Marktplatz.|3|0|ist,Geschenk
6|Puer bonus magnum donum habet.|Der gute Junge hat ein großes Geschenk.|4|0|großen,haben
6|Puellae pulchrae in agro sunt.|Die schönen Mädchen sind auf dem Acker.|4|0|schöne,ist
6|Dominus servum bonum laudat.|Der Herr lobt den guten Sklaven.|3|0|loben,gute
7|Videmus puellas venire.|Wir sehen, dass die Mädchen kommen.|0||kommt,sieht
7|Marcus dicit amicum venire.|Marcus sagt, dass der Freund kommt.|1|0|kam,den
7|Servi clamorem audire possunt.|Die Sklaven können das Geschrei hören.|2,3|0|kann,hört
8|Populus diu clamabat.|Das Volk schrie lange.|2|0|schreit,ruft
8|Rex urbem vicit.|Der König besiegte die Stadt.|2|0|besiegt,siegen
8|Gladiatores in arena pugnabant.|Die Gladiatoren kämpften in der Arena.|3|0|kämpfen,kämpfte
9|Familia ex urbe discessit.|Die Familie ging aus der Stadt weg.|3|0|geht,weggehen
9|Mater dicit montem ardere.|Die Mutter sagt, dass der Berg brennt.|1|0|brannte,sagte
9|Homines timore currebant.|Die Menschen liefen vor Angst.|2|0|laufen,läuft
10|Rex urbem reliquerat.|Der König hatte die Stadt verlassen.|2|0|hat,verlässt
10|Nocte milites venerant.|In der Nacht waren die Soldaten gekommen.|2|1|sind,kamen
10|Amici ea dona dederant.|Die Freunde hatten diese Geschenke gegeben.|3|0|haben,gaben
11|Servus, qui clamat, venit.|Der Sklave, der ruft, kommt.|3|0|kam,den
11|Cras amicos videbimus.|Morgen werden wir die Freunde sehen.|2||sahen,werdet
11|Milites patriam servabunt.|Die Soldaten werden die Heimat retten.|2|0|retteten,wird
12|Marcus se laudat.|Marcus lobt sich.|2|0|ihn,loben
12|Ad forum imus.|Wir gehen zum Marktplatz.|2||geht,ging
12|Servi dicunt se fortes esse.|Die Sklaven sagen, dass sie tapfer sind.|1|0|ist,er
13|Puella laudatur.|Das Mädchen wird gelobt.|1|0|lobt,werden
13|Servus a domino vocatur.|Der Sklave wird vom Herrn gerufen.|3|0|ruft,den
13|Spes nostra magna est.|Unsere Hoffnung ist groß.|3|0|sind,unser
14|Urbs capta est.|Die Stadt ist eingenommen worden.|1,2|0|wird,hat
14|Naves servatae erant.|Die Schiffe waren gerettet worden.|1,2|0|wurden,Schiff
14|Epistula a nuntio missa est.|Der Brief ist vom Boten geschickt worden.|3,4|0|wird,den
15|Milites fortiter pugnant.|Die Soldaten kämpfen tapfer.|2|0|tapferen,kämpft
15|Servi territi fugiunt.|Die erschreckten Sklaven fliehen.|2|0|flohen,erschreckt
15|Puer celeriter currit.|Der Junge läuft schnell.|2|0|schnellen,lief
16|Servi aquam ferunt.|Die Sklaven tragen Wasser.|2|0|trägt,trugen
16|Exercitus urbem petit.|Das Heer sucht die Stadt auf.|2|0|suchen,suchte
16|Senatus consulem vocatum laudat.|Der Senat lobt den herbeigerufenen Konsul.|3|0|lobte,gerufen
17|Hic puer ridet.|Dieser Junge lacht.|2|1|jener,lachen
17|Puella ridens venit.|Das Mädchen kommt lachend.|2|0|lacht,kam
17|Ille rex fortis erat.|Jener König war tapfer.|3|1|dieser,ist
18|Si adesses, gauderem.|Wenn du da wärst, würde ich mich freuen.|2||bist,freue
18|Si venisset, eum vidissem.|Wenn er gekommen wäre, hätte ich ihn gesehen.|3||ist,sah
18|Si fortis esses, pugnares.|Wenn du tapfer wärst, würdest du kämpfen.|3||kämpfst,bist
19|Urbe capta milites abeunt.|Nachdem die Stadt eingenommen worden war, gehen die Soldaten weg.|3|2|ging,ist
19|Sole oriente amici veniunt.|Während die Sonne aufgeht, kommen die Freunde.|3|2|kamen,ging
19|Cum id audivisset, tacuit.|Nachdem er das gehört hatte, schwieg er.|3||schweigt,hört
20|Venit, ut equum videat.|Er kommt, um das Pferd zu sehen.|0||kam,sieht
20|Tacete, ne equus timeat!|Seid still, damit das Pferd sich nicht fürchtet!|0||fürchtete,ist
20|Tam celer est, ut vincat.|Er ist so schnell, dass er siegt.|2||siegte,war
21|Rogat, ubi amicus sit.|Er fragt, wo der Freund ist.|0||war,fragte
21|Nescio, quid fecerit.|Ich weiß nicht, was er getan hat.|0||tut,wusste
21|Nescimus, quis venerit.|Wir wissen nicht, wer gekommen ist.|0||kommt,weiß
22|Ne timueris!|Fürchte dich nicht!|1||fürchtest,Fürchtet
22|Porta claudetur.|Das Tor wird geschlossen werden.|1|0|wurde,ist
22|Caesare duce milites vicerunt.|Unter Caesars Führung siegten die Soldaten.|3|2|siegen,Caesar
23|Legatus loquitur.|Der Gesandte spricht.|1|0|wird,gesprochen
23|Ars dicendi difficilis est.|Die Kunst des Redens ist schwierig.|3|0|Reden,sind
23|Amicos sequimur.|Wir folgen den Freunden.|1||folgt,Freund
24|Marcia fratre celerior est.|Marcia ist schneller als ihr Bruder.|3|0|schnell,am
24|Hic liber melior est.|Dieses Buch ist besser.|3|1|gut,beste
24|Ad libros legendos venimus.|Wir kommen, um die Bücher zu lesen.|3||kamen,Buch
25|Eamus!|Lasst uns gehen!|0||Geht,gingen
25|Utinam veniat!|Hoffentlich kommt er!|1||kam,kommen
25|Liber legendus est.|Das Buch muss gelesen werden.|1,2|0|wird,las
26|Quid fit?|Was geschieht?|1|0|geschah,wer
26|Nuntius auxilium petiturus venit.|Der Bote kommt, um Hilfe zu erbitten.|3|0|kam,erbat
26|Puella itura est.|Das Mädchen ist im Begriff zu gehen.|1,2|0|ging,geht
27|Spero amicam venturam esse.|Ich hoffe, dass die Freundin kommen wird.|0||kam,hofft
27|Quid faciam?|Was soll ich tun?|1||tat,machst
27|Quis hoc credat?|Wer könnte das glauben?|2|0|glaubte,glaubt
28|Marcus venire dicitur.|Man sagt, dass Marcus kommt.|1,2|0|sagte,kam
28|Conamur.|Wir versuchen es.|0||versucht,werden
28|Legatos mittit, qui pacem petant.|Er schickt Gesandte, die um Frieden bitten sollen.|1||schickte,bittet
29|Cum fur fugeret, custos clamavit.|Als der Dieb floh, rief der Wächter.|4|3|ruft,flieht
29|Princeps, quem cives laudant, venit.|Der Fürst, den die Bürger loben, kommt.|4|0|lobt,lobte
29|Post longum iter legatus ad urbem venit.|Nach einer langen Reise kommt der Gesandte zur Stadt.|6|3|kam,lange
30|Primo tacuit, deinde respondit.|Zuerst schwieg er, dann antwortete er.|1,3||schweigt,antwortet
30|Multi tacent, sed unus clamat.|Viele schweigen, aber einer ruft.|1,4|0,3|schweigt,rufen
30|Flumen crescit, incolae timent.|Der Fluss wächst, die Bewohner fürchten sich.|1,3|0,2|wuchs,fürchtet`;

const indexList=text=>text?text.split(',').map(Number):[];
const sentences=sentenceLines.trim().split('\n').map((line,i)=>{
  const [lesson,latin,german,pred,subj,traps]=line.split('|');
  return {id:'s'+(i+1),kind:'s',lesson:Number(lesson),latin,german,pred:indexList(pred),subj:indexList(subj),traps:traps?traps.split(','):[]};
});
const latinWords=s=>s.latin.split(' ').map(w=>w.replace(/[.,!?;:]/g,''));
const germanTokens=text=>text.split(' ').map(w=>w.replace(/[.,!?;:]/g,'')).filter(Boolean);

function sentenceQuestion(s){
  const level=state.cards[s.id]?.level??0;
  const words=latinWords(s);
  const base={id:s.id,label:'Satz-Werkstatt · Lektion '+s.lesson,speak:s.latin.replace(/[.,!?;:]/g,''),why:'„'+s.latin+'“ heißt: „'+s.german+'“'};
  const canPick=list=>list.length===1&&words.length>=3;
  if(level>=1&&Math.random()<.65||(!canPick(s.pred)&&!canPick(s.subj))){
    const target=germanTokens(s.german);
    const traps=s.traps.filter(t=>!target.some(w=>w.toLowerCase()===t.toLowerCase()));
    return {...base,type:'build',prompt:'Übersetze: „'+s.latin+'“',answer:s.german,target,tokens:mixed([...target,...traps])};
  }
  const askSubject=canPick(s.subj)&&(!canPick(s.pred)||Math.random()<.4);
  const index=(askSubject?s.subj:s.pred)[0], answer=words[index];
  const others=mixed(words.filter((w,i)=>i!==index&&w!==answer&&!(askSubject?s.subj:s.pred).includes(i))).slice(0,3);
  return {...base,prompt:(askSubject?'Welches Wort ist das Subjekt in „':'Welches Wort ist das Prädikat in „')+s.latin+'“?',answer,options:mixed([answer,...others]),
    why:(askSubject?'Wer handelt? ':'Was geschieht? ')+'Das '+(askSubject?'Subjekt':'Prädikat')+' ist '+answer+'. '+base.why};
}

// Satzbau: Wörter antippen, in der richtigen Reihenfolge.
let buildPicks={key:'',picks:[]};
function buildKey(session){return session.index+':'+session.questions[session.index].id}
function currentPicks(session){
  const key=buildKey(session);
  if(buildPicks.key!==key)buildPicks={key,picks:[]};
  return buildPicks.picks;
}
function buildView(session){
  const q=session.questions[session.index], i=session.index, answered=session.answers.length>i;
  if(answered){
    const right=isRight(session,i);
    return '<div class="build-line '+(right?'right':'wrong')+'">'+esc(session.answers[i]||'(keine Antwort)')+'</div>';
  }
  const picks=currentPicks(session);
  return '<div class="build-line" aria-live="polite">'+(picks.length?picks.map((t,j)=>'<button type="button" class="build-token chosen" data-act="unpick-'+j+'">'+esc(q.tokens[t])+'</button>').join(''):'<span class="muted">Tippe die Wörter in der richtigen Reihenfolge an.</span>')+'</div>'+
    '<div class="build-pool">'+q.tokens.map((t,j)=>'<button type="button" class="build-token" data-act="pick-'+j+'" '+(picks.includes(j)?'disabled':'')+'>'+esc(t)+'</button>').join('')+'</div>'+
    '<div class="actions"><button type="button" class="btn" data-act="buildcheck" '+(picks.length?'':'disabled')+'>'+ic('check')+'Prüfen</button><button type="button" class="soft" data-act="giveup">Lösung zeigen</button></div>';
}
function buildAct(act){
  const session=state.session;
  if(!session||session.answers.length>session.index)return;
  const q=session.questions[session.index];
  if(q.type!=='build')return;
  const picks=currentPicks(session);
  if(act.startsWith('pick-')){const j=Number(act.slice(5));if(!picks.includes(j)&&q.tokens[j]!==undefined)picks.push(j)}
  else if(act.startsWith('unpick-'))picks.splice(Number(act.slice(7)),1);
  else if(act==='buildcheck'){
    const given=picks.map(j=>q.tokens[j]);
    const correct=given.join(' ').toLowerCase()===q.target.join(' ').toLowerCase();
    settleAnswer(given.join(' '),correct);
    return;
  }
  render(false);
  main.querySelector('.build-token:enabled, [data-act="buildcheck"]')?.focus({preventScroll:true});
}
