'use strict';

// Lernformen zum Wortschatz: Genitiv und Genus bei Nomen, Stammformen bei Verben, Endungen bei Adjektiven.
// Regelmäßige Wörter der a- und o-Deklination, der a-Konjugation und Adjektive auf -us, -a, -um
// werden aus der Grundform abgeleitet. Alle übrigen Wörter stehen unten ausdrücklich.
// Kennzeichen bei Nomen: i = i-Stamm (Genitiv Plural -ium, Neutra -ia), p = nur Plural, x = nicht im Formen-Trainer.

const nounLines = `
ager|agri|m;puer|pueri|m;vir|viri|m;liber, libri (Substantiv)|libri|m;deus|dei|m|x;
clamor|clamoris|m;labor|laboris|m;civitas|civitatis|f;rex|regis|m;urbs|urbis|f|i;dies|diei|m;
arbor|arboris|f;mercator|mercatoris|m;gladiator|gladiatoris|m;leo|leonis|m;pax|pacis|f;vox|vocis|f;
mons|montis|m|i;tenebrae|tenebrarum|f|p;timor|timoris|m;mater|matris|f;pater|patris|m;homo|hominis|m;
nox|noctis|f|i;frater|fratris|m;moenia|moenium|n|pi;miles|militis|m;lex|legis|f;lux|lucis|f;
legio|legionis|f;salus|salutis|f;spes|spei|f|x;res|rei|f;fides|fidei|f|x;sol|solis|m;ignis|ignis|m|i;
honor|honoris|m;nomen|nominis|n;opus|operis|n;navis|navis|f|i;litus|litoris|n;iter|itineris|n;
mare|maris|n|i;corpus|corporis|n;flumen|fluminis|n;vestis|vestis|f|i;laus|laudis|f;metus|metus|m;
exercitus|exercitus|m;senatus|senatus|m;consul|consulis|m;custos|custodis|m;domus|domus|f|x;
soror|sororis|f;pes|pedis|m;arx|arcis|f|i;condicio|condicionis|f;ius|iuris|n;voluntas|voluntatis|f;
caput|capitis|n;currus|currus|m;manus|manus|f;carmen|carminis|n;consuetudo|consuetudinis|f;
vulnus|vulneris|n;hiems|hiemis|f;eques|equitis|m;oratio|orationis|f;sanguis|sanguinis|m;
tempestas|tempestatis|f;adventus|adventus|m;impetus|impetus|m;cursus|cursus|m;iudex|iudicis|m;
sermo|sermonis|m;auris|auris|f|i;comes|comitis|m;fur|furis|m;lumen|luminis|n;fluctus|fluctus|m;
coniuratio|coniurationis|f;liberi (Substantiv im Plural)|liberorum|m|p;superi|superorum|m|p;
amor|amoris|m;celeritas|celeritatis|f;libertas|libertatis|f;arma (Plural)|armorum|n|p;
mors|mortis|f|i;multitudo|multitudinis|f;ops|opis|f|x;parens|parentis|m/f|x;pars|partis|f|i;
coniunx|coniugis|m/f|x;copiae (Plural)|copiarum|f|p;dolor|doloris|m;insidiae (Plural)|insidiarum|f|p;
servitus|servitutis|f;suspicio|suspicionis|f;castra (Plural)|castrorum|n|p;finis|finis|m|i;
hostis|hostis|m|i;obses|obsidis|m/f|x;victor|victoris|m;virgo|virginis|f;virtus|virtutis|f;
auxilia (Plural, militärisch)|auxiliorum|n|p;civis|civis|m/f|ix;imperator|imperatoris|m;
potestas|potestatis|f;ratio|rationis|f;vires (Plural)|virium|f|p;vis|vim (Akk.), vi (Abl.)|f|x;
aedes (Plural)|aedium|f|p;aedis (Singular)|aedis|f|ix;auctoritas|auctoritatis|f;iuvenis|iuvenis|m;
magnitudo|magnitudinis|f;mens|mentis|f|i;opes (Plural)|opum|f|p;regio|regionis|f;sidus|sideris|n;
res publica|rei publicae|f|x;aequor|aequoris|n;aetas|aetatis|f;classis|classis|f|i;dux|ducis|m/f|x;
gens|gentis|f|i;genus|generis|n;orbis|orbis|m|i;posteri|posterorum|m|p;princeps|principis|m;
scelus|sceleris|n;tempus|temporis|n;uxor|uxoris|f;orbis terrarum|orbis terrarum|m|x;
adulescens (als Substantiv)|adulescentis|m;mulier|mulieris|f;munus|muneris|n;pectus|pectoris|n;
aes alienum|aeris alieni|n|x;casus|casus|m;facinus|facinoris|n;magistratus|magistratus|m;
maiores (als Substantiv)|maiorum|m|p;plebs|plebis|f|x;senator|senatoris|m;cohors|cohortis|f|i;
voluptas|voluptatis|f;acies|aciei|f;caedes|caedis|f|i;munitio|munitionis|f;religio|religionis|f;
res gestae|rerum gestarum|f|px;agmen|agminis|n;dignitas|dignitatis|f;furor|furoris|m;
praetor|praetoris|m;inferi|inferorum|m|p;prex|precis|f|x;senex|senis|m|x;vultus|vultus|m;
cultus|cultus|m;sedes|sedis|f|x;equitatus|equitatus|m;natio|nationis|f;pecus|pecoris|n;
latus, lateris (Substantiv)|lateris|n;os, oris|oris|n`;

// Nomen, deren Eintrag zwar wie ein Nomen aussieht, die aber Adjektive oder Wendungen sind.
const notNouns = new Set(['ceteri','optimus','alius … alius','plerique','primus','summus','superior','pessimus','posterus','medius']);

const verbLines = `
videre|video, vidi, visum;audire|audio, audivi, auditum;esse|sum, fui, –;stare|sto, steti, statum;
dare|do, dedi, datum;monere|moneo, monui, monitum;parere|pareo, parui, –;habere|habeo, habui, habitum;
velle|volo, volui, –;nolle|nolo, nolui, –;legere|lego, legi, lectum;scribere|scribo, scripsi, scriptum;
capere|capio, cepi, captum;posse|possum, potui, –;dicere|dico, dixi, dictum;manere|maneo, mansi, mansum;
venire|venio, veni, ventum;mittere|mitto, misi, missum;vincere|vinco, vici, victum;petere|peto, petivi, petitum;
ire|eo, ii, itum;gaudere|gaudeo, gavisus sum;ridere|rideo, risi, risum;respondere|respondeo, respondi, responsum;
ardere|ardeo, arsi, –;timere|timeo, timui, –;invenire|invenio, inveni, inventum;docere|doceo, docui, doctum;
cupere|cupio, cupivi, cupitum;incipere|incipio, coepi, inceptum;vendere|vendo, vendidi, venditum;
cadere|cado, cecidi, –;relinquere|relinquo, reliqui, relictum;discedere|discedo, discessi, discessum;
currere|curro, cucurri, cursum;credere|credo, credidi, creditum;defendere|defendo, defendi, defensum;
redire|redeo, redii, reditum;regere|rego, rexi, rectum;condere|condo, condidi, conditum;
conspicere|conspicio, conspexi, conspectum;ferre|fero, tuli, latum;auferre|aufero, abstuli, ablatum;
neglegere|neglego, neglexi, neglectum;cernere|cerno, crevi, cretum;cedere|cedo, cessi, cessum;
vertere|verto, verti, versum;loqui|loquor, locutus sum;sequi|sequor, secutus sum;uti|utor, usus sum;
permittere|permitto, permisi, permissum;persuadere|persuadeo, persuasi, persuasum;sinere|sino, sivi, situm;
bibere|bibo, bibi, –;dividere|divido, divisi, divisum;malle|malo, malui, –;crescere|cresco, crevi, cretum;
exire|exeo, exii, exitum;discere|disco, didici, –;addere|addo, addidi, additum;
reprehendere|reprehendo, reprehendi, reprehensum;conari|conor, conatus sum;vereri|vereor, veritus sum;
polliceri|polliceor, pollicitus sum;frangere|frango, fregi, fractum;fateri|fateor, fassus sum;
oriri|orior, ortus sum;adesse|adsum, adfui, –;audere|audeo, ausus sum;debere|debeo, debui, debitum;
aperire|aperio, aperui, apertum;reperire|reperio, repperi, repertum;scire|scio, scivi, scitum;
sedere|sedeo, sedi, sessum;tenere|teneo, tenui, –;valere|valeo, valui, –;cavere|caveo, cavi, cautum;
deesse|desum, defui, –;instare|insto, institi, –;placere|placeo, placui, –;
prohibere|prohibeo, prohibui, prohibitum;providere (mit Dativ)|provideo, providi, provisum;
providere (mit Akkusativ)|provideo, providi, provisum;sustinere|sustineo, sustinui, –;
circumvenire|circumvenio, circumveni, circumventum;movere|moveo, movi, motum;nescire|nescio, nescivi, –;
sentire|sentio, sensi, sensum;terrere|terreo, terrui, territum;accendere|accendo, accendi, accensum;
cogere|cogo, coegi, coactum;cognoscere|cognosco, cognovi, cognitum;colere|colo, colui, cultum;
constituere|constituo, constitui, constitutum;ducere|duco, duxi, ductum;ostendere|ostendo, ostendi, –;
resistere|resisto, restiti, –;tangere|tango, tetigi, tactum;vivere|vivo, vixi, –;
accipere|accipio, accepi, acceptum;abesse|absum, afui, –;accedere|accedo, accessi, accessum;
animadvertere|animadverto, animadverti, animadversum;attingere|attingo, attigi, attactum;
considere|consido, consedi, –;convenire|convenio, conveni, conventum;emere|emo, emi, emptum;
eripere|eripio, eripui, ereptum;fugere|fugio, fugi, –;quaerere|quaero, quaesivi, quaesitum;
repetere|repeto, repetivi, repetitum;tacere|taceo, tacui, –;desinere|desino, desii, desitum;
facere|facio, feci, factum;iacere (iaceo)|iaceo, iacui, –;parcere (mit Dativ)|parco, peperci, –;
studere (mit Dativ)|studeo, studui, –;accidere|accidit, accidit, –;contendere|contendo, contendi, contentum;
flere|fleo, flevi, fletum;occurrere|occurro, occurri, occursum;perdere|perdo, perdidi, perditum;
committere|committo, commisi, commissum;consistere|consisto, constiti, –;
interficere|interficio, interfeci, interfectum;iubere|iubeo, iussi, iussum;agere|ago, egi, actum;
pervenire|pervenio, perveni, perventum;ponere|pono, posui, positum;premere|premo, pressi, pressum;
abire|abeo, abii, abitum;adducere|adduco, adduxi, adductum;adire|adeo, adii, aditum;gerere|gero, gessi, gestum;
inire|ineo, inii, initum;noscere|nosco, novi, notum;perire|pereo, perii, –;
intellegere|intellego, intellexi, intellectum;tradere|trado, tradidi, traditum;trahere|traho, traxi, tractum;
amittere|amitto, amisi, amissum;suscipere|suscipio, suscepi, susceptum;augere|augeo, auxi, auctum;
commovere|commoveo, commovi, commotum;complere|compleo, complevi, completum;
conficere|conficio, confeci, confectum;fallere|fallo, fefelli, –;imponere|impono, imposui, impositum;
opprimere|opprimo, oppressi, oppressum;recipere|recipio, recepi, receptum;reddere|reddo, reddidi, redditum;
inferre|infero, intuli, illatum;metuere|metuo, metui, –;poscere|posco, poposci, –;censere|censeo, censui, censum;
consulere (mit Akkusativ)|consulo, consului, consultum;consulere (mit Dativ)|consulo, consului, consultum;
praebere|praebeo, praebui, praebitum;comperire|comperio, comperi, compertum;
dimittere|dimitto, dimisi, dimissum;omittere|omitto, omisi, omissum;
conscribere|conscribo, conscripsi, conscriptum;solvere|solvo, solvi, solutum;sumere|sumo, sumpsi, sumptum;
visere|viso, visi, –;servire|servio, servivi, servitum;exercere|exerceo, exercui, exercitum;
solere|soleo, solitus sum;educere|educo, eduxi, eductum;nubere (mit Dativ)|nubo, nupsi, nuptum;
tueri|tueor, –;videri|videor, visus sum;precari|precor, precatus sum;reri|reor, ratus sum;
mori|morior, mortuus sum;reverti|revertor, reverti, –`;

const adjectiveLines = `
pulcher|pulcher, pulchra, pulchrum;fortis|fortis, forte;celer|celer, celeris, celere;felix|felix, felicis;
omnis|omnis, omne;ingens|ingens, ingentis;dulcis|dulcis, dulce;vetus|vetus, veteris;
immortalis|immortalis, immortale;brevis|brevis, breve;crudelis|crudelis, crudele;maior|maior, maius;
melior|melior, melius;asper|asper, aspera, asperum;meus|meus, mea, meum;miser|miser, misera, miserum;
nullus|nullus, nulla, nullum (Gen. nullius);solus|solus, sola, solum (Gen. solius);alius|alius, alia, aliud;
unus|unus, una, unum (Gen. unius);noster|noster, nostra, nostrum;suus|suus, sua, suum;
ullus|ullus, ulla, ullum (Gen. ullius);vester|vester, vestra, vestrum;acer|acer, acris, acre;
communis|communis, commune;facilis|facilis, facile;gravis|gravis, grave;similis|similis, simile;
tristis|tristis, triste;tuus|tuus, tua, tuum;vehemens|vehemens, vehementis;nobilis|nobilis, nobile;
talis|talis, tale;turpis|turpis, turpe;mollis|mollis, molle;difficilis|difficilis, difficile;
inanis|inanis, inane;mortalis|mortalis, mortale;totus|totus, tota, totum (Gen. totius);
liber (Adjektiv)|liber, libera, liberum;levis|levis, leve;frequens|frequens, frequentis;
exter|exter, extera, exterum;ceteri|ceteri, ceterae, cetera;plerique|plerique, pleraeque, pleraque;
superior|superior, superius;par|par, paris;praeceps|praeceps, praecipitis`;

const notAdjectives = new Set(['nobis (Dativ)','vobis (Dativ)','nimis','circiter','positus (Ortsangabe)','propius','plus','imprimis','confisus (mit Ablativ)','quisquis']);

function parseLines(text,build){
  const map=new Map();
  for(const entry of text.split(';').map(s=>s.trim()).filter(Boolean)){
    const [latin,...rest]=entry.split('|');
    map.set(latin.trim(),build(rest.map(s=>s.trim())));
  }
  return map;
}
const nounData=parseLines(nounLines,([gen,gender,flags=''])=>({gen,gender,flags}));
const verbData=parseLines(verbLines,([parts])=>({parts:parts.split(',').map(s=>s.trim())}));
const adjectiveData=parseLines(adjectiveLines,([form])=>({form}));

const bareLatin=w=>w.latin.replace(/\s*\(.*?\)/g,'').trim();
const isPhrase=w=>bareLatin(w).includes(' ')&&!nounData.has(w.latin);

function nounInfo(w){
  if(w.kind!=='v'||notNouns.has(w.latin))return null;
  const known=nounData.get(w.latin);
  const lemma=bareLatin(w).split(',')[0].trim();
  if(known)return {lemma,...known,decl:declension(known.gen,lemma)};
  if(!/^(der|die|das) /i.test(w.de)||isPhrase(w))return null;
  if(/a$/.test(lemma))return {lemma,gen:lemma.slice(0,-1)+'ae',gender:'f',flags:'',decl:'a'};
  if(/us$/.test(lemma))return {lemma,gen:lemma.slice(0,-2)+'i',gender:'m',flags:'',decl:'o'};
  if(/um$/.test(lemma))return {lemma,gen:lemma.slice(0,-2)+'i',gender:'n',flags:'',decl:'o'};
  return null;
}
function declension(gen,lemma){
  if(/arum$/.test(gen)||(/ae$/.test(gen)&&!/ei$/.test(gen)))return 'a';
  if(/orum$/.test(gen)||/i$/.test(gen)&&!/ei$/.test(gen))return 'o';
  if(/ei$/.test(gen))return 'e';
  if(/us$/.test(gen)&&gen===lemma)return 'u';
  return '3';
}
function verbInfo(w){
  if(w.kind!=='v')return null;
  const known=verbData.get(w.latin);
  const inf=bareLatin(w);
  if(known)return {inf,parts:known.parts,deponent:/ sum$/.test(known.parts.at(-1))&&!/^(gaudeo|audeo|soleo)$/.test(known.parts[0]),conj:conjugation(inf,known.parts[0])};
  if(isPhrase(w)||w.latin==='quare'||!/are$/.test(inf)||/^(der|die|das) /i.test(w.de))return null;
  const stem=inf.slice(0,-3);
  return {inf,parts:[stem+'o',stem+'avi',stem+'atum'],deponent:false,conj:'a'};
}
function conjugation(inf,first){
  if(/^(sum|possum|adsum|absum|desum)$/.test(first))return 'esse';
  if(/^(eo|redeo|exeo|abeo|adeo|ineo|pereo)$/.test(first))return 'ire';
  if(/^(volo|nolo|malo)$/.test(first))return first;
  if(/fero$/.test(first)&&/ferre$/.test(inf))return 'ferre';
  if(/(or|it)$/.test(first))return 'dep';
  if(/are$/.test(inf))return 'a';
  if(/eo$/.test(first)&&/ere$/.test(inf))return 'e';
  if(/io$/.test(first)&&/ire$/.test(inf))return 'i';
  if(/io$/.test(first))return 'ki';
  return 'k';
}
function adjectiveInfo(w){
  if(w.kind!=='v'||notAdjectives.has(w.latin))return null;
  const known=adjectiveData.get(w.latin);
  if(known)return known;
  const lemma=bareLatin(w);
  if(notNouns.has(w.latin)&&/us$/.test(lemma))return {form:lemma+', '+lemma.slice(0,-2)+'a, '+lemma.slice(0,-2)+'um'};
  if(/^(der|die|das) /i.test(w.de)||lemma.includes(' ')||!/us$/.test(lemma)||nounInfo(w)||verbInfo(w))return null;
  if(wordClass(w)!=='a'&&!notNouns.has(w.latin))return null;
  const stem=lemma.slice(0,-2);
  return {form:lemma+', '+stem+'a, '+stem+'um'};
}

const genderLabel={m:'m.',f:'f.',n:'n.','m/f':'m./f.'};
// Die Lernform, wie sie im Vokabelheft steht.
function lernform(w){
  const noun=nounInfo(w);
  if(noun){
    if(noun.flags.includes('p'))return noun.lemma+', '+noun.gen+' '+genderLabel[noun.gender]+' (nur Plural)';
    return noun.lemma+', '+noun.gen+' '+genderLabel[noun.gender];
  }
  const verb=verbInfo(w);
  if(verb)return verb.inf+', '+verb.parts.join(', ');
  const adjective=adjectiveInfo(w);
  if(adjective)return adjective.form;
  return '';
}
// Ein Wort lohnt eine eigene Lernform-Frage, wenn sich die Form nicht aus der Grundform erraten lässt.
function lernformQuestion(w){
  const noun=nounInfo(w);
  if(noun&&!noun.flags.includes('x')&&!noun.flags.includes('p')&&(noun.decl!=='a'&&noun.decl!=='o'||/er$/.test(noun.lemma))){
    if(Math.random()<.5)return {type:'input',lang:'la',prompt:'Ergänze die Lernform: '+noun.lemma+', … (Genitiv Singular)',answer:noun.gen,
      why:'Die Lernform lautet '+lernform(w)+'. Am Genitiv erkennst du den Stamm für alle anderen Formen.'};
    if(noun.gender!=='m/f')return {prompt:'Welches Genus hat '+noun.lemma+', '+noun.gen+' ('+w.de.replace(/^(der|die|das) /i,'')+')?',answer:{m:'Maskulinum',f:'Femininum',n:'Neutrum'}[noun.gender],
      options:['Maskulinum','Femininum','Neutrum'],why:'Die Lernform lautet '+lernform(w)+'. Das deutsche Wort hat oft ein anderes Genus.'};
  }
  const verb=verbInfo(w);
  if(verb&&!verb.deponent&&verb.conj!=='a'&&verb.parts[1]&&verb.parts[1]!=='–'&&verb.conj!=='esse'){
    return {type:'input',lang:'la',prompt:'Wie lautet das Perfekt (ich-Form) von '+verb.inf+' ('+w.de+')?',answer:verb.parts[1],
      why:'Die Stammformen lauten '+lernform(w)+'.'};
  }
  const adjective=adjectiveInfo(w);
  if(adjective&&/, [a-z]+is$/.test(adjective.form)){
    const [lemma,gen]=adjective.form.split(', ');
    return {type:'input',lang:'la',prompt:'Ergänze die Lernform: '+lemma+', … (Genitiv)',answer:gen,why:'Die Lernform lautet '+adjective.form+'.'};
  }
  return null;
}
