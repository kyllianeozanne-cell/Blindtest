// ---------- Mode solo : un robot prend la place du deuxième joueur ----------
let solo=false, robotVitesse=1;
const ROBOT="robot";
const hasard=l=>l[Math.random()*l.length|0];
const entreDeux=(a,b)=>a+Math.random()*(b-a);
const memoire={};                       // ce que le robot a décidé pour un coup donné
const retenir=(cle,f)=>cle in memoire?memoire[cle]:(memoire[cle]=f());

// --- Ce que le robot sait dessiner (toile de 600 × 600) ---
const trait=(...n)=>{const p=[];for(let i=0;i<n.length;i+=2)p.push([n[i],n[i+1]]);return p};
const rond=(x,y,r,ry=r,a=0,b=2)=>[...Array(25).keys()].map(i=>{const t=Math.PI*(a+(b-a)*i/24);return[Math.round(x+r*Math.cos(t)),Math.round(y+ry*Math.sin(t))]});
const DESSINABLES={
maison:[trait(150,500,150,280,450,280,450,500,150,500),trait(130,290,300,140,470,290),trait(270,500,270,390,330,390,330,500),trait(180,320,240,320,240,370,180,370,180,320)],
soleil:[rond(300,300,100),...[...Array(8).keys()].map(i=>{const t=i*Math.PI/4;return trait(300+130*Math.cos(t)|0,300+130*Math.sin(t)|0,300+200*Math.cos(t)|0,300+200*Math.sin(t)|0)})],
arbre:[trait(270,520,270,330),trait(330,520,330,330),rond(300,220,150,130)],
fleur:[rond(300,200,45),...[...Array(6).keys()].map(i=>rond(300+95*Math.cos(i*Math.PI/3)|0,200+95*Math.sin(i*Math.PI/3)|0,48)),trait(300,340,300,540),trait(300,450,370,400)],
poisson:[rond(280,300,160,90),trait(440,300,530,220,530,380,440,300),rond(190,275,12)],
lunettes:[rond(190,300,90),rond(410,300,90),trait(280,290,320,290),trait(100,290,50,240),trait(500,290,550,240)],
ballon:[rond(300,220,120,140),trait(285,360,315,360,300,385),trait(300,385,280,450,320,500,300,560)],
bateau:[trait(100,380,500,380,430,470,170,470,100,380),trait(300,380,300,110),trait(300,120,440,340,300,340),trait(60,500,150,475,240,500,330,475,420,500,540,480)],
"étoile":[trait(300,90,360,250,530,260,395,365,440,530,300,435,160,530,205,365,70,260,240,250,300,90)],
voiture:[trait(70,400,70,320,170,310,230,220,390,220,470,310,540,330,540,400,70,400),rond(170,420,50),rond(430,420,50)],
"bonhomme de neige":[rond(300,440,110),rond(300,260,75),trait(250,185,350,185),trait(270,185,270,110,330,110,330,185),rond(275,245,7),rond(325,245,7),trait(300,265,360,280,300,285)],
lune:[rond(300,300,180,180,.3,1.7),rond(390,300,150,150,.55,1.45)],
parapluie:[rond(300,300,200,180,1,2),trait(100,300,500,300),trait(300,300,300,500),rond(270,500,30,30,0,1)],
"échelle":[trait(220,80,180,540),trait(380,80,420,540),...[0,1,2,3,4].map(i=>trait(212-i*7,150+i*80,388+i*7,150+i*80))],
sapin:[trait(300,70,190,230,260,230,150,370,240,370,110,480,490,480,360,370,450,370,340,230,410,230,300,70),trait(270,480,270,550,330,550,330,480)],
pomme:[rond(300,330,160,170),trait(300,170,310,90),rond(365,120,50,25)],
chat:[rond(300,320,140),trait(180,245,180,120,260,190),trait(340,190,420,120,420,245),rond(250,290,15),rond(350,290,15),trait(285,350,315,350,300,370,285,350),trait(220,360,90,340),trait(220,390,90,410),trait(380,360,510,340),trait(380,390,510,410)],
"vélo":[rond(160,400,100),rond(440,400,100),trait(160,400,260,260,400,260,300,400,160,400),trait(260,260,300,400),trait(440,400,390,220,440,210),trait(230,240,290,240)],
montre:[rond(300,300,120),trait(240,195,250,60,350,60,360,195),trait(240,405,250,540,350,540,360,405),trait(300,300,300,220),trait(300,300,360,320)],
"clé":[rond(170,300,90),trait(260,300,520,300,520,370),trait(450,300,450,360)],
nuage:[rond(220,330,90,90,.5,1.5),rond(300,260,100,100,1,2),rond(400,330,90,90,1.5,2.5),trait(220,420,400,420)],
serpent:[trait(90,420,150,340,220,420,290,340,360,420,430,330,470,260),rond(495,235,35),trait(520,210,560,180)]
};

// --- Ce que le robot répond à « Même cerveau » ---
const MOTS_ROBOT=Object.fromEntries(`Un fruit:pomme,banane,fraise,mangue
Un animal de compagnie:chien,chat,lapin
Une couleur:bleu,rouge,noir,rose
Un pays où partir en vacances:Espagne,Italie,Japon,Maroc
Un plat réconfortant:raclette,pâtes,pizza,gratin
Un dessin animé:Titeuf,Pokémon,Les Simpson
Un rappeur français:Jul,Ninho,Booba,Gims
Un truc à emporter à la plage:serviette,crème,parasol
Une boisson d'été:limonade,citronnade,jus
Un métier d'enfant rêvé:pompier,vétérinaire,footballeur
Un sport:football,tennis,natation,basket
Une chose romantique:bougies,fleurs,dîner
Un super-héros:Batman,Spiderman,Superman
Une saison:été,printemps,hiver
Un parfum de glace:vanille,chocolat,fraise
Une ville française:Paris,Marseille,Lyon
Un objet dans une chambre:lit,lampe,oreiller
Une application du téléphone:Instagram,TikTok,Snapchat
Un fast-food:McDonald's,KFC,Burger King
Une excuse pour ne pas sortir:fatigue,pluie,travail
Un cadeau d'anniversaire:parfum,bijou,montre
Un instrument de musique:guitare,piano,batterie
Une série à regarder à deux:Friends,Lupin,Stranger Things
Un mot doux:chéri,bébé,mon cœur
Un animal sauvage:lion,tigre,loup
Une garniture de pizza:fromage,jambon,champignon
Un moyen de transport:voiture,train,avion,vélo
Une fête de l'année:Noël,Halloween,Pâques
Un dessert:tiramisu,fondant,crêpe
Une chose qui fait peur:araignée,serpent,noir
Un légume:carotte,tomate,courgette
Une fleur:rose,tulipe,marguerite
Un oiseau:pigeon,aigle,perroquet
Une marque de voiture:Renault,Peugeot,BMW
Un fromage:camembert,comté,raclette
Une capitale:Paris,Rome,Londres,Madrid
Un réseau social:Instagram,TikTok,Snapchat
Une sauce:ketchup,mayonnaise,barbecue
Un bonbon:Haribo,sucette,caramel
Une émotion:joie,peur,colère
Une chose ronde:ballon,roue,orange
Une chose rouge:tomate,fraise,cœur
Un monument:tour Eiffel,Colisée,Arc de Triomphe
Un insecte:fourmi,abeille,moustique`.split("\n").map(l=>{const[t,m]=l.split(":");return[t,m.split(",")]}));

// --- Les phrases du robot : deux vérités puis le mensonge (le mensonge est le dernier) ---
const PHRASES_ROBOT=[
["Je ne dors jamais","Je n'ai pas de jambes","J'ai mangé une raclette hier soir"],
["Je suis né dans une ligne de code","Je ne vois pas tes dessins comme toi","J'ai un permis de conduire"],
["Je n'ai jamais pris l'avion","Je réponds sans boire de café","J'ai un grand frère qui s'appelle Kevin"],
["Je joue contre toi sans me fatiguer","Je n'ai pas de poches","Je collectionne les timbres"],
["Je ne sens pas les odeurs","Je n'ai pas d'anniversaire en famille","J'ai déjà gagné un concours de karaoké"],
["Je n'ai jamais mis de chaussettes","Je ne transpire pas","Je fais mon footing le dimanche"]];

const MOTS_LONGS="maison,soleil,arbre,fleur,poisson,avion,lunettes,gâteau,vélo,bateau,étoile,cœur,glace,serpent,robot,château,ballon,montre,lapin,cactus,fusée,sirène,tortue,pomme,fraise,chaise,table,porte,chapeau,souris,vache,poule,baleine,feu,île,tente,chat,chien,lune,sac,sel,riz,thé,ami,eau,air,mer,sol,roi,reine,rose,rat,loup,lion,ours,tigre,singe,cerf,coq,oie,âne,pain,lait,miel,noix,poire,prune,melon,citron,olive,salade,soupe,tarte,crêpe,nuit,jour,midi,soir,matin,été,hiver,pluie,neige,vent,orage,rue,pont,gare,port,parc,ville,route,train,car,bus,moto,roue,clé,lit,drap,lampe,tapis,rideau,nez,œil,main,pied,bras,dent,dos,peau,sport,danse,chant,piano,harpe,jeu,dé,pion,carte,tour,rame,voile,sable,plage,rocher,terre,pierre,or,fer,bois,papier,stylo,livre,page,mot,note,son,air,art,film,scène,star,mode,robe,jupe,gant,botte,veste,short,père,mère,sœur,frère,oncle,tante,nièce,amour,joie,peur,rire,larme,rêve,idée,sort,sens,reste,poste,piste,liste,tasse,assiette,verre,pot,plat,four,gaz,toit,mur,cave,salon,jardin,ferme,pré,champ,lac,mont,col,val".split(",");

// --- Décision du robot : renvoie {cle, apres (secondes), faire} ou null. « moi » = le joueur qu'il incarne ---
function decider(moi){
 const autre=Object.keys(joueurs).find(i=>i!==moi);
 if(jx.actif&&jx.etat)return deciderJeu(jx.etat,moi,autre);
 if(pb.actif){
  if(pb.vue!=="jeu"||!pb.m||pb.reponses[moi])return null;
  const m=pb.m, fini=!!pb.reponses[autre];
  return{cle:"pb"+m.gid+m.num+fini,apres:fini?2:m.duree*.8,faire:()=>{
   const mots=m.cats.map(cat=>{const l=(EXEMPLES[cat]||"").split(",").filter(x=>x&&norm(x).startsWith(m.lettre.toLowerCase()));return l.length&&Math.random()<.75?hasard(l):""});
   recevoirRep(moi,{gid:m.gid,mots,t:Date.now()})}};
 }
 if(manche&&!fin&&!revele&&!reponses[moi]){
  const m=manche, fini=!!reponses[autre], temps=retenir("t"+m.url+m.num,()=>entreDeux(4,15));
  return{cle:"bt"+m.num+m.url+fini,apres:fini?1.5:temps,faire:()=>{
   const choix=Math.random()<.55?m.bon:hasard([0,1,2,3].filter(i=>i!==m.bon));
   recevoir({id:moi,num:m.num,choix,temps})}};
 }
 return null;
}

function deciderJeu(e,moi,autre){
 if(e.termine||!e.ids.includes(moi))return null;
 const coup=(cle,apres,a)=>({cle:e.gid+":"+cle,apres,faire:()=>jxAction(moi,typeof a==="function"?a():a)});
 const quatre=()=>Math.random()*4|0, deux=()=>Math.random()*2|0;
 if(e.ok)return e.ok[moi]?null:coup("ok",1,{accepte:1});
 switch(e.type){
  case"prefere": case"jamais": return e.votes[moi]===undefined?coup(e.num,entreDeux(2,5),()=>({v:deux()})):null;
  case"quiz":{if(e.votes[moi]!==undefined)return null;const q=e.pile[e.num], fini=e.votes[autre]!==undefined;
   return coup(e.num+":"+fini,fini?1.5:entreDeux(4,10),()=>({v:Math.random()<.6?q.bon:hasard([0,1,2,3].filter(i=>i!==q.bon))}))}
  case"connais":{const sujet=e.ids[e.num%e.ids.length], mien=sujet===moi?e.reponse:e.devine;
   return mien===null?coup(e.num,entreDeux(2,5),()=>({v:quatre()})):null}
  case"predictions":{const sujet=e.ids[e.num%2];
   if(sujet===moi)return e.reponse===null?coup(e.num,entreDeux(2,5),()=>({v:quatre()})):null;
   return e.pari===null?coup(e.num,entreDeux(3,6),()=>({v:quatre(),mise:hasard([10,25,50])})):null}
  case"menu": return e.menu.length<=e.num&&e.votes[moi]===undefined?coup(e.num,entreDeux(2,4),()=>({v:quatre()})):null;
  case"tribunal": return e.avis[moi]===undefined?coup(e.num,entreDeux(6,10),()=>({avis:deux()})):null;
  case"chrono": return e.gagnant===undefined&&e.temps[moi]===undefined?coup(e.num,3,()=>({num:e.num,t:entreDeux(8800,11200)})):null;
  case"reflexe": return e.gagnant===undefined&&e.temps[moi]===undefined?coup(e.num,e.delai/1000+.5,()=>({num:e.num,t:Math.round(entreDeux(300,650))})):null;
  case"emojis":{if(e.trouve||!retenir(e.gid+"emo"+e.num,()=>Math.random()<.5))return null;
   return coup(e.num,retenir(e.gid+"emot"+e.num,()=>entreDeux(12,30)),{essai:e.pile[e.num][1].split("/")[0]})}
  case"cerveau":{if(e.mots[moi]!==undefined)return null;
   return coup(e.num,entreDeux(3,7),()=>({essai:hasard(MOTS_ROBOT[e.pile[e.num]]||["pizza","soleil","chat"])}))}
  case"mensonge":{const auteur=e.ids[e.num%2];
   if(auteur===moi)return e.phrases?null:coup("p"+e.num,4,()=>({phrases:PHRASES_ROBOT[retenir(e.gid+"ph",()=>Math.random()*PHRASES_ROBOT.length|0)+(e.num/2|0)]?.slice()||hasard(PHRASES_ROBOT),faux:2}));
   return e.phrases&&e.choix===null?coup("c"+e.num,entreDeux(4,8),()=>({v:Math.random()*3|0})):null}
  case"uno":{if(e.tour!==moi)return null;
   return coup("u"+e.defausse.length+":"+e.mains[moi].length+":"+e.aPioche+":"+e.mains[autre].length,1.6,()=>{
    const main=e.mains[moi],top=e.defausse[e.defausse.length-1];
    const ok=main.map((c,i)=>unoJouable(c,top,e.couleur)&&(!e.aPioche||i===main.length-1)?i:-1).filter(i=>i>=0);
    if(!ok.length)return e.aPioche?{passer:1}:{piocher:1};
    const normales=ok.filter(i=>main[i][0]!=="N"), i=hasard(normales.length?normales:ok), compte={};
    main.forEach(c=>{if(c[0]!=="N")compte[c[0]]=(compte[c[0]]||0)+1});
    return{jouer:i,couleur:Object.keys(compte).sort((a,b)=>compte[b]-compte[a])[0]||"R"}})}
  case"limite":{
   if(e.jouees[moi]===undefined)return coup("c"+e.num,entreDeux(3,8),()=>({carte:Math.random()*e.mains[moi].length|0}));
   if(e.jouees[autre]!==undefined&&e.avis[moi]===undefined)return coup("r"+e.num,entreDeux(3,6),()=>({rire:Math.random()<.6?1:0}));
   return null}
  case"mots":{const libres=e.mots.map((w,k)=>w.par?-1:k).filter(k=>k>=0);if(!libres.length)return null;
   return coup("m"+libres.length,retenir(e.gid+"mc"+libres.length,()=>entreDeux(18,35)),()=>{const k=hasard(libres);return{k,mot:e.mots[k].m}})}
  case"pendu":{if(e.tour!==moi)return null;
   return coup("l"+e.lettres.length,2,()=>{const libres=[..."EAISNTRLUODCMPGBVHFQYXJKWZ"].filter(l=>!e.lettres.includes(l)), bonnes=libres.filter(l=>e.mot.includes(l));
    return{l:bonnes.length&&Math.random()<.45?hasard(bonnes):libres[0]}})}
  case"dessin":{if(e.reponse)return null;
   if(e.dessinateur===moi){const f=DESSINABLES[e.mot]||[rond(300,300,150)], n=jx.traits.length;
    return n<f.length?coup("d"+e.num+":"+n,.8,()=>({trait:{c:"#111111",p:f[n]}})):null}
   if(!jx.traits.length)return null;
   const n=(e.essais||[]).length, avant=retenir(e.gid+"dn"+e.num,()=>2+(Math.random()*3|0));
   return coup("g"+e.num+":"+n,entreDeux(4,7),()=>({essai:n<avant?hasard(Object.keys(DESSINABLES).filter(x=>simple(x)!==simple(e.mot))):e.mot}))}
  case"interdit":{if(e.pause||!e.pile[e.num])return null;
   const[mot,interdits]=e.pile[e.num];
   if(e.meneur!==moi){const n=retenir(e.gid+"in"+e.num,()=>Math.random()<.65);
    return n?coup("i"+e.num,retenir(e.gid+"int"+e.num,()=>entreDeux(10,20)),{essai:mot}):null}
   // le robot fait deviner en donnant des indices écrits, un par un
   const indices=[...interdits.split(",").map(x=>"Ça fait penser à : "+x.trim()),`${mot.length} caractères, commence par « ${mot[0]} »`];
   const n=e.indices?.num===e.num?e.indices.l.length:0;
   if(n>=indices.length)return null;
   return{cle:e.gid+":h"+e.num+":"+n,apres:n?6:1,faire:()=>{e.indices={num:e.num,l:indices.slice(0,n+1)};diffuser()}}}
  case"motlong":{if(e.bilan||e.correction||e.mots[moi]!==undefined)return null;const fini=e.mots[autre]!==undefined;
   return coup(e.num+":"+fini,fini?2:retenir(e.gid+"ml"+e.num,()=>entreDeux(25,40)),()=>{
    const ok=MOTS_LONGS.filter(m=>formable(simple(m),e.lettres)&&simple(m).length>1).sort((a,b)=>b.length-a.length);
    return{mot:ok.length?hasard(ok.slice(0,4)):"-"}})}
  case"puissance":{if(e.tour!==moi)return null;
   return coup("p"+e.pions.filter(Boolean).length,1.5,()=>{const j=e.ids.indexOf(moi)+1;
    const bas=c=>{let i=35+c;while(i>=0&&e.pions[i])i-=7;return i};
    const libres=[0,1,2,3,4,5,6].filter(c=>bas(c)>=0);
    const gagne=(c,qui)=>{const p=[...e.pions];p[bas(c)]=qui;return aligne(p,bas(c),qui)};
    return{col:libres.find(c=>gagne(c,j))??libres.find(c=>gagne(c,3-j))??hasard([...libres,...libres.filter(c=>c>1&&c<5)])}})}
  case"morpion":{if(e.tour!==moi)return null;
   return coup("x"+e.grid.filter(Boolean).length,1.5,()=>{const j=e.ids.indexOf(moi)+1, libres=e.grid.map((v,i)=>v?-1:i).filter(i=>i>=0);
    const L=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
    const finit=q=>libres.find(c=>L.some(l=>l.includes(c)&&l.every(i=>i===c||e.grid[i]===q)));
    // il laisse parfois passer une occasion, pour qu'on puisse le battre
    return{c:finit(j)??(Math.random()<.75?finit(3-j):undefined)??hasard(libres)}})}
  case"code":{const choisirCode=()=>mix([..."0123456789"]).slice(0,4).join("");
   if(!e.codes[moi])return coup("secret",1,()=>({essai:choisirCode()}));
   if(!e.codes[autre]||e.tour!==moi)return null;
   return coup("e"+e.essais.length,2.5,()=>{
    const vus=e.essais.filter(x=>x.de===moi).slice(-2);
    const compatible=c=>vus.every(v=>v.c!==c&&[...v.c].filter((x,i)=>c[i]===x).length===v.places&&[...v.c].filter((x,i)=>c.includes(x)&&c[i]!==x).length===v.ailleurs);
    for(let k=0;k<4000;k++){const c=choisirCode();if(compatible(c))return{essai:c}}
    return{essai:choisirCode()}})}
  case"bataille":{if(!e.prets[moi])return coup("pret",1,{pret:1});
   if(!e.ids.every(i=>e.prets[i])||e.tour!==moi)return null;
   return coup("t"+e.tirs[moi].length,1.3,()=>{const tirs=e.tirs[moi], bateaux=e.flottes[autre];
    const touches=tirs.filter(c=>{const b=bateaux.find(b=>b.includes(c));return b&&!b.every(x=>tirs.includes(x))});
    const voisines=touches.flatMap(c=>[c-8,c+8,c%8?c-1:-1,c%8<7?c+1:-1]).filter(c=>c>=0&&c<64&&!tirs.includes(c));
    const libres=[...Array(64).keys()].filter(c=>!tirs.includes(c)), damier=libres.filter(c=>(c%8+(c/8|0))%2===0);
    return{tir:voisines.length?hasard(voisines):hasard(damier.length?damier:libres)}})}
  case"sudoku":{const vides=e.grid.map((v,i)=>v?-1:i).filter(i=>i>=0);if(!vides.length)return null;
   return coup("s"+vides.length,retenir(e.gid+"su"+vides.length,()=>entreDeux(8,16)),()=>{const c=hasard(vides);return{c,n:e.sol[c]}})}
  case"chevaux":{if(e.tour!==moi)return null;
   if(e.de===null)return coup("lancer"+e.info+Object.values(e.pions),1.5,{lancer:1});
   const possibles=bougeables(e,moi);
   return coup("av"+e.de+e.info+Object.values(e.pions),1.2,()=>({cheval:possibles.sort((a,b)=>e.pions[moi][b]-e.pions[moi][a])[0]}))}
 }
 return null;
}

// --- Le robot réfléchit puis joue ---
let enAttente=null, boucle=null;
function tictac(){
 let d=null;try{d=decider(ROBOT)}catch(err){console.error(err)}
 if(!d){enAttente=null;return}
 if(!enAttente||enAttente.cle!==d.cle)enAttente={cle:d.cle,a:Date.now()+d.apres*1000*robotVitesse};
 if(Date.now()>=enAttente.a){enAttente=null;d.faire()}
}

// --- Branchement sur l'application ---
const connecterDuo=connecter, duoNormal=duo, inviterNormal=inviter, profilNormal=ecranProfil;
connecter=function(){
 if(!solo)return connecterDuo();
 salon="solo";canal={send(){},track(){}};
 joueurs={[id]:{pseudo:me.pseudo,emoji:me.emoji,photo:me.photo,hote:true},[ROBOT]:{pseudo:me.pseudo==="Robot"?"Le robot":"Robot",emoji:"🤖",photo:""}};
 clearInterval(boucle);boucle=setInterval(tictac,300);
 ecranSalon();
};
duo=function(){
 const h=duoNormal();
 return solo?h.replace("<small>a rejoint</small>","<small>mode solo</small>").replace("📨 Partager l'invitation","👋 Quitter le mode solo"):h;
};
inviter=function(){if(solo)return location.reload();return inviterNormal()};
ecranProfil=function(){
 profilNormal();if(!hote)return;
 $("#go").insertAdjacentHTML("afterend",`<button class="alt" id="solo">🤖 Jouer en solo contre le robot</button>`);
 $("#solo").onclick=()=>{if(!$("#pseudo").value.trim())return alert("Choisis un pseudo.");solo=true;$("#go").click()};
};
// les parties contre le robot n'entrent pas dans les classements
const fusionDuo=fusionner, pbFusionDuo=pbFusion, jxFusionDuo=jxFusion;
fusionner=l=>{if(!solo)fusionDuo(l)};
pbFusion=l=>{if(!solo)pbFusionDuo(l)};
jxFusion=l=>{if(!solo)jxFusionDuo(l)};
// quand le robot dessine ou doit penser comme toi, on pioche dans ce qu'il connaît
const nouveauDessinDuo=nouveauDessin, preparerDuo=preparer, vueDuo=vueNouveaux;
nouveauDessin=function(){
 const e=jx.etat;
 if(solo&&e.ids[e.num%e.ids.length]===ROBOT)e.pile[e.num]=jamaisVus("dessin-robot",Object.keys(DESSINABLES),1)[0];
 nouveauDessinDuo();
};
preparer=function(e){
 preparerDuo(e);
 if(solo&&e.type==="cerveau")e.pile=jamaisVus("cerveau-robot",Object.keys(MOTS_ROBOT),10);
};
vueNouveaux=function(e){
 const h=vueDuo(e);
 if(!solo||e.type!=="interdit"||e.pause||e.termine||e.meneur!==ROBOT||e.indices?.num!==e.num)return h;
 return h+`<div class="card"><h2>🤖 Ses indices</h2>${e.indices.l.map(x=>`<p>${esc(x)}</p>`).join("")}</div>`;
};
