// ---------- Chrono mental, menu parfait, prédictions, tribunal, sudoku duel, petits chevaux ----------
Object.assign(NOMS,{chrono:"🕰️ Chrono mental",menu:"🍣 Menu parfait",predictions:"🔮 Prédictions",tribunal:"👑 Le tribunal",sudoku:"🔢 Sudoku duel",chevaux:"🎲 Petits chevaux"});
Object.assign(REGLES,{chrono:"Lance le chrono caché, puis arrête-le à 10 secondes pile. Le plus proche marque. 5 manches.",menu:"Composez votre rendez-vous idéal. Si vos choix diffèrent, le hasard tranche.",predictions:"Devine la réponse de l'autre et mise tes jetons. Juste : tu gagnes la mise. Faux : tu la perds.",tribunal:"Chacun défend un camp au téléphone. Puis chacun dit s'il est convaincu par l'autre.",sudoku:"Grille 6 × 6 commune : chiffres de 1 à 6, une fois par ligne, colonne et bloc. Juste +1, faux −1.",chevaux:"Version courte : 2 chevaux chacun. 5 ou 6 pour sortir, 6 pour rejouer. Tomber sur l'autre le renvoie à l'écurie."});
NOUVEAUX.push("chrono","menu","predictions","tribunal","sudoku","chevaux");

const MENU=[["Le lieu",["Plage au coucher du soleil","Resto sur un rooftop","Soirée cocooning à la maison","Balade en ville de nuit"]],
["Le plat",["Sushis","Pizza","Burger maison","Pâtes aux truffes"]],["La boisson",["Mocktail","Jus frais","Chocolat chaud","Une bulle pour trinquer"]],
["Le dessert",["Fondant au chocolat","Glace à deux cuillères","Crêpes","Fraises et chantilly"]],["L'activité",["Bowling","Cinéma","Karaoké","Fête foraine"]],
["La musique",["R&B doux","Rap français","Variété à chanter fort","Playlist surprise"]],["La tenue",["Chic","Décontractée","Sweats assortis","Chacun surprend l'autre"]],
["La fin de soirée",["Parler jusqu'à l'aube","Film sous un plaid","Promenade main dans la main","Promettre le prochain rendez-vous"]]];

// dilemme | camp A | camp B
const TRIBUNAL=`Le ketchup sur les pâtes|C'est très bon|C'est un crime
L'ananas sur la pizza|Pour|Contre
Répondre à un message trois heures après|C'est normal|C'est un affront
Dormir avec des chaussettes|Confortable|Impensable
Le chocolat au frigo|Évidemment|Jamais
Regarder un épisode sans l'autre|Pardonnable|Trahison
Appeler sans prévenir|Charmant|Agressif
Pain au chocolat ou chocolatine|Pain au chocolat|Chocolatine
Chanter fort en voiture|Obligatoire|Insupportable
Mettre le lait avant les céréales|Logique|Absurde
Offrir un cadeau utile|Très romantique|Aucun effort
Arriver en retard au premier rendez-vous|Excusable|Éliminatoire
Garder des messages d'un ex|Sans importance|Inacceptable
Faire la sieste après 18 h|Un plaisir|Une erreur
Le premier pas|C'est à l'homme|C'est à qui veut
Chats ou chiens|Les chats gagnent|Les chiens gagnent
Spoiler la fin d'un vieux film|Autorisé|Interdit
Les vocaux de cinq minutes|Géniaux|Une punition
Petit-déjeuner salé|Le meilleur|Contre nature
Les matins ou les soirs|Le matin|Le soir`.split("\n").map(x=>x.split("|"));

// grille 6 × 6 (blocs de 2 lignes sur 3 colonnes) à solution unique
const possible=(g,i,v)=>{const l=i/6|0,c=i%6;for(let k=0;k<6;k++)if(g[l*6+k]===v||g[k*6+c]===v)return false;
 const l0=l-l%2,c0=c-c%3;for(let a=0;a<2;a++)for(let b=0;b<3;b++)if(g[(l0+a)*6+c0+b]===v)return false;return true};
function solutions(g){const i=g.indexOf(0);if(i<0)return 1;let n=0;for(let v=1;v<=6&&n<2;v++)if(possible(g,i,v)){g[i]=v;n+=solutions(g);g[i]=0}return n}
function sudoku(){
 const lignes=mix([0,1,2]).flatMap(b=>mix([0,1]).map(l=>b*2+l)), cols=mix([0,1]).flatMap(b=>mix([0,1,2]).map(c=>b*3+c)), chiffres=mix([1,2,3,4,5,6]);
 const sol=lignes.flatMap(l=>cols.map(c=>chiffres[(3*(l%2)+(l/2|0)+c)%6])), grid=[...sol];let vides=0;
 for(const i of mix([...Array(36).keys()])){if(vides>=20)break;const v=grid[i];grid[i]=0;if(solutions([...grid])===1)vides++;else grid[i]=v}
 return{sol,grid,par:{}};
}

// petits chevaux : pos -1 = écurie, 0 à 27 = sur le tour, 28 = arrivé
const caseDe=(e,i,pos)=>(e.ids.indexOf(i)*14+pos)%28;
const bougeables=(e,i)=>[0,1].filter(k=>{const p=e.pions[i][k];if(p===28)return false;if(p<0)return e.de>=5&&!e.pions[i].includes(0);
 const n=Math.min(28,p+e.de);return n===28||e.pions[i][1-k]!==n});

const preparerAv=preparer, demarrerAv=demarrerType, actionAv=actionNouveaux, vueAv=vueNouveaux, brancherAv=brancherNouveaux;
preparer=function(e){
 preparerAv(e);
 if(e.type==="chrono")Object.assign(e,{num:1,total:5,temps:{},gagnant:undefined});
 if(e.type==="menu")Object.assign(e,{num:0,votes:{},menu:[],etapes:jamaisVus("menu",MENU,8)});
 if(e.type==="predictions"){Object.assign(e,{pile:jamaisVus("connais",CONNAIS,10),num:0,reponse:null,pari:null});e.ids.forEach(i=>e.scores[i]=100)}
 if(e.type==="tribunal")Object.assign(e,{pile:jamaisVus("tribunal",TRIBUNAL,5),num:0,avis:{},camp:0});
 if(e.type==="sudoku")Object.assign(e,sudoku());
 if(e.type==="chevaux")Object.assign(e,{pions:Object.fromEntries(e.ids.map(i=>[i,[-1,-1]])),tour:e.ids[Math.random()*2|0],de:null,info:""});
};
demarrerType=function(e){["chrono","menu","predictions","tribunal","sudoku","chevaux"].includes(e.type)?diffuser():demarrerAv(e)};

actionNouveaux=function(e,de,a){
 const autre=e.ids.find(i=>i!==de), tous=o=>e.ids.every(i=>o[i]!==undefined);
 if(e.type==="chrono"){
  if(a.t!==undefined&&a.num===e.num&&e.gagnant===undefined&&e.temps[de]===undefined&&a.t>0){
   e.temps[de]=Math.round(a.t);
   if(tous(e.temps)){const[x,y]=e.ids,ex=Math.abs(e.temps[x]-10000),ey=Math.abs(e.temps[y]-10000);e.gagnant=ex===ey?null:ex<ey?x:y;if(e.gagnant)e.scores[e.gagnant]++}
   diffuser();
  }
  if(a.suite&&e.gagnant!==undefined){if(e.num>=e.total)return terminer();e.num++;e.temps={};e.gagnant=undefined;diffuser()}
  return;
 }
 if(e.type==="menu"){
  const choisi=e.menu.length>e.num;
  if([0,1,2,3].includes(a.v)&&!choisi&&e.votes[de]===undefined){
   e.votes[de]=a.v;
   if(tous(e.votes)){const v=e.ids.map(i=>e.votes[i]),accord=v[0]===v[1];e.menu.push({v:accord?v[0]:mix(v)[0],accord})}
   diffuser();
  }
  if(a.suite&&choisi){e.num++;e.votes={};if(e.num>=e.etapes.length)return terminer();diffuser()}
  return;
 }
 if(e.type==="predictions"){
  const sujet=e.ids[e.num%2], devin=e.ids.find(i=>i!==sujet), revele=e.reponse!==null&&e.pari!==null;
  if(!revele){
   if(de===sujet&&e.reponse===null&&[0,1,2,3].includes(a.v))e.reponse=a.v;
   else if(de===devin&&e.pari===null&&[0,1,2,3].includes(a.v)&&[10,25,50].includes(a.mise))e.pari={v:a.v,mise:Math.min(a.mise,e.scores[devin])};
   else return;
   if(e.reponse!==null&&e.pari!==null)e.scores[devin]+=e.pari.v===e.reponse?e.pari.mise:-e.pari.mise;
   return diffuser();
  }
  if(a.suite){e.num++;e.reponse=e.pari=null;if(e.num>=e.pile.length)return terminer();diffuser()}
  return;
 }
 if(e.type==="tribunal"){
  if((a.avis===0||a.avis===1)&&e.avis[de]===undefined){e.avis[de]=a.avis;if(a.avis===1)e.scores[autre]++;diffuser()}
  if(a.suite&&tous(e.avis)){e.num++;e.avis={};e.camp=1-e.camp;if(e.num>=e.pile.length)return terminer();diffuser()}
  return;
 }
 if(e.type==="sudoku"){
  if(!Number.isInteger(a.c)||e.grid[a.c]!==0||![1,2,3,4,5,6].includes(a.n))return;
  if(e.sol[a.c]===a.n){e.grid[a.c]=a.n;e.par[a.c]=de;e.scores[de]++;if(!e.grid.includes(0))return terminer()}
  else e.scores[de]--;
  return diffuser();
 }
 if(e.type==="chevaux"){
  if(de!==e.tour)return;
  const nom=e.joueurs[de].pseudo, fini=()=>{if(e.de!==6)e.tour=autre;e.de=null};
  if(a.lancer&&e.de===null){
   e.de=1+(Math.random()*6|0);e.dernier=e.de;e.info=`${nom} a fait ${e.de}`;
   if(!bougeables(e,de).length){e.info+=" : aucun cheval ne peut bouger";fini()}
   return diffuser();
  }
  if(e.de!==null&&bougeables(e,de).includes(a.cheval)){
   const p=e.pions[de],avant=p[a.cheval],apres=avant<0?0:Math.min(28,avant+e.de);p[a.cheval]=apres;
   if(apres===28){e.info=`${nom} rentre un cheval 🏁`;e.scores[de]++}
   else{const c=caseDe(e,de,apres);e.pions[autre].forEach((q,k)=>{if(q>=0&&q<28&&caseDe(e,autre,q)===c){e.pions[autre][k]=-1;e.info=`${nom} renvoie un cheval à l'écurie 💥`}})}
   if(p.every(x=>x===28))return terminer();
   fini();return diffuser();
  }
  return;
 }
 actionAv(e,de,a);
};

vueNouveaux=function(e){
 const ligne=(i,texte)=>`<div class="row">${avatar(e.joueurs[i])}<b>${qui(i)}</b><span>${texte}</span></div>`;
 const bouton=(a,t,cl="",off=false)=>`<button class="${cl}" data-a='${JSON.stringify(a)}' ${off?"disabled":""}>${t}</button>`;
 const autre=e.ids.find(i=>i!==id), tous=o=>e.ids.every(i=>o[i]!==undefined);
 const attente=`<p class="small">En attente de ${qui(autre)}…</p>`;
 if(e.type==="chrono"){
  const fini=e.gagnant!==undefined, s=i=>(e.temps[i]/1000).toFixed(2).replace(".",",")+" s";
  return `<div class="card"><p class="small">Manche ${e.num}/${e.total}</p>
  ${fini?`<h2>${e.gagnant?qui(e.gagnant)+" est le plus proche !":"Égalité parfaite !"}</h2>${e.ids.map(i=>ligne(i,s(i))).join("")}${e.termine?"":bouton({suite:1},e.num<e.total?"Manche suivante":"Voir le résultat")}`
  :e.temps[id]!==undefined?`<h2>C'est noté 🤫</h2>${attente}`:`<h2>Vise 10 secondes pile</h2><button id="top" class="zone">Démarrer</button>`}</div>`;
 }
 if(e.type==="menu"){
  if(e.termine)return `<div class="card"><h2>🍣 Votre rendez-vous idéal</h2>${e.menu.map((m,k)=>`<div class="row"><b>${esc(e.etapes[k][0])}</b><span>${esc(e.etapes[k][1][m.v])} ${m.accord?"💞":"🎲"}</span></div>`).join("")}<p class="small">💞 choisi à deux · 🎲 tiré au sort. Plus qu'à le faire en vrai !</p></div>`;
  const[titre,options]=e.etapes[e.num], choisi=e.menu.length>e.num, mien=e.votes[id];
  return `<div class="card"><p class="small">Étape ${e.num+1}/${e.etapes.length}</p><h2>${esc(titre)}</h2>
  ${options.map((o,v)=>`<button class="choice ${mien===v?"sel":""} ${choisi&&e.menu[e.num].v===v?"good":""}" data-a='{"v":${v}}' ${mien!==undefined?"disabled":""}>${esc(o)}${choisi?`<br><small>${e.ids.filter(i=>e.votes[i]===v).map(qui).join(" et ")}</small>`:""}</button>`).join("")}
  ${choisi?`<h2>${e.menu[e.num].accord?"D'accord tous les deux 💞":"Le hasard a tranché 🎲"}</h2>${bouton({suite:1},"Suivant")}`:mien!==undefined?attente:""}</div>`;
 }
 if(e.type==="predictions"){
  if(e.termine)return "";
  const sujet=e.ids[e.num%2], moi=sujet===id, [q,...options]=e.pile[e.num], revele=e.reponse!==null&&e.pari!==null, fait=moi?e.reponse!==null:e.pari!==null;
  const mien=moi?e.reponse:e.pari?.v;
  return `<div class="card"><p class="small">Question ${e.num+1}/${e.pile.length}</p><h2>${moi?"Réponds sur toi en secret 🤫":"Parie sur la réponse de "+qui(sujet)}</h2><h2>« ${esc(q)} »</h2>
  ${!moi&&!fait?`<select id="mise">${[10,25,50].map(m=>`<option value="${m}" ${m===(jx.mise||10)?"selected":""}>Miser ${m} jetons</option>`).join("")}</select>`:""}
  ${options.map((o,v)=>`<button class="choice ${mien===v?"sel":""} ${revele&&v===e.reponse?"good":revele&&v===e.pari.v?"bad":""}" data-v="${v}" ${fait?"disabled":""}>${esc(o)}</button>`).join("")}
  ${revele?`<h2>${e.pari.v===e.reponse?"+":"−"}${e.pari.mise} jetons</h2>${bouton({suite:1},"Suivant")}`:fait?attente:""}</div>`;
 }
 if(e.type==="tribunal"){
  if(e.termine)return "";
  const[sujet,...camps]=e.pile[e.num], campDe=i=>camps[(e.ids.indexOf(i)+e.camp)%2], fait=e.avis[id]!==undefined;
  return `<div class="card"><p class="small">Affaire ${e.num+1}/${e.pile.length}</p><h2 class="theme">${esc(sujet)}</h2>${e.ids.map(i=>ligne(i,esc(campDe(i)))).join("")}
  <p class="small">Plaidez chacun votre camp au téléphone, puis votez.</p>
  ${tous(e.avis)?`<h2>${e.ids.filter(i=>e.avis[i]===1).map(i=>qui(i)+" a été convaincu").join(" · ")||"Chacun campe sur sa position"}</h2>${bouton({suite:1},"Suivant")}`:fait?attente:bouton({avis:1},"Tu m'as convaincu")+bouton({avis:0},"Je maintiens","alt")}</div>`;
 }
 if(e.type==="sudoku"){
  return `<div class="card"><div class="sudoku">${e.grid.map((v,i)=>`<button data-case="${i}" class="${e.par[i]?(e.par[i]===e.ids[0]?"j1":"j2"):v?"fixe":""} ${jx.case===i&&!v?"sel":""}" ${v||e.termine?"disabled":""}>${v||""}</button>`).join("")}</div>
  ${e.termine?"":`<p class="small">Touche une case vide, puis un chiffre.</p><div class="chiffres">${[1,2,3,4,5,6].map(n=>`<button data-n="${n}">${n}</button>`).join("")}</div>`}</div>`;
 }
 if(e.type==="chevaux"){
  const aMoi=e.tour===id&&!e.termine, possibles=aMoi&&e.de!==null?bougeables(e,id):[];
  // le tour est dessiné sur le bord d'un carré de 8 × 8
  const ou=c=>c<7?[1,c+1]:c<14?[c-6,8]:c<21?[8,22-c]:[29-c,1];
  const sur=c=>e.ids.flatMap((i,j)=>e.pions[i].map((p,k)=>p>=0&&p<28&&caseDe(e,i,p)===c?`<b class="c${j}">${k+1}</b>`:"")).join("");
  return `<div class="card"><h2>${e.termine?"Les deux chevaux sont rentrés 🏁":aMoi?"À toi de jouer":"Au tour de "+qui(e.tour)}</h2><p class="small">${esc(e.info)}</p>
  <div class="plateau">${[...Array(28).keys()].map(c=>{const[l,col]=ou(c);return `<div class="${c===0?"dep0":c===14?"dep1":""}" style="grid-area:${l}/${col}">${sur(c)}</div>`}).join("")}
  <div class="centre">${e.ids.map((i,j)=>`<p><b class="c${j}">●</b> ${qui(i)}<br><small>écurie ${e.pions[i].filter(p=>p<0).length} · arrivés ${e.pions[i].filter(p=>p===28).length}</small></p>`).join("")}<span class="de">${e.dernier?"⚀⚁⚂⚃⚄⚅"[e.dernier-1]:"🎲"}</span></div></div>
  ${aMoi&&e.de===null?bouton({lancer:1},"🎲 Lancer le dé"):""}
  ${possibles.map(k=>bouton({cheval:k},`Avancer le cheval ${k+1}${e.pions[id][k]<0?" (sortir)":` (encore ${28-e.pions[id][k]} cases)`}`)).join("")}</div>`;
 }
 return vueAv(e);
};
let top0={cle:"",t:0};
brancherNouveaux=function(e){
 brancherAv(e);
 const b=$("#top");
 if(e.type==="chrono"&&b){
  const cle=e.gid+":"+e.num;if(top0.cle!==cle)top0={cle,t:0};
  const lance=()=>{b.textContent="Stop !";b.classList.add("go")};if(top0.t)lance();
  b.onpointerdown=()=>{if(!top0.t){top0.t=Date.now();lance()}else{const t=Date.now()-top0.t;b.disabled=true;agir({num:e.num,t:Math.max(1,t)})}};
 }
 if(e.type==="predictions"){
  if($("#mise"))$("#mise").onchange=ev=>jx.mise=+ev.target.value;
  app.querySelectorAll("[data-v]").forEach(x=>x.onclick=()=>agir({v:+x.dataset.v,mise:+($("#mise")?.value||10)}));
 }
 if(e.type==="sudoku"){
  app.querySelectorAll("[data-case]").forEach(x=>x.onclick=()=>{jx.case=+x.dataset.case;jxAfficher(jx.etat)});
  app.querySelectorAll("[data-n]").forEach(x=>x.onclick=()=>{if(e.grid[jx.case]===0)agir({c:jx.case,n:+x.dataset.n})});
 }
};
