// ---------- Uno et Limite limite (humour noir 18+) ----------
Object.assign(NOMS,{uno:"🃏 Uno",limite:"😈 Limite limite"});
Object.assign(REGLES,{uno:"Pose une carte de la même couleur ou du même chiffre. Le premier à n'avoir plus de cartes gagne les points de la main de l'autre.",limite:"Humour noir 18+ : une phrase à trous, chacun joue sa carte la plus limite. Ensuite chacun dit si la carte de l'autre l'a fait rire : +1 pour elle."});
NOUVEAUX.push("uno","limite");
document.head.insertAdjacentHTML("beforeend",`<style>
.uno{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin-top:10px}
.uno button,.carte-uno{width:58px;height:84px;padding:0;margin:0;border-radius:12px;font:800 1.25rem var(--texte);color:#fff;border:3px solid #fff;box-shadow:0 3px 0 rgba(0,0,0,.35)}
.uno button.UR,.carte-uno.UR{background:#e11d48}.uno button.UJ,.carte-uno.UJ{background:#f5b400;color:#221551}.uno button.UV,.carte-uno.UV{background:#16a34a}.uno button.UB,.carte-uno.UB{background:#2563eb}.uno button.UN,.carte-uno.UN{background:#1c1148}
.carte-uno{display:inline-flex;align-items:center;justify-content:center;width:84px;height:120px;font-size:1.9rem}
.uno-centre{display:flex;align-items:center;justify-content:center;gap:16px}
.couleurs{display:flex;gap:8px}.couleurs button{height:56px;border-radius:14px}
.noire{background:#111;color:#fff;border:2px solid #fff;border-radius:18px;padding:18px;font:700 1.15rem var(--texte);text-align:left;margin:6px 0 12px}
.noire u{color:var(--soleil);text-decoration-thickness:2px}
.blanche{background:#fff;color:#111;text-align:left;font-weight:700;box-shadow:0 3px 0 #bbb}
</style>`);

// ----- Uno -----
const COULEURS_UNO="RJVB";
function paquetUno(){const d=[];for(const c of COULEURS_UNO){d.push(c+"0");for(let n=1;n<=9;n++)d.push(c+n,c+n);for(const v of["s","r","+2"])d.push(c+v,c+v)}for(let k=0;k<4;k++)d.push("NW","N4");return mix(d)}
const unoJouable=(c,top,couleur)=>c[0]==="N"||c[0]===couleur||c.slice(1)===top.slice(1);
const unoPoints=c=>/^\d$/.test(c.slice(1))?+c.slice(1):c[0]==="N"?50:20;
function tirerUno(e,n){const r=[];while(r.length<n){if(!e.pioche.length){const top=e.defausse.pop();e.pioche=mix(e.defausse);e.defausse=[top];if(!e.pioche.length)break}r.push(e.pioche.pop())}return r}
function preparerUno(e){
 e.pioche=paquetUno();e.mains=Object.fromEntries(e.ids.map(i=>[i,e.pioche.splice(0,7)]));
 const k=e.pioche.findIndex(c=>/^\d$/.test(c.slice(1)));e.defausse=e.pioche.splice(k,1);
 e.couleur=e.defausse[0][0];e.tour=e.ids[Math.random()*2|0];e.aPioche=false;e.info="";
}
function actionUno(e,de,a){
 const autre=e.ids.find(i=>i!==de), nom=i=>e.joueurs[i].pseudo, main=e.mains[de], top=e.defausse[e.defausse.length-1];
 if(de!==e.tour)return;
 if(a.piocher&&!e.aPioche){
  const c=tirerUno(e,1);main.push(...c);
  if(c.length&&unoJouable(c[0],top,e.couleur)){e.aPioche=true;e.info=`${nom(de)} pioche une carte jouable`}
  else{e.tour=autre;e.info=`${nom(de)} pioche et passe`}
  return diffuser();
 }
 if(a.passer&&e.aPioche){e.aPioche=false;e.tour=autre;e.info=`${nom(de)} garde sa carte`;return diffuser()}
 if(!Number.isInteger(a.jouer)||a.jouer<0||a.jouer>=main.length)return;
 const c=main[a.jouer];
 if(!unoJouable(c,top,e.couleur)||(e.aPioche&&a.jouer!==main.length-1))return;
 if(c[0]==="N"&&!COULEURS_UNO.includes(a.couleur))return;
 main.splice(a.jouer,1);e.defausse.push(c);e.couleur=c[0]==="N"?a.couleur:c[0];e.aPioche=false;
 if(!main.length){e.gagne=de;e.scores[de]+=e.mains[autre].reduce((s,x)=>s+unoPoints(x),0);e.info="";return terminer()}
 const v=c.slice(1);e.info=main.length===1?`🔔 ${nom(de)} dit UNO !`:"";
 if(v==="+2"){e.mains[autre].push(...tirerUno(e,2));e.info+=` ${nom(autre)} pioche 2 et passe`}
 else if(v==="4"){e.mains[autre].push(...tirerUno(e,4));e.info+=` ${nom(autre)} pioche 4 et passe`}
 else if(v==="s"||v==="r")e.info+=` ${nom(autre)} passe son tour`;
 else e.tour=autre;
 diffuser();
}
const faceUno=c=>{const v=c.slice(1);return v==="s"?"⛔":v==="r"?"🔄":v==="W"?"🌈":v==="4"?"+4":v};
function vueUno(e){
 const autre=e.ids.find(i=>i!==id), top=e.defausse[e.defausse.length-1], aMoi=e.tour===id&&!e.termine, main=e.mains[id];
 const nomCouleur={R:"rouge",J:"jaune",V:"vert",B:"bleu"}[e.couleur];
 const choix=jx.unoSel!==undefined&&main[jx.unoSel]?.[0]==="N"&&aMoi;
 return `<div class="card"><h2>${e.termine?`${qui(e.gagne)} n'a plus de cartes ! 🎉`:aMoi?"👉 À toi de jouer":"Au tour de "+qui(e.tour)}</h2>
 <p class="small">${esc(e.info||"")}</p>
 <p class="small">${qui(autre)} : ${e.mains[autre].length} carte${e.mains[autre].length>1?"s":""}${e.termine?" · points marqués grâce à ses cartes restantes":""}</p>
 <div class="uno-centre"><button class="${aMoi&&!e.aPioche?"":"alt"}" style="width:84px;height:120px;margin:0" data-a='{"piocher":1}' ${aMoi&&!e.aPioche?"":"disabled"}>Piocher<br>(${e.pioche.length})</button>
 <span class="carte-uno U${top[0]}">${faceUno(top)}</span></div>
 <p class="small">Couleur à jouer : <b>${nomCouleur}</b></p>
 ${e.aPioche&&aMoi?`<button class="alt" data-a='{"passer":1}'>Garder la carte et passer</button>`:""}
 ${choix?`<h2>Quelle couleur ?</h2><div class="couleurs">${[...COULEURS_UNO].map(c=>`<button class="carte-uno U${c}" style="width:auto;flex:1;height:56px;font-size:1rem" data-a='${JSON.stringify({jouer:jx.unoSel,couleur:c})}'>${{R:"Rouge",J:"Jaune",V:"Vert",B:"Bleu"}[c]}</button>`).join("")}</div>`:""}
 <div class="uno">${main.map((c,i)=>`<button class="U${c[0]}" data-u="${i}" ${aMoi&&unoJouable(c,top,e.couleur)&&(!e.aPioche||i===main.length-1)?"":"disabled"}>${faceUno(c)}</button>`).join("")}</div></div>`;
}

// ----- Limite limite -----
const NOIRES=`Ce qui a gâché mon dernier rendez-vous : ____.
Mon thérapeute dit que mon vrai problème, c'est ____.
Surprise ! Dans le cadeau d'anniversaire de mamie, il y avait ____.
Je ne m'attendais pas à trouver ____ dans le sac de mon ex.
Pour mon premier jour de travail, j'ai apporté ____.
Qu'est-ce qui fait peur à tout le monde sous la douche ? ____
Le titre de mon autobiographie : « ____ ».
Pourquoi suis-je interdit de séjour à Disneyland ? ____
La police a retrouvé chez moi ____.
Le secret de mon succès : ____.
Mon plan pour devenir riche : ____.
Ce que j'ai crié en plein mariage : « ____ ! »
À la messe de minuit, le prêtre a soudain sorti ____.
Le pire cadeau de Saint-Valentin : ____.
Qu'est-ce qui sent mauvais dans mon frigo ? ____
Ma plus grosse honte au karaoké : ____.
Le prochain film Netflix s'appellera « ____ ».
Ce qu'il ne faut jamais dire à sa belle-famille : ____.
Dans mon historique de recherche, on trouve ____.
Le gouvernement a annoncé hier une nouvelle loi sur ____.
Après deux verres, je deviens ____.
Ce que je ferais avec un million d'euros : ____.
Le plus gros mensonge de mon CV : ____.
Qu'est-ce qui rend toute fête gênante ? ____
Ma mère m'a pris la main et m'a dit : « Mon enfant, ____. »
Le nouveau parfum de luxe s'appelle ____.
Je suis sûr que mon voisin cache ____.
Ce que je regrette depuis la soirée d'hier : ____.
Pour pimenter notre couple, j'ai acheté ____.
En vacances, on m'a confisqué ____ à la douane.
Le pire truc à entendre en plein câlin : « ____ ».
À mes funérailles, je veux ____.
Qu'est-ce que le chien a mangé ? ____
Le meilleur moyen de rompre : ____.
Mon super-pouvoir inutile : ____.
Le menu de la cantine de l'enfer : ____.
Ce que les extraterrestres ont trouvé dans mon lit : ____.
Mon pire cauchemar : me réveiller avec ____.
Quand on me demande mes défauts, je réponds : ____.
Dans ma famille, on ne parle jamais de ____.
Le premier mot de mon bébé a été « ____ ».
Ce qui m'a valu un blâme au travail : ____.
Mon voisin du dessus fait du bruit à cause de ____.
Ce que je cache sous mon matelas : ____.
Le slogan de mon prochain tatouage : « ____ ».
Ce qu'on a retrouvé dans la voiture après la soirée : ____.
Rien ne vaut un dimanche de pluie avec ____.`.split("\n");
const BLANCHES=`mon ex en sous-vêtements;une crise de la quarantaine;un pet silencieux mais mortel;trois litres de rosé;un contrôle fiscal;mon voisin qui ronfle;un tutoriel YouTube mal compris;une grand-mère sous ecstasy;des chaussettes dans des sandales;un hamster rancunier;l'odeur de mes pieds;un massage qui dérape;mon patron en peignoir;le slip de mon père;un gros mensonge;une envie pressante en plein rendez-vous;un selfie dans les toilettes;de la chantilly utilisée n'importe comment;un tatouage raté;le prénom de mon ex tatoué dans le dos;une dette de jeu;une gueule de bois de trois jours;un oncle trop tactile;ma cellulite;un fou rire aux obsèques;un clown déprimé;des menottes en peluche;Céline Dion à trois heures du matin;un régime à base de chips;des vœux de mariage improvisés;une carte de fidélité de sex-shop;mon historique de navigation;la mère de ma copine;une chaussette qui a trop vécu;un chat qui me juge;des pâtes à la crème de marron;mon compte en banque;un cours de yoga qui tourne mal;une épilation à la cire de bougie;le Père Noël complètement saoul;un vibreur oublié en pleine réunion;un sosie de Johnny Hallyday;un mariage à Las Vegas dont je ne me souviens pas;un dîner aux chandelles avec mon radiateur;la tête que j'ai faite au réveil;un jacuzzi rempli de mayonnaise;une soirée karaoké sans issue;mon professeur de maths en maillot;un pigeon en colère;une rupture par SMS;une rupture par vocal de 8 minutes;ma playlist honteuse;un hoquet qui dure depuis 1998;un tonton qui chante trop fort;des cuisses de grenouille;une voisine curieuse;le miroir de la salle de bain;une coloscopie;la bouteille vide sous le canapé;un détecteur de mensonges;de l'huile de massage périmée;un strip-tease raté;des abdos en carton;un ancien crush devenu vendeur de pneus;une cagnotte pour mon enterrement de vie de garçon;mon grand-père qui dit tout haut ce qu'il pense;une tentative de séduction à la cantine;un cadeau de Noël de ma belle-mère;des pantoufles en forme de licorne;un oignon cru en plein baiser;le bruit que fait mon ventre;un pot de départ qui finit mal;un coup de soleil sur les fesses;des paillettes qui ne partent jamais;mon libido en vacances;une application de rencontre qui plante;un message envoyé à ma mère par erreur;un lapin qui s'est échappé;une chorégraphie improvisée;un huissier de justice;un entretien d'embauche en pyjama;de la sauce piquante dans un endroit sensible;mon regard fixé sur le décolleté du serveur;un faux orgasme bien joué;un buffet à volonté;un drap-housse qui ne tient jamais;la voisine qui a tout entendu;un sauna entre collègues;un enterrement de vie de jeune fille sans filtre;une photo de moi à 15 ans;une grosse envie de tout plaquer;un coiffeur trop bavard;un câlin interminable;une bouteille de champagne secouée;ma voisine et ses 14 chats;un mec qui s'appelle Kevin;de l'eau de Cologne bon marché;un ventre qui gargouille au cinéma;un slip kangourou;un string en dentelle trop serré;un chewing-gum sous la table;une pizza à l'ananas;un défi TikTok qui finit à l'hôpital;un thermomètre rectal;la douche froide;un soutien-gorge porté sur la tête;le dernier mot de mon grand-père;une nuit au poste;un lendemain de fête;une boîte de préservatifs périmés;un selfie avec un inconnu;un yaourt oublié depuis 2019;ma moustache de l'adolescence;un mauvais plan à trois heures du matin;le cousin qui fait des blagues;une sieste de vingt heures;un karaoké en solitaire;mon addiction aux séries;une promesse jamais tenue;l'odeur du métro en août`.split(";");
function preparerLimite(e){
 const deck=mix(BLANCHES);
 Object.assign(e,{ok:{},pile:jamaisVus("limite",NOIRES,8),num:0,mains:Object.fromEntries(e.ids.map(i=>[i,deck.splice(0,7)])),deck,jouees:{},idx:{},avis:{}});
}
function actionLimite(e,de,a){
 const autre=e.ids.find(i=>i!==de), deux=o=>e.ids.every(i=>o[i]!==undefined);
 if(a.accepte&&e.ok){e.ok[de]=true;if(e.ids.every(i=>e.ok[i]))e.ok=null;return diffuser()}
 if(e.ok)return;
 if(Number.isInteger(a.carte)&&e.jouees[de]===undefined&&e.mains[de][a.carte]!==undefined){e.jouees[de]=e.mains[de][a.carte];e.idx[de]=a.carte;return diffuser()}
 if((a.rire===0||a.rire===1)&&deux(e.jouees)&&e.avis[de]===undefined){e.avis[de]=a.rire;if(a.rire===1)e.scores[autre]++;return diffuser()}
 if(a.suite&&deux(e.avis)){
  e.ids.forEach(i=>e.mains[i].splice(e.idx[i],1,e.deck.pop()));
  e.num++;e.jouees={};e.idx={};e.avis={};
  if(e.num>=e.pile.length)terminer();else diffuser();
 }
}
function vueLimite(e){
 if(e.ok)return `<div class="card"><h2>😈 Humour noir, 18+</h2><p class="small">Cartes crues, gênantes et très limite, comme le jeu de société. Ça ne démarre que si vous acceptez tous les deux.</p>${e.ok[id]?`<p class="small">En attente de l'autre…</p>`:`<button data-a='{"accepte":1}'>J'ai 18 ans ou plus et je suis partant(e)</button>`}</div>`;
 if(e.termine)return `<div class="card"><h2>😈 Fin de la partie</h2><p class="small">Vous avez sûrement des choses à vous dire…</p></div>`;
 const autre=e.ids.find(i=>i!==id), deux=o=>e.ids.every(i=>o[i]!==undefined), noire=e.pile[e.num];
 const remplir=t=>{const h=esc(noire);return h.includes("____")?h.replace("____",`<u>${esc(t)}</u>`):h+` <u>${esc(t)}</u>`};
 const tete=`<p class="small">Manche ${e.num+1}/${e.pile.length}</p>`;
 if(!deux(e.jouees)){
  const fait=e.jouees[id]!==undefined;
  return `<div class="card">${tete}<div class="noire">${esc(noire)}</div>${fait?`<p class="small">Ta carte est jouée ✅ En attente de ${qui(autre)}…</p>`
   :`<p class="small">Choisis ta carte la plus limite :</p>${e.mains[id].map((c,i)=>`<button class="blanche" data-a='{"carte":${i}}'>${esc(c)}</button>`).join("")}`}</div>`;
 }
 const vote=e.avis[id]!==undefined, fini=deux(e.avis);
 return `<div class="card">${tete}
 <p class="small">Ta carte</p><div class="noire">${remplir(e.jouees[id])}</div>
 <p class="small">Carte de ${qui(autre)}</p><div class="noire">${remplir(e.jouees[autre])}</div>
 ${fini?`<h2>${e.avis[id]&&e.avis[autre]?"😂 Vous riez de bon cœur tous les deux":e.avis[id]?`😂 Tu as ri, +1 pour ${qui(autre)}`:e.avis[autre]?`😂 ${qui(autre)} a ri de ta carte, +1 pour toi`:"😐 Salle froide…"}</h2><button data-a='{"suite":1}'>Manche suivante ➡️</button>`
 :vote?`<p class="small">En attente de ${qui(autre)}…</p>`
 :`<h2>La carte de ${qui(autre)} te fait rire ?</h2><button data-a='{"rire":1}'>😂 Oui (+1 pour ${qui(autre)})</button><button class="alt" data-a='{"rire":0}'>😐 Bof</button>`}</div>`;
}

const preparerAvant5=preparer, actionAvant5=actionNouveaux, vueAvant5=vueNouveaux, brancherAvant5=brancherNouveaux;
preparer=function(e){preparerAvant5(e);if(e.type==="uno")preparerUno(e);if(e.type==="limite")preparerLimite(e)};
actionNouveaux=function(e,de,a){
 if(e.type==="uno")return actionUno(e,de,a);
 if(e.type==="limite")return actionLimite(e,de,a);
 actionAvant5(e,de,a);
};
vueNouveaux=function(e){return e.type==="uno"?vueUno(e):e.type==="limite"?vueLimite(e):vueAvant5(e)};
brancherNouveaux=function(e){
 brancherAvant5(e);
 if(e.type==="uno")app.querySelectorAll("[data-u]").forEach(b=>b.onclick=()=>{
  const i=+b.dataset.u;
  if(e.mains[id][i][0]==="N"){jx.unoSel=i;jxAfficher(jx.etat)}else{jx.unoSel=undefined;agir({jouer:i})}});
};
