'use strict';

// Merkhilfen: deutsche und englische Wörter, die vom lateinischen Wort abstammen.
const derivativeLines = `
aqua:Aquarium, Aquädukt;videre:Video, Visum;audire:Audio, Audienz;equus:Equipe (Reitsport);servus:Servus (Gruß), servieren;
dominus:dominieren, Domino;amicus:amical (frz. ami);clamare:Reklame, proklamieren;stare:Station, Status;vocare:Vokal, Advokat;
laudare:Laudatio;dare:Datum, Daten;monere:Monitor, Mahnmal (lat. monumentum);habere:Habe, Habitus;legere:Lektüre, Legende;
scribere:Schrift, Skript;capere:kapieren, Kapazität;posse:Possibilität (engl. possible);dicere:Diktat, diktieren;
narrare:Narration, Narr? (nein, aber Erzähler);venire:Advent;mittere:Mission, Messe;vincere:engl. victory, Viktoria;
servare:konservieren, Reservat;petere:Petition, Kompetenz;ire:Exit (lat. exire);templum:Tempel;forum:Forum;
donum:Donator, engl. donation;verbum:Verb;ager:Agrar, Agrarwirtschaft;puer:Pueril (kindlich);labor:Labor, laborieren;
civitas:zivil, Zivilisation;rex:Regent, Regierung;urbs:urban, Urbanisierung;dies:Diät (eigentlich Tagessatz), engl. diary;
hora:engl. hour, Horoskop;semper:Semper fidelis;subito:subito (sofort, Musik);ridere:ridikül, engl. ridiculous;
spectare:Spektakel, Inspektor;parare:Reparatur, präparieren;respondere:Korrespondenz, engl. response;
timere:engl. timid;donare:Donation;invenire:Inventar, Invention;docere:Dozent, Doktor;volare:Volant, volatil;
vendere:engl. vending machine;cadere:Kadenz, engl. accident;currere:Kurs, Kurier, Konkurrenz;credere:Kredit;
defendere:Defensive, engl. defend;regere:regieren, Regel;condere:engl. condition? (nein: condere gründen);
ferre:Transfer, Konferenz;cernere:engl. concern;cedere:Prozess, engl. proceed;nuntiare:Annonce, Nuntius;
optare:Option;vertere:Version, vertikal;loqui:eloquent;sequi:Sequenz, Konsequenz;uti:Utensil;
permittere:engl. permission;bibere:Bibliothek? (nein: Bibel ebenfalls nicht) – engl. imbibe;dividere:Division, dividieren;
discere:Disziplin;addere:Addition, addieren;frangere:Fraktur, Fragment;fateri:Konfession;oriri:Orient, Origin;
victoria:Viktoria, engl. victory;populus:populär, Pop;medicus:Medizin, Mediziner;turba:Turbulenz, Turbine;
porta:Portal, Pforte;fenestra:Fenster;pecunia:pekuniär;culpa:engl. culprit;poena:Pein, Penalty;socius:sozial, Sozius;
fuga:Fuge (Musik);ira:engl. irate;silva:Silvester (Waldmensch);flamma:Flamme, Flamingo;terra:Terrasse, Terrarium;
caelum:engl. celestial;vita:Vitamin, vital;gloria:Gloria, glorreich;fortuna:Fortuna;arbor:Arboretum;periculum:engl. peril;
mercator:Markt, engl. merchant;auxilium:Auxiliarverb;arena:Arena;gladiator:Gladiator, Gladiole;pugna:engl. pugnacious;
leo:Leopard, Leo;pax:Pazifist, Pazifik;vox:Vokal;mons:Montblanc, Montage? (nein: Berg) – Montenegro;
tenebrae:engl. tenebrous;tectum:Dach, Protektor? (protegere);timor:engl. timorous;familia:Familie;mater:engl. maternal, Matrone;
pater:Pate, Pater;homo:Homo sapiens, Humanismus? (humanus);nox:engl. nocturnal, Nocturne;annus:Annalen, Anniversar;
frater:Fraternité, engl. fraternal;locus:lokal, Lokomotive;aqua:Aquarell;patria:Patriot;miles:Militär;lex:legal, Legislative;
lux:Lux (Lichtmaß), Luxemburg? (nein) – luzid;bellum:Rebell;legio:Legion, Legionär;salus:Salut;spes:engl. desperate;
res:Realität, Republik;fides:Fidelität, engl. confidence;sol:Solarium, Solarstrom;ignis:Zündung? (nein) – engl. ignite;
honor:Honorar, Honoratioren;nomen:Nomen, Nominativ;opus:Opus, Oper;navis:Navigation, Navi;ventus:Ventil, Ventilator;
iter:engl. itinerary;fatum:fatal;mare:Marine, maritim;corpus:Korpus, Korporation;flumen:engl. flume;vestis:Weste;
laus:engl. laudable;exercitus:Exerzieren;senatus:Senat;consul:Konsul;nuntius:Nuntius;custos:Küster;domus:Dom, Domizil;
soror:engl. sorority;pes:Pedal, Pediküre;audacia:engl. audacity;murus:Mauer;incendium:engl. incendiary;condicio:Kondition;
epistula:Epistel;provincia:Provinz, Provence;ius:Justiz, Jura;voluntas:Volontär;mora:Moratorium;caput:Kapitän, Kapitel;
currus:Karren? (verwandt), engl. car;manus:manuell, Manuskript;carmen:Carmina Burana;consuetudo:engl. custom;
somnus:engl. insomnia;vulnus:engl. vulnerable;hiems:Himalaya? (nein) – engl. hibernate;eques:Equipe;odium:engl. odious;
oratio:Oratorium, Orator;inopia:Not;ferrum:engl. ferrous, Ferrari? (nein) – Fe (Eisen);sanguis:sangria, sanguinisch;
umbra:Umbra (Farbe), engl. umbrella;tempestas:engl. tempest;adventus:Advent;impetus:engl. impetus;ara:Altar;
membrum:Membran, engl. member;initium:Initiative, Initialen;cursus:Kurs, Kursus;iudex:Judikative;iudicium:engl. judge;
sermo:engl. sermon;argentum:Argentinien, Ag (Silber);auris:engl. aural;comes:Graf (frz. comte);theatrum:Theater;
aurum:Au (Gold), Aura? (nein) – Aurelius;amicitia:engl. amicable;frumentum:Frumentation? – engl. frumenty;
captivus:engl. captive;fur:engl. furtive;monumentum:Monument;pretium:Preis, engl. precious;vinum:Wein, Vinothek;
avaritia:engl. avarice;aedificium:engl. edifice;iustitia:Justiz;lumen:Lumen (Lichtmaß), Illumination;fluctus:Fluktuation;
coniuratio:engl. conjure;animus:Animation, animieren;gratia:Gratis, Gratulation;iniuria:engl. injury;sententia:Sentenz;
campus:Campus, Camping;memoria:Memory, Memoiren;oculus:Okular, okulieren;consilium:Konsil, engl. council;
copia:Kopie;creatura:Kreatur;deus:Adieu, Deismus;imperium:Imperium, Imperator;lingua:Linguistik, Lingua franca;
littera:Literatur, Letter;natura:Natur;opera:Oper;oppidum:Oppidum (Keltenstadt);superbia:engl. superb;fama:fame (engl.);
femina:feminin, Feminismus;modus:Modus, Mode;vir:virtuos, Virilität;amor:Amor, Amouren;celeritas:Akzeleration;
libertas:Liberalismus;studium:Studium, Studio;umerus:Humerus (Oberarmknochen);arma:Armee, Armatur;ludus:Ludothek;
saxum:engl. saxifrage;mors:Mord? (verwandt), engl. mortal;multitudo:engl. multitude;pars:Partei, Partikel;
causa:engl. cause, kausal;dolor:engl. dolorous;filius:Filiale;cura:Kur, Kurator;exemplum:Exemplar, Exempel;finis:Finale, final;
hostis:engl. hostile;lacrima:Lacrimosa;numerus:Nummer, Numerus;statua:Statue;telum:engl. telum? – Tele?;victor:Viktor, engl. victor;
virgo:Virginia;virtus:Virtuose;civis:Zivilist;imperator:Imperator;potestas:Potenz;ratio:Ration, rational;vis:engl. violence? (vis = Kraft);
auctoritas:Autorität;invidia:engl. envy;iuvenis:juvenil, engl. junior;magnitudo:Magnitude;mens:mental, Mentalität;
regio:Region;sidus:sideral;signum:Signal, Signatur;aequor:Äquator? (aequus);aetas:engl. age? (über frz.);
classis:Klasse;dux:Duce, engl. duke;gens:engl. gentle;genus:Genus, Generation;officium:Offizier, offiziell;
orbis:Orbit;princeps:Prinz, engl. principal;scelus:engl. scelerate? – selten;tempus:Tempus, Tempo;unda:Undine;uxor:engl. uxorious;
beneficium:Benefiz;mulier:span. mujer;munus:Kommune, Munition? – Immunität;pectus:Pektorale;casus:Kasus, engl. case;
facinus:engl. facinorous? – Faktum;magistratus:Magistrat;plebs:Plebejer;senator:Senator;cohors:Kohorte;
potentia:Potenzial;tribunus:Tribun, Tribüne;voluptas:engl. voluptuous;acies:engl. acid? (acer);caedes:engl. homicide;
munitio:Munition;religio:Religion;simulacrum:Simulation;supplicium:engl. supplication;vinculum:Vinkulation? – engl. vincible?;
historia:Historie, Geschichte;agmen:engl. agmen? – Agenda (agere);vicus:Weich- (Ortsnamen auf -wik/-wich);
dignitas:engl. dignity;furor:Furore;legatus:Legat, Delegation;praetor:Prätor;anima:Animation, animieren;prex:engl. prayer;
senex:Senior, Senat;vultus:engl. vulture? (nein) – kein Fremdwort;cultus:Kult, Kultur;sedes:engl. sediment, Sedativum;
equitatus:Equipe;natio:Nation;pecus:pekuniär (Vieh war Geld);praeda:engl. predator;os, oris:oral;liber, libri (Substantiv):Libretto, frz. livre;
bonus:Bonus, Bonbon;magnus:Magnat, Magnum;pulcher:Pulchritude (engl.);fortis:Forte (Musik), Fort;celer:engl. accelerate;
felix:Felix;omnis:Omnibus;parvus:engl. parvovirus;ingens:–;certus:Zertifikat;vivus:vivace, vital;dulcis:Dolce, dulce de leche;
durus:Dur (Tonart), dauern;vetus:Veteran;iustus:justieren, engl. just;immortalis:engl. immortal;brevis:Brief, Brevier;
crudelis:engl. cruel;salvus:Salve, salvieren;carus:Karitas, engl. caress;aequus:Äquator, äquivalent;maior:Major, Majorität;
melior:Melioration;asper:engl. asperity;ferus:engl. ferocious;gratus:gratulieren;contentus:engl. content;mirus:Mirakel;
miser:Misere, miserabel;multus:multi-, Multimedia;nullus:Null;altus:Alt (Stimme), Altar? (verwandt), Altitude;laetus:Laetitia;
solus:Solo, solide? (nein) – Solist;varius:Variante, Variation;alius:Alias, Alibi;egregius:engl. egregious;malus:Malheur;
unus:Union, Uni-;noster:Paternoster;novus:Novum, Novelle;amplus:Ampel? (nein) – engl. ample;clarus:klar;futurus:Futur, Futurismus;
tutus:engl. tutor;verus:Verifizieren;longus:longitudinal, engl. long;pius:Pius, pietätvoll;nobilis:nobel, Nobilität;
publicus:Publikum, Publikation;antiquus:Antiquität, antik;falsus:falsch;mollis:Moll (Tonart);difficilis:Differenz? (nein) – engl. difficult;
facilis:Fazilität, engl. facility;gravis:Gravitation, gravierend;similis:engl. similar;tristis:Tristesse, trist;communis:Kommune, Kommunismus;
humanus:human, Humanität;necessarius:engl. necessary;universus:Universum;totus:total;liber (Adjektiv):liberal;levis:Levitation;
notus:Notiz, notieren;frequens:Frequenz;rectus:Rektor, korrekt;apertus:Aperitif? – Apertur;adversus:Advers, engl. adverse;
amare:Amateur;appellare:Appell;mutare:Mutation;movere:Motor, Motiv;sentire:Sentimental, Sensor;terrere:Terror;ducere:Dukat, Produkt;
ostendere:ostentativ;tangere:Tangente, Tango;vivere:vivace;accipere:akzeptieren;animadvertere:–;emere:engl. redeem;quaerere:Quästor, engl. query;
facere:Fakten, Fabrik;pugnare:engl. repugnant;imperare:Imperativ;interficere:–;iubere:Jubel? (nein) – kein Fremdwort;agere:Agent, Aktion;
ponere:Position, Komponist;premere:Presse, Prämie? (nein) – Pression;gerere:Geste;intellegere:Intellekt, intelligent;tradere:Tradition;trahere:Traktor;
augere:Auktion;complere:komplett;ornare:Ornament;reddere:Rendite? (über ital.);solvere:Solvent, Lösung;sumere:Konsum;exercere:Exerzieren;
servire:Service, servieren;temptare:engl. temptation;superare:engl. superior;negare:negativ, Negation;probare:Probe, probieren;
indicare:Indikator, Indiz;mandare:Mandat;cogitare:engl. cogitate;dubitare:engl. doubt;orare:Oration;desiderare:Desiderat, engl. desire;
intrare:engl. enter;postulare:Postulat;rogare:engl. interrogate;scire:Science, Wissenschaft;sedere:Sediment, engl. session;tenere:Tenor, Inhaber;
valere:Valenz, engl. value;violare:engl. violate, Violation;cavere:Kaution;placere:Placebo;prohibere:engl. prohibit;providere:Proviant, Provision;
sustinere:engl. sustain, nachhaltig (sustainable);agitare:Agitation;circumvenire:–;nescire:–;accendere:–;cogere:–;cognoscere:engl. recognize;
colere:Kultur, Kolonie;constituere:Konstitution;resistere:Resistenz;accedere:Zugang, engl. access;attingere:–;considere:–;convenire:Konvent, engl. convenient;
fugere:Flucht? – Fuge;iactare:Jacht? (nein) – Projekt (iacere);repetere:Repetition, repetieren;tacere:tacet (Musik);desinere:–;
iacere (iaceo):–;contendere:engl. contend;flere:–;occurrere:engl. occur;perdere:engl. perdition;committere:Komitee, Kommission;consistere:Konsistenz;
pervenire:–;adducere:–;existimare:engl. estimate;noscere:–;perire:engl. perish;confirmare:Konfirmation;amittere:–;suscipere:–;commovere:–;
conficere:Konfekt;fallere:engl. fail, Falle? (nein);imponere:imponieren;opprimere:engl. oppress;recipere:Rezept, Rezeption;
inferre:–;metuere:–;poscere:–;censere:Zensur, Zensus;consulere (mit Akkusativ):konsultieren;praebere:–;aestimare:engl. estimate;
comperire:–;dimittere:engl. dismiss;omittere:engl. omit;conscribere:engl. conscript;visere:Visite;obsecrare:–;solere:–;educere:engl. educate? (educare);
nubere (mit Dativ):engl. nuptial;tueri:Tutor;videri:–;precari:prekär;reri:–;mori:engl. mortal;reverti:–;gaudere:Gaudi;
cupere:engl. cupid, Cupido;incipere:–;relinquere:Reliquie;discedere:–;redire:–;comparare:Komparativ, vergleichen;conspicere:–;
auferre:–;neglegere:engl. neglect;iurare:Jury, Jurist;persuadere:engl. persuade;sinere:–;crescere:Crescendo;exire:Exit;
reprehendere:–;conari:–;vereri:engl. revere;polliceri:Police? (über ital.);adesse:–;audere:–;debere:Debit, engl. debt;aperire:Aperitif;
reperire:Repertoire;deesse:–;instare:Instanz;manere:Manier? (nein) – permanent;relinquere:Relikt`;

const derivatives=new Map();
for(const entry of derivativeLines.split(';').map(s=>s.trim()).filter(Boolean)){
  const at=entry.indexOf(':');
  const latin=entry.slice(0,at).trim(), text=entry.slice(at+1).trim();
  // Unsichere oder leere Einträge bleiben weg: Eine falsche Merkhilfe schadet mehr als keine.
  if(!text||text==='–'||/\?|nein|selten/.test(text))continue;
  if(!derivatives.has(latin))derivatives.set(latin,text);
}
// Korrekturen nach Durchsicht: falsche Herleitungen entfernt, Volksetymologie vermieden.
const derivativeFixes={equus:'engl. equestrian',eques:'',equitatus:'',puer:'',dies:'engl. diary',monere:'Monitor, Monument',inopia:'',vicus:'',
  sustinere:'engl. sustain',solvere:'Solvenz, absolut',comparare:'Komparativ',tenere:'Tenor',accedere:'engl. access',pulcher:'',parvus:'',
  tutus:'',verus:'verifizieren',tangere:'Tangente',superare:'',scire:'engl. science',amicus:'frz. ami',habere:'Habitus',posse:'engl. possible',
  ire:'',hora:'engl. hour',oppidum:'',saxum:'',sidus:'',uxor:'',pectus:'',gladiator:'Gladiator',ludus:'',melior:''};
for(const [latin,text] of Object.entries(derivativeFixes)){if(text)derivatives.set(latin,text);else derivatives.delete(latin)}
const derivativeOf=w=>derivatives.get(w.latin)||'';
