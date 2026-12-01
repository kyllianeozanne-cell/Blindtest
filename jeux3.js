// ---------- Duel de réflexes, code secret, deux vérités un mensonge, même cerveau ----------
Object.assign(NOMS,{reflexe:"⚡ Réflexes",code:"🔐 Code secret",mensonge:"🕵️ 2 vérités 1 mensonge",cerveau:"🔗 Même cerveau"});
Object.assign(REGLES,{reflexe:"Touche la zone dès qu'elle passe au vert. Trop tôt = manche perdue. 5 manches.",code:"Chacun cache un code de 4 chiffres différents. Le premier qui trouve celui de l'autre gagne.",mensonge:"Écris deux vérités et un mensonge sur toi. L'autre doit démasquer le mensonge.",cerveau:"Un thème, un mot chacun en secret. Le but : écrire le même."});
NOUVEAUX.push("reflexe","code","mensonge","cerveau");

const THEMES_CERVEAU=`Un fruit
Un animal de compagnie
Une couleur
Un pays où partir en vacances
Un plat réconfortant
Un dessin animé
Un rappeur français
Un truc à emporter à la plage
Une boisson d'été
Un métier d'enfant rêvé
Un sport
Une chose romantique
Un super-héros
Une saison
Un parfum de glace
Une ville française
Un objet dans une chambre
Une application du téléphone
Un fast-food
Une excuse pour ne pas sortir
Un cadeau d'anniversaire
Un instrument de musique
Une série à regarder à deux
Un mot doux
Un animal sauvage
Une garniture de pizza
Un moyen de transport
Une fête de l'année
Un dessert
Une chose qui fait peur`.split("\n");

// jeux préparés par l'ancien moteur, complétés ici
const preparerAvant=preparer, demarrerAvant=demarrerType, actionAvant=actionNouveaux, vueAvant=vueNouveaux, brancherAvant=brancherNouveaux;
preparer=function(e){
 preparerAvant(e);
 if(e.type==="reflexe")Object.assign(e,{num:0,total:5});
 if(e.type==="code")Object.assign(e,{codes:{},essais:[],tour:e.ids[Math.random()*2|0],gagne:null});
 if(e.type==="mensonge")Object.assign(e,{num:0,total:4,phrases:null,faux:null,choix:null});
 if(e.type==="cerveau")Object.assign(e,{pile:jamaisVus("cerveau",THEMES_CERVEAU,10),num:0,mots:{},accords:0});
};
demarrerType=function(e){if(e.type==="reflexe")mancheReflexe();else demarrerAvant(e)};
function mancheReflexe(){
 const e=jx.etat;e.num++;e.delai=2000+(Math.random()*3500|0);e.temps={};e.gagnant=undefined;
 clearTimeout(jx.minuteur);jx.minuteur=setTimeout(()=>{if(jx.etat===e&&jx.actif)finReflexe()},e.delai+8000);diffuser();
}
function finReflexe(){
 const e=jx.etat;if(e.gagnant!==undefined)return;clearTimeout(jx.minuteur);
 const valides=e.ids.filter(i=>e.temps[i]>0).sort((a,b)=>e.temps[a]-e.temps[b]);
 e.gagnant=valides.length&&(valides.length<2||e.temps[valides[0]]!==e.temps[valides[1]])?valides[0]:null;
 if(e.gagnant)e.scores[e.gagnant]++;diffuser();
}
const codeValide=c=>/^\d{4}$/.test(c)&&new Set(c).size===4;
const pluriel=s=>simple(String(s).replace(/^\s*(l['’]|(le|la|les|un|une|des)\s+)/i,"")).replace(/[SX]$/,"");
actionNouveaux=function(e,de,a){
 const autre=e.ids.find(i=>i!==de);
 if(e.type==="reflexe"){
  if(a.t!==undefined&&a.num===e.num&&e.gagnant===undefined&&e.temps[de]===undefined){e.temps[de]=Number(a.t)>0?Math.round(a.t):-1;if(e.ids.every(i=>e.temps[i]!==undefined))finReflexe();else diffuser()}
  if(a.suite&&e.gagnant!==undefined){if(e.num>=e.total)terminer();else mancheReflexe()}
  return;
 }
 if(e.type==="code"){
  const c=String(a.essai||"");if(!codeValide(c))return;
  if(!e.codes[de]){e.codes[de]=c;diffuser();return}
  if(!e.codes[autre]||de!==e.tour)return;
  const secret=e.codes[autre], places=[...c].filter((x,i)=>secret[i]===x).length, ailleurs=[...c].filter((x,i)=>secret.includes(x)&&secret[i]!==x).length;
  e.essais.push({de,c,places,ailleurs});
  if(places===4){e.gagne=de;e.scores[de]++;return terminer()}
  e.tour=autre;diffuser();return;
 }
 if(e.type==="mensonge"){
  const auteur=e.ids[e.num%2];
  if(a.phrases&&de===auteur&&!e.phrases){
   const p=a.phrases.map(x=>String(x).trim().slice(0,90));if(p.length!==3||p.some(x=>!x)||![0,1,2].includes(a.faux))return;
   const ordre=mix([0,1,2]);e.phrases=ordre.map(i=>p[i]);e.faux=ordre.indexOf(a.faux);diffuser();
  }
  if([0,1,2].includes(a.v)&&e.phrases&&de!==auteur&&e.choix===null){e.choix=a.v;e.scores[a.v===e.faux?de:auteur]+=10;diffuser()}
  if(a.suite&&e.choix!==null){e.num++;e.phrases=e.faux=e.choix=null;if(e.num>=e.total)terminer();else diffuser()}
  return;
 }
 if(e.type==="cerveau"){
  const revele=()=>e.ids.every(i=>e.mots[i]!==undefined);
  if(a.essai!==undefined&&!revele()&&e.mots[de]===undefined&&String(a.essai).trim()){
   e.mots[de]=String(a.essai).trim().slice(0,30);
   if(revele()&&pluriel(e.mots[e.ids[0]])===pluriel(e.mots[e.ids[1]])){e.accords++;e.ids.forEach(i=>e.scores[i]++)}
   diffuser();
  }
  if(a.suite&&revele()){e.num++;e.mots={};if(e.num>=e.pile.length)terminer();else diffuser()}
  return;
 }
 actionAvant(e,de,a);
};
vueNouveaux=function(e){
 const ligne=(i,texte)=>`<div class="row">${avatar(e.joueurs[i])}<b>${qui(i)}</b><span>${texte}</span></div>`;
 const suite=(t="Suivant")=>`<button data-a='{"suite":1}'>${t}</button>`;
 const autre=e.ids.find(i=>i!==id);
 if(e.type==="reflexe"){
  const fini=e.gagnant!==undefined, temps=i=>e.temps[i]===undefined?"pas de réponse":e.temps[i]<0?"trop tôt !":e.temps[i]+" ms";
  return `<div class="card"><p class="small">Manche ${e.num}/${e.total}</p>
  ${fini?`<h2>${e.gagnant?qui(e.gagnant)+" est le plus rapide !":"Personne ne marque"}</h2>${e.ids.map(i=>ligne(i,temps(i))).join("")}${e.termine?"":suite(e.num<e.total?"Manche suivante":"Voir le résultat")}`
  :`<button id="zone" class="zone">Attends le vert…</button>`}</div>`;
 }
 if(e.type==="code"){
  const historique=i=>e.essais.filter(x=>x.de===i).map(x=>`<div class="essai"><b>${x.c}</b><span class="ok">${x.places} bien placé${x.places>1?"s":""}</span><span class="presque">${x.ailleurs} mal placé${x.ailleurs>1?"s":""}</span></div>`).join("")||`<p class="small">Aucun essai</p>`;
  const champ=t=>`<input type="text" id="saisie" inputmode="numeric" maxlength="4" autocomplete="off" placeholder="4 chiffres différents"><button id="envoi">${t}</button><p class="small" id="retour"></p>`;
  if(!e.codes[id])return `<div class="card"><h2>Choisis ton code secret</h2>${champ("Cacher mon code")}</div>`;
  return `<div class="card"><p class="small">Ton code : <b>${e.codes[id]}</b></p>
  <h2>${e.termine?`${qui(e.gagne)} a trouvé le code ! Celui de ${qui(autre)} : ${e.codes[autre]||"?"}`:!e.codes[autre]?`${qui(autre)} choisit son code…`:e.tour===id?"À toi de deviner":"Au tour de "+qui(e.tour)}</h2>
  ${!e.termine&&e.codes[autre]&&e.tour===id?champ("Tester"):""}</div>
  <div class="card"><h2>Tes essais</h2>${historique(id)}<h2>Les essais de ${qui(autre)}</h2>${historique(autre)}</div>`;
 }
 if(e.type==="mensonge"){
  if(e.termine)return "";
  const auteur=e.ids[e.num%2], moi=auteur===id, tete=`<p class="small">Tour ${e.num+1}/${e.total}</p>`;
  if(!e.phrases)return `<div class="card">${tete}${moi?`<h2>Deux vérités et un mensonge sur toi</h2>
   ${[0,1,2].map(i=>`<input type="text" class="phrase" maxlength="90" placeholder="${i<2?"Une vérité":"Le mensonge"}">`).join("")}<p class="small">Le 3e champ est le mensonge. L'ordre sera mélangé.</p><button id="publier">Envoyer à ${qui(autre)}</button>`
   :`<h2>${qui(auteur)} écrit ses phrases…</h2>`}</div>`;
  const vu=e.choix!==null;
  return `<div class="card">${tete}<h2>${moi?`${qui(autre)} cherche ton mensonge`:"Quelle phrase est fausse ?"}</h2>
  ${e.phrases.map((p,v)=>`<button class="choice ${vu&&v===e.faux?"good":vu&&v===e.choix?"bad":""}" data-a='{"v":${v}}' ${moi||vu?"disabled":""}>${esc(p)}</button>`).join("")}
  ${vu?`<h2>${e.choix===e.faux?"Mensonge démasqué !":qui(auteur)+" a bien menti !"}</h2>${suite()}`:""}</div>`;
 }
 if(e.type==="cerveau"){
  if(e.termine)return `<div class="card"><h2>🔗 ${e.accords} sur ${e.pile.length} en commun</h2><p class="small">${e.accords>=6?"Vous pensez vraiment pareil !":e.accords>=3?"La connexion se fait.":"Deux cerveaux bien différents."}</p></div>`;
  const revele=e.ids.every(i=>e.mots[i]!==undefined), pareil=revele&&pluriel(e.mots[e.ids[0]])===pluriel(e.mots[e.ids[1]]);
  return `<div class="card"><p class="small">Thème ${e.num+1}/${e.pile.length} · ${e.accords} en commun</p><h2 class="theme">${esc(e.pile[e.num])}</h2>
  ${revele?e.ids.map(i=>ligne(i,esc(e.mots[i]))).join("")+`<h2>${pareil?"Même cerveau ! 🎉":"Pas cette fois"}</h2>${suite()}`
  :e.mots[id]===undefined?`<input type="text" id="saisie" autocomplete="off" placeholder="Ton mot, en secret"><button id="envoi">Valider</button>`:`<p class="small">En attente de ${qui(autre)}…</p>`}</div>`;
 }
 return vueAvant(e);
};
let reflexe={cle:"",vert:0,timer:null}, brouillon={cle:"",t:[]};
brancherNouveaux=function(e){
 brancherAvant(e);
 if(e.type==="code"&&$("#envoi")){
  const envoyer=()=>{const v=$("#saisie").value.trim();if(!codeValide(v)){$("#retour").textContent="Il faut 4 chiffres différents.";return}$("#saisie").value="";agir({essai:v})};
  $("#envoi").onclick=envoyer;$("#saisie").onkeydown=ev=>{if(ev.key==="Enter")envoyer()};
 }
 if(e.type==="mensonge"&&$("#publier")){
  const cle=e.gid+e.num, champs=[...app.querySelectorAll(".phrase")];if(brouillon.cle!==cle)brouillon={cle,t:[]};
  champs.forEach((c,i)=>{c.value=brouillon.t[i]||"";c.oninput=()=>brouillon.t[i]=c.value});
  $("#publier").onclick=()=>{const p=champs.map(c=>c.value.trim());if(p.some(x=>!x))return alert("Remplis les trois phrases.");agir({phrases:p,faux:2})};
 }
 const z=$("#zone");
 if(e.type==="reflexe"&&z){
  // chaque téléphone chronomètre lui-même, le réseau ne fausse pas la mesure
  const cle=e.gid+":"+e.num;
  if(reflexe.cle!==cle){clearTimeout(reflexe.timer);reflexe={cle,vert:Date.now()+e.delai,envoye:false}}
  const verdir=()=>{const b=$("#zone");if(b&&reflexe.cle===cle&&!reflexe.envoye){b.classList.add("go");b.textContent="TOUCHE !"}};
  clearTimeout(reflexe.timer);reflexe.timer=setTimeout(verdir,Math.max(0,reflexe.vert-Date.now()));
  const attente=()=>{z.disabled=true;z.textContent="Réponse envoyée, on attend…"};
  if(reflexe.envoye||e.temps[id]!==undefined)return attente();
  z.onpointerdown=()=>{if(reflexe.envoye)return;reflexe.envoye=true;const t=Date.now()-reflexe.vert;clearTimeout(reflexe.timer);z.classList.remove("go");attente();agir({num:e.num,t:t>0?Math.max(1,t):-1})};
 }
};
