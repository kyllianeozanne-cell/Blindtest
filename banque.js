// ---------- Grosse réserve de contenu : s'ajoute aux listes de chaque jeu, sans doublons ----------
(()=>{
const L=t=>t.trim().split(/[\n;]+/).map(x=>x.trim()).filter(Boolean);
const net=s=>norm(String(s));
const ajouter=(liste,nouveaux,cle=x=>x)=>{const vu=new Set(liste.map(x=>net(cle(x))));nouveaux.forEach(x=>{const k=net(cle(x));if(!vu.has(k)){vu.add(k);liste.push(x)}})};

// ===== Tu préfères =====
ajouter(PREFERES.soft,L(`
Lire un livre|Voir le film;Dormir à la belle étoile|Dormir dans une cabane perchée;Avoir un cuisinier|Avoir un chauffeur;Ne plus jamais être fatigué|Ne plus jamais avoir faim;Un jacuzzi|Une salle de cinéma chez toi;Perdre tes clés chaque jour|Perdre tes écouteurs chaque jour;Être le plus drôle|Être le plus intelligent;Vivre au Japon un an|Vivre au Brésil un an;Avoir une mémoire parfaite|Pouvoir oublier ce que tu veux;Parler aux enfants de toi|Parler à toi enfant;Un week-end sans téléphone avec moi|Un week-end chacun avec son téléphone;Concert au premier rang|Voyage surprise;Frites|Potatoes;Ketchup|Mayonnaise;Pain au chocolat|Croissant;Soda|Jus de fruits;Glace vanille|Glace chocolat;Pâtes|Riz;Salé le matin|Sucré le matin;Fromage|Dessert;Baskets|Chaussures habillées;Pull oversize|Chemise ajustée;Lunettes de soleil|Casquette;Parfum fort|Parfum discret;Douche le matin|Douche le soir;Côté gauche du lit|Côté droit du lit;Fenêtre ouverte la nuit|Fenêtre fermée;Instagram|TikTok;Appeler|Envoyer un vocal;Émojis|Stickers;Série en VF|Série en VO;Marvel|DC;Harry Potter|Le Seigneur des Anneaux;Disney|Pixar;Rap|R&B;Karaoké|Piste de danse;Bowling|Laser game;Escape game|Accrobranche;Zoo|Aquarium;Musée|Parc d'attractions;Ski|Plongée;Vélo|Roller;Randonnée|Farniente;Avion|Train;Hôtel|Location entre amis;Soleil brûlant|Neige;Pluie derrière la vitre|Vent sur la plage;Lever de soleil|Coucher de soleil;Forêt|Désert;Île tropicale|Fjords de Norvège;Tokyo|New York;Londres|Barcelone;Voiture de sport|Camping-car;Maison ancienne|Maison moderne;Jardin immense|Rooftop;Avoir un singe|Avoir un perroquet;Être invisible aux moustiques|Ne jamais avoir de bouchons;Toujours trouver une place pour te garer|Ne jamais attendre à une caisse;Savoir cuisiner comme un chef|Savoir chanter comme une star;Être footballeur pro|Être acteur célèbre;Travailler de chez toi|Travailler en voyageant;Un patron sympa et un petit salaire|Un patron pénible et un gros salaire;Quatre jours de travail longs|Cinq jours courts;Recevoir 1 000 € maintenant|10 000 € dans cinq ans;Revivre ton enfance|Découvrir ta vieillesse;Connaître tous les secrets|N'en avoir aucun à garder;Avoir toujours raison|Être toujours heureux d'avoir tort;Rire au mauvais moment|Pleurer au mauvais moment;Bafouiller à un entretien|Tomber à un premier rendez-vous;Envoyer un message à la mauvaise personne|Mettre en haut-parleur par erreur;Avoir la voix d'un dessin animé|Rire comme une otarie;Marcher en crabe|Sauter comme un kangourou;Éternuer des paillettes|Hoqueter des bulles;Vivre dans un film d'action|Vivre dans une comédie romantique;Zombies|Extraterrestres;Un dragon|Une licorne;Sirène|Super-héros;Surprise au travail|Surprise à la maison;Bouquet de fleurs|Boîte de chocolats;Mot sur le frigo|Message à minuit;Cuisiner pour moi|Me faire un massage;Regarder les étoiles|Regarder un feu de cheminée;Danse lente|Fou rire sous la couette;Album photo|Playlist commune;Anniversaire en grand|Anniversaire à deux;Noël en famille|Noël au soleil;Nouvel an en soirée|Nouvel an sous un plaid;Saint-Valentin au restaurant|Saint-Valentin à la maison
`));
ajouter(PREFERES.hot,L(`
Un baiser sur l'épaule|Une main dans les cheveux;Provoquer l'envie|Y succomber;Un massage des pieds jusqu'aux cuisses|De la nuque jusqu'au bas du dos;Chuchoter ce que tu comptes faire|Le faire sans prévenir;Un compliment très audacieux|Un regard qui dit tout;Une soirée où seul l'autre décide|Une soirée où tu décides tout;Un jeu de dés à gages|Une roue à gages coquins;Sortir de la douche devant l'autre|Le surprendre à la sortie de la sienne;Être embrassé contre une porte|Être attiré par le col;Un déshabillage en musique|En silence total;Le matin qui s'éternise|La nuit qui ne finit pas;Mots doux pendant|Mots crus pendant;Une envie soudaine au milieu d'un film|Au milieu d'un repas;Porter un parfum et rien d'autre|Un drap et rien d'autre;Un bain avec pétales|Une douche à deux sous la vapeur;Les doigts qui tracent des lettres sur ta peau|Les lèvres qui descendent lentement;Une photo suggestive en noir et blanc|Un vocal à écouter seul;Des vacances sans quitter la chambre|Des vacances à se chercher du regard;Faire patienter l'autre|Ne pas pouvoir attendre;Être celui qui provoque|Celui qui se laisse faire;Une chemise ouverte|Une robe fendue ou un jogging bas;Jeu du chaud et du froid|Jeu des yeux fermés;Un défi : ne pas utiliser les mains|Ne pas utiliser la bouche;La tendresse après|Recommencer tout de suite;Un fantasme à la plage|Un fantasme à la montagne;Être réveillé en pleine nuit par l'envie|Se coucher très tôt exprès;Soie|Cuir;Rouge à lèvres laissé sur la peau|Légère marque dans le cou
`));

// ===== Je n'ai jamais =====
ajouter(JAMAIS.soft,L(`
brûlé des pâtes;raté mon bus en le regardant partir;parlé la bouche pleine à quelqu'un d'important;oublié pourquoi j'étais entré dans une pièce;envoyé un vocal de plus de trois minutes;ri en repensant à une blague tout seul;fait semblant d'avoir compris;répondu « ça va » sans qu'on me le demande;appelé un professeur « maman » ou « papa »;tombé dans les escaliers devant du monde;mis des chaussettes dépareillées;gardé un vêtement avec l'étiquette pour le rendre;mangé en cachette pour ne pas partager;pleuré devant une publicité;dormi pendant un film au cinéma;chanté en faux anglais;fait un régime commençant lundi;confondu le sel et le sucre;laissé un message « vu » pendant des jours;recherché mon horoscope;parlé à mon GPS;eu peur de mon propre reflet;fait semblant de téléphoner pour éviter quelqu'un;pris la voiture de quelqu'un d'autre pour la mienne;oublié le prénom de quelqu'un juste après les présentations;salué quelqu'un de loin par erreur;gardé un doudou adulte;mangé des céréales au dîner;fait une chute en regardant mon téléphone;raté une marche et fait comme si de rien n'était;envoyé un message en dormant;porté le même jogging trois jours;menti en disant « je suis presque arrivé »;pleuré de rire au travail ou en cours;fait un gâteau complètement raté
`));
ajouter(JAMAIS.difficile,L(`
menti sur l'endroit où j'étais;supprimé des messages avant qu'on les voie;été infidèle en pensée;envié le couple d'un ami;critiqué un cadeau juste après l'avoir reçu;fait la tête sans dire pourquoi;attendu exprès avant de répondre pour paraître détaché;dit « ce n'est rien » alors que c'était grave;recontacté un ex tard le soir;comparé quelqu'un à mon ex;fait des reproches pour cacher ma propre faute;gardé un secret qui pouvait blesser;inventé une histoire pour me faire plaindre;lâché un ami pour un crush;été vexé pour une broutille pendant des jours;vérifié qui avait aimé une photo;annulé à la dernière minute sans vraie raison;fait croire que j'avais une autre proposition;dit du mal d'un ex pour me faire bien voir;pensé à quelqu'un d'autre pendant un rendez-vous;refusé de m'excuser alors que j'avais tort;pleuré en cachette après une dispute;eu peur de m'attacher et pris la fuite;répondu froidement pour qu'on me coure après;testé la jalousie de quelqu'un
`));
ajouter(JAMAIS.hot,L(`
embrassé dans le cou jusqu'à laisser une marque;fait un câlin très chaud en pleine journée;envoyé un message osé et attendu la réponse avec impatience;eu le cœur qui s'emballe rien qu'à une voix;proposé une douche à deux;dansé de façon très collée avec une idée en tête;choisi mes sous-vêtements pour un rendez-vous;fait un massage aux huiles;été attaché avec une écharpe;porté la chemise de quelqu'un sans rien dessous;eu une envie irrésistible dans un ascenseur;fait durer un baiser jusqu'à en oublier l'heure;fantasmé sur un inconnu croisé;eu une nuit que je n'oublierai jamais;pris un bain de minuit à deux;réveillé quelqu'un avec des baisers très entreprenants;chuchoté des choses que je n'oserais pas redire;fait un pari coquin;perdu exprès à un jeu pour avoir le gage;allumé des bougies pour mettre l'ambiance;repensé à une nuit en plein cours ou au travail;eu envie d'essayer un nouveau jeu à deux
`));

// ===== Tu me connais ? / prédictions =====
const connais=`Mon fruit préféré ?|Fraise|Mangue|Banane|Pomme
Mon repas de fête préféré ?|Raclette|Barbecue|Couscous|Fruits de mer
Ce que je commande au cinéma ?|Pop-corn sucré|Pop-corn salé|Bonbons|Rien
Mon sport à regarder ?|Football|Combat|Tennis|Aucun
Ma série idéale ?|Policière|Comédie|Fantastique|Télé-réalité
Si je devais vivre ailleurs ?|Au soleil|À la montagne|Dans une grande ville|À la campagne
Mon plus grand luxe ?|Dormir|Voyager|Manger au resto|Acheter des vêtements
Quand je rigole fort…|Je tape des mains|Je pleure|Je n'ai plus d'air|Je fais un bruit bizarre
Pour faire la paix je…|Parle tout de suite|Attends|Fais une blague|Fais un câlin
Mon défaut au volant ou en trajet ?|L'impatience|La distraction|Les commentaires|Je n'en ai pas
Mon style vestimentaire ?|Streetwear|Chic|Sportif|Confort avant tout
Ce que je ne prête jamais ?|Mon téléphone|Mes vêtements|Mon argent|Ma brosse à cheveux
Mon heure de coucher ?|Avant 23 h|Vers minuit|Après 2 h|Aucune règle
Mon plat à éviter ?|Les épinards|Les choux de Bruxelles|Le foie|Les huîtres
Je me détends avec…|La musique|Un jeu vidéo|Le sport|Un bain
En amour je suis plutôt…|Romantique|Joueur(se)|Réservé(e)|Passionné(e)
Mon rendez-vous rêvé ?|Pique-nique|Concert|Restaurant chic|Soirée jeux
Ce qui me met de mauvaise humeur ?|La faim|Le manque de sommeil|Les retards|Le bruit
Mon animal totem ?|Lion|Chat|Dauphin|Loup
Mon rapport aux photos ?|J'en prends tout le temps|Seulement en vacances|Je déteste être pris|Selfies uniquement
Face à un film triste je…|Pleure|Me retiens|Dors|Commente
Mon moyen de transport favori ?|Voiture|Train|Avion|À pied
Mon plus beau souvenir vient plutôt…|De l'enfance|De vacances|D'une soirée|D'une réussite
Avant de choisir au restaurant je…|Sais tout de suite|Hésite longtemps|Demande conseil|Prends comme l'autre
Mon argent part surtout dans…|La nourriture|Les vêtements|Les loisirs|Les économies
Quand quelqu'un me plaît, je regarde…|Son profil en ligne|Ses réactions|Ses amis|Je n'ose pas
Mon niveau en cuisine du petit-déjeuner ?|Crêpes maison|Tartines|Céréales|Je saute ce repas
Ma réaction à une surprise ratée ?|J'en ris|Je fais semblant|Je le dis|Je suis touché(e) quand même
Je préfère recevoir…|Un appel|Un vocal|Un long message|Une visite
Mon pire cauchemar de voyage ?|Bagage perdu|Vol annulé|Pas de réseau|Hôtel sale
Le dimanche soir je…|Prépare la semaine|Traîne au lit|Regarde un film|Appelle quelqu'un
Mon rôle dans un groupe ?|Le meneur|Le rigolo|L'organisateur|L'observateur
Ce qui compte le plus pour moi ?|La famille|La liberté|La réussite|L'amour`.split("\n").map(x=>x.split("|"));
ajouter(CONNAIS,connais,q=>q[0]);

// ===== Quiz : capitales, départements, symboles, auteurs et culture =====
const lignes=t=>L(t).map(x=>x.split("|"));
const capitales={facile:`France|Paris;Italie|Rome;Espagne|Madrid;Allemagne|Berlin;Royaume-Uni|Londres;Portugal|Lisbonne;Japon|Tokyo;Chine|Pékin;Russie|Moscou;Égypte|Le Caire;Grèce|Athènes;Belgique|Bruxelles;Maroc|Rabat;Algérie|Alger;Tunisie|Tunis;États-Unis|Washington`,
moyen:`Pays-Bas|Amsterdam;Autriche|Vienne;Suède|Stockholm;Norvège|Oslo;Danemark|Copenhague;Finlande|Helsinki;Pologne|Varsovie;Irlande|Dublin;Hongrie|Budapest;Tchéquie|Prague;Roumanie|Bucarest;Croatie|Zagreb;Mexique|Mexico;Pérou|Lima;Chili|Santiago;Cuba|La Havane;Colombie|Bogota;Inde|New Delhi;Thaïlande|Bangkok;Corée du Sud|Séoul;Liban|Beyrouth;Sénégal|Dakar;Mali|Bamako;Kenya|Nairobi;Iran|Téhéran;Irak|Bagdad;Vietnam|Hanoï;Indonésie|Jakarta;Ukraine|Kiev;Serbie|Belgrade;Bulgarie|Sofia;Islande|Reykjavik;Venezuela|Caracas;Uruguay|Montevideo`,
difficile:`Slovaquie|Bratislava;Slovénie|Ljubljana;Lettonie|Riga;Lituanie|Vilnius;Estonie|Tallinn;Albanie|Tirana;Macédoine du Nord|Skopje;Moldavie|Chisinau;Biélorussie|Minsk;Arménie|Erevan;Azerbaïdjan|Bakou;Ouzbékistan|Tachkent;Kirghizistan|Bichkek;Népal|Katmandou;Cambodge|Phnom Penh;Laos|Vientiane;Philippines|Manille;Bangladesh|Dacca;Jordanie|Amman;Syrie|Damas;Oman|Mascate;Qatar|Doha;Éthiopie|Addis-Abeba;Ghana|Accra;Angola|Luanda;Mozambique|Maputo;Zambie|Lusaka;Zimbabwe|Harare;Ouganda|Kampala;Rwanda|Kigali;Burkina Faso|Ouagadougou;Niger|Niamey;Tchad|N'Djamena;Gabon|Libreville;Madagascar|Antananarivo;Namibie|Windhoek;Botswana|Gaborone;Équateur|Quito;Paraguay|Asuncion;Guatemala|Guatemala;Honduras|Tegucigalpa;Nicaragua|Managua;Jamaïque|Kingston;Haïti|Port-au-Prince;Somalie|Mogadiscio;Érythrée|Asmara;Togo|Lomé`};
const departements=`Ain|01;Allier|03;Ardèche|07;Aube|10;Aude|11;Aveyron|12;Bouches-du-Rhône|13;Calvados|14;Cantal|15;Charente|16;Cher|18;Corrèze|19;Côte-d'Or|21;Creuse|23;Dordogne|24;Doubs|25;Drôme|26;Eure|27;Finistère|29;Gard|30;Haute-Garonne|31;Gironde|33;Hérault|34;Ille-et-Vilaine|35;Indre|36;Isère|38;Jura|39;Landes|40;Loire|42;Loire-Atlantique|44;Loiret|45;Lot|46;Manche|50;Marne|51;Mayenne|53;Meurthe-et-Moselle|54;Morbihan|56;Moselle|57;Nièvre|58;Nord|59;Oise|60;Orne|61;Pas-de-Calais|62;Puy-de-Dôme|63;Bas-Rhin|67;Rhône|69;Sarthe|72;Savoie|73;Haute-Savoie|74;Paris|75;Seine-Maritime|76;Seine-et-Marne|77;Yvelines|78;Somme|80;Tarn|81;Var|83;Vaucluse|84;Vendée|85;Vienne|86;Vosges|88;Yonne|89;Essonne|91;Hauts-de-Seine|92;Seine-Saint-Denis|93;Val-de-Marne|94;Val-d'Oise|95`;
const symboles=`fer|Fe;argent|Ag;cuivre|Cu;sodium|Na;carbone|C;azote|N;hydrogène|H;hélium|He;calcium|Ca;zinc|Zn;plomb|Pb;étain|Sn;mercure|Hg;aluminium|Al;soufre|S;chlore|Cl;magnésium|Mg;nickel|Ni;platine|Pt;uranium|U;néon|Ne;iode|I;silicium|Si;phosphore|P`;
const auteurs=`Notre-Dame de Paris|Victor Hugo;Germinal|Émile Zola;Madame Bovary|Flaubert;Le Père Goriot|Balzac;L'Étranger|Camus;Candide|Voltaire;Le Comte de Monte-Cristo|Alexandre Dumas;Vingt mille lieues sous les mers|Jules Verne;Cyrano de Bergerac|Edmond Rostand;Le Malade imaginaire|Molière;Les Fleurs du mal|Baudelaire;Bel-Ami|Maupassant;Le Cid|Corneille;Phèdre|Racine;Don Quichotte|Cervantès;Hamlet|Shakespeare;Guerre et Paix|Tolstoï;Crime et Châtiment|Dostoïevski;1984|George Orwell;L'Odyssée|Homère;Frankenstein|Mary Shelley;Dracula|Bram Stoker;Oliver Twist|Dickens;La Métamorphose|Kafka;Le Seigneur des Anneaux|Tolkien`;
const question=(niveau,q,bon,reserve)=>[q,bon,...mix(reserve.filter(x=>x!==bon)).slice(0,3)];
const serie=(niveau,table,faire,reserve)=>{const l=lignes(table);ajouter(QUIZ[niveau],l.map(([a,b])=>question(niveau,faire(a),b,reserve||l.map(x=>x[1]))),q=>q[0])};
const toutes=Object.values(capitales).flatMap(t=>lignes(t).map(x=>x[1]));
for(const[n,t]of Object.entries(capitales))serie(n,t,p=>`Quelle est la capitale de ce pays : ${p} ?`,lignes(t).map(x=>x[1]));
serie("difficile",departements,d=>`Quel est le numéro de ce département : ${d} ?`);
serie("moyen",symboles,e=>`Quel est le symbole chimique de cet élément : ${e} ?`);
serie("moyen",auteurs,o=>`Qui est l'auteur de « ${o} » ?`);
const culture={facile:`Combien de minutes dans une heure ?|60|100|30|90
Quel animal est le roi de la savane ?|Le lion|Le zèbre|La hyène|Le buffle
De quelle couleur est une émeraude ?|Verte|Rouge|Bleue|Jaune
Combien font la moitié de 100 ?|50|25|40|60
Quel fruit est jaune et très acide ?|Le citron|La fraise|La prune|La figue
Quelle planète habitons-nous ?|La Terre|Mars|Vénus|Jupiter
Combien de doigts sur deux mains ?|10|8|12|9
Quel animal fabrique du miel ?|L'abeille|La mouche|La fourmi|Le papillon
Dans quel sport marque-t-on un panier ?|Le basket|Le handball|Le volley|Le golf
Quel est le contraire de « chaud » ?|Froid|Tiède|Doux|Sec
Quel jour vient après vendredi ?|Samedi|Jeudi|Dimanche|Lundi
Quel instrument a des touches noires et blanches ?|Le piano|La flûte|Le violon|La batterie
Quel animal a une très longue trompe ?|L'éléphant|La girafe|Le tapir|Le rhinocéros
Combien de saisons dans une année ?|4|2|3|6
Que boit un veau ?|Du lait|Du jus|Du thé|Du soda
Quel est le métier de celui qui coupe les cheveux ?|Coiffeur|Boucher|Tailleur|Menuisier
Où se trouve la tour Eiffel ?|Paris|Lyon|Nice|Lille
Quelle forme a un ballon de football ?|Ronde|Carrée|Triangulaire|Ovale
Quel héros vit dans un ananas sous la mer ?|Bob l'éponge|Nemo|Patrick|Ariel
De quoi est fait un bonhomme de neige ?|De neige|De sable|De coton|De farine`,
moyen:`Combien de secondes dans une heure ?|3600|600|6000|1440
Quel pays a offert la statue de la Liberté aux États-Unis ?|La France|L'Angleterre|L'Italie|L'Espagne
Quel est le plus grand pays du monde par sa superficie ?|La Russie|Le Canada|La Chine|Les États-Unis
Qui a découvert la pénicilline ?|Fleming|Pasteur|Curie|Koch
Quel animal est un marsupial ?|Le kangourou|Le castor|La loutre|Le blaireau
Quelle mer borde Nice ?|La Méditerranée|La mer du Nord|La Manche|La mer Noire
En quelle année la Première Guerre mondiale a-t-elle débuté ?|1914|1918|1939|1905
En quelle année la Seconde Guerre mondiale s'est-elle terminée ?|1945|1944|1940|1950
Quel est le plus grand organe du corps humain ?|La peau|Le foie|Le cerveau|Les poumons
Quelle chaîne de montagnes sépare la France et l'Espagne ?|Les Pyrénées|Les Alpes|Le Jura|Les Vosges
Combien de cases a un échiquier ?|64|81|100|49
Quel est le premier chiffre romain de « X » en valeur ?|10|5|50|100
Quel pays est célèbre pour ses kangourous ?|L'Australie|L'Afrique du Sud|Le Brésil|L'Inde
Quel gaz respirons-nous pour vivre ?|L'oxygène|L'azote|L'hélium|Le méthane
Combien de joueurs dans une équipe de volley sur le terrain ?|6|5|7|8
Dans quel pays se trouve la ville de Dubaï ?|Les Émirats arabes unis|Le Qatar|L'Arabie saoudite|Le Koweït
Quel peintre s'est coupé une partie de l'oreille ?|Van Gogh|Picasso|Gauguin|Renoir
Quel est le plus long fleuve d'Amérique du Sud ?|L'Amazone|L'Orénoque|Le Paraná|Le Mississippi
Qui a été le premier homme dans l'espace ?|Gagarine|Armstrong|Aldrin|Glenn
Quel roi a fait agrandir le château de Versailles ?|Louis XIV|Henri IV|Napoléon III|Louis XI`,
difficile:`Quelle est la racine carrée de 289 ?|17|13|19|27
En quelle année Charlemagne a-t-il été couronné empereur ?|800|987|732|1000
Qui a peint « Guernica » ?|Picasso|Dalí|Miró|Goya
Quel est le métal le plus conducteur d'électricité ?|L'argent|Le cuivre|L'or|L'aluminium
Quelle est la plus grande île du monde hors continents ?|Le Groenland|Madagascar|Bornéo|La Nouvelle-Guinée
Qui a composé « Le Boléro » ?|Ravel|Debussy|Bizet|Satie
En quelle année l'édit de Nantes a-t-il été signé ?|1598|1685|1572|1610
Quelle particule porte une charge négative ?|L'électron|Le proton|Le neutron|Le photon
Quel est le plus petit os du corps humain ?|L'étrier|La rotule|La phalange|Le marteau
Quelle civilisation a bâti le Machu Picchu ?|Les Incas|Les Mayas|Les Aztèques|Les Olmèques
Combien de côtés a un dodécagone ?|12|10|20|14
Qui a écrit « À la recherche du temps perdu » ?|Proust|Gide|Céline|Sartre
Quel détroit sépare l'Espagne du Maroc ?|Gibraltar|Bosphore|Ormuz|Messine
En quelle année la peine de mort a-t-elle été abolie en France ?|1981|1974|1968|1995
Quel est le nombre premier qui suit 31 ?|37|33|35|39`};
for(const[n,t]of Object.entries(culture))ajouter(QUIZ[n],t.split("\n").filter(x=>!x.startsWith("Quel est le premier chiffre romain")).map(x=>x.split("|")),q=>q[0]);

// ===== Emojis =====
ajouter(EMOJIS,lignes(`
🐝🎬🍯|Bee Movie|Film;🐜🐜🐜|Fourmiz/1001 pattes|Film;🚗🏁⚡|Cars|Film;🦸‍♂️👨‍👩‍👧‍👦|Les Indestructibles|Film;👦🏠🎄🪤|Maman, j'ai raté l'avion|Film;🏹🔥👧|Hunger Games|Film;🧛‍♂️❤️👧|Twilight|Film;💍🌋🧝|Le Seigneur des Anneaux|Film;🌪️👠🦁|Le Magicien d'Oz|Film;🚀🌌🕳️|Interstellar|Film;😴💭🌀|Inception|Film;🤡🎈😱|Ça|Film;🔪🚿|Psychose|Film;🪓❄️🏨|Shining|Film;🐺🌕👦|Teen Wolf|Série;🕰️🚀📘|Doctor Who|Série;👨‍👩‍👦🍷🔫|Les Soprano|Série;🧟🏫🇰🇷|All of Us Are Dead|Série;🖤🎻👧|Mercredi|Série;♟️👩‍🦰|Le Jeu de la dame|Série;🏥👨‍⚕️😂|Scrubs|Série;🚓🍩😂|Brooklyn Nine-Nine|Série;🐴🍺😔|BoJack Horseman|Série;👨‍🔬👦🛸|Rick et Morty|Série;⚽👦🇯🇵|Olive et Tom|Série;🐭🧀🐱|Tom et Jerry|Série;🔍🐕👻|Scooby-Doo|Série;🥷🐢🍕|Les Tortues Ninja|Série;⚡🐭|Pikachu/Pokémon|Série;🐉🟠⭐|Dragon Ball|Série;🏝️✈️❓|Lost|Série;🏫🇪🇸💋|Elite|Série;💃🔥🇨🇴|Narcos|Série;👸💌🎩|La Chronique des Bridgerton/Bridgerton|Série;🌹🗡️🤵|Peaky Blinders|Série;🎤💔👩‍🦰|Someone Like You|Chanson;🟡🚢🎵|Yellow Submarine|Chanson;🔥💍|Ring of Fire|Chanson;👶👶1️⃣|Baby One More Time|Chanson;💜☔|Purple Rain|Chanson;🌊🏄‍♂️🇺🇸|Surfin USA|Chanson;🍉🍬|Watermelon Sugar|Chanson;💀🕺|Thriller|Chanson;👻👨|Papaoutai|Chanson;💎☁️|Diamonds|Chanson;🎈9️⃣9️⃣|99 Luftballons|Chanson;🐓🇫🇷⚽|Les Bleus|Équipe;🗼🥖🍷|La France/France|Pays;🗽🍔🦅|Les États-Unis/USA/Etats Unis/Amérique|Pays;🍕🛵🏛️|L'Italie/Italie|Pays;🍣🗻🌸|Le Japon/Japon|Pays;🐨🦘🏄|L'Australie/Australie|Pays;🌮🌵💀|Le Mexique/Mexique|Pays;🥐☕📰|Petit-déjeuner/Petit dejeuner|Expression;🌧️🐱🐶|Pleuvoir des cordes/Il pleut des cordes|Expression;🐘🏪🏺|Un éléphant dans un magasin de porcelaine|Expression;💔🥶|Cœur de glace/Coeur de pierre|Expression
`),x=>x[1]);

// ===== Mot interdit =====
ajouter(INTERDITS,lignes(`
Aéroport|avion, voyage, valise;Amour|cœur, aimer, couple;Anniversaire de mariage|couple, fête, année;Appareil photo|image, photographier, objectif;Araignée|toile, pattes, peur;Arbre|feuilles, tronc, forêt;Argent|billet, euro, riche;Banane|jaune, fruit, singe;Barbe|poils, rasoir, menton;Barbecue|feu, viande, été;Bibliothèque|livre, lire, silence;Bijou|bague, collier, or;Bière|alcool, mousse, boire;Bijoutier|bague, or, vendre;Bonhomme de neige|hiver, carotte, froid;Bouteille|boire, verre, bouchon;Café|boisson, matin, tasse;Calendrier|date, mois, année;Canapé|asseoir, salon, coussin;Cartable|école, sac, cahier;Chameau|désert, bosse, sable;Champagne|bulles, fête, boire;Chaussure|pied, lacet, marcher;Cheval|monter, galop, crinière;Cirque|clown, chapiteau, acrobate;Clé|porte, serrure, ouvrir;Coffre-fort|argent, code, banque;Confinement|maison, virus, attestation;Coup de soleil|peau, rouge, plage;Couronne|roi, tête, reine;Cuisine|manger, préparer, four;Danse|musique, bouger, piste;Dauphin|mer, intelligent, sauter;Diamant|pierre, briller, cher;Dinosaure|disparu, fossile, géant;Douche|eau, laver, savon;Drapeau|pays, couleurs, mât;Échelle|monter, barreaux, pompier;Écharpe|cou, froid, laine;Éclair|orage, ciel, pâtisserie;Église|messe, prier, cloche;Élection|voter, président, urne;Embouteillage|voiture, route, bouchon;Enveloppe|lettre, timbre, courrier;Escargot|lent, coquille, salade;Fête foraine|manège, barbe à papa, attraction;Feu d'artifice|ciel, juillet, explosion;Fleuriste|fleur, bouquet, rose;Four|cuire, chaud, gâteau;Fourmi|petite, insecte, travailler;Frites|pomme de terre, huile, burger;Fromage|lait, camembert, odeur;Gare|train, quai, billet;Girafe|cou, grande, taches;Gomme|effacer, crayon, école;Grève|travail, manifester, arrêter;Guitare|cordes, instrument, jouer;Hamac|dormir, arbre, balancer;Hélicoptère|voler, hélice, pilote;Hiver|froid, neige, saison;Horoscope|signe, astrologie, avenir;Hôtel|dormir, chambre, réception;Igloo|neige, glace, esquimau;Internet|web, connexion, ordinateur;Jardin|plante, herbe, fleur;Jumeaux|deux, pareil, frère;Kangourou|poche, sauter, Australie;Lampe|lumière, allumer, ampoule;Lunettes|yeux, voir, verres;Magicien|tour, baguette, chapeau;Maillot de bain|nager, plage, piscine;Mairie|maire, mariage, ville;Manège|tourner, enfant, cheval;Marché|légumes, vendre, étal;Métro|souterrain, station, ticket;Micro-ondes|chauffer, cuisine, rapide;Montre|heure, poignet, temps;Moto|casque, deux roues, vitesse;Moustique|piquer, sang, été;Musée|tableau, art, visiter;Nuage|ciel, blanc, pluie;Océan|mer, eau, grand;Ordinateur|clavier, écran, souris;Oreiller|tête, dormir, lit;Ours|miel, hiberner, peluche;Panda|bambou, noir, Chine;Parc|banc, arbre, promener;Passeport|voyage, frontière, identité;Patinoire|glace, patins, glisser;Perroquet|oiseau, parler, couleurs;Phare|lumière, mer, bateau;Pharmacie|médicament, croix, ordonnance;Pingouin|froid, banquise, noir;Pirate|bateau, trésor, perroquet;Police|loi, arrêter, uniforme;Poubelle|déchets, jeter, ordures;Poupée|jouet, fille, Barbie;Prison|barreaux, cellule, voleur;Puzzle|pièces, assembler, image;Raclette|fromage, hiver, pommes de terre;Radio|écouter, station, ondes;Requin|dents, mer, aileron;Robot|machine, métal, intelligence;Sac à dos|porter, bretelles, école;Savon|laver, mousse, mains;Serpent|ramper, venin, langue;Ski|neige, montagne, piste;Soldes|prix, magasin, réduction;Sorcière|balai, magie, chapeau;Stylo|écrire, encre, papier;Supermarché|courses, chariot, caisse;Tatouage|encre, peau, aiguille;Télécommande|télé, zapper, boutons;Tente|camping, dormir, piquet;Toboggan|glisser, parc, enfant;Tomate|rouge, salade, sauce;Tour Eiffel|Paris, fer, monument;Trampoline|sauter, rebondir, jardin;Trésor|or, pirate, coffre;Trottinette|rouler, électrique, guidon;Vacances|repos, été, partir;Vampire|sang, dents, nuit;Vétérinaire|animal, soigner, docteur;Violon|archet, cordes, instrument;Yaourt|lait, cuillère, dessert;Zèbre|rayures, noir, blanc
`),x=>x[0]);

// ===== Dessin =====
ajouter(DESSINS.soft,L(`ananas;carotte;brocoli;fromage;glaçon;sucette;bonbon;crêpe;frites;œuf au plat;tasse;bouteille;fourchette;cuillère;casserole;lampe;canapé;télévision;réveil;miroir;peigne;savon;douche;baignoire;valise;sac à dos;cravate;robe;pantalon;bonnet;gant;écharpe;bague;collier;montgolfière;hélicoptère;train;camion;tracteur;sous-marin;ancre;phare;pont;moulin;igloo;pyramide;volcan;cascade;désert;palmier;rose;tulipe;feuille;gland;citrouille;chauve-souris;hibou;aigle;perroquet;flamant rose;crocodile;girafe;zèbre;chameau;kangourou;koala;panda;ours;renard;loup;écureuil;hérisson;crabe;étoile de mer;méduse;requin;dauphin;abeille;fourmi;papillon de nuit;chevalier;roi;fée;licorne;dragon;vampire;momie;extraterrestre;clown;pompier;cuisinier;cow-boy;ninja`));
ajouter(DESSINS.hard,L(`amitié;solitude;impatience;fierté;timidité;colère;surprise;fatigue;chance;malchance;richesse;pauvreté;égalité;paix;temps qui passe;météo;recyclage;pollution;rentrée des classes;examen;diplôme;retraite;promotion;réunion;panne d'électricité;bouchon sur l'autoroute;escale;jet lag;pique-nique raté;régime;indigestion;allergie;rhume;cauchemar;déjà-vu;ronflement;éternuement;frisson;écho;ombre;reflet;mirage;marée haute;avalanche;tornade;inondation;sécheresse;arc électrique;influenceur;selfie raté;spoiler;ghosting;rencard annulé;demande en mariage;dispute;câlin consolateur;promesse;nuit d'orage`));

// ===== Pendu =====
const pendu={"Animal":"ALLIGATOR,AUTRUCHE,BALEINE,CAMELEON,CHAUVESOURIS,COCCINELLE,ESCARGOT,GRENOUILLE,LEOPARD,MARMOTTE,PIEUVRE,SAUTERELLE","Métier":"ASTRONAUTE,BIBLIOTHECAIRE,CHARPENTIER,CUISINIER,DENTISTE,HORLOGER,INGENIEUR,MECANICIEN,PHARMACIEN,PROFESSEUR,SECOURISTE,STYLISTE","Pays":"ALLEMAGNE,AUTRICHE,BOLIVIE,CROATIE,FINLANDE,GUATEMALA,INDONESIE,JORDANIE,LUXEMBOURG,PAKISTAN,SUEDE,VENEZUELA","Nourriture":"AUBERGINE,BETTERAVE,CASSOULET,COURGETTE,FRAMBOISE,MIRABELLE,NOUGATINE,PAMPLEMOUSSE,PROFITEROLE,SAUCISSON,TARTIFLETTE,VINAIGRETTE","Objet":"ASCENSEUR,BALANCOIRE,BOUSSOLE,CHANDELIER,ENCEINTE,JUMELLES,LAMPADAIRE,MICROSCOPE,PORTEFEUILLE,REFRIGERATEUR,SABLIER,THERMOMETRE","Sentiment et soirée":"ADMIRATION,AFFECTION,CURIOSITE,DOUCEUR,EUPHORIE,FRAGILITE,IMPATIENCE,PASSION,SERENITE,TIMIDITE,EMOTION,SYMPATHIE","Sport":"ATHLETISME,BADMINTON,ESCALADE,GYMNASTIQUE,HANDBALL,NATATION,PATINAGE,PLONGEON,RANDONNEE,EQUITATION","Musique":"ACCORDEON,BATTERIE,CLARINETTE,HARMONICA,MICROPHONE,MELODIE,ORCHESTRE,SAXOPHONE,TROMPETTE,VIOLONCELLE","Nature":"ARCENCIEL,CASCADE,COQUILLAGE,CREPUSCULE,FALAISE,GLACIER,MARECAGE,NENUPHAR,TOURNESOL,TREMBLEMENT"};
for(const[k,v]of Object.entries(pendu)){const l=(PENDU[k]||"").split(",").filter(Boolean);ajouter(l,v.split(","));PENDU[k]=l.join(",")}

// ===== Mots croisés =====
ajouter(CROISES,L(`ANANAS:Fruit à la couronne de feuilles;MELON:Rond et orange à l'intérieur;POIRE:Fruit en forme de goutte;PRUNE:Elle devient pruneau;OIGNON:Il fait pleurer;POIVRE:Voisin du sel;BEURRE:On l'étale sur la tartine;SOUPE:On la mange à la cuillère;SALADE:Plat de feuilles vertes;BURGER:Steak entre deux pains;NOUILLE:Pâte longue;YAOURT:Dessert au lait;GAUFRE:Elle a des carreaux;BISCUIT:Il croque au goûter;CERISE:On la met sur le gâteau;OLIVE:On en fait de l'huile;LOUP:Il hurle à la lune;OURS:Il hiberne;AIGLE:Rapace majestueux;MOUTON:Il donne la laine;COCHON:Rose à la queue en tire-bouchon;POULE:Elle pond;SOURIS:Le chat la chasse;PINGOUIN:Oiseau de la banquise;DAUPHIN:Mammifère marin joueur;CRABE:Il marche de côté;ZEBRE:Cheval rayé;PANDA:Il mange du bambou;KOALA:Il dort dans les eucalyptus;CHAMEAU:Il a deux bosses;LAMPE:Elle éclaire le salon;CANAPE:On s'y affale;TAPIS:On marche dessus au salon;RIDEAU:Il cache la fenêtre;BALAI:Il sert à nettoyer le sol;CUVE:Grand réservoir;ASSIETTE:On y sert le repas;VERRE:On y boit;COUTEAU:Il coupe;CLEF:Elle ouvre la serrure;SAC:On y met ses affaires;CHAPEAU:Sur la tête;BOTTE:Chaussure haute;CEINTURE:Elle tient le pantalon;ROBE:Vêtement d'une pièce;VESTE:On l'enfile sur la chemise;BONNET:Il tient chaud aux oreilles;BIJOU:Il orne;COLLIER:Autour du cou;PIED:Au bout de la jambe;DOIGT:La main en a cinq;BOUCHE:Elle sert à parler;OREILLE:Elle entend;SOURCIL:Au-dessus de l'œil;MENTON:Sous la bouche;DOS:Opposé du ventre;DENT:Elle croque;LANGUE:Elle goûte;BANQUE:On y garde son argent;HOPITAL:On y soigne;MAIRIE:On s'y marie;GARE:On y prend le train;PHARMACIE:Croix verte;LIBRAIRIE:On y achète des livres;MARCHE:Étals en plein air;PISCINE:Bassin de natation;STADE:On y joue le match;MUSEE:On y voit des tableaux;PRINTEMPS:Saison des bourgeons;AUTOMNE:Les feuilles tombent;HIVER:Saison froide;ETE:Saison des vacances;MARDI:Après lundi;JEUDI:Avant vendredi;TAMBOUR:On le frappe;FLUTE:On souffle dedans;VIOLON:On le joue avec un archet;PEINTRE:Il manie le pinceau;ACTEUR:Il joue un rôle;ESPOIR:Il fait vivre;JOIE:Grand bonheur;PEUR:Elle fait trembler;COLERE:Elle fait crier;CHANCE:Le trèfle la porte`).map(x=>x.split(":")),x=>x[0]);

// ===== Même cerveau et tribunal =====
ajouter(THEMES_CERVEAU,L(`Un légume;Une fleur;Un oiseau;Un poisson;Une marque de voiture;Un prénom des années 90;Un film d'animation;Un chanteur français;Une chanteuse;Un acteur;Un jeu vidéo;Un jeu de société;Une matière à l'école;Un meuble;Un vêtement d'hiver;Un truc dans un sac;Un bruit agaçant;Une odeur agréable;Un petit bonheur;Une corvée;Un aliment du frigo;Un bonbon;Un biscuit;Une sauce;Un fromage;Une capitale;Une île;Un monument;Un réseau social;Une marque de vêtements;Un insecte;Un reptile;Un métier dangereux;Un truc qu'on perd souvent;Une qualité;Un défaut;Une émotion;Une chose ronde;Une chose rouge;Une chose très chère;Un lieu de rendez-vous;Une destination de lune de miel;Un surnom de couple;Un moment de la journée;Un objet à la plage;Un plat de grand-mère;Un héros d'enfance;Un méchant de film;Un sport à deux;Une activité du dimanche`));
ajouter(TRIBUNAL,lignes(`
Plier ses chaussettes|Indispensable|Perte de temps;Garder la lumière allumée en partant|Pas grave|Scandaleux;La mayonnaise avec les frites|Parfait|Trop lourd;Mettre le réveil dix fois|Normal|Une torture;Manger au lit|Un bonheur|Les miettes, non;Regarder son téléphone à table|Acceptable|Impoli;Le sapin avant décembre|Avec joie|Bien trop tôt;La clim en été|Vitale|Mauvaise idée;Les surprises|On adore|On préfère savoir;Finir le paquet sans le dire|Pardonnable|Impardonnable;Se coucher fâchés|Ça passe|Jamais;Partager son dessert|Normal en couple|Chacun le sien;Les crocs en public|Stylé|Interdit;La douche de trente minutes|Un droit|Un abus;Lire la fin du livre d'abord|Pourquoi pas|Sacrilège;Prêter son sweat|Avec plaisir|Il ne revient jamais;Le premier message après un rendez-vous|Le soir même|Attendre le lendemain;Les mots de passe partagés|Preuve de confiance|Chacun sa vie;Rester ami avec un ex|Possible|Impossible;La glace en hiver|Excellent|Absurde;Couper les pâtes|Pratique|Honteux;Le fromage dans la soupe|Un régal|Quelle idée;Se lever tôt le dimanche|Productif|Du gâchis;Répondre « ok » tout court|Suffisant|Glacial;Les photos de repas|Sympa|Inutile
`),x=>x[0]);

// ===== Menu parfait : beaucoup plus d'étapes (8 tirées à chaque partie) =====
ajouter(MENU,[["L'entrée",["Nems","Bruschettas","Salade fraîche","Planche à partager"]],["La saison",["Un soir d'été","Un après-midi d'automne","Une nuit d'hiver","Un matin de printemps"]],
["Le transport",["À pied","En scooter","En voiture avec la musique","En train surprise"]],["Le cadeau",["Une fleur","Une lettre","Un petit bijou","Un porte-clés assorti"]],
["Le film",["Comédie romantique","Film d'horreur","Dessin animé","Film d'action"]],["Le goûter",["Gaufres","Churros","Milkshake","Cookies maison"]],
["Le défi du rendez-vous",["Danser en public","Cuisiner ensemble","Chanter au karaoké","Se prendre en photo en secret"]],["La destination d'un week-end",["Rome","Amsterdam","La Côte d'Azur","Un chalet"]],
["La surprise",["Des bougies partout","Un feu d'artifice","Un message caché","Un concert"]],["L'animal qu'on croise",["Un chien joueur","Un chat câlin","Des canards","Un cheval"]],
["Le petit-déjeuner du lendemain",["Croissants au lit","Pancakes","Brunch dehors","Grasse matinée sans manger"]],["Le souvenir à garder",["Un photomaton","Un ticket","Une chanson","Un bracelet"]],
["La météo",["Grand soleil","Pluie douce","Neige","Ciel étoilé"]],["La conversation",["Nos rêves","Nos hontes","Nos voyages","Nos familles"]],["Le geste",["Se tenir la main","Un bisou sur le front","Un long câlin","Un clin d'œil complice"]],["Le jeu du soir",["Cartes","Jeu vidéo","Action ou vérité","Puzzle"]]],x=>x[0]);

// ===== Petit Bac : nouvelles catégories =====
Object.assign(RUBRIQUES,{"✨ Encore plus":["Fleur","Instrument de musique","Super-héros","Bonbon ou biscuit","Objet à la plage","Chose qui fait peur","Application","Série télé","Chose qu'on offre à Noël","Personnage de fiction","Capitale","Pâtisserie"]});
LIBRES.push("Chose qui fait peur","Chose qu'on offre à Noël","Objet à la plage","Série télé","Personnage de fiction");
})();
