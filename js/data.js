// Contenu du jeu. Pays, régions, marques de luxe : réels. Personnes, sociétés et clubs : fictifs.

// f : échelle économique · cor : tolérance à la magouille (0-1) · pow : prix de l'électricité (0-1) · lux : niveau des boutiques (1-3)
// key : région phare · env : décor · v : lieux de sortie [nom, niveau]
const COUNTRIES = {
  RW:{n:'Rwanda',f:1,cor:.15,pow:.45,lux:1,ct:'Afrique',key:'Kigali',env:'hill',v:[['Rooftop à Kimihurura',1],['Live music à Nyamirambo',1]]},
  KE:{n:'Kenya',f:3,cor:.6,pow:.4,lux:1,ct:'Afrique',key:'Nairobi',env:'hill',v:[['Bar de Westlands',1],['Beach club à Diani',2]]},
  ET:{n:'Éthiopie',f:2.2,cor:.5,pow:.2,lux:1,ct:'Afrique',key:'Addis-Abeba',env:'hill',v:[['Club de jazz à Bole',1],['Cérémonie du café à Piassa',1]]},
  GH:{n:'Ghana',f:3,cor:.45,pow:.4,lux:1,ct:'Afrique',key:'Grand Accra',env:'hill',v:[['Rooftop à Osu',1],['Plage de Labadi',1]]},
  SN:{n:'Sénégal',f:3,cor:.4,pow:.45,lux:1,ct:'Afrique',key:'Dakar',env:'sand',v:[['Terrasse aux Almadies',1],['Soirée mbalax à Ngor',1]]},
  CI:{n:"Côte d'Ivoire",f:4,cor:.5,pow:.4,lux:1,ct:'Afrique',key:'Lagunes',env:'hill',v:[['Maquis chic en Zone 4',1],['Lounge à Cocody',2]]},
  CD:{n:'RD Congo',f:5,cor:.9,pow:.25,lux:1,ct:'Afrique',key:'Kinshasa',env:'hill',v:[['Soirée rumba à la Gombe',1],['Terrasse sur le fleuve',2]]},
  NG:{n:'Nigeria',f:12,cor:.8,pow:.5,lux:2,ct:'Afrique',key:'Lagos',env:'hill',v:[['Club de Victoria Island',2],['Afterwork à Ikoyi',2]]},
  MA:{n:'Maroc',f:9,cor:.45,pow:.4,lux:2,ct:'Afrique',key:'Grand Casablanca',env:'sand',v:[['Riad à Marrakech',2],['Corniche de Casablanca',1]]},
  EG:{n:'Égypte',f:9,cor:.65,pow:.3,lux:2,ct:'Afrique',key:'Le Caire',env:'sand',v:[['Felouque à Zamalek',1],['Beach club en mer Rouge',2]]},
  ZA:{n:'Afrique du Sud',f:16,cor:.5,pow:.5,lux:2,ct:'Afrique',key:'Gauteng',env:'hill',v:[['Domaine viticole de Stellenbosch',2],['Bar de Camps Bay',2]]},
  CH:{n:'Suisse',f:150,cor:.15,pow:.35,lux:3,ct:'Europe',key:'Genève',env:'snow',v:[['Bar lounge aux Bains, Genève',2],['Après-ski à Verbier',3],['Vernissage à Zurich',2]]},
  FR:{n:'France',f:200,cor:.2,pow:.2,lux:3,ct:'Europe',key:'Île-de-France',env:'city',v:[['Dîner à Saint-Germain',2],['Plage à Saint-Tropez',3],['Opéra Garnier',3]]},
  GB:{n:'Royaume-Uni',f:260,cor:.2,pow:.45,lux:3,ct:'Europe',key:'Londres',env:'city',v:[['Club privé à Mayfair',3],['Pub à Notting Hill',1]]},
  MC:{n:'Monaco',f:320,cor:.35,pow:.4,lux:3,ct:'Europe',key:'Monaco',env:'sea',v:[['Casino de Monte-Carlo',3],['Soirée sur le port Hercule',3]]},
  IT:{n:'Italie',f:110,cor:.45,pow:.5,lux:3,ct:'Europe',key:'Lombardie',env:'hill',v:[['Aperitivo à Brera',2],['Terrasse au lac de Côme',3]]},
  ES:{n:'Espagne',f:90,cor:.35,pow:.35,lux:3,ct:'Europe',key:'Madrid',env:'sand',v:[['Tapas à Malasaña',1],['Beach club à Ibiza',3]]},
  DE:{n:'Allemagne',f:220,cor:.12,pow:.5,lux:3,ct:'Europe',key:'Hesse',env:'city',v:[['Galerie à Berlin-Mitte',2],['Oktoberfest à Munich',1]]},
  NO:{n:'Norvège',f:210,cor:.05,pow:.1,lux:2,ct:'Europe',key:'Oslo',env:'snow',v:[['Sauna flottant à Oslo',1],['Chalet à Tromsø',2]]},
  RU:{n:'Russie',f:280,cor:.95,pow:.12,lux:3,ct:'Asie',key:'Moscou et Centre',env:'snow',v:[['Soirée à Patriarchi',3],['Ballet à Saint-Pétersbourg',3]]},
  KZ:{n:'Kazakhstan',f:35,cor:.8,pow:.12,lux:2,ct:'Asie',key:'Astana',env:'sand',v:[['Bar panoramique à Almaty',2],['Patinoire de Medeu',1]]},
  AE:{n:'Émirats arabes unis',f:130,cor:.45,pow:.15,lux:3,ct:'Golfe',key:'Dubaï',env:'sand',v:[['Beach club à Palm Jumeirah',3],['Brunch au DIFC',2]]},
  QA:{n:'Qatar',f:180,cor:.45,pow:.1,lux:3,ct:'Golfe',key:'Doha',env:'sand',v:[['Lounge à The Pearl',3],['Souq Waqif',1]]},
  SA:{n:'Arabie saoudite',f:350,cor:.5,pow:.1,lux:3,ct:'Golfe',key:'Riyad',env:'sand',v:[['Soirée à Diriyah',3],['Nuit étoilée à AlUla',2]]},
  IN:{n:'Inde',f:45,cor:.6,pow:.35,lux:2,ct:'Asie',key:'Maharashtra',env:'city',v:[['Rooftop à Bandra',2],['Palais à Udaipur',3]]},
  SG:{n:'Singapour',f:450,cor:.05,pow:.45,lux:3,ct:'Asie',key:'Centre',env:'city',v:[['Skybar à Marina Bay',3],['Hawker center à Tiong Bahru',1]]},
  JP:{n:'Japon',f:550,cor:.1,pow:.45,lux:3,ct:'Asie',key:'Kanto (Tokyo)',env:'city',v:[['Bar à whisky à Ginza',3],['Izakaya à Shibuya',1]]},
  US:{n:'États-Unis',f:1200,cor:.4,pow:.3,lux:3,ct:'Amériques',key:'Texas',env:'city',v:[['Rooftop à Manhattan',3],['Soirée à Miami Beach',3],['Honky-tonk à Austin',1]]},
  BR:{n:'Brésil',f:50,cor:.65,pow:.2,lux:2,ct:'Amériques',key:'São Paulo',env:'hill',v:[['Samba à Lapa',1],['Rooftop à Jardins',2]]},
  AU:{n:'Australie',f:240,cor:.08,pow:.35,lux:3,ct:'Océanie',key:'Nouvelle-Galles du Sud',env:'sand',v:[['Surf club à Bondi',1],['Bar de l\'Opéra de Sydney',2]]},
};
const VIEWS = {Monde:null,Afrique:[438,390,190,215],Europe:[462,262,110,105],Golfe:[585,395,90,70],Asie:[640,250,310,260],Amériques:[165,270,240,400],Océanie:[790,490,160,170]};

// base : coût du 1er niveau · inc : revenu par jour · mw : consommation (+) ou production (-)
const BUILD = {
  edge:{n:'Salle serveurs',d:'Hébergement local, 100 kW',base:15e3,inc:85,max:30,mw:.1,fam:'Numérique'},
  solar:{n:'Centrale solaire',d:'Produit 1 MW pour tes data centers',base:6e4,inc:260,max:70,mw:-1,fam:'Numérique'},
  apt:{n:'Résidence',d:'Appartements loués aux expatriés',base:11e4,inc:520,max:30,mw:0,fam:'Immobilier'},
  dc:{n:'Data center',d:'Module de 1 MW',base:9e5,inc:4800,max:20,mw:1,fam:'Numérique'},
  hotel:{n:'Éco-hôtel',d:'Chauffé par la chaleur du data center',base:3e6,inc:15e3,max:10,mw:.5,fam:'Immobilier'},
  gpu:{n:'Hall GPU pour l\'IA',d:'Calcul intensif, 5 MW',base:14e6,inc:7e4,max:10,mw:5,fam:'Numérique'},
  tower:{n:'Tour de bureaux',d:'Sièges sociaux et ambassades',base:45e6,inc:21e4,max:10,mw:0,fam:'Immobilier'},
  palace:{n:'Palace',d:'Suites, spa et marina',base:28e7,inc:125e4,max:5,mw:0,fam:'Immobilier'},
};
const STEPS=[5,10,20,30,50];
const GROWTH=1.19;

const UPGRADES=[
  {id:'cfo',n:'Directrice financière',d:'Tous les revenus +15 %',c:4e5,all:1.15},
  {id:'ops',n:'Équipe d\'exploitation 24 h/24',d:'Revenus hors ligne jusqu\'à 8 h au lieu de 2 h',c:9e5,off:8},
  {id:'cool',n:'Refroidissement liquide',d:'Data centers et GPU +40 %',c:5e6,dig:1.4},
  {id:'law',n:'Cabinet d\'avocats à Genève',d:'Le risque baisse 2 fois plus vite',c:12e6,law:2},
  {id:'arch',n:'Studio d\'architecture',d:'Immobilier et hôtels +40 %',c:35e6,imm:1.4},
  {id:'pr',n:'Agence de relations publiques',d:'Les gains de réputation sont doublés',c:8e7,pr:2},
  {id:'ma',n:'Équipe M&A',d:'Un dossier de plus, vices cachés 2 fois plus rares',c:25e7,ma:1},
  {id:'ai',n:'IA de pilotage maison',d:'Tous les revenus +40 %',c:12e8,all:1.4},
  {id:'fam',n:'Family office',d:'Sociétés rachetées +50 %',c:8e9,co:1.5},
  {id:'fibre',n:'Câble sous-marin privé',d:'Data centers et GPU ×2',c:6e10,dig:2},
  {id:'fund',n:'Fonds souverain maison',d:'Tous les revenus ×2',c:9e11,all:2},
  {id:'sat',n:'Constellation de satellites',d:'Tous les revenus ×3',c:3e13,all:3},
];

// Rôles : gov, olig, bank, pe, ngo, press, law, foot, sov, tech, staff
const CONTACTS=[
  {id:'awa',n:'Awa Diarra',r:'staff',t:'Ta directrice de cabinet',c:'RW',at:0,face:[4,'bun',0,'#ff5a36',{gl:1}]},
  {id:'aline',n:'Aline Uwimbabazi',r:'gov',t:'Agence de l\'investissement, Rwanda',c:'RW',at:0,face:[4,'long',0,'#1b3fd6',{}]},
  {id:'marcus',n:'Marcus Thornfield',r:'pe',t:'Associé, Stonebridge Infra Partners',c:'GB',at:0,face:[1,'short',3,'#232a4d',{}]},
  {id:'beatrice',n:'Béatrice de Vauclair',r:'bank',t:'Banque privée Vauclair, Genève',c:'CH',at:0,face:[0,'bob',3,'#7a8bd8',{gl:1}]},
  {id:'solene',n:'Me Solène Arcand',r:'law',t:'Avocate d\'affaires',c:'FR',at:2,face:[1,'long',2,'#0b1236',{}]},
  {id:'claire',n:'Claire Montferrand',r:'ngo',t:'ONG Rivières Vives',c:'FR',at:3,face:[0,'bun',1,'#2f9e6b',{}]},
  {id:'joseph',n:'Joseph Kiprono Wanjala',r:'gov',t:'Ministre du Numérique, Kenya',c:'KE',at:4,face:[4,'bald',0,'#232a4d',{gl:1}]},
  {id:'idriss',n:'Idriss Kanté',r:'press',t:'Journaliste, L\'Enquête',c:'SN',at:5,face:[4,'short',0,'#8b93b8',{beard:1}]},
  {id:'baba',n:'Chief Babajide Okonweh',r:'olig',t:'Magnat du pétrole, Lagos',c:'NG',at:6,face:[4,'hat',0,'#ffd91a',{beard:1}]},
  {id:'grace',n:'Grace Lin',r:'tech',t:'Vice-présidente, Helix Silicon',c:'SG',at:6,face:[1,'bob',0,'#ff5a36',{}]},
  {id:'dino',n:'Dino Caravelli',r:'foot',t:'Agent de joueurs',c:'IT',at:7,face:[2,'slick',0,'#ffffff',{shades:1}]},
  {id:'viktor',n:'Viktor Zoranov',r:'olig',t:'Roi du nickel',c:'RU',at:8,face:[0,'bald',3,'#0b1236',{beard:1}]},
  {id:'rashed',n:'Cheikh Rashed Al Nuwari',r:'sov',t:'Fonds souverain, Émirats',c:'AE',at:9,face:[2,'keff',0,'#ffffff',{beard:1}]},
  {id:'gaspard',n:'Gaspard de Rocquencourt',r:'gov',t:'Conseiller au ministère de l\'Économie, France',c:'FR',at:9,face:[0,'slick',2,'#1b3fd6',{gl:1}]},
  {id:'timur',n:'Timour Akhanbek',r:'olig',t:'Gaz et télécoms, Kazakhstan',c:'KZ',at:10,face:[1,'short',0,'#7a8bd8',{}]},
  {id:'noor',n:'Noor Al Sahlawi',r:'sov',t:'Directrice, fonds Doha Horizon',c:'QA',at:11,face:[2,'hijab',0,'#1b3fd6',{}]},
  {id:'whit',n:'Whitney Calloway',r:'gov',t:'Sénatrice, Texas',c:'US',at:13,face:[0,'bob',4,'#ff5a36',{}]},
];

// Femmes à rencontrer. like : sortie préférée · tone : ton apprécié · int : ne supporte pas les magouilles
const WOMEN=[
  ['nadege','Nadège Ingabire',31,'architecte','RW','nature','sincere',1,'arch',[4,'afro',0,'#ff5a36'],'Je dessine des écoles en terre crue. Et toi, tu construis pour qui ?'],
  ['keza','Keza Mutoni',29,'chanteuse','RW','culture','drole',0,'pres',[4,'long',0,'#ffd91a'],'Tu danses, ou tu regardes ton téléphone toute la soirée ?'],
  ['wanjiru','Wanjiru Otieno',33,'pilote de brousse','KE','nature','ambitieux',0,'inc',[4,'short',0,'#2f9e6b'],'Je peux te poser sur une piste de 400 mètres. Tu as le vertige ?'],
  ['selam','Selam Tesfaye',30,'mannequin et entrepreneuse','ET','culture','ambitieux',0,'inc',[3,'long',0,'#ffffff'],'Je lance ma marque de café. Tu investis ou tu bois ?'],
  ['efua','Efua Mensah',32,'chirurgienne','GH','culture','sincere',1,'rep',[4,'bun',0,'#7a8bd8'],'J\'ai dix minutes avant une garde. Fais-les compter.'],
  ['coumba','Coumba Ndiaye',28,'styliste','SN','luxe','drole',0,'pres',[4,'afro',0,'#ff5a36'],'Ta veste est belle. Dommage pour les chaussures.'],
  ['mariam','Mariam Kouassi',34,'productrice télé','CI','luxe','drole',0,'infl',[4,'bob',0,'#ffd91a'],'Je connais tout le monde à Abidjan. Sauf toi, bizarrement.'],
  ['divine','Divine Mbuyi',31,'juriste minière','CD','sport','ambitieux',0,'risk',[4,'long',0,'#1b3fd6'],'Dans ce pays, un contrat se lit trois fois. Une personne aussi.'],
  ['temi','Temi Adebayo',30,'fondatrice de fintech','NG','luxe','ambitieux',0,'inc',[4,'long',0,'#ff5a36'],'J\'ai levé vingt millions l\'an dernier. Impressionne-moi.'],
  ['yasmine','Yasmine El Fassi',29,'galeriste','MA','culture','sincere',1,'pres',[2,'long',0,'#2f9e6b'],'Cette toile coûte plus cher que ta voiture. Tu la trouves belle, au moins ?'],
  ['dalia','Dalia Mansour',32,'archéologue','EG','culture','drole',1,'rep',[2,'bob',0,'#ffd91a'],'Mes hommes préférés ont quatre mille ans. Tu pars avec un handicap.'],
  ['zanele','Zanele Dlamini',31,'viticultrice','ZA','nature','drole',0,'inc',[4,'short',0,'#7a8bd8'],'Goûte. Si tu dis « fruité », je m\'en vais.'],
  ['elisa','Elisa Baumann',33,'banquière privée','CH','sport','ambitieux',0,'risk',[0,'long',1,'#0b1236'],'Je ne parle jamais de mes clients. Mais je t\'écoute.'],
  ['leonie','Léonie Favre',30,'guide de haute montagne','CH','nature','sincere',1,'rep',[1,'bun',2,'#ff5a36'],'Là-haut, le réseau ne passe pas. C\'est tout l\'intérêt.'],
  ['camille','Camille Desrosiers',32,'actrice','FR','culture','drole',0,'pres',[0,'bob',2,'#ff5a36'],'Si tu me demandes un selfie, je crie.'],
  ['ines','Inès Belkacem',35,'avocate pénaliste','FR','culture','sincere',1,'risk',[2,'long',0,'#0b1236'],'J\'ai défendu pire que toi. Enfin, j\'espère.'],
  ['poppy','Poppy Ashcombe',29,'héritière et cavalière','GB','sport','drole',0,'infl',[0,'long',1,'#2f9e6b'],'Papa a un château. Le toit fuit. Voilà, tu sais tout.'],
  ['stella','Stella Rossignol',34,'capitaine de yacht','MC','luxe','ambitieux',0,'pres',[1,'bun',2,'#ffffff'],'Ton bateau est petit, mais bien tenu.'],
  ['chiara','Chiara Bonetti',31,'designer automobile','IT','luxe','drole',0,'pres',[1,'long',0,'#ff5a36'],'Une voiture, c\'est comme un homme : ça se juge au démarrage à froid.'],
  ['lucia','Lucía Herrera',28,'joueuse de padel pro','ES','sport','drole',0,'foot',[1,'bun',0,'#ffd91a'],'Un set. Si tu gagnes trois jeux, je dîne avec toi.'],
  ['anneke','Anneke Vogel',36,'physicienne','DE','culture','sincere',1,'dc',[0,'short',1,'#7a8bd8'],'Tes serveurs gaspillent 40 % de leur chaleur. On en parle ?'],
  ['ingrid','Ingrid Solberg',32,'biologiste marine','NO','nature','sincere',1,'rep',[0,'long',1,'#1b3fd6'],'L\'eau est à 4 degrés. On y va ?'],
  ['anastasia','Anastasia Volkonskaïa',30,'danseuse étoile','RU','luxe','ambitieux',0,'pres',[0,'bun',1,'#ffffff'],'J\'ai dansé devant des rois. Ils applaudissaient tous au mauvais moment.'],
  ['aigerim','Aïgerim Satpaïeva',31,'géologue','KZ','nature','ambitieux',0,'inc',[1,'long',0,'#2f9e6b'],'Sous tes pieds, il y a du cuivre pour cent ans.'],
  ['leila','Leïla Haddad',33,'promotrice immobilière','AE','luxe','ambitieux',0,'arch',[2,'long',0,'#ffd91a'],'J\'ai vendu une tour ce matin. Tu fais quoi de tes journées ?'],
  ['maha','Maha Al Kuwari',32,'directrice de musée','QA','culture','sincere',1,'infl',[2,'hijab',0,'#ff5a36'],'Un pays se raconte par ses collections. Que raconte la tienne ?'],
  ['reem','Reem Al Otaibi',30,'pilote de rallye','SA','sport','ambitieux',0,'pres',[2,'hijab',0,'#1b3fd6'],'Trois cents kilomètres de dunes demain. Tu tiens combien de temps ?'],
  ['ananya','Ananya Kapoor',31,'productrice de cinéma','IN','luxe','drole',0,'infl',[3,'long',0,'#ff5a36'],'Dans mon film, le milliardaire meurt à la fin. Désolée.'],
  ['meiling','Tan Mei Ling',33,'investisseuse','SG','sport','ambitieux',0,'inc',[1,'bob',0,'#0b1236'],'Ton multiple d\'EBITDA, vite, avant que la musique reprenne.'],
  ['haruka','Haruka Mori',32,'cheffe étoilée','JP','culture','sincere',1,'pres',[0,'bun',0,'#ffffff'],'Mange d\'abord. Parle ensuite.'],
  ['savannah','Savannah Reyes',31,'ingénieure spatiale','US','sport','ambitieux',0,'dc',[2,'long',2,'#1b3fd6'],'J\'envoie des serveurs en orbite. Les tiens sont où ?'],
  ['brooke','Brooke Whitfield',34,'animatrice de talk-show','US','luxe','drole',0,'pres',[0,'long',1,'#ffd91a'],'Souris, il y a trois photographes derrière toi.'],
  ['beatriz','Beatriz Carvalho',29,'championne de jiu-jitsu','BR','sport','drole',1,'foot',[3,'long',0,'#2f9e6b'],'Je te laisse choisir : samba ou étranglement ?'],
  ['matilda','Matilda Hughes',30,'réalisatrice de documentaires','AU','nature','sincere',1,'rep',[0,'long',4,'#ff5a36'],'J\'ai filmé des requins pendant un an. Les hommes d\'affaires, c\'est pareil ?'],
].map(a=>({id:a[0],n:a[1],age:a[2],job:a[3],c:a[4],like:a[5],tone:a[6],int:a[7],bonus:a[8],face:[...a[9],{f:1}],line:a[10]}));
const LIKES={nature:'le grand air',culture:'l\'art et la culture',luxe:'le luxe',sport:'le sport'};
const TONES={sincere:'la sincérité',drole:'l\'humour',ambitieux:'l\'ambition'};
const BONUS={arch:['Immobilier +25 %',{imm:1.25}],pres:['Prestige +60',{pres:60}],inc:['Tous les revenus +15 %',{all:1.15}],rep:['Réputation en hausse constante',{rep:.02}],infl:['Influence en hausse constante',{infl:.03}],risk:['Le risque baisse plus vite',{law:2}],foot:['Clubs de foot : +6 de niveau',{foot:6}],dc:['Data centers et GPU +25 %',{dig:1.25}]};
const DATES=[
  {k:'culture',n:'Musée puis dîner'},{k:'nature',n:'Escapade au grand air'},{k:'sport',n:'Match ou activité sportive'},{k:'luxe',n:'Suite, champagne et shopping'}];
const TALK=[
  ['« Pourquoi tu travailles autant ? »',{sincere:'Parce que j\'ai peur de m\'arrêter.',drole:'Pour payer ce dîner.',ambitieux:'Parce que je veux laisser un empire.'}],
  ['« Tu te vois où dans dix ans ? »',{sincere:'Quelque part au calme, avec les bonnes personnes.',drole:'En photo sur un billet de banque.',ambitieux:'Partout. J\'aurai fini l\'Asie.'}],
  ['« C\'est quoi ton pire défaut ? »',{sincere:'Je promets plus de temps que je n\'en ai.',drole:'Je chante sous la douche. Très fort.',ambitieux:'Je ne sais pas perdre.'}],
  ['« Et si demain tu perdais tout ? »',{sincere:'Je découvrirais qui reste.',drole:'Je dormirais enfin.',ambitieux:'Je recommencerais lundi.'}],
  ['« Tu dis ça à toutes les femmes ? »',{sincere:'Non. Et ça me rend nerveux.',drole:'Seulement à celles qui se moquent de moi.',ambitieux:'Je n\'ai pas le temps pour « toutes ».'}],
  ['« Raconte-moi quelque chose de vrai. »',{sincere:'La première nuit sur le terrain, j\'ai dormi dans la voiture.',drole:'J\'ai signé mon premier contrat avec un stylo d\'hôtel. Volé.',ambitieux:'Je savais déjà que ce terrain vide serait une capitale.'}],
];
const VOICE={sincere:['Elle pose son verre et te regarde autrement.','Elle hoche la tête poliment. Trop poliment.'],drole:['Elle éclate de rire.','Elle sourit, sans plus.'],ambitieux:['Ses yeux s\'allument.','Elle regarde l\'heure.']};

// Boutiques : vraies marques, prix indicatifs. lux = niveau de pays requis, art = dessin
const ITEMS=[
  // Montres
  ['w1','watch','Seiko 5 Sports',300,1,1,['#c9d0e6','#1b3fd6']],['w2','watch','Tissot PRX',700,2,1,['#c9d0e6','#2f9e6b']],['w3','watch','Omega Speedmaster',7e3,5,2,['#c9d0e6','#0b1236']],
  ['w4','watch','Rolex Submariner',11e3,8,2,['#c9d0e6','#0b1236']],['w5','watch','Rolex Daytona or jaune',48e3,14,3,['#ffd91a','#ffffff']],['w6','watch','Audemars Piguet Royal Oak',6e4,18,3,['#c9d0e6','#1b3fd6','oct']],
  ['w7','watch','Patek Philippe Nautilus',14e4,26,3,['#c9d0e6','#234a8c','oct']],['w8','watch','Richard Mille RM 11',35e4,38,3,['#ff5a36','#0b1236','ton']],['w9','watch','Patek Philippe Grande Complication',2.4e6,70,3,['#ffd91a','#0b1236']],
  // Habits
  ['h1','cloth','Chemise Moshions, Kigali',350,3,1,['#ffffff','shirt','#1b3fd6']],['h2','cloth','Sneakers Nike Air Jordan',220,1,1,['#ff5a36','shoe','#ffffff']],['h3','cloth','Costume Hugo Boss',1200,3,1,['#232a4d','suit','#8b93b8']],
  ['h4','cloth','Pull Brunello Cucinelli',2800,6,2,['#d8c7a8','shirt','#8b7a5a']],['h5','cloth','Costume Tom Ford',7e3,10,2,['#0b1236','suit','#ff5a36']],['h6','cloth','Mocassins Loro Piana',1100,5,2,['#8b5a3c','shoe','#ffffff']],
  ['h7','cloth','Manteau Hermès en cachemire',14e3,14,3,['#c4622d','coat','#0b1236']],['h8','cloth','Costume sur mesure Kiton',45e3,22,3,['#1b3fd6','suit','#ffd91a']],['h9','cloth','Lunettes Cartier or',3500,6,2,['#ffd91a','glass','#0b1236']],
  // Voitures
  ['c1','car','Toyota Land Cruiser',95e3,6,1,['#ffffff','suv']],['c2','car','Mercedes Classe G 63',22e4,14,2,['#0b1236','suv']],['c3','car','Porsche 911 Turbo S',26e4,17,2,['#ffd91a','sport']],
  ['c4','car','Range Rover SV',24e4,14,2,['#2f5d4a','suv']],['c5','car','Ferrari 296 GTB',38e4,24,3,['#e0281a','sport']],['c6','car','Lamborghini Revuelto',65e4,30,3,['#ff7a1a','sport']],
  ['c7','car','Rolls-Royce Cullinan',5e5,32,3,['#7a8bd8','suv']],['c8','car','Bugatti Chiron',36e5,65,3,['#1b3fd6','sport']],['c9','car','Ferrari 250 GTO, 1962',5e7,140,3,['#c2160c','classic']],
  // Bateaux et jets
  ['b1','boat','Riva Aquariva',9e5,20,2,['#8b3f1f','riva']],['b2','boat','Sunseeker Predator 65',4e6,38,2,['#ffffff','motor']],['b3','boat','Benetti Oasis 40M',28e6,75,3,['#ffffff','yacht']],['b4','boat','Lürssen 110 m',35e7,190,3,['#0b1236','giga']],
  ['j1','jet','Pilatus PC-24',11e6,45,2,['#ffffff','#ff5a36']],['j2','jet','Bombardier Global 7500',75e6,110,3,['#ffffff','#1b3fd6']],['j3','jet','Airbus ACJ320neo',13e7,150,3,['#0b1236','#ffd91a']],
  // Bagues
  ['r1','ring','Solitaire Messika',12e3,0,1,['#c9d0e6','#ffffff']],['r2','ring','Solitaire Cartier 1895',9e4,0,3,['#ffd91a','#ffffff']],['r3','ring','Diamant rose Graff',4e6,0,3,['#c9d0e6','#ff9ab0']],
].map(a=>({id:a[0],k:a[1],n:a[2],c:a[3],p:a[4],lux:a[5],art:a[6]}));
const KINDS={watch:'Montres',cloth:'Habits',car:'Voitures',boat:'Bateaux',jet:'Jets',ring:'Bagues'};
// Maisons : il faut être sur place pour acheter
const HOUSES=[
  ['m1','RW','Villa à Nyarutarama, Kigali',45e4,12,'villa'],['m2','RW','Lodge au bord du lac Kivu',14e5,22,'lodge'],['m3','KE','Maison à Karen, Nairobi',9e5,14,'villa'],['m4','SN','Villa aux Almadies, Dakar',7e5,12,'villa'],['m5','CI','Villa à Cocody, Abidjan',8e5,13,'villa'],
  ['m6','MA','Riad dans la médina de Marrakech',12e5,20,'riad'],['m7','ZA','Villa à Clifton, Le Cap',65e5,34,'modern'],['m8','NG','Penthouse à Eko Atlantic, Lagos',3e6,24,'tower'],['m9','EG','Maison à El Gouna',9e5,14,'riad'],
  ['m10','CH','Chalet à Verbier',16e6,60,'chalet'],['m11','CH','Propriété à Cologny, Genève',38e6,80,'manor'],['m12','FR','Appartement avenue Montaigne, Paris',14e6,52,'town'],['m13','FR','Villa au Cap-Ferrat',85e6,120,'manor'],['m14','GB','Townhouse à Belgravia, Londres',42e6,85,'town'],
  ['m15','MC','Penthouse avenue Princesse Grace, Monaco',7e7,110,'tower'],['m16','IT','Villa au lac de Côme',26e6,75,'manor'],['m17','ES','Finca à Ibiza',9e6,42,'villa'],['m18','AE','Villa sur Palm Jumeirah, Dubaï',22e6,65,'modern'],['m19','QA','Penthouse à The Pearl, Doha',8e6,38,'tower'],
  ['m20','US','Penthouse sur Central Park, New York',95e6,125,'tower'],['m21','US','Ranch dans le Texas Hill Country',18e6,50,'lodge'],['m22','BR','Villa à Trancoso',4e6,30,'villa'],['m23','IN','Haveli à Jaipur',5e6,30,'riad'],['m24','SG','Bungalow à Nassim Road, Singapour',6e7,95,'modern'],
  ['m25','JP','Maison contemporaine à Kyoto',12e6,48,'modern'],['m26','AU','Maison à Point Piper, Sydney',45e6,82,'modern'],['m27','NO','Cabane de luxe aux Lofoten',3e6,28,'chalet'],['m28','RU','Datcha à Roubliovka, Moscou',2e7,50,'manor'],['m29','DE','Villa à Grunewald, Berlin',9e6,38,'manor'],['m30','SA','Résidence à Diriyah, Riyad',15e6,48,'riad'],
].map(a=>({id:a[0],k:'house',c0:a[1],n:a[2],c:a[3],p:a[4],art:[a[5]]}));

// Clubs fictifs, renommables. d : division de départ (3 = plus basse)
const CLUBS=[
  ['k1','Volcans de Kigali','RW',12e5,3,38,'#1b3fd6'],['k2','Atlas Casablanca','MA',14e6,3,46,'#2f9e6b'],['k3','Lagos Marina','NG',18e6,3,45,'#ffd91a'],['k4','Léman Football Club','CH',6e7,2,54,'#ff5a36'],['k5','Olympique du Vieux-Port','FR',38e7,2,64,'#7ec4f2'],
  ['k6','Kensington Blues','GB',24e8,1,76,'#1b3fd6'],['k7','Navigli Milano','IT',11e8,1,72,'#e0281a'],['k8','Real Castellana','ES',45e8,1,80,'#ffffff'],['k9','Jardins São Paulo','BR',9e7,2,58,'#2f9e6b'],['k10','Lone Star Austin','US',65e7,2,60,'#ff7a1a'],
].map(a=>({id:a[0],n:a[1],c:a[2],price:a[3],d:a[4],lv:a[5],col:a[6]}));
const DIVN={1:'Première division',2:'Deuxième division',3:'Troisième division'};
const RIVALS=['Union','Racing','Sporting','Athletic','Étoile','Dynamo','Rapid','Inter','Wanderers','Fortuna','Red Star','Phénix'];
const RIVC=['du Port','des Collines','du Nord','de l\'Arsenal','de la Vallée','du Stade','des Mines','du Fleuve','de la Côte','du Marché'];
const PFIRST=['Mateo','Luca','Ibrahima','Kenji','Emeka','Youssef','Tomás','Nikola','Bruno','Amadou','Erik','Rayan','Diego','Samuel'];
const PLAST=['Varela','Diop','Tanaka','Lindqvist','Okoro','Benali','Rossi','Petrov','Silva','Mukasa','Haas','Traoré','Moreno','Kovac'];
const POS=['gardien','défenseur central','latéral','milieu','ailier','avant-centre'];

const SECTORS=[['Télécoms','tel'],['Agroalimentaire','agro'],['Logistique','logi'],['Santé','med'],['Énergie','sun'],['Médias','press'],['Fintech','coin'],['Cybersécurité','lock'],['Mode','shirt'],['Mines','pick'],['Cloud','server'],['Transport aérien','plane']];
const CO1=['Nova','Alto','Kora','Meridian','Baobab','Silex','Orion','Tamarin','Helvet','Azur','Zephyr','Onyx','Cobalt','Savane','Boréal','Lynx'];
const CO2=['Group','Holding','Industries','Systems','Partners','Labs','& Cie','Networks','Trading','Capital'];
const ST=['une app de livraison par drone','un médecin virtuel sur WhatsApp','des batteries au sel','un assistant juridique IA','des briques en plastique recyclé','un réseau de paiement hors ligne','des semences résistantes à la sécheresse','un jeu mobile devenu viral','des puces de calcul basse consommation','un traducteur de langues africaines'];
const FLAW=['un redressement fiscal en cours','un client qui pèse 70 % des ventes','des comptes gonflés','un procès aux États-Unis','un brevet qui expire dans deux mois'];

const TENDERS=[['Cloud souverain','server'],['Dossiers médicaux numériques','med'],['Ville intelligente','tower'],['Réseau électrique national','sun'],['Fibre pour 2 000 écoles','tel'],['Registre foncier numérique','lock'],['Aéroport et zone franche','plane'],['Logements sociaux','apt'],['Stade national','ball']];
const NGO=['Eau potable pour 40 villages','Bourses pour 500 ingénieures','Reforestation autour des sites','Clinique mobile','École de code gratuite'];

// Événements. fx : cash (en jours de revenu), rep, infl, risk, rel, all (bonus temporaire) · p : chance de réussite
// from : id de contact ou rôle · via : sms, mail, call
const EVENTS=[
  {id:'fiber',from:'gov',via:'sms',t:'Le pays accueille un sommet sur l\'IA. On cherche une vitrine. Votre site peut-il recevoir 40 délégations ?',o:[['Avec plaisir, je m\'occupe de tout',{cash:-40,rep:6,infl:8},'Parfait. Vous serez au premier rang sur la photo.'],['Oui, si l\'État prend les frais',{infl:3,p:.6,ko:{rel:-6}},'Je vais voir ce que je peux faire.'],['Pas le temps, désolé',{rel:-8},'C\'est noté.']]},
  {id:'visa',from:'gov',via:'call',t:'Votre permis de construire est bloqué au troisième étage. Un collègue suggère un « frais d\'accélération ».',o:[['Payer l\'enveloppe',{cash:-30,risk:12,all:1.2},'Le permis est signé. Personne n\'a rien vu.'],['Suivre la procédure normale',{rep:4},'Ce sera long, mais propre.'],['Appeler son supérieur',{infl:-10,rel:-4,all:1.15},'Le dossier est soudain devenu prioritaire.']]},
  {id:'cousin',from:'gov',via:'sms',t:'Mon neveu vient de finir ses études. Brillant. Un poste de directeur lui irait bien.',o:[['L\'embaucher',{infl:14,risk:7,cash:-15},'La famille ne l\'oubliera pas.'],['Lui proposer un stage',{infl:3},'C\'est un début.'],['Refuser poliment',{rep:3,rel:-10},'Je vois.']]},
  {id:'yacht',from:'olig',via:'sms',t:'Dîner sur mon yacht samedi. Il y aura deux ministres et un banquier discret. Venez sans téléphone.',o:[['J\'y serai',{infl:18,risk:9,rel:8},'Bonne soirée. Vous savez écouter, c\'est rare.'],['Je viens, avec mon avocate',{infl:8,risk:2},'Prudent. J\'aime bien.'],['Je suis pris',{rel:-8},'Dommage. Il n\'y aura pas de deuxième invitation avant longtemps.']]},
  {id:'park',from:'olig',via:'call',t:'J\'ai une somme à faire voyager. Elle dort chez vous un mois, vous en gardez 10 %.',o:[['Accepter',{cash:160,risk:24,rel:10},'L\'argent est passé. Vous n\'avez jamais entendu parler de moi.'],['Demander 20 %',{p:.5,ok:{cash:320,risk:26},ko:{rel:-15}},'Vous négociez comme mon père.'],['Refuser',{rep:3,rel:-6},'Vous êtes sûr ? Bien.']]},
  {id:'mine',from:'olig',via:'mail',t:'Je vends une mine de cobalt. Trente pour cent sous le marché. La vente doit être signée avant lundi.',o:[['Signer sans regarder',{p:.5,ok:{cash:220},ko:{cash:-120,rep:-6}},'Affaire conclue.'],['Exiger un audit',{cash:-10,p:.75,ok:{cash:120},ko:{rel:-5}},'Vos auditeurs sont pénibles, mais efficaces.'],['Passer mon tour',{},'Un autre signera.']]},
  {id:'leak',from:'press',via:'call',t:'Je publie demain un papier sur vos permis. Un commentaire ?',c:s=>s.risk>25,o:[['Tout expliquer, documents à l\'appui',{rep:6,risk:-12},'Merci. Ce sera un papier équilibré.'],['Acheter une page de publicité au journal',{cash:-70,p:.6,ok:{risk:-10},ko:{rep:-12,risk:10}},'Notre régie va vous rappeler…'],['Raccrocher',{rep:-9,risk:6},'« Contacté, l\'intéressé n\'a pas souhaité répondre. »']]},
  {id:'portrait',from:'press',via:'mail',t:'Nous préparons un portrait de vous. Titre provisoire : « Le bâtisseur ». Ou « L\'affairiste ». À vous de voir.',o:[['Ouvrir les portes à la rédaction',{p:.7,ok:{rep:10},ko:{rep:-6}},'Merci pour votre accueil.'],['Répondre par écrit',{rep:3},'C\'est un peu lisse, mais ça ira.'],['Laisser tomber un scoop sur un rival',{infl:10,risk:5},'Là, vous m\'intéressez.']]},
  {id:'well',from:'ngo',via:'sms',t:'Le village à côté de votre site manque d\'eau. Vos équipes ont un forage. Vous partagez ?',o:[['Oui, et je finance le réseau',{cash:-35,rep:12},'Les enfants ont dessiné votre logo. Il est affreux et magnifique.'],['Partager le forage',{rep:5},'C\'est déjà beaucoup. Merci.'],['Ce n\'est pas mon rôle',{rep:-8,rel:-12},'Nous ferons sans vous. Et nous le dirons.']]},
  {id:'green',from:'ngo',via:'mail',t:'Votre éco-hôtel peut obtenir notre label. L\'audit est sérieux.',o:[['Lancer l\'audit',{cash:-15,p:.75,ok:{rep:9,all:1.15},ko:{rep:-3}},'L\'équipe arrive lundi.'],['Suggérer un audit « rapide »',{risk:8,p:.4,ok:{rep:8},ko:{rep:-12,rel:-15}},'Vous plaisantez, j\'espère ?'],['Plus tard',{},'La porte reste ouverte.']]},
  {id:'gpu',from:'tech',via:'call',t:'Un client vient d\'annuler 2 000 GPU. Ils sont à vous si vous répondez dans la minute.',o:[['Je prends tout',{cash:-90,all:1.6},'Livraison cette nuit. Bien joué.'],['La moitié',{cash:-45,all:1.3},'Marché conclu.'],['Non merci',{},'Votre concurrent a dit oui avant la fin de ma phrase.']]},
  {id:'outage',from:'awa',via:'call',t:'Panne de refroidissement sur un site. On perd des serveurs toutes les minutes !',o:[['Tout couper et réparer proprement',{cash:-25,rep:3},'C\'est réparé. Les clients ont apprécié la transparence.'],['Faire tourner à chaud',{p:.5,ok:{},ko:{cash:-90,rep:-7}},'On croise les doigts…'],['Louer des climatiseurs de chantier',{cash:-12,p:.8,ko:{cash:-40}},'C\'est moche, mais ça souffle.']]},
  {id:'strike',from:'awa',via:'sms',t:'Les équipes demandent une augmentation. Une grève est prévue demain matin.',o:[['Augmenter tout le monde',{cash:-50,rep:7,all:1.2},'Ils ont applaudi. Vraiment.'],['Négocier une prime',{cash:-20,rep:1},'Accord signé à 4 h du matin.'],['Tenir bon',{p:.4,ko:{cash:-80,rep:-7}},'Le piquet de grève est installé.']]},
  {id:'client',from:'awa',via:'sms',t:'Une banque veut migrer tout son système chez nous, mais demande 20 % de remise.',o:[['Accepter la remise',{cash:90,rep:2},'Contrat signé.'],['Tenir le prix',{p:.55,ok:{cash:150},ko:{}},'Ils réfléchissent…'],['Remise contre une étude de cas publique',{cash:75,rep:5},'Leur directeur adore l\'idée.']]},
  {id:'coinv',from:'pe',via:'mail',t:'Un de nos fonds sort d\'une position. Il y a une place à table, pour 48 heures.',o:[['Investir gros',{cash:-100,p:.6,ok:{cash:260},ko:{}},'Virement reçu. On vous tient au courant.'],['Petit ticket',{cash:-30,p:.6,ok:{cash:80},ko:{}},'Bienvenue à bord.'],['Refuser',{},'La prochaine fois.']]},
  {id:'art',from:'bank',via:'call',t:'Un client discret vend un tableau. Il cherche un acheteur tout aussi discret.',o:[['Acheter et exposer',{cash:-60,rep:5,infl:8},'Le musée vous remercie déjà.'],['Acheter pour le port franc',{cash:-60,risk:8,p:.7,ok:{cash:170},ko:{}},'Il dort dans une caisse. Il prend de la valeur.'],['Pas mon style',{},'Je comprends.']]},
  {id:'sanction',from:'bank',via:'sms',t:'Notre service conformité pose des questions sur vos comptes. Je peux ralentir le dossier, pas l\'arrêter.',c:s=>s.risk>35,o:[['Fournir tous les documents',{risk:-14,cash:-20},'Dossier clos. Je préfère.'],['Demander de ralentir',{infl:-8,risk:-5},'Vous avez gagné du temps.'],['Transférer vers une autre banque',{cash:-45,risk:4},'Au revoir, donc.']]},
  {id:'player',from:'foot',via:'call',t:'J\'ai un gamin de 17 ans. Il dribble les poteaux. Personne ne l\'a encore vu.',c:s=>s.clubs.length,o:[['Le signer',{cash:-40,foot:2},'Vous ne le regretterez pas. Enfin, probablement.'],['Le voir jouer d\'abord',{p:.5,ok:{foot:1}},'Il a mal dormi, mais il a marqué.'],['Non',{},'Milan me rappelle dans cinq minutes.']]},
  {id:'fix',from:'foot',via:'sms',t:'L\'arbitre de dimanche a des dettes. Je dis ça, je dis rien.',c:s=>s.clubs.length,o:[['Régler ses dettes',{cash:-25,risk:20,foot:3},'Il voit très bien de l\'œil gauche, maintenant.'],['Prévenir la fédération',{rep:9,rel:-20},'Vous êtes un drôle de client.'],['Je n\'ai rien lu',{},'Message supprimé.']]},
  {id:'sov',from:'sov',via:'mail',t:'Notre fonds souhaite entrer au capital d\'un de vos projets. Nous sommes patients et généreux.',o:[['Accepter une avance sur projet',{cash:200,infl:-6,rel:6},'Que cela soit le début d\'une longue amitié.'],['Proposer un partenariat d\'image',{infl:12,rep:3},'Le forum d\'automne vous attend.'],['Rester indépendant',{rep:2,rel:-4},'Nous respectons cela.']]},
  {id:'falcon',from:'sov',via:'call',t:'Je donne une chasse au faucon dans le désert. Mes frères seront là.',o:[['Venir avec un cadeau rare',{cash:-45,infl:16,rel:12},'Vous avez l\'œil. Le faucon vous a adopté.'],['Venir les mains vides',{infl:7},'Vous êtes venu, c\'est l\'essentiel.'],['Décliner',{rel:-6},'Une autre fois.']]},
  {id:'wire',from:'law',via:'call',t:'Vous êtes sans doute sur écoute. Je le dis lentement et clairement, pour tout le monde.',c:s=>s.risk>45,o:[['Mettre de l\'ordre partout',{cash:-60,risk:-20},'Excellente décision. Et bien dite.'],['Changer de téléphone',{risk:-5},'Un début.'],['Leur souhaiter bonne journée',{rep:2,risk:3},'Très drôle. Ne recommencez pas.']]},
  {id:'maman',from:'maman',via:'call',t:'Tu manges bien ? Tu dors ? On t\'a vu dans le journal. La cravate était de travers.',o:[['Promettre de passer dimanche',{rep:3},'Je fais le gâteau que tu aimes.'],['Lui envoyer un billet d\'avion',{cash:-3,rep:4},'Première classe ? Tu es fou !'],['« Je suis en réunion »',{rep:-2},'Tu es toujours en réunion.']]},
  {id:'rival',from:'awa',via:'mail',t:'Un concurrent débauche nos ingénieurs, un par un.',o:[['Leur donner des actions',{cash:-40,all:1.25},'Personne n\'est parti. Trois sont même revenus.'],['Débaucher les siens',{cash:-30,infl:-4,all:1.2,risk:3},'Leur directeur technique commence lundi.'],['Laisser faire',{p:.4,ko:{cash:-60}},'On verra bien.']]},
];
const MAMAN={id:'maman',n:'Maman',r:'fam',t:'Famille',c:'RW',face:[3,'bun',3,'#ff9ab0',{gl:1,f:1}]};

// Actions possibles avec un contact. ch : a = appel, s = message, m = mail
const ACTIONS={
  chat:{n:'Prendre des nouvelles',ch:'as',cd:45,fx:{rel:4},say:['Je voulais juste savoir comment tu allais.','Ça me touche. Tout le monde appelle pour demander quelque chose.']},
  gift:{n:'Envoyer un beau cadeau',ch:'as',cd:120,cash:-12,fx:{rel:12},shady:1,say:['Tu recevras un paquet demain.','C\'est trop. Vraiment. Je le garde.']},
  perm:{r:'gov',n:'Demander un coup de pouce officiel',ch:'am',cd:200,rel:40,fx:{infl:-10,all:1.35},say:['Mon chantier avancerait mieux avec une autorisation.','Je signe ce soir. Tu me revaudras ça.']},
  lobby:{r:'gov',n:'Proposer une enveloppe',ch:'a',cd:200,rel:20,cash:-40,fx:{risk:14,infl:22,rel:6},say:['On pourrait se voir au parking, comme la dernière fois.','Je n\'ai rien entendu. À 21 heures.']},
  favor:{r:'olig',n:'Demander un service',ch:'as',cd:240,rel:45,fx:{cash:140,risk:10},say:['J\'ai besoin de liquidités, vite.','Demain matin, une valise. Pas de reçu.']},
  intro:{r:'olig',n:'Demander une introduction',ch:'as',cd:240,rel:30,cash:-20,fx:{infl:20,risk:4},say:['Tu connais le ministre ?','Je l\'ai fait ministre.']},
  loan:{r:'bank',n:'Négocier une ligne de crédit',ch:'am',cd:200,rel:35,fx:{credit:1},say:['Il me faudrait plus de marge.','Je relève votre plafond. Ne me décevez pas.']},
  shell:{r:'bank',n:'Créer une société écran',ch:'a',cd:300,rel:55,cash:-30,fx:{cash:110,risk:18},say:['Et si on passait par une île ?','Laquelle préférez-vous ? J\'ai une carte.']},
  round:{r:'pe',n:'Lever des fonds contre des parts',ch:'am',cd:600,rel:20,fx:{stake:.1},say:['Je veux accélérer. Tu mets combien ?','Pour 10 % de ta holding ? Le virement part ce soir.']},
  give:{r:'ngo',n:'Financer un programme',ch:'asm',cd:120,cash:-30,fx:{rep:9,rel:8},say:['Dis-moi ce qui manque, je finance.','Vous venez de changer beaucoup de vies.']},
  wash:{r:'ngo',n:'Demander une photo flatteuse',ch:'as',cd:240,rel:50,fx:{rep:7,rel:-14},say:['Une photo ensemble aiderait mon image.','Une seule. Et vous souriez moins.']},
  scoop:{r:'press',n:'Donner une information',ch:'as',cd:180,fx:{infl:8,rel:10,risk:3},say:['Regarde du côté du port. Tu ne le tiens pas de moi.','Je ne sais même plus qui appelle.']},
  bury:{r:'press',n:'Faire enterrer un article',ch:'a',cd:240,rel:50,cash:-35,fx:{risk:-16,rel:-10},say:['Ce papier, il est vraiment nécessaire ?','Il manque de sources, c\'est vrai. Une fois. Pas deux.']},
  clean:{r:'law',n:'Régulariser mes dossiers',ch:'am',cd:150,cash:-35,fx:{risk:-22},say:['Il faut tout remettre au propre.','Enfin une phrase que j\'aime entendre.']},
  chips:{r:'tech',n:'Réserver des puces en priorité',ch:'am',cd:260,rel:30,cash:-50,fx:{all:1.6},say:['Je veux passer devant tout le monde.','Vous êtes en tête de liste. Ne dites rien aux autres.']},
  scout:{r:'foot',n:'Chercher un renfort',ch:'as',cd:200,cash:-30,fx:{foot:2},need:'club',say:['Il me faut un buteur.','J\'en ai trois. Un seul est vrai.']},
  invest:{r:'sov',n:'Demander un investissement',ch:'am',cd:300,rel:40,fx:{cash:200,infl:-8},say:['Vingt ans d\'horizon, un site exemplaire.','Vingt ans, c\'est court. Mais nous aimons bien.']},
  brief:{r:'staff',n:'Faire le point sur l\'empire',ch:'as',cd:90,fx:{cash:12,rel:2},say:['Où en est-on ?','J\'ai relancé trois impayés pendant que tu dormais.']},
  hug:{r:'fam',n:'Parler longtemps',ch:'a',cd:120,fx:{rep:2,rel:5},say:['Raconte-moi ta journée.','Alors, assieds-toi. Ta tante…']},
};
const HELLO={gov:['Je vous écoute, mais vite.','Ravi de vous entendre. Le bureau est vide, on peut parler.'],olig:['Oui.','Mon ami ! Attends, je sors de l\'eau.'],bank:['Banque Vauclair, bonjour.','Bonjour. Vos comptes se portent bien.'],pe:['Marcus. Trente secondes.','Toujours un plaisir. Quel est le chiffre ?'],ngo:['Bonjour, c\'est à quel sujet ?','Justement, je pensais à vous.'],press:['J\'enregistre. Je plaisante. À moitié.','Dis-moi que tu as quelque chose.'],law:['Ne dites rien avant que je ferme la porte.','Tout va bien ? Dites-moi que tout va bien.'],foot:['Presidente !','Presidente ! J\'ai le joueur de ta vie.'],sov:['Que la paix soit sur vous.','Mon frère, quelle joie.'],tech:['Vite, je suis en salle blanche.','Dites-moi combien de mégawatts.'],staff:['Je suis là. Dis-moi.','Je suis là. Dis-moi.'],fam:['Allô mon chéri ?','Allô mon chéri ?']};

const MISSIONS=[
  {n:'Première salle serveurs',d:'Rwanda → Kigali, installe une salle serveurs.',ok:s=>lvl('edge')>=1,r:5e3},
  {n:'Des clients',d:'Signe 10 clients avec le bouton Prospecter.',ok:s=>s.st.taps>=10,r:1e4},
  {n:'Soleil et salles',d:'Atteins 5 salles serveurs et 1 centrale solaire à Kigali.',ok:s=>lvl('edge')>=5&&lvl('solar')>=1,r:4e4},
  {n:'Lever des fonds',d:'Réponds au mail de Marcus Thornfield, ou emprunte dans l\'app Banque.',ok:s=>s.fl.fund||s.debt>0||s.st.borrow,r:5e4},
  {n:'Le premier mégawatt',d:'Construis ton premier module de data center.',ok:s=>lvl('dc')>=1,r:1e5},
  {n:'Phase 1 : 5 MW',d:'Monte à 5 modules sur un même site. Les revenus doublent.',ok:s=>maxLvl('dc')>=5,r:6e5},
  {n:'La chaleur ne se perd pas',d:'Ouvre un éco-hôtel sur un site d\'au moins 5 MW : il gagne 50 %.',ok:s=>Object.values(s.reg).some(r=>r.hotel>=1&&r.dc>=5),r:1e6},
  {n:'Passer la frontière',d:'Ouvre un bureau dans un deuxième pays.',ok:s=>s.open.length>=2,r:1.5e6},
  {n:'Premier rachat',d:'Rachète une société dans l\'onglet Deals.',ok:s=>s.st.bought>=1,r:3e6},
  {n:'Marché public',d:'Remporte un appel d\'offres.',ok:s=>s.st.won>=1,r:5e6},
  {n:'Le style compte',d:'Achète un vêtement et une montre.',ok:s=>ITEMS.some(i=>i.k=='cloth'&&s.own[i.id])&&ITEMS.some(i=>i.k=='watch'&&s.own[i.id]),r:3e6},
  {n:'Sortir un peu',d:'Va dans un lieu de sortie et fais une rencontre.',ok:s=>Object.keys(s.wom).length>=1,r:4e6},
  {n:'20 MW',d:'Un campus de 20 modules sur un seul site.',ok:s=>maxLvl('dc')>=20,r:3e7},
  {n:'Un toit à toi',d:'Achète ta première maison.',ok:s=>HOUSES.some(h=>s.own[h.id]),r:2e7},
  {n:'Président',d:'Rachète un club de foot.',ok:s=>s.clubs.length>=1,r:6e7},
  {n:'Cinq drapeaux',d:'Sois présent dans 5 pays.',ok:s=>s.open.length>=5,r:2e8},
  {n:'Oui, je le veux',d:'Marie-toi.',ok:s=>s.wed,r:4e8},
  {n:'Milliardaire',d:'Atteins 1 milliard de patrimoine.',ok:s=>worth()>=1e9,r:3e8},
  {n:'Champion',d:'Gagne la première division avec un de tes clubs.',ok:s=>s.st.titles>=1,r:3e9},
  {n:'Dix drapeaux',d:'Sois présent dans 10 pays.',ok:s=>s.open.length>=10,r:1e10},
  {n:'Hors catégorie',d:'Atteins mille milliards de patrimoine.',ok:s=>worth()>=1e12,r:3e11},
];
