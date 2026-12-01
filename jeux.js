// ---------- Mots croisés, pendu, dessin, tu préfères ----------
// L'hôte tient l'état de la partie et le renvoie ; l'autre joueur envoie ses actions.
const jx={actif:false,etat:null,traits:[],minuteur:null,tic:null,fin:0,choix:{dessin:"soft",prefere:"soft",jamais:"soft",quiz:"facile"},sel:0};

const CROISES=`CHAT:Il miaule;PLAGE:Du sable et des vagues;SOLEIL:Il brille le jour;LUNE:Elle éclaire la nuit;AMOUR:On le trouve parfois sans le chercher;BAISER:Il se donne avec les lèvres;CINEMA:Grand écran et pop-corn;MUSIQUE:On l'écoute avec les oreilles;GUITARE:Instrument à six cordes;PIANO:Il a des touches noires et blanches;VOYAGE:On fait sa valise avant;AVION:Il vole avec des passagers;TRAIN:Il roule sur des rails;VELO:Deux roues et des pédales;PIZZA:Spécialité de Naples;CREPE:On la fait sauter;FRAISE:Fruit rouge à petits grains;BANANE:Fruit jaune;CITRON:Fruit très acide;CHOCOLAT:Douceur au cacao;FROMAGE:La France en compte des centaines;BOULANGER:Il fait le pain;POMPIER:Il éteint les feux;DOCTEUR:On le voit quand on est malade;ECOLE:On y apprend à lire;LIVRE:Il a des pages;STYLO:On écrit avec;MAISON:On y habite;JARDIN:On y plante des fleurs;ROSE:Fleur avec des épines;ARBRE:Il a un tronc;FORET:Beaucoup d'arbres;MONTAGNE:Le Mont Blanc en est une;RIVIERE:Elle coule jusqu'à un fleuve;OCEAN:L'Atlantique en est un;BATEAU:Il flotte;NEIGE:Blanche et froide;PLUIE:Elle mouille;ORAGE:Éclairs et tonnerre;NUAGE:Blanc dans le ciel;ETOILE:Elle scintille la nuit;TIGRE:Grand félin rayé;LION:Roi des animaux;GIRAFE:Son cou est très long;ELEPHANT:Il a une trompe;SINGE:Il adore grimper;CHEVAL:On le monte;LAPIN:Grandes oreilles;ABEILLE:Elle fait du miel;PAPILLON:Ancienne chenille;DANSE:Bouger en rythme;CHANSON:Paroles et mélodie;RADIO:On l'écoute en voiture;MONTRE:Au poignet, elle donne l'heure;BAGUE:Bijou au doigt;PARFUM:Il sent bon;MIROIR:Il renvoie ton image;OREILLER:Sous la tête la nuit;BOUGIE:Elle fond en éclairant;CADEAU:Emballé pour un anniversaire;GATEAU:On y plante des bougies;FETE:Soirée entre amis;SOURIRE:Il se voit sur les lèvres;COEUR:Il bat dans la poitrine;MAIN:Elle a cinq doigts;GENOU:Au milieu de la jambe;FOOTBALL:Onze joueurs et un ballon;TENNIS:Raquettes et filet;NATATION:Sport en piscine;PARIS:Ville de la tour Eiffel;ITALIE:Pays en forme de botte;EGYPTE:Pays des pyramides;CHATEAU:Les rois y vivaient;ROI:Il porte une couronne;PIRATE:Il cherche des trésors;ROBOT:Machine qui obéit;FUSEE:Elle part dans l'espace;FLEUR:Elle compose un bouquet;PORTE:On la ferme à clé;CHAISE:On s'assoit dessus;TABLE:On y pose les assiettes;FENETRE:On l'ouvre pour aérer;PAIN:Il sort du four du boulanger;LAIT:Il vient de la vache;MIEL:Les abeilles le fabriquent;SUCRE:Il adoucit le café;PECHE:Fruit à la peau de velours;POMME:Fruit de Blanche-Neige;RAISIN:Il pousse en grappe;CAROTTE:Légume orange;TOMATE:Base de la sauce italienne;REQUIN:Poisson aux dents redoutables;BALEINE:Géante des mers;RENARD:Roux et rusé;HIBOU:Oiseau de nuit;CANARD:Il fait coin-coin;VACHE:Elle rumine;TORTUE:Elle porte sa maison;SERPENT:Il rampe;PLUME:L'oiseau en est couvert;NID:Maison de l'oiseau;SABLE:On en fait des châteaux;VAGUE:Le surfeur l'attend;PHARE:Il guide les bateaux;PONT:Il traverse la rivière;ROUTE:Les voitures y roulent;METRO:Train sous la ville;VALISE:On y range ses affaires;HOTEL:On y dort en voyage;MARIAGE:On y dit oui;AMI:On peut compter sur lui;REVE:Il vient en dormant;SECRET:On ne le répète pas;SURPRISE:On ne s'y attend pas;CALIN:Les bras qui serrent;SOIREE:Fin de journée entre amis;ECRAN:On le regarde trop`.split(";").map(x=>x.split(":"));

const PENDU={"Animal":"ELEPHANT,GIRAFE,CROCODILE,PAPILLON,KANGOUROU,PINGOUIN,HERISSON,DAUPHIN,PERROQUET,ECUREUIL,SCORPION,HIPPOCAMPE,CHIMPANZE,RHINOCEROS,FLAMANT,LIBELLULE,TOUCAN,PANTHERE","Métier":"BOULANGER,POMPIER,VETERINAIRE,ARCHITECTE,JOURNALISTE,ELECTRICIEN,COIFFEUR,GENDARME,PHOTOGRAPHE,CHIRURGIEN,BIJOUTIER,FLEURISTE,POLICIER,INFIRMIER,BOUCHER,PILOTE","Pays":"PORTUGAL,AUSTRALIE,ARGENTINE,THAILANDE,MADAGASCAR,MEXIQUE,NORVEGE,SENEGAL,COLOMBIE,ISLANDE,DANEMARK,ESPAGNE,CAMEROUN,BELGIQUE,JAMAIQUE,VIETNAM","Nourriture":"RACLETTE,TIRAMISU,CROISSANT,LASAGNES,PASTEQUE,GUIMAUVE,CAMEMBERT,SPAGHETTI,MADELEINE,CACAHUETE,CHOUCROUTE,ANANAS,BAGUETTE,RATATOUILLE,CHANTILLY,BROCHETTE","Objet":"PARAPLUIE,TELECOMMANDE,ASPIRATEUR,CHAUSSETTE,TROTTINETTE,CALENDRIER,FOURCHETTE,ORDINATEUR,TOURNEVIS,AGRAFEUSE,OREILLER,BROSSE,CASSEROLE,LUNETTES,VALISE","Sentiment et soirée":"TENDRESSE,COMPLICITE,SURPRISE,ROMANTIQUE,CONFIDENCE,CALIN,SOUVENIR,BONHEUR,PROMESSE,SEDUCTION,JALOUSIE,NOSTALGIE,ATTIRANCE,CONFIANCE,SOURIRE,FRISSON"};

const DESSINS={
soft:"chat,maison,soleil,pizza,voiture,arbre,fleur,poisson,avion,lunettes,gâteau,parapluie,vélo,bateau,étoile,cœur,téléphone,chaussure,banane,glace,escargot,papillon,fantôme,couronne,clé,lit,guitare,nuage,serpent,bonhomme de neige,robot,château,ballon,montre,lapin,éléphant,cactus,fusée,sirène,dinosaure,tortue,grenouille,pomme,fraise,chaise,table,fenêtre,porte,chapeau,chaussette,souris,vache,poule,pingouin,baleine,pieuvre,champignon,feu,montagne,île,tente,tambour,appareil photo,ampoule,ciseaux,brosse à dents,hamburger,donut,sorcière,pirate,araignée,coccinelle,arc-en-ciel,lune,échelle,sapin,cadeau,bougie,parachute,sandale".split(","),
hard:"liberté,embouteillage,somnambule,jalousie,déménagement,canicule,coup de foudre,mal de dos,grève,rêve,anniversaire surprise,décalage horaire,chair de poule,panne d'essence,feu d'artifice,labyrinthe,hypnose,paresse,nostalgie,tremblement de terre,télétravail,insomnie,boulangerie,astronaute,magicien,vertige,gueule de bois,premier rendez-vous,secret,vacances,silence,mensonge,patience,courage,embarras,déception,surbooking,permis de conduire,déjeuner d'affaires,soldes,grasse matinée,course contre la montre,coup de soleil,éclipse,marée basse,wifi en panne,entretien d'embauche,lune de miel,regret,mémoire,chuchotement,nuit blanche,départ en vacances,fête des voisins,mal du pays,pile ou face,photocopieuse,télépathie,gravité,réconciliation".split(",")};

const PREFERES={
soft:`Mer|Montagne;Soirée film sous un plaid|Soirée dehors entre amis;Ne plus jamais manger de pizza|Ne plus jamais manger de chocolat;Pouvoir voler|Être invisible;Vivre sans musique|Vivre sans séries;Voyager dans le passé|Voyager dans le futur;Petit-déjeuner au lit|Dîner aux chandelles;Appel qui dure des heures|Messages toute la journée;Être très riche mais très occupé|Avoir peu d'argent mais beaucoup de temps;Un chien|Un chat;Pique-nique au parc|Grand restaurant;Voir l'autre chanter en karaoké|Chanter toi-même;Surprise organisée|Tout décider ensemble;Toujours dire la vérité|Toujours savoir quand on te ment;Week-end à Rome|Week-end à New York;Lire dans les pensées|Voir l'avenir;Été toute l'année|Hiver toute l'année;Faire la cuisine ensemble|Se faire livrer;Premier rendez-vous au bowling|Premier rendez-vous en balade;Recevoir des fleurs|Recevoir une lettre;Sucré|Salé;Matin|Soir;Appel vidéo|Appel vocal;Netflix|Cinéma;Café|Thé;Plage de sable|Piscine privée;Camping sous les étoiles|Hôtel cinq étoiles;Rire jusqu'à pleurer|Parler jusqu'à l'aube;Un road trip|Un voyage en train;Cuisiner|Faire la vaisselle;Perdre ton téléphone une semaine|Perdre internet une semaine;Être célèbre|Être anonyme et riche;Parler toutes les langues|Jouer de tous les instruments;Remonter dix ans en arrière|Avancer de dix ans;Un grand mariage|Un mariage à deux sur une île;Vivre à la campagne|Vivre en ville;Une grande maison loin|Un petit appart au centre;Danser|Chanter;Fête surprise|Voyage surprise;Un film d'horreur|Un film romantique;Parc d'attractions|Parc aquatique;Burger|Tacos;Sushi|Pâtes;Gaufre|Crêpe;Ne plus jamais écouter de rap|Ne plus jamais écouter de variété;Avoir toujours trop chaud|Avoir toujours trop froid;Être en avance d'une heure|Être en retard de vingt minutes;Un compliment sur ton physique|Un compliment sur ta personnalité;Connaître la date de ton bonheur|Garder la surprise;Dire je t'aime en premier|L'entendre en premier;Une soirée jeux|Une soirée discussion;Faire du sport ensemble|Faire la sieste ensemble;Ton sweat prêté à l'autre|Porter le sweat de l'autre;Un tatouage assorti|Un bijou assorti;Voir les aurores boréales|Nager avec des dauphins;Vivre sans miroir|Vivre sans photos;Un grand frère protecteur|Une petite sœur collante;Gagner au loto|Trouver le grand amour;Oublier les anniversaires|Oublier les prénoms;Un appartement avec vue sur mer|Un chalet à la montagne;Chanter dans la rue|Danser au supermarché;Un animal qui parle|Parler aux animaux;Dormir tard|Se lever tôt;Un dîner fait maison raté mais mignon|Un dîner commandé parfait;Tomber amoureux en vacances|Tomber amoureux d'un ami;Recevoir un appel à 3 h du matin|Un message au réveil;Faire le premier pas|Attendre un signe;Une lettre manuscrite|Une playlist faite pour toi;Partir sans valise|Partir sans téléphone`.split(";"),
hot:`Faire l'amour le matin|Faire l'amour la nuit;Des préliminaires qui durent très longtemps|Une envie pressante, tout de suite;Dominer|Te laisser dominer;Sous la douche|Sur le canapé;Complètement nus|Garder un peu de lingerie;Les yeux bandés|Les poignets attachés avec un foulard;Recevoir un sexto|Recevoir une photo très osée;Lumière allumée pour tout voir|Noir complet pour tout deviner;Un massage entièrement nu|Un strip-tease rien que pour toi;Chuchoter tes envies|Les montrer sans dire un mot;Un endroit insolite avec le risque d'être surpris|Un grand lit et toute la nuit;Tendre et lent|Passionné et sauvage;Réaliser ton fantasme|Réaliser celui de l'autre;Un appel très chaud tard le soir|Des messages coquins toute la journée;Être embrassé partout|Embrasser l'autre partout;Un jeu de rôle|Des accessoires coquins;La banquette arrière d'une voiture|Un bain de minuit sans maillot;Déshabiller l'autre lentement|Être déshabillé avec impatience;Une nuit entière sans dormir|Un réveil très câlin;Dire exactement ce que tu veux|Laisser la surprise totale;Un baiser très lent|Un baiser fougueux;Un câlin coquin au réveil|Un au milieu de la nuit;Prendre un bain moussant à deux|Une douche brûlante à deux;Être plaqué contre le mur|Être allongé et chouchouté;Mordiller|Griffer doucement;Dessous noirs|Dessous rouges;Chantilly|Chocolat fondu;Un glaçon sur la peau|De la cire de bougie de massage;Faire durer toute la nuit|Recommencer plusieurs fois;Les mots crus à l'oreille|Les soupirs et le silence;Un partenaire entreprenant|Un partenaire joueur;Regarder dans un miroir|Fermer les yeux;La cuisine|Le tapis devant la cheminée;Un week-end sans sortir du lit|Une seule nuit inoubliable;Être attaché|Attacher l'autre;Menottes|Bandeau sur les yeux;Un gage coquin|Un défi sensuel;Dormir nus|Dormir enlacés en pyjama;Surprendre l'autre en petite tenue|Être surpris ainsi à la porte;Un dé coquin|Des cartes coquines;Parler de tes zones sensibles|Les laisser découvrir;Une vidéo très sage mais suggestive|Un vocal très chaud;Teaser toute la journée|Passer à l'action dès les retrouvailles;Une tenue sexy choisie par l'autre|Choisir la tenue de l'autre;Jouer au patron et à l'assistant|Jouer à deux inconnus dans un bar;Résister le plus longtemps possible|Faire craquer l'autre en premier;Embrasser le long du dos|Embrasser le long des cuisses;Une chambre d'hôtel avec jacuzzi|Une cabane isolée sans voisins;Un amant doux|Un amant dominateur;Avouer ton plus grand fantasme ce soir|Le garder pour la première nuit;Un baiser dans la nuque par surprise|Des mains autour de la taille;Être réveillé par un massage|Par un chuchotement très coquin;Une soirée en peignoir|Une soirée en sous-vêtements;Enlever un vêtement à chaque gage perdu|Recevoir un baiser à chaque victoire;Le désir en pleine après-midi|Le désir au cœur de la nuit;Séduire avec les mots|Séduire avec le regard;Porter seulement sa chemise|Ne porter que ton parfum;Un massage du dos|Un massage des cuisses;Être embrassé lentement dans le cou|Être mordillé à l'oreille;Une nuit torride à l'hôtel|Un week-end brûlant à la montagne;Sentir son souffle sur ta peau|Sentir ses doigts le long de ton dos;Un strip-tease maladroit mais drôle|Une danse lascive très maîtrisée;Faire monter la tension par message pendant des jours|Tout garder pour les retrouvailles;Jouer avec des plumes|Jouer avec des glaçons;Être le plus bruyant|Devoir rester silencieux;Un amant patient|Un amant impatient;Une envie après une dispute|Une envie après une soirée romantique;Découvrir un fantasme de l'autre|Qu'il devine le tien;Un bain à bougies|Une douche à la va-vite mais passionnée;Garder les chaussettes|Allumer toutes les lumières;Un miroir dans la chambre|Une musique sensuelle;Commander ce soir|Obéir ce soir;Une photo coquine à garder pour toi|Un message vocal à réécouter;Être déshabillé avec les dents|Du bout des doigts;Un réveil coquin le dimanche|Un retour de soirée enflammé;Un jeu où tu ne peux pas toucher|Un jeu où tu ne peux pas regarder;Embrasser pendant des heures|Aller droit au but;Une tenue en cuir|Une tenue en dentelle;Un uniforme|Un costume trois pièces ou une robe fendue;Être regardé pendant que tu te changes|Regarder l'autre se changer`.split(";")};

const NOMS={mots:"🧩 Mots croisés",pendu:"🪢 Pendu",dessin:"🎨 Dessin",prefere:"🤔 Tu préfères",connais:"💞 Tu me connais ?",bataille:"🚢 Touché-coulé"};
const REGLES={mots:"La même grille pour vous deux. Le premier qui trouve un mot marque ses lettres.",pendu:"Chacun son tour. Une bonne lettre = tu rejoues. Qui complète le mot gagne un bonus.",dessin:"L'un dessine, l'autre devine, puis on échange. 80 secondes par dessin.",prefere:"Répondez chacun en secret, puis découvrez si vous êtes d'accord.",connais:"L'un répond sur lui-même en secret, l'autre devine. Puis on échange.",bataille:"Placez vos bateaux puis tirez chacun votre tour. Touché = tu rejoues."};
const CONNAIS=`Ma soirée idéale ?|Film à la maison|Restaurant|Fête entre amis|Balade;Mon plat préféré ?|Pizza|Sushi|Burger|Plat maison;Mes vacances de rêve ?|Plage|Montagne|Grande ville|Road trip;Quand je suis énervé(e)…|Je me tais|Je dis tout|Je m'isole|J'en rigole;Ce qui me fait craquer ?|Le sourire|Le regard|La voix|L'humour;Mon moment préféré ?|Le matin|L'après-midi|Le soir|La nuit;Ma saison ?|Printemps|Été|Automne|Hiver;Mon langage d'amour ?|Les mots|Les câlins|Les cadeaux|Le temps passé ensemble;Avec 10 000 € je…|Voyage|Économise|Me fais plaisir|Gâte mes proches;Mon plus gros défaut ?|Têtu(e)|Jaloux(se)|En retard|Susceptible;Au réveil je suis…|De bonne humeur|Grognon|Invisible avant le café|Déjà sur mon téléphone;Un super-pouvoir ?|Voler|Être invisible|Lire les pensées|Arrêter le temps;Ma musique du moment ?|Rap|Variété|R&B|Pop internationale;Au premier rendez-vous je…|Suis timide|Parle beaucoup|Fais des blagues|Observe;Mon animal préféré ?|Chien|Chat|Cheval|Un animal sauvage;Ce que je déteste le plus ?|Le mensonge|L'impolitesse|L'attente|Le bruit;Le week-end je préfère…|Dormir|Sortir|Faire du sport|Voir la famille;Pour me faire plaisir…|Une surprise|Un bon repas|Un message gentil|Un massage;Ma boisson préférée ?|Soda|Jus de fruits|Café ou thé|Eau;Mon dessert préféré ?|Tiramisu|Glace|Crêpe|Fondant au chocolat;Ma couleur préférée ?|Noir|Bleu|Rouge|Une autre;Mon style de film ?|Comédie|Action|Horreur|Romance;Le sport qui me correspond ?|Musculation|Football|Danse|Aucun, merci;Mon pays de rêve ?|Japon|États-Unis|Italie|Maldives;Quand je suis triste…|J'écoute de la musique|J'appelle quelqu'un|Je dors|Je mange;Ce que je regarde en premier ?|Les yeux|Le sourire|Le style|Les mains;Dans un couple, le plus important ?|La confiance|La communication|Le rire|La passion;Je suis plutôt…|Très ponctuel(le)|Un peu en retard|Toujours en retard|Ça dépend;Mon petit-déjeuner ?|Sucré|Salé|Juste une boisson|Rien;Si je gagne au loto, d'abord…|Une maison|Un voyage|Une voiture|J'aide ma famille;Ma peur la plus grande ?|Les araignées|Le vide|La solitude|Le noir;En soirée je suis…|Sur la piste|Au buffet|En grande discussion|Déjà parti(e);Mon réseau préféré ?|Instagram|TikTok|Snapchat|YouTube;Avec mes messages je…|Réponds direct|Réponds des heures après|Oublie de répondre|Préfère appeler;Mon fast-food préféré ?|McDonald's|Burger King|KFC|Un tacos;Ma tenue préférée ?|Jogging|Jean|Tenue chic|Pyjama;En vacances je veux…|Me reposer|Visiter|Faire la fête|Des sensations fortes;Pour dormir il me faut…|Le silence|Une série|De la musique|Un câlin;Je suis plutôt jaloux(se) ?|Pas du tout|Un peu|Beaucoup|Je ne le montre pas;Ma qualité principale ?|Généreux(se)|Drôle|Fidèle|Déterminé(e);Quand on me fait une surprise…|J'adore|Je suis gêné(e)|Je me doute avant|Je déteste;Mon dimanche idéal ?|Grasse matinée|Balade|Repas en famille|Marathon de séries;Pour me reconquérir après une dispute ?|Des excuses|Un câlin|Du temps|Une petite attention;Mon rêve d'avenir ?|Fonder une famille|Réussir mon métier|Voyager partout|Vivre tranquille;Je cuisine…|Très bien|Correctement|Les pâtes seulement|Jamais;Ce qui me fait le plus rire ?|Les chutes|L'humour noir|Les imitations|Les blagues nulles;Ma façon de montrer que quelqu'un me plaît ?|Je taquine|J'écris souvent|Je deviens timide|Je le dis;Au volant ou en voiture je…|Chante fort|Râle|Dors|Choisis la musique;Mon parfum de glace ?|Vanille|Chocolat|Fraise|Pistache;Ma pizza préférée ?|Margherita|Quatre fromages|Reine|Pepperoni;Quand je suis stressé(e)…|Je mange|Je me tais|Je bouge|J'appelle quelqu'un;Ma matière préférée à l'école ?|Sport|Français|Maths|Histoire;Je préfère offrir…|Un bijou|Une expérience|Un vêtement|Quelque chose de fait main;Le matin je mets pour me lever…|Un réveil|Trois réveils|Rien|Quelqu'un me réveille;Mon plus grand talent caché ?|Chanter|Cuisiner|Imiter|Danser;En voiture, je préfère…|Conduire|Être passager|Dormir derrière|Mettre la musique;Ce qui me rend heureux(se) tout de suite ?|La nourriture|Un message|La musique|Le soleil;Face à un problème je…|Fonce|Réfléchis longtemps|Demande conseil|Attends`.split(";").map(x=>x.split("|"));

// bateaux placés au hasard sur une grille 8 × 8, sans se toucher
function flotte(){
 for(;;){const bateaux=[],pris=new Set();
  for(const t of [4,3,3,2])for(let essai=0;essai<100;essai++){
   const h=Math.random()<.5,x=Math.random()*(h?9-t:8)|0,y=Math.random()*(h?8:9-t)|0;
   const cases=[...Array(t)].map((_,i)=>(y+(h?0:i))*8+x+(h?i:0));
   const libre=cases.every(c=>{for(let dx=-1;dx<2;dx++)for(let dy=-1;dy<2;dy++){const X=c%8+dx,Y=(c/8|0)+dy;if(X>=0&&X<8&&Y>=0&&Y<8&&pris.has(Y*8+X))return false}return true});
   if(libre){bateaux.push(cases);cases.forEach(c=>pris.add(c));break}
  }
  if(bateaux.length===4)return bateaux;
 }
}
const jxEnvoi=(type,data)=>canal.send({type:"broadcast",event:"jx",payload:{type,data,de:id}});
const agir=a=>hote?jxAction(id,a):jxEnvoi("action",a);
const qui=i=>esc(jx.etat.joueurs[i]?.pseudo||"?");
const simple=s=>norm(String(s||"").replace(/œ/gi,"oe")).toUpperCase();

function jxRecu({type,data,de}){
 if(hote){if(type==="action")jxAction(de,data);return}
 if(type==="etat")jxAfficher(data);
 if(type==="trait"){jx.traits.push(data);dessinerTrait(data)}
 if(type==="traits"){jx.traits=data;redessiner()}
 if(type==="salon"){jxArreter();ecranSalon()}
}
function jxArrivee(){if(hote&&jx.actif){diffuser();jxEnvoi("traits",jx.traits)}}
function jxArreter(){jx.actif=false;jx.etat=null;jx.traits=[];fin=null;vueClassement=false;clearTimeout(jx.minuteur);clearInterval(jx.tic)}
function diffuser(){
 const e=jx.etat;if(e.limite)e.reste=Math.max(0,e.limite-Date.now());
 jxEnvoi("etat",e);jxAfficher(e);
}

// d'abord les questions jamais posées, puis les plus anciennes
function jamaisVus(cle,liste,n){
 const k=q=>String(Array.isArray(q)?q[0]:q);
 const vus=load("jx_vus_"+cle,[]).map(v=>{const a=liste.find(q=>String(q)===v);return a?k(a):v});
 const choisis=mix(liste).sort((a,b)=>vus.indexOf(k(a))-vus.indexOf(k(b))).slice(0,n);
 save("jx_vus_"+cle,[...vus.filter(v=>!choisis.some(q=>k(q)===v)),...choisis.map(k)]);
 return mix(choisis);
}

// ---------- Salon ----------
function salonJeu(){
 const options=jeu==="dessin"?[["soft","🙂 Soft (mots faciles)"],["hard","🔥 Hard (mots difficiles)"]]:jeu==="prefere"?[["soft","🙂 Soft"],["hot","🌶️ Hot (adultes)"]]:jeu==="jamais"?[["soft","🙂 Soft"],["difficile","😳 Difficile (aveux gênants)"],["hot","🌶️ Hard hot (adultes)"]]:jeu==="quiz"?[["facile","🟢 Facile"],["moyen","🟠 Moyen"],["difficile","🔴 Difficile"]]:null;
 app.innerHTML=`${duo()}
 <div class="card"><h2>${NOMS[jeu]}</h2><p class="small">${REGLES[jeu]}</p><br>
 ${hote?`${options?`<select id="mode">${options.map(([v,n])=>`<option value="${v}" ${jx.choix[jeu]===v?"selected":""}>${n}</option>`).join("")}</select>`:""}<button id="go-jx">▶️ Jouer</button>`:`<p class="small">En attente du lancement… 👑</p>`}</div>
 <button class="alt" id="cl">🏆 Classement des jeux</button>`;
 $("#cl").onclick=()=>jxClassement();
 if(!hote)return;
 $("#inv").onclick=inviter;
 if($("#mode"))$("#mode").onchange=e=>jx.choix[jeu]=e.target.value;
 $("#go-jx").onclick=()=>jxLancer(jeu,jx.choix[jeu]);
}
function jxLancer(type,mode){
 const ids=Object.keys(joueurs).sort((a,b)=>(b===id)-(a===id));
 if(ids.length<2)return alert("Il faut être deux pour jouer. Envoie l'invitation !");
 clearTimeout(jx.minuteur);jx.traits=[];
 const e={type,mode,gid:Date.now().toString(36)+salon,ids,joueurs:{...joueurs},scores:Object.fromEntries(ids.map(i=>[i,0])),termine:false};
 if(type==="mots"){Object.assign(e,grille());const v=load("jx_vus_croises",[]),m=e.mots.map(w=>w.m);save("jx_vus_croises",[...v.filter(x=>!m.includes(x)),...m])}
 if(type==="pendu"){const mot=jamaisVus("pendu",Object.values(PENDU).join(",").split(","),1)[0],cat=Object.keys(PENDU).find(k=>PENDU[k].split(",").includes(mot));Object.assign(e,{cat,mot,lettres:[],erreurs:0,tour:ids[Math.random()*ids.length|0]})}
 if(type==="dessin")Object.assign(e,{pile:jamaisVus("dessin-"+mode,DESSINS[mode],6),num:0});
 if(type==="prefere")Object.assign(e,{pile:jamaisVus("prefere-"+mode,PREFERES[mode],10),num:0,votes:{},accords:0,ok:mode==="hot"?{}:null});
 if(type==="connais")Object.assign(e,{pile:jamaisVus("connais",CONNAIS,10),num:0,reponse:null,devine:null});
 if(type==="bataille")Object.assign(e,{flottes:Object.fromEntries(ids.map(i=>[i,flotte()])),prets:{},tirs:Object.fromEntries(ids.map(i=>[i,[]])),tour:ids[Math.random()*ids.length|0],info:""});
 jx.etat=e;jx.actif=true;jxEnvoi("traits",[]);
 if(NOUVEAUX.includes(type)){preparer(e);demarrerType(e)}
 else if(type==="dessin")nouveauDessin();else diffuser();
}

// ---------- Règles (côté hôte) ----------
function jxAction(de,a){
 const e=jx.etat;if(!e||!jx.actif||!e.ids.includes(de)||!a)return;
 if(NOUVEAUX.includes(e.type)){if(!e.termine)actionNouveaux(e,de,a);return}
 if(e.type==="mots"&&!e.termine){
  const m=e.mots[a.k];if(!m||m.par||simple(a.mot)!==m.m)return;
  m.par=de;e.scores[de]+=m.m.length;if(e.mots.every(x=>x.par))terminer();else diffuser();
 }
 if(e.type==="pendu"&&!e.termine){
  const l=String(a.l||"");if(de!==e.tour||!/^[A-Z]$/.test(l)||e.lettres.includes(l))return;
  e.lettres.push(l);const n=e.mot.split(l).length-1;
  if(n){e.scores[de]+=n*10;if([...e.mot].every(c=>e.lettres.includes(c))){e.scores[de]+=50;e.gagne=de;return terminer()}}
  else{e.erreurs++;if(e.erreurs>=7)return terminer();e.tour=e.ids[(e.ids.indexOf(de)+1)%e.ids.length]}
  diffuser();
 }
 if(e.type==="dessin"&&!e.termine){
  if(a.trait&&de===e.dessinateur&&!e.reponse){jx.traits.push(a.trait);if(de!==id){dessinerTrait(a.trait)}else jxEnvoi("trait",a.trait);return}
  if(a.efface&&de===e.dessinateur){jx.traits=[];jxEnvoi("traits",[]);redessiner();return}
  if(a.essai!==undefined&&de!==e.dessinateur&&!e.reponse){
   const essai=simple(a.essai).replace(/^(UNE?|LE|LA|DES)(?=....)/,"");
   if(simple(a.essai)===simple(e.mot)||essai===simple(e.mot)){const pts=50+Math.ceil((e.limite-Date.now())/1000);e.scores[de]+=pts;e.scores[e.dessinateur]+=Math.round(pts/2);finDessin(`🎉 ${qui(de)} a trouvé !`)}
   else{e.essais=[...(e.essais||[]),String(a.essai).slice(0,30)].slice(-5);diffuser()}
  }
  if(a.suite&&e.reponse){if(e.num>=e.pile.length)terminer();else nouveauDessin()}
 }
 if(e.type==="connais"&&!e.termine){
  const sujet=e.ids[e.num%e.ids.length], revele=e.reponse!==null&&e.devine!==null;
  if([0,1,2,3].includes(a.v)&&!revele){
   if(de===sujet&&e.reponse===null)e.reponse=a.v;else if(de!==sujet&&e.devine===null)e.devine=a.v;else return;
   if(e.reponse!==null&&e.devine===e.reponse)e.scores[e.ids.find(i=>i!==sujet)]+=10;
   diffuser();
  }
  if(a.suite&&revele){e.num++;e.reponse=e.devine=null;if(e.num>=e.pile.length)terminer();else diffuser()}
 }
 if(e.type==="bataille"&&!e.termine){
  if(!e.prets[de]){if(a.melange){e.flottes[de]=flotte();diffuser()}if(a.pret){e.prets[de]=true;diffuser()}return}
  const autre=e.ids.find(i=>i!==de);
  if(!e.ids.every(i=>e.prets[i])||de!==e.tour||!Number.isInteger(a.tir)||a.tir<0||a.tir>63||e.tirs[de].includes(a.tir))return;
  e.tirs[de].push(a.tir);
  const b=e.flottes[autre].find(b=>b.includes(a.tir));
  if(!b){e.info="💦 À l'eau !";e.tour=autre;return diffuser()}
  const coule=b.every(c=>e.tirs[de].includes(c));e.scores[de]+=10;e.info=coule?"💥 Touché-coulé !":"🎯 Touché !";
  if(e.flottes[autre].every(b=>b.every(c=>e.tirs[de].includes(c)))){e.scores[de]+=100;return terminer()}
  diffuser();
 }
 if(e.type==="prefere"&&!e.termine){
  if(a.accepte&&e.ok){e.ok[de]=true;if(e.ids.every(i=>e.ok[i]))e.ok=null;diffuser();return}
  if(e.ok)return;
  const revele=e.ids.every(i=>e.votes[i]!==undefined);
  if((a.v===0||a.v===1)&&!revele&&e.votes[de]===undefined){e.votes[de]=a.v;if(e.ids.every(i=>e.votes[i]!==undefined)&&new Set(e.ids.map(i=>e.votes[i])).size===1)e.accords++;diffuser()}
  if((a.suite&&revele)||a.passer){e.votes={};e.num++;if(e.num>=e.pile.length)terminer();else diffuser()}
 }
}
function terminer(){
 const e=jx.etat;e.termine=true;e.limite=null;clearTimeout(jx.minuteur);
 if(!["prefere","jamais","cerveau","menu"].includes(e.type)){const g={gid:e.gid,jeu:e.type,p:e.ids.map(i=>({k:e.joueurs[i].pseudo,s:e.scores[i]}))};jxFusion([g]);e.resume=g}
 diffuser();
}
function nouveauDessin(){
 const e=jx.etat;e.dessinateur=e.ids[e.num%e.ids.length];e.mot=e.pile[e.num];e.num++;e.reponse="";e.essais=[];e.limite=Date.now()+80000;
 jx.traits=[];jxEnvoi("traits",[]);clearTimeout(jx.minuteur);
 jx.minuteur=setTimeout(()=>finDessin("⏱️ Temps écoulé !"),80000);diffuser();
}
function finDessin(message){const e=jx.etat;if(e.reponse)return;e.reponse=message;e.limite=null;e.reste=0;clearTimeout(jx.minuteur);diffuser()}

// ---------- Grille de mots croisés ----------
function grille(){
 let mieux=null;
 for(let essai=0;essai<60&&(!mieux||mieux.mots.length<10);essai++){
  const cases={},mots=[],T=11,lu=(x,y)=>cases[x+","+y];
  const peut=(m,x,y,h)=>{const dx=h?1:0,dy=h?0:1;let croise=0;
   if(x<0||y<0||x+dx*(m.length-1)>=T||y+dy*(m.length-1)>=T||lu(x-dx,y-dy)||lu(x+dx*m.length,y+dy*m.length))return 0;
   for(let i=0;i<m.length;i++){const cx=x+dx*i,cy=y+dy*i,c=lu(cx,cy);
    if(c){if(c!==m[i]||mots.some(w=>w.h===h&&(h?w.y===cy&&cx>=w.x&&cx<w.x+w.m.length:w.x===cx&&cy>=w.y&&cy<w.y+w.m.length)))return 0;croise++}
    else if(lu(cx+dy,cy+dx)||lu(cx-dy,cy-dx))return 0}
   return croise<m.length?croise:0};
  const poser=(m,indice,x,y,h)=>{for(let i=0;i<m.length;i++)cases[(x+(h?i:0))+","+(y+(h?0:i))]=m[i];mots.push({m,indice,x,y,h})};
  const vus=load("jx_vus_croises",[]);
  for(const[m,indice]of mix(CROISES).sort((a,b)=>vus.indexOf(a[0])-vus.indexOf(b[0]))){
   if(mots.length>=10)break;
   if(!mots.length){poser(m,indice,Math.floor((T-m.length)/2),5,true);continue}
   const places=[];
   for(const w of mots)for(let i=0;i<w.m.length;i++)for(let j=0;j<m.length;j++)if(w.m[i]===m[j]){
    const h=!w.h,x=w.h?w.x+i:w.x-j,y=w.h?w.y-j:w.y+i;if(peut(m,x,y,h))places.push([x,y,h])}
   if(places.length)poser(m,indice,...mix(places)[0]);
  }
  if(!mieux||mots.length>mieux.mots.length)mieux={mots};
 }
 mieux.mots.sort((a,b)=>a.y-b.y||a.x-b.x);
 let n=0,vu={};mieux.mots.forEach(w=>{const c=w.x+","+w.y;w.n=vu[c]||(vu[c]=++n)});
 return mieux;
}

// ---------- Écrans ----------
function jxAfficher(e){
 const memeEcran=jx.actif&&jx.etat&&jx.etat.gid===e.gid&&$("#saisie");
 const saisie=memeEcran?$("#saisie").value:"", focus=memeEcran&&document.activeElement===$("#saisie");
 jx.etat=e;jx.actif=true;jeu=e.type;vueClassement=false;manche=null;fin=null;pb.actif=false;clearInterval(jx.tic);
 const tete=`<p class="small">${NOMS[e.type]}${e.mode&&["dessin","prefere","jamais","quiz"].includes(e.type)?" · "+e.mode:""}</p>`;
 const tableau=`<div class="card">${e.ids.slice().sort((a,b)=>e.scores[b]-e.scores[a]).map(i=>`<div class="row">${avatar(e.joueurs[i])}<b>${qui(i)}</b>${e.scores[i]} pts</div>`).join("")}</div>`;
 const bas=hote?`${e.termine?`<button id="re">🔁 Rejouer</button>`:""}<button class="alt" id="quit">⬅️ Retour au salon</button>`:"";
 let corps="";
 if(e.type==="prefere")corps=vuePrefere(e);
 else if(e.type==="jamais"||e.type==="cerveau"||e.type==="menu")corps=vueNouveaux(e);
 else{corps=({mots:vueMots,pendu:vuePendu,dessin:vueDessin,connais:vueConnais,bataille:vueBataille}[e.type]||vueNouveaux)(e);
  if(e.termine){const top=Math.max(...e.ids.map(i=>e.scores[i])),g=e.ids.filter(i=>e.scores[i]===top);corps=`<h2>🏆 ${g.length>1?"Égalité !":qui(g[0])+" gagne !"}</h2>`+corps}
  corps+=tableau}
 app.innerHTML=tete+corps+bas;
 if(hote){$("#quit").onclick=()=>{jxArreter();jxEnvoi("salon");ecranSalon()};if($("#re"))$("#re").onclick=()=>jxLancer(e.type,e.mode)}
 app.querySelectorAll("[data-a]").forEach(b=>b.onclick=()=>agir(JSON.parse(b.dataset.a)));
 if($("#saisie")){$("#saisie").value=saisie;if(focus)$("#saisie").focus()}
 if(e.type==="mots"){app.querySelectorAll("[data-mot]").forEach(b=>b.onclick=()=>{jx.sel=+b.dataset.mot;jxAfficher(jx.etat);$("#saisie")?.focus()})}
 if(NOUVEAUX.includes(e.type))brancherNouveaux(e);
 else if($("#envoi")){const envoyerSaisie=()=>{const v=$("#saisie").value.trim();if(!v)return;
   if(e.type==="mots"){const ok=simple(v)===e.mots[jx.sel].m;$("#saisie").value="";if(!ok){$("#retour").textContent="❌ Ce n'est pas ça";return}agir({k:jx.sel,mot:v})}
   else{$("#saisie").value="";agir({essai:v})}};
  $("#envoi").onclick=envoyerSaisie;$("#saisie").onkeydown=ev=>{if(ev.key==="Enter")envoyerSaisie()}}
 if(e.type==="dessin")brancherToile(e);
}
function vueMots(e){
 if(!e.mots[jx.sel]||e.mots[jx.sel].par)jx.sel=Math.max(0,e.mots.findIndex(w=>!w.par));
 const cases={};
 e.mots.forEach((w,k)=>{for(let i=0;i<w.m.length;i++){const c=(w.x+(w.h?i:0))+","+(w.y+(w.h?0:i)),o=cases[c]||={l:"",cl:""};
  if(w.par||e.termine){o.l=w.m[i];if(w.par)o.cl=w.par===e.ids[0]?"j1":"j2"}
  if(k===jx.sel&&!e.termine)o.sel=true;if(i===0)o.n=w.n}});
 const H=Math.max(...e.mots.map(w=>w.y+(w.h?1:w.m.length)));
 let html=`<div class="croises">`;
 for(let y=0;y<H;y++)for(let x=0;x<11;x++){const o=cases[x+","+y];html+=o?`<div class="c ${o.cl} ${o.sel?"sel":""}">${o.n?`<sup>${o.n}</sup>`:""}${o.l}</div>`:"<div></div>"}
 html+="</div>";
 const w=e.mots[jx.sel];
 if(!e.termine&&w)html+=`<div class="card"><p><b>${w.n} ${w.h?"→":"↓"}</b> ${esc(w.indice)} (${w.m.length} lettres)</p><input type="text" id="saisie" autocomplete="off" autocorrect="off" placeholder="Ta réponse"><button id="envoi">Valider</button><p class="small" id="retour"></p></div>`;
 return html+`<div class="card">${e.mots.map((w,k)=>`<button class="indice" data-mot="${k}" ${w.par||e.termine?"disabled":""}>${w.n} ${w.h?"→":"↓"} ${esc(w.indice)} (${w.m.length}) ${w.par?"✅ "+qui(w.par):""}</button>`).join("")}</div>`;
}
function vuePendu(e){
 const x=e.erreurs, trait=(n,s)=>x>=n?s:"";
 const dessin=`<svg class="potence" viewBox="0 0 120 140" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"><path d="M10 135H100M30 135V8H80V25"/>${trait(1,'<circle cx="80" cy="37" r="12"/>')}${trait(2,'<path d="M80 49V88"/>')}${trait(3,'<path d="M80 60L63 74"/>')}${trait(4,'<path d="M80 60L97 74"/>')}${trait(5,'<path d="M80 88L66 112"/>')}${trait(6,'<path d="M80 88L94 112"/>')}${trait(7,'<path d="M75 34l3 3m0-3l-3 3m7-3l3 3m0-3l-3 3"/>')}</svg>`;
 const mot=[...e.mot].map(c=>e.lettres.includes(c)||e.termine?c:"_").join(" ");
 return `<div class="card">${dessin}<p class="small">Indice : ${esc(e.cat)} · erreurs ${x}/7</p><div class="motcache">${mot}</div>
 <h2>${e.termine?(e.gagne?`${qui(e.gagne)} a complété le mot ! +50`:"Pendu ! 😵"):e.tour===id?"👉 À toi de jouer":"Au tour de "+qui(e.tour)}</h2>
 <div class="clavier">${[..."AZERTYUIOPQSDFGHJKLMWXCVBN"].map(l=>`<button data-a='{"l":"${l}"}' class="${e.lettres.includes(l)?(e.mot.includes(l)?"oui":"non"):""}" ${e.lettres.includes(l)||e.tour!==id||e.termine?"disabled":""}>${l}</button>`).join("")}</div></div>`;
}
function vueDessin(e){
 const moi=e.dessinateur===id;
 return `<div class="card"><p class="small">Dessin ${e.num}/${e.pile.length} · <span id="chrono"></span></p>
 <h2>${e.reponse?`${e.reponse} C'était : ${esc(e.mot)}`:moi?`Dessine : <u>${esc(e.mot)}</u>`:`${qui(e.dessinateur)} dessine… devine !`}</h2>
 <canvas id="toile" width="600" height="600"></canvas>
 ${e.termine?"":e.reponse?`<button data-a='{"suite":1}'>Suivant ➡️</button>`:moi?`<div class="palette">${["#111111","#e11d48","#2563eb","#16a34a","#f59e0b","#ffffff"].map(c=>`<button data-c="${c}" style="background:${c}" aria-label="couleur"></button>`).join("")}</div><button class="alt" data-a='{"efface":1}'>🗑️ Tout effacer</button>`:`<input type="text" id="saisie" autocomplete="off" placeholder="C'est…"><button id="envoi">Proposer</button>`}
 ${e.essais?.length?`<p class="small">Essais : ${e.essais.map(esc).join(", ")}</p>`:""}</div>`;
}
// les versions hot ne démarrent que si les deux acceptent
function accord(e){return `<div class="card"><h2>🌶️ Version hot</h2><p class="small">Questions sensuelles, réservées aux adultes. Elles ne démarrent que si vous acceptez tous les deux.</p>${e.ok[id]?`<p class="small">En attente de l'autre…</p>`:`<button data-a='{"accepte":1}'>J'ai 18 ans ou plus et je suis partant(e)</button>`}</div>`}
function vuePrefere(e){
 if(e.termine)return `<div class="card"><h2>💞 ${e.accords} choix en commun sur ${e.pile.length}</h2><p class="small">${e.accords>=7?"Vous êtes sur la même longueur d'onde !":e.accords>=4?"De quoi bien discuter.":"Les opposés s'attirent, il paraît…"}</p></div>`;
 if(e.ok)return accord(e);
 const opts=e.pile[e.num].split("|"), revele=e.ids.every(i=>e.votes[i]!==undefined), mien=e.votes[id];
 return `<div class="card"><p class="small">Question ${e.num+1}/${e.pile.length}</p><h2>Tu préfères…</h2>
 ${opts.map((o,v)=>`<button class="choice ${mien===v?"sel":""}" data-a='{"v":${v}}' ${mien!==undefined?"disabled":""}>${esc(o)}${revele?`<br><small>👉 ${e.ids.filter(i=>e.votes[i]===v).map(qui).join(" et ")||"personne"}</small>`:""}</button>`).join('<p class="small">ou</p>')}
 ${revele?`<h2>${e.votes[e.ids[0]]===e.votes[e.ids[1]]?"💞 D'accord !":"😏 Pas d'accord… expliquez-vous"}</h2><button data-a='{"suite":1}'>Question suivante ➡️</button>`:`<p class="small">${mien===undefined?"Choisis en secret":"En attente de l'autre…"}</p><button class="alt" data-a='{"passer":1}'>Passer cette question</button>`}</div>`;
}

function vueConnais(e){
 if(e.termine)return "";
 const sujet=e.ids[e.num%e.ids.length], moi=sujet===id, [question,...options]=e.pile[e.num], revele=e.reponse!==null&&e.devine!==null, mien=moi?e.reponse:e.devine;
 return `<div class="card"><p class="small">Question ${e.num+1}/${e.pile.length}</p><h2>${moi?"Réponds sur toi en secret 🤫":"Devine la réponse de "+qui(sujet)}</h2><h2>« ${esc(question)} »</h2>
 ${options.map((o,v)=>`<button class="choice ${mien===v?"sel":""} ${revele&&v===e.reponse?"good":revele&&v===e.devine?"bad":""}" data-a='{"v":${v}}' ${mien!==null?"disabled":""}>${esc(o)}</button>`).join("")}
 ${revele?`<h2>${e.devine===e.reponse?"💞 Bien deviné ! +10":"🙈 Raté… à expliquer !"}</h2><button data-a='{"suite":1}'>Question suivante ➡️</button>`:mien!==null?`<p class="small">En attente de l'autre…</p>`:""}</div>`;
}
function vueBataille(e){
 const autre=e.ids.find(i=>i!==id), tous=e.ids.every(i=>e.prets[i]);
 const mer=(proprio,tireur,voir,jouable)=>`<div class="mer">${[...Array(64).keys()].map(c=>{
  const b=e.flottes[proprio].find(b=>b.includes(c)), tire=e.tirs[tireur].includes(c), coule=b&&b.every(x=>e.tirs[tireur].includes(x));
  const cl=tire?(b?(coule?"coule":"touche"):"eau"):b&&voir?"bateau":"";
  return `<button class="${cl}" ${jouable&&!tire?`data-a='{"tir":${c}}'`:"disabled"}>${tire?(b?(coule?"☠️":"🔥"):"•"):""}</button>`}).join("")}</div>`;
 if(!tous)return `<div class="card"><h2>Tes bateaux</h2>${mer(id,autre,true,false)}${e.prets[id]?`<p class="small">En attente de ${qui(autre)}…</p>`:`<button class="alt" data-a='{"melange":1}'>🔀 Changer les positions</button><button data-a='{"pret":1}'>✅ Je suis prêt(e)</button>`}</div>`;
 const aMoi=e.tour===id&&!e.termine;
 return `<div class="card"><h2>${esc(e.info)} ${e.termine?"":aMoi?"👉 À toi de tirer":"Au tour de "+qui(e.tour)}</h2><p class="small">Flotte de ${qui(autre)}</p>${mer(autre,id,e.termine,aMoi)}</div>
 <div class="card"><p class="small">Ta flotte</p><div class="petite">${mer(id,autre,true,false)}</div></div>`;
}

// ---------- Toile ----------
function dessinerTrait(t){
 const c=$("#toile");if(!c||!c.getContext||!t?.p?.length)return;const g=c.getContext("2d");
 g.strokeStyle=t.c;g.lineWidth=t.c==="#ffffff"?40:7;g.lineCap=g.lineJoin="round";g.beginPath();
 g.moveTo(t.p[0][0],t.p[0][1]);t.p.forEach(p=>g.lineTo(p[0],p[1]));g.stroke();
}
function redessiner(){const c=$("#toile");if(!c||!c.getContext)return;c.getContext("2d").clearRect(0,0,c.width,c.height);jx.traits.forEach(dessinerTrait)}
function brancherToile(e){
 redessiner();
 if(e.reste&&!e.reponse){const limite=Date.now()+e.reste,maj=()=>{if($("#chrono"))$("#chrono").textContent=`⏱️ ${Math.max(0,Math.ceil((limite-Date.now())/1000))} s`};maj();jx.tic=setInterval(maj,500)}
 const c=$("#toile");if(!c||e.dessinateur!==id||e.reponse||e.termine)return;
 let couleur=jx.couleur||"#111111",pts=null,envoi=0;
 app.querySelectorAll("[data-c]").forEach(b=>b.onclick=()=>{couleur=jx.couleur=b.dataset.c});
 const pos=ev=>{const r=c.getBoundingClientRect();return[Math.round((ev.clientX-r.left)*600/r.width),Math.round((ev.clientY-r.top)*600/r.height)]};
 // les points sont envoyés par paquets pour ne pas saturer la connexion
 const vider=()=>{if(!pts||pts.length<2)return;const t={c:couleur,p:pts};pts=[pts[pts.length-1]];envoi=Date.now();
  if(hote)agir({trait:t});else{jx.traits.push(t);agir({trait:t})}};
 c.onpointerdown=ev=>{c.setPointerCapture(ev.pointerId);const p=pos(ev);pts=[p,[p[0]+1,p[1]+1]];dessinerTrait({c:couleur,p:pts});envoi=Date.now()};
 c.onpointermove=ev=>{if(!pts)return;const p=pos(ev);dessinerTrait({c:couleur,p:[pts[pts.length-1],p]});pts.push(p);if(Date.now()-envoi>200)vider()};
 c.onpointerup=c.onpointercancel=()=>{vider();pts=null};
}

// ---------- Classement ----------
function jxFusion(liste){
 if(!Array.isArray(liste))return;
 const h=new Map(load("jx_hist",[]).map(g=>[g.gid,g]));
 liste.forEach(g=>{if(g&&g.gid&&Array.isArray(g.p)&&NOMS[g.jeu])h.set(g.gid,g)});
 save("jx_hist",[...h.values()].slice(-200));
}
function jxClassement(){
 vueClassement=true;const h=load("jx_hist",[]);
 app.innerHTML=Object.entries(NOMS).filter(([k])=>!["prefere","jamais","cerveau","menu"].includes(k)).map(([k,nom])=>{const t={};
  h.filter(g=>g.jeu===k).forEach(g=>{const top=Math.max(...g.p.map(j=>j.s)),seul=g.p.filter(j=>j.s===top).length===1;
   g.p.forEach(j=>{const c=t[simple(j.k)||j.k]??={k:j.k,v:0,j:0,r:0};c.j++;c.r=Math.max(c.r,Number(j.s)||0);if(seul&&j.s===top)c.v++})});
  return `<div class="card"><h2>${nom}</h2>${Object.values(t).sort((a,b)=>b.v-a.v).map(c=>`<div class="row"><b>${esc(c.k)}<br><small>record ${c.r} pts</small></b>${c.v} victoire${c.v>1?"s":""} / ${c.j}</div>`).join("")||`<p class="small">Pas encore de partie.</p>`}</div>`}).join("")+`<button id="ret">⬅️ Retour</button>`;
 $("#ret").onclick=()=>{vueClassement=false;ecranSalon()};
}
