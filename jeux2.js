// ---------- Je n'ai jamais, quiz, emojis, Puissance 4, mot interdit, mot le plus long ----------
Object.assign(NOMS,{jamais:"🙊 Je n'ai jamais",quiz:"⚡ Quiz",emojis:"😀 Emojis",puissance:"🔴 Puissance 4",interdit:"🤐 Mot interdit",motlong:"🔤 Mot le plus long",morpion:"❌ Morpion"});
Object.assign(REGLES,{jamais:"Répondez chacun en secret, puis racontez !",quiz:"10 questions. 10 points par bonne réponse, +5 au plus rapide.",emojis:"Trouvez le film, la série ou la chanson. Le premier marque le point.",puissance:"Alignez 4 pions avant l'autre.",interdit:"Au téléphone : l'un fait deviner sans dire les mots interdits, l'autre tape sa réponse. 60 secondes.",motlong:"9 lettres, 60 secondes : formez le plus long mot. 1 point par lettre.",morpion:"Alignez 3 symboles avant l'autre."});
const lst=t=>t.trim().split("\n").map(x=>x.split("|"));

const JAMAIS={
soft:`chanté sous la douche à fond
fait semblant de ne pas voir quelqu'un dans la rue
envoyé un message à la mauvaise personne
pleuré devant un dessin animé
menti sur mon âge
dormi toute une journée
stalké un ex sur les réseaux
ri à un moment très gênant
fait semblant de connaître une chanson
oublié l'anniversaire d'un proche
mangé quelque chose tombé par terre
raccroché en faisant croire que ça avait coupé
dit « j'arrive » en étant encore au lit
eu un coup de foudre
fait le premier pas
écrit un message sans oser l'envoyer
parlé tout seul dans la rue
été recalé après avoir dragué
regardé une série entière en un week-end
cassé quelque chose sans l'avouer
fait une nuit blanche au téléphone
eu un surnom ridicule
gardé un cadeau d'ex
fait semblant d'aimer un cadeau
raté un train ou un avion
dansé seul devant le miroir
googlé mon propre nom
liké une très vieille photo par accident
été jaloux sans le montrer
rêvé de la personne à qui je parle
embrassé quelqu'un au premier rendez-vous
voyagé seul
chanté au karaoké
fait un régime qui a duré une journée
confondu deux prénoms au pire moment

fait tomber mon téléphone sur mon visage
répondu « toi aussi » quand un serveur dit bon appétit
poussé une porte où il fallait tirer
fait un signe à quelqu'un qui ne me saluait pas
parlé à un animal comme à une personne
regardé la fin d'une série avant le début
mis un pull à l'envers toute la journée
oublié mon code de carte au moment de payer
chanté des paroles totalement fausses avec assurance
mangé un dessert avant le plat
fait semblant d'être occupé pour ne pas répondre
pris des dizaines de selfies pour n'en garder qu'un
cherché mon téléphone alors que je l'avais en main
ri tout seul dans les transports
perdu à un jeu et boudé`.split("\n"),
difficile:`menti à la personne que j'aimais
lu les messages de quelqu'un sans son accord
dit du mal de quelqu'un qui était juste derrière moi
rompu par message
bloqué quelqu'un sans explication
inventé une excuse pour annuler un rendez-vous
créé un faux compte pour surveiller quelqu'un
regretté une rupture
eu des sentiments pour deux personnes en même temps
caché une relation à mes proches
envoyé un message après une soirée et l'avoir regretté
pleuré à cause de quelqu'un qui ne le saura jamais
fait semblant de ne plus avoir de sentiments
été le dernier à comprendre qu'on me draguait
trahi un secret
fouillé dans les photos de quelqu'un
posté quelque chose juste pour rendre quelqu'un jaloux
relu une vieille conversation avec un ex
dit « je t'aime » sans le penser
ghosté quelqu'un qui ne le méritait pas
été jaloux du passé de quelqu'un
menti pour paraître plus intéressant
espionné la dernière connexion de quelqu'un
eu un crush sur l'ami d'un ex
gardé rancune plus d'un an`.split("\n"),
hot:`envoyé une photo osée
reçu un sexto au pire moment
dormi complètement nu
fait un bain de minuit sans maillot
eu un rêve très chaud sur quelqu'un que je connais
embrassé quelqu'un quelques minutes après l'avoir rencontré
fait un strip-tease
joué à un jeu coquin à deux
utilisé de la chantilly autrement que sur un dessert
été surpris en plein câlin très chaud
eu envie de quelqu'un pendant un simple appel
porté une tenue juste pour séduire
fait un massage qui a dérapé
embrassé quelqu'un dans un lieu public avec passion
eu une aventure sans lendemain
fait l'amour sous la douche
fantasmé sur un uniforme
eu un suçon à cacher
essayé les yeux bandés
fait l'amour ailleurs que dans un lit
envoyé un vocal très suggestif
pensé à la personne au bout du fil de façon pas très sage
voulu réaliser un fantasme sans oser le dire
fait un jeu de rôle coquin
regardé quelqu'un se déshabiller en faisant semblant de ne pas regarder
fait durer des préliminaires plus d'une heure
laissé une marque sur le cou de quelqu'un
envoyé un message très chaud en pleine réunion ou en cours à la fac
répondu à un sexto en famille en gardant un air innocent
mis des dessous exprès en espérant qu'on les voie
dormi nu en pensant à quelqu'un
proposé un strip-poker
utilisé des menottes
utilisé un glaçon pendant un câlin
fait un câlin très chaud à en réveiller les voisins
raté le début d'un film à cause d'un câlin
fait l'amour le matin avant d'aller travailler
enchaîné toute une nuit sans dormir
eu envie de quelqu'un au premier regard
pris l'initiative de façon très entreprenante
aimé dominer
aimé qu'on me domine
gardé une photo très osée de moi
relu des messages chauds pour le plaisir
eu un fantasme sur un collègue ou un camarade de fac
eu un fantasme sur une célébrité
fait un appel très chaud tard le soir
acheté un accessoire coquin
embrassé tout le corps de quelqu'un
été interrompu au pire moment
fait semblant d'avoir pris du plaisir
eu un fou rire en plein moment chaud
dit le mauvais prénom
porté un déguisement coquin
eu envie de recommencer immédiatement
fait un câlin dans une voiture
fait un câlin sur un canapé chez quelqu'un d'autre en cachette
ouvert la porte en petite tenue
fait une proposition indécente
eu une pensée très coquine pendant cette partie`.split("\n")};

// question | bonne réponse | trois mauvaises
const QUIZ={
facile:lst(`
Quelle est la capitale de la France ?|Paris|Lyon|Marseille|Lille
Combien de jours dans une semaine ?|7|5|6|8
Quel animal dit « miaou » ?|Le chat|Le chien|La vache|Le cheval
De quelle couleur est une banane mûre ?|Jaune|Bleue|Rouge|Violette
Combien de pattes a une araignée ?|8|6|10|4
Quel est le premier mois de l'année ?|Janvier|Mars|Septembre|Décembre
Où vit un poisson ?|Dans l'eau|Dans le sable|Dans les arbres|Sous terre
Quelle est la capitale de l'Espagne ?|Madrid|Barcelone|Séville|Valence
Combien font 9 + 6 ?|15|14|16|13
Quel sport se joue avec une raquette et un filet ?|Le tennis|Le football|Le judo|Le rugby
Quelle saison vient après l'hiver ?|Le printemps|L'été|L'automne|La mousson
Quel métier éteint les incendies ?|Pompier|Boulanger|Facteur|Dentiste
Qui est la compagne de Mickey ?|Minnie|Daisy|Clarabelle|Blanche-Neige
Combien de roues a un vélo ?|2|3|4|1
Quelle ville est connue pour le Vieux-Port ?|Marseille|Nantes|Dijon|Reims
Combien de joueurs dans une équipe de football sur le terrain ?|11|9|10|12
Quel est le plus grand océan ?|Pacifique|Atlantique|Indien|Arctique
Combien de côtés a un hexagone ?|6|5|7|8
Dans quel pays se trouve Marrakech ?|Maroc|Tunisie|Algérie|Égypte
Quel animal est le plus rapide sur terre ?|Le guépard|Le lion|L'antilope|Le cheval
Combien de cartes dans un jeu classique sans jokers ?|52|32|48|54
Quel sport pratique Teddy Riner ?|Le judo|La boxe|La lutte|Le karaté
Quel pays a la forme d'une botte ?|L'Italie|La Grèce|Le Portugal|La Croatie
Combien de temps met la Terre à tourner autour du Soleil ?|Environ 365 jours|24 heures|30 jours|10 ans
Dans quelle ville se trouve le Colisée ?|Rome|Athènes|Naples|Milan
Quelle couleur obtient-on avec du bleu et du jaune ?|Vert|Violet|Orange|Marron
Quel est le nombre d'anneaux olympiques ?|5|4|6|7
Qui a chanté « Thriller » ?|Michael Jackson|Prince|Madonna|Stevie Wonder
Combien font 7 × 8 ?|56|54|64|48
Quel organe pompe le sang ?|Le cœur|Le foie|Le poumon|Le rein
Dans « Le Roi lion », comment s'appelle le père de Simba ?|Mufasa|Scar|Rafiki|Timon
Quel fruit donne le vin ?|Le raisin|La pomme|La prune|La cerise
Combien de cordes a une guitare classique ?|6|4|5|7`),
moyen:lst(`
Quelle est la capitale de la Suisse ?|Berne|Genève|Zurich|Lausanne
Qui a composé « La Flûte enchantée » ?|Mozart|Beethoven|Bach|Vivaldi
Quel est le plus grand désert chaud du monde ?|Le Sahara|Le Gobi|Le Kalahari|L'Atacama
Combien de joueurs dans une équipe de basket sur le terrain ?|5|6|7|4
Quelle est la capitale de l'Argentine ?|Buenos Aires|Santiago|Lima|Montevideo
Qui a écrit « Roméo et Juliette » ?|Shakespeare|Molière|Racine|Dickens
Quelle vitamine le soleil aide-t-il à produire ?|La vitamine D|La vitamine C|La vitamine A|La vitamine B12
En quelle année le mur de Berlin est-il tombé ?|1989|1979|1991|1985
Quel océan borde la côte ouest de la France ?|L'Atlantique|Le Pacifique|L'Indien|L'Arctique
Quelle est la capitale de la Turquie ?|Ankara|Istanbul|Izmir|Antalya
Qui a peint « La Nuit étoilée » ?|Van Gogh|Monet|Dalí|Matisse
Combien de dents a un adulte, dents de sagesse comprises ?|32|28|30|36
Dans quel pays se trouve le Machu Picchu ?|Le Pérou|Le Mexique|La Bolivie|Le Chili
Quel est l'élément chimique de symbole O ?|L'oxygène|L'or|L'osmium|L'ozone
Quelle ville accueille le festival de cinéma à la Palme d'or ?|Cannes|Deauville|Nice|Venise
Quelle est la capitale de l'Australie ?|Canberra|Sydney|Melbourne|Perth
Qui a peint la Joconde ?|Léonard de Vinci|Michel-Ange|Picasso|Monet
En quelle année l'homme a-t-il marché sur la Lune ?|1969|1959|1975|1981
Quelle planète est surnommée la planète rouge ?|Mars|Vénus|Jupiter|Mercure
Quel est le plus long fleuve de France ?|La Loire|La Seine|Le Rhône|La Garonne
Qui a écrit « Les Misérables » ?|Victor Hugo|Émile Zola|Molière|Balzac
Combien d'os compte le corps humain adulte ?|206|106|306|412
Quelle est la monnaie du Japon ?|Le yen|Le yuan|Le won|Le dollar
Quel gaz les plantes absorbent-elles ?|Le dioxyde de carbone|L'oxygène|L'hélium|L'hydrogène
En quelle année la Révolution française a-t-elle commencé ?|1789|1689|1815|1848
Quel est le plus haut sommet du monde ?|L'Everest|Le K2|Le mont Blanc|Le Kilimandjaro
Quelle ville accueille la tour de Pise ?|Pise|Rome|Florence|Venise
Quel est le symbole chimique de l'or ?|Au|Or|Ag|Fe
Qui est l'auteur du « Petit Prince » ?|Saint-Exupéry|Jules Verne|Camus|Perrault
Quel est le plus grand mammifère ?|La baleine bleue|L'éléphant|La girafe|Le cachalot
Quelle est la capitale du Canada ?|Ottawa|Toronto|Montréal|Vancouver
Quel département porte le numéro 13 ?|Bouches-du-Rhône|Rhône|Nord|Gironde
Quelle est la langue officielle du Brésil ?|Le portugais|L'espagnol|Le brésilien|L'anglais
Quel est le plus petit pays du monde ?|Le Vatican|Monaco|Malte|Andorre
À quelle température l'eau bout-elle au niveau de la mer ?|100 °C|90 °C|120 °C|80 °C
Quel roi était surnommé le Roi-Soleil ?|Louis XIV|Louis XVI|François Ier|Henri IV
Quelle équipe a gagné la Coupe du monde de football 2018 ?|La France|La Croatie|Le Brésil|L'Argentine`),
difficile:lst(`
Quelle est la capitale de la Mongolie ?|Oulan-Bator|Astana|Tachkent|Bichkek
En quelle année a eu lieu la bataille de Marignan ?|1515|1415|1610|1214
Quel est le symbole chimique du potassium ?|K|P|Po|Pt
Qui a écrit « Le Rouge et le Noir » ?|Stendhal|Flaubert|Balzac|Zola
Quelle est la capitale de la Nouvelle-Zélande ?|Wellington|Auckland|Christchurch|Hamilton
Quel est le plus long os du corps humain ?|Le fémur|Le tibia|L'humérus|Le péroné
Quel traité a mis fin à la guerre entre les Alliés et l'Allemagne en 1919 ?|Versailles|Vienne|Rome|Utrecht
Quelle planète possède le satellite Titan ?|Saturne|Jupiter|Uranus|Neptune
Qui a sculpté « Le Penseur » ?|Rodin|Michel-Ange|Bartholdi|Giacometti
Quel est le plus grand lac d'eau douce d'Afrique ?|Le lac Victoria|Le lac Tanganyika|Le lac Malawi|Le lac Tchad
Combien de faces a un icosaèdre ?|20|12|16|24
Quel pays a pour capitale Tbilissi ?|La Géorgie|L'Arménie|L'Azerbaïdjan|La Moldavie
Qui a formulé la théorie de la relativité ?|Einstein|Newton|Bohr|Galilée
En quelle année Constantinople est-elle tombée aux mains des Ottomans ?|1453|1492|1204|1389
Quel auteur a créé le détective Hercule Poirot ?|Agatha Christie|Conan Doyle|Simenon|Maurice Leblanc
Quelle est l'unité de la résistance électrique ?|L'ohm|Le volt|L'ampère|Le watt
Quel organe produit l'insuline ?|Le pancréas|Le foie|La rate|Le rein
Quel est le plus profond océan ?|Le Pacifique|L'Atlantique|L'Indien|L'Arctique
Qui a peint le plafond de la chapelle Sixtine ?|Michel-Ange|Raphaël|Botticelli|Le Caravage
Quelle est la monnaie de la Suisse ?|Le franc suisse|L'euro|La couronne|Le florin`)};

// emojis | réponse(s) acceptée(s), séparées par / | type
const EMOJIS=lst(`
🦁👑|Le Roi lion|Film
🚢🧊💔|Titanic|Film
❄️👸⛄|La Reine des neiges|Film
🕷️👨|Spider-Man|Film
🧙‍♂️⚡👓|Harry Potter|Film
🐠🔍|Le Monde de Nemo/Nemo|Film
🦖🏞️|Jurassic Park|Film
👻🚫|Ghostbusters/SOS Fantômes|Film
🐀👨‍🍳|Ratatouille|Film
🎈🏠👴|Là-haut|Film
🧞‍♂️🪔|Aladdin|Film
🦇🌃|Batman|Film
👽🚲🌕|E.T./ET|Film
🏴‍☠️🌊🦜|Pirates des Caraïbes|Film
🤠🚀🧸|Toy Story|Film
🧑‍🦽🤝🏙️|Intouchables|Film
🏕️🩱🌞|Camping|Film
🍫🏭|Charlie et la chocolaterie|Film
🥊🇮🇹🏃|Rocky|Film
💊🕶️💻|Matrix|Film
🟢👹🫏|Shrek|Film
🕺💃🍉|Dirty Dancing|Film
🧟‍♂️🚶|The Walking Dead|Série
🧪💰👨‍🏫|Breaking Bad|Série
☕🛋️👫|Friends|Série
🔴🎭💶|La casa de papel|Série
🦑🎮💰|Squid Game|Série
🐉👑❄️|Game of Thrones|Série
🙃🚲🔦|Stranger Things|Série
🎩💎🕵️|Lupin|Série
⚔️🏰🇫🇷😂|Kaamelott|Série
🏖️☀️💘🇫🇷|Plus belle la vie/Sous le soleil|Série
👠🗽💌|Sex and the City|Série
☂️✨👩‍🍼|Mary Poppins|Film
💃🌹🇪🇸|Andalouse|Chanson
💃🕺🤷|Alors on danse|Chanson
👁️🐯|Eye of the Tiger|Chanson
🌧️☂️|Umbrella|Chanson
✨🌃🚗|Blinding Lights|Chanson
👑🐝|Beyoncé|Artiste
🌕🚶|Billie Jean|Chanson
🐼🥋|Kung Fu Panda|Film
🦈🌊😱|Les Dents de la mer|Film
🧊🦣🐿️|L'Âge de glace|Film
👸🍎😴|Blanche-Neige|Film
🧜‍♀️🌊|La Petite Sirène|Film
🐘👂✈️|Dumbo|Film
🚗⚡🕰️|Retour vers le futur|Film
🌹👹📚|La Belle et la Bête|Film
🕵️‍♂️🔫🍸|James Bond|Film
🐒🌴👦|Le Livre de la jungle/Tarzan|Film
💛👓🍌|Les Minions/Moi moche et méchant|Film
🧠😀😢😡|Vice-versa|Film
🤖🌱🚀|Wall-E|Film
🦍🏙️✈️|King Kong|Film
🗡️🛡️🏛️|Gladiator|Film
🌌⚔️🤖|Star Wars|Film
🏝️🏐🧔|Seul au monde|Film
🥷🍥🦊|Naruto|Série
🏴‍☠️👒🍖|One Piece|Série
🟡📺👨‍👩‍👧|Les Simpson|Série
🧽🍍🌊|Bob l'éponge|Série
👨‍⚕️🦯💊|Dr House|Série
🏥💉❤️|Grey's Anatomy|Série
👑🇬🇧📺|The Crown|Série
🔥💃🎶|Allumer le feu|Chanson
🌈🦄🎤|Over the Rainbow|Chanson
👶🦈🎵|Baby Shark|Chanson
💐🌸💋|Flowers|Chanson
`);

// mot à faire deviner | mots interdits
const INTERDITS=lst(`
Plage|sable, mer, vacances
Pizza|Italie, fromage, four
Téléphone|appeler, portable, écran
Anniversaire|gâteau, bougies, âge
Mariage|robe, bague, église
École|prof, classe, apprendre
Chien|animal, aboyer, laisse
Neige|froid, blanc, ski
Cinéma|film, écran, pop-corn
Football|ballon, but, équipe
Coiffeur|cheveux, ciseaux, couper
Avion|voler, aéroport, pilote
Chocolat|cacao, sucre, noir
Miroir|reflet, regarder, glace
Réveil|matin, dormir, sonner
Baiser|bouche, lèvres, embrasser
Pompier|feu, camion, eau
Salle de sport|muscle, courir, poids
Boulangerie|pain, croissant, baguette
Parapluie|pluie, mouiller, ouvrir
Vélo|roues, pédaler, guidon
Piscine|nager, eau, maillot
Fantôme|peur, mort, drap
Restaurant|manger, serveur, menu
Valise|voyage, vêtements, roulettes
Concert|chanteur, scène, musique
Lune|nuit, ciel, astronaute
Gendarme|police, uniforme, arrêter
Rendez-vous|rencontre, heure, amoureux
Série|épisode, saison, regarder
Glace|froid, été, boule
Voiture|conduire, roues, moteur
Cadeau|offrir, anniversaire, Noël
Docteur|malade, soigner, hôpital
Montagne|haut, ski, sommet
Sushi|Japon, poisson, riz
Lit|dormir, chambre, oreiller
Soleil|chaud, ciel, été
Musique|chanson, écouter, notes
Chat|miaou, animal, moustaches
Banque|argent, compte, carte
Camping|tente, forêt, dormir
Mariée|robe, blanc, mariage
Dentiste|dents, bouche, carie
Train|gare, rails, SNCF
Bonbon|sucre, enfant, manger
Pluie|eau, nuage, parapluie
Sirène|poisson, mer, queue
Cadenas|clé, fermer, vélo
Pyramide|Égypte, triangle, pharaon
Chaussette|pied, chaussure, paire
Escalier|marches, monter, étage
Glaçon|froid, eau, boisson
Roi|couronne, reine, château
Massage|mains, dos, détente
Selfie|photo, téléphone, soi
Insomnie|dormir, nuit, fatigue
Crêpe|Bretagne, poêle, Chandeleur
Aquarium|poisson, eau, verre
Volcan|lave, montagne, éruption
Ascenseur|monter, étage, bouton
Moustache|poils, lèvre, barbe
Karaoké|chanter, micro, paroles
Pique-nique|herbe, manger, panier
Déménagement|cartons, maison, camion
`);

// ---------- Mise en place ----------
const NOUVEAUX=["morpion","jamais","quiz","emojis","puissance","interdit","motlong"];
function tirageLettres(){
 const v="AAAEEEEIIOOUU",c="BCCDDFGHJLLMMNNNPPRRRSSSTTTV",pris=a=>a[Math.random()*a.length|0];
 return mix([...[0,1,2,3].map(()=>pris(v)),...[0,1,2,3,4].map(()=>pris(c))]);
}
function preparer(e){
 const ids=e.ids;
 if(e.type==="morpion")Object.assign(e,{grid:Array(9).fill(0),tour:ids[Math.random()*2|0],aligne:null});
 if(e.type==="jamais")Object.assign(e,{pile:jamaisVus("jamais-"+e.mode,JAMAIS[e.mode],12),num:0,votes:{},ok:e.mode==="hot"?{}:null});
 if(e.type==="quiz")Object.assign(e,{pile:jamaisVus("quiz-"+e.mode,QUIZ[e.mode],10).map(q=>{const choix=mix(q.slice(1,5));return{q:q[0],choix,bon:choix.indexOf(q[1])}}),num:0,votes:{},premier:null});
 if(e.type==="emojis")Object.assign(e,{pile:jamaisVus("emojis",EMOJIS,10),num:0,trouve:null});
 if(e.type==="puissance")Object.assign(e,{pions:Array(42).fill(0),tour:ids[Math.random()*2|0],aligne:null});
 if(e.type==="interdit")Object.assign(e,{pile:jamaisVus("interdit",INTERDITS,20),num:0,tourNum:0,reponse:""});
 if(e.type==="motlong")Object.assign(e,{num:0,total:5});
}
function demarrerType(e){
 if(e.type==="interdit")tourInterdit();else if(e.type==="motlong")mancheLettres();else diffuser();
}
function chrono(e,secondes,fini){e.limite=Date.now()+secondes*1000;clearTimeout(jx.minuteur);jx.minuteur=setTimeout(()=>{if(jx.etat===e&&jx.actif)fini()},secondes*1000)}
function tourInterdit(){
 const e=jx.etat;e.meneur=e.ids[e.tourNum%e.ids.length];e.tourNum++;e.pause=false;e.reponse="";
 chrono(e,60,()=>{e.pause=true;e.limite=null;e.reste=0;e.reponse="⏱️ Temps écoulé !";e.num++;diffuser()});diffuser();
}
function mancheLettres(){
 const e=jx.etat;e.num++;e.lettres=tirageLettres();e.mots={};e.bilan=null;e.correction=false;
 chrono(e,60,()=>{
  // un téléphone peut ne rien envoyer : on corrige quand même
  setTimeout(()=>{if(jx.etat===e&&!e.bilan&&!e.correction)corrigerLettres(e)},4000)});
 diffuser();
}
const formable=(mot,lettres)=>{const dispo=[...lettres];return[...mot].every(c=>{const i=dispo.indexOf(c);if(i<0)return false;dispo.splice(i,1);return true})};
async function corrigerLettres(e){
 if(e.correction||e.bilan)return;e.correction=true;e.limite=null;clearTimeout(jx.minuteur);diffuser();
 const bilan={};
 await Promise.all(e.ids.map(async i=>{
  const mot=e.mots[i]||"", n=simple(mot);
  let note="Pas de mot",pts=0;
  if(n){
   if(n.length<2)note="Trop court";
   else if(!formable(n,e.lettres))note="Lettres non disponibles";
   else{const v=await verifier(mot.toLowerCase());
    if(v.etat==="ok"){pts=n.length;note="Mot reconnu"}
    else if(v.etat==="inconnu_reseau"){pts=n.length;note="Non vérifié (pas de réseau)"}
    else note=v.sugg?`Introuvable. Tu voulais dire « ${v.sugg} » ?`:"Mot introuvable"}
  }
  bilan[i]={mot,note,pts};
 }));
 if(jx.etat!==e||!jx.actif)return;
 e.bilan=bilan;e.ids.forEach(i=>e.scores[i]+=bilan[i].pts);diffuser();
}
function aligne(p,i,j){
 const x=i%7,y=i/7|0;
 for(const[dx,dy]of[[1,0],[0,1],[1,1],[1,-1]]){
  const ligne=[i];
  for(const s of[1,-1])for(let k=1;k<4;k++){const X=x+dx*k*s,Y=y+dy*k*s;if(X<0||X>6||Y<0||Y>5||p[Y*7+X]!==j)break;ligne.push(Y*7+X)}
  if(ligne.length>=4)return ligne;
 }
 return null;
}

// ---------- Règles (côté hôte) ----------
function actionNouveaux(e,de,a){
 const tous=o=>e.ids.every(i=>o[i]!==undefined), autre=e.ids.find(i=>i!==de);
 const avancer=()=>{e.num++;e.votes={};e.premier=null;e.trouve=null;if(e.num>=e.pile.length)terminer();else diffuser()};
 if(e.type==="jamais"){
  if(a.accepte&&e.ok){e.ok[de]=true;if(e.ids.every(i=>e.ok[i]))e.ok=null;diffuser();return}
  if(e.ok)return;
  const revele=tous(e.votes);
  if((a.v===0||a.v===1)&&e.votes[de]===undefined){e.votes[de]=a.v;diffuser()}
  if((a.suite&&revele)||a.passer)avancer();
 }
 if(e.type==="quiz"){
  const q=e.pile[e.num], revele=tous(e.votes);
  if([0,1,2,3].includes(a.v)&&e.votes[de]===undefined){
   e.votes[de]=a.v;if(a.v===q.bon&&!e.premier)e.premier=de;
   if(tous(e.votes))e.ids.forEach(i=>{if(e.votes[i]===q.bon)e.scores[i]+=10+(e.premier===i?5:0)});
   diffuser();
  }
  if(a.suite&&revele)avancer();
 }
 if(e.type==="emojis"){
  const reponses=e.pile[e.num][1].split("/");
  const net=s=>simple(String(s).replace(/^\s*(l['’]|(le|la|les|un|une)\s+)/i,""));
  if(a.essai!==undefined&&!e.trouve){
   if(reponses.some(r=>net(r)===net(a.essai))){e.trouve=de;e.scores[de]+=1;diffuser()}
  }
  if(a.passer&&!e.trouve){e.trouve="personne";diffuser()}
  if(a.suite&&e.trouve)avancer();
 }
 if(e.type==="puissance"){
  if(de!==e.tour||!Number.isInteger(a.col)||a.col<0||a.col>6)return;
  let i=35+a.col;while(i>=0&&e.pions[i])i-=7;if(i<0)return;
  const j=e.ids.indexOf(de)+1;e.pions[i]=j;
  const l=aligne(e.pions,i,j);
  if(l){e.aligne=l;e.scores[de]+=1;return terminer()}
  if(e.pions.every(Boolean))return terminer();
  e.tour=autre;diffuser();
 }
 if(e.type==="morpion"){
  if(de!==e.tour||!Number.isInteger(a.c)||a.c<0||a.c>8||e.grid[a.c])return;
  const j=e.ids.indexOf(de)+1;e.grid[a.c]=j;
  const l=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]].find(l=>l.every(i=>e.grid[i]===j));
  if(l){e.aligne=l;e.scores[de]+=1;return terminer()}
  if(e.grid.every(Boolean))return terminer();
  e.tour=autre;diffuser();
 }
 if(e.type==="interdit"){
  const mot=e.pile[e.num]?.[0];
  if(e.pause){if(a.suite){if(e.tourNum>=4||e.num>=e.pile.length)terminer();else tourInterdit()}return}
  const suivant=message=>{e.reponse=message;e.num++;if(e.num>=e.pile.length)terminer();else diffuser()};
  if(a.essai!==undefined&&de!==e.meneur){
   if(simple(a.essai)===simple(mot)){e.scores[de]+=10;e.scores[e.meneur]+=10;suivant(`✅ « ${mot} » trouvé !`)}
   else{e.reponse=`❌ « ${String(a.essai).slice(0,30)} »`;diffuser()}
  }
  if(a.passer&&de===e.meneur)suivant(`⏭️ C'était « ${mot} »`);
 }
 if(e.type==="motlong"){
  if(a.mot!==undefined&&!e.bilan&&!e.correction&&e.mots[de]===undefined){e.mots[de]=String(a.mot).trim().slice(0,15);if(tous(e.mots))corrigerLettres(e);else diffuser()}
  if(a.suite&&e.bilan){if(e.num>=e.total)terminer();else mancheLettres()}
 }
}

// ---------- Écrans ----------
function vueNouveaux(e){
 const tous=o=>e.ids.every(i=>o[i]!==undefined);
 const bouton=(a,texte,cl="")=>`<button class="${cl}" data-a='${JSON.stringify(a)}'>${texte}</button>`;
 const saisie=(ph)=>`<input type="text" id="saisie" autocomplete="off" autocorrect="off" placeholder="${ph}"><button id="envoi">Valider</button>`;
 if(e.type==="jamais"){
  if(e.termine)return `<div class="card"><h2>🙊 C'est fini !</h2><p class="small">Vous avez de quoi discuter.</p></div>`;
  if(e.ok)return accord(e);
  const revele=tous(e.votes), mien=e.votes[id], mots=["✋ Je l'ai déjà fait","😇 Jamais"];
  return `<div class="card"><p class="small">${e.num+1}/${e.pile.length}</p><h2>Je n'ai jamais ${esc(e.pile[e.num])}</h2>
  ${revele?e.ids.map(i=>`<div class="row">${avatar(e.joueurs[i])}<b>${qui(i)}</b>${mots[e.votes[i]]}</div>`).join("")+bouton({suite:1},"Suivant ➡️"):mien===undefined?bouton({v:0},mots[0],"choice")+bouton({v:1},mots[1],"choice")+bouton({passer:1},"Passer","alt"):`<p class="small">En attente de l'autre…</p>`}</div>`;
 }
 if(e.type==="quiz"){
  if(e.termine)return "";
  const q=e.pile[e.num], revele=tous(e.votes), mien=e.votes[id];
  return `<div class="card"><p class="small">Question ${e.num+1}/${e.pile.length}</p><h2>${esc(q.q)}</h2>
  ${q.choix.map((c,v)=>`<button class="choice ${mien===v?"sel":""} ${revele&&v===q.bon?"good":revele&&v===mien?"bad":""}" data-a='{"v":${v}}' ${mien!==undefined?"disabled":""}>${esc(c)}${revele?`<br><small>${e.ids.filter(i=>e.votes[i]===v).map(qui).join(", ")}</small>`:""}</button>`).join("")}
  ${revele?bouton({suite:1},"Suivant ➡️"):mien!==undefined?`<p class="small">En attente de l'autre…</p>`:""}</div>`;
 }
 if(e.type==="emojis"){
  if(e.termine)return "";
  const[em,rep,type]=e.pile[e.num];
  return `<div class="card"><p class="small">${e.num+1}/${e.pile.length} · ${esc(type)}</p><div class="emojis">${em}</div>
  ${e.trouve?`<h2>${e.trouve==="personne"?"Personne !":qui(e.trouve)+" a trouvé !"} C'était : ${esc(rep.split("/")[0])}</h2>`+bouton({suite:1},"Suivant ➡️"):saisie("Ta réponse")+bouton({passer:1},"On donne sa langue au chat","alt")}</div>`;
 }
 if(e.type==="puissance"){
  const aMoi=e.tour===id&&!e.termine;
  return `<div class="card"><h2>${e.termine?(e.aligne?"4 alignés ! 🎉":"Grille pleine, égalité !"):aMoi?"👉 À toi de jouer":"Au tour de "+qui(e.tour)}</h2>
  <p class="small">${e.ids.map((i,k)=>`${k?"🟡":"🔴"} ${qui(i)}`).join(" · ")}</p>
  <div class="p4">${e.pions.map((v,i)=>`<button class="${v===1?"r":v===2?"j":""} ${e.aligne?.includes(i)?"win":""}" ${aMoi?`data-a='{"col":${i%7}}'`:"disabled"} aria-label="colonne ${i%7+1}"></button>`).join("")}</div></div>`;
 }
 if(e.type==="morpion"){
  const aMoi=e.tour===id&&!e.termine;
  return `<div class="card"><h2>${e.termine?(e.aligne?"3 alignés ! 🎉":"Match nul !"):aMoi?"👉 À toi de jouer":"Au tour de "+qui(e.tour)}</h2>
  <p class="small">${e.ids.map((i,k)=>`${k?"⭕":"❌"} ${qui(i)}`).join(" · ")}</p>
  <div class="morpion">${e.grid.map((v,i)=>`<button class="${e.aligne?.includes(i)?"win":""}" ${aMoi&&!v?`data-a='{"c":${i}}'`:"disabled"} aria-label="case ${i+1}">${["","❌","⭕"][v]}</button>`).join("")}</div></div>`;
 }
 if(e.type==="interdit"){
  if(e.termine)return "";
  const meneur=e.meneur===id, m=e.pile[e.num];
  return `<div class="card"><p class="small">Tour ${e.tourNum}/4 · <span id="chrono"></span></p><h2>${esc(e.reponse)}</h2>
  ${e.pause?bouton({suite:1},"Continuer ➡️"):meneur?`<p class="small">Fais deviner :</p><div class="motcache">${esc(m[0])}</div><p class="small">🚫 Interdit de dire</p><h2>${esc(m[1])}</h2>${bouton({passer:1},"Passer (ou j'ai dit un mot interdit)","alt")}`:`<h2>${qui(e.meneur)} te fait deviner 📞</h2>${saisie("C'est…")}`}</div>`;
 }
 if(e.type==="motlong"){
  const lettres=`<div class="tirage">${e.lettres.map(l=>`<span>${l}</span>`).join("")}</div>`;
  return `<div class="card"><p class="small">Manche ${e.num}/${e.total} · <span id="chrono"></span></p>${lettres}
  ${e.bilan?e.ids.map(i=>{const b=e.bilan[i];return `<div class="row">${avatar(e.joueurs[i])}<b>${qui(i)} : ${esc(b.mot||"—")}<br><small>${esc(b.note)}</small></b>+${b.pts}</div>`}).join("")+(e.termine?"":bouton({suite:1},e.num<e.total?"Tirage suivant ➡️":"Résultat 🏆"))
   :e.correction?`<h2>🔎 Vérification…</h2>`:e.mots[id]!==undefined?`<p class="small">Mot envoyé ✅ On attend l'autre…</p>`:saisie("Ton mot le plus long")}</div>`;
 }
 return "";
}
// saisie, chrono et envoi automatique à la fin du temps
function brancherNouveaux(e){
 if($("#envoi")){const envoyer=()=>{const v=$("#saisie").value.trim();if(!v)return;
   if(e.type==="motlong")agir({mot:v});else{$("#saisie").value="";agir({essai:v})}};
  $("#envoi").onclick=envoyer;$("#saisie").onkeydown=ev=>{if(ev.key==="Enter")envoyer()}}
 if(e.reste&&(e.type==="interdit"&&!e.pause||e.type==="motlong"&&!e.bilan&&!e.correction)){
  const limite=Date.now()+e.reste;let envoye=false;
  const maj=()=>{const r=Math.max(0,Math.ceil((limite-Date.now())/1000));if($("#chrono"))$("#chrono").textContent=`⏱️ ${r} s`;
   if(!r&&!envoye&&e.type==="motlong"&&e.mots[id]===undefined){envoye=true;clearInterval(jx.tic);agir({mot:$("#saisie")?.value||""})}};
  jx.tic=setInterval(maj,500);maj();
 }
}
