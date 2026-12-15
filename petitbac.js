// ---------- Petit Bac (réutilise le salon, le profil et la connexion du blind test) ----------
const RUBRIQUES={
"📚 Les classiques":["Prénom de fille","Prénom de garçon","Animal","Pays","Ville","Fruit ou légume","Métier","Objet"],
"🎬 Culture":["Célébrité","Chanteur ou rappeur","Film ou série","Dessin animé","Chanson","Marque","Sport"],
"🏠 Quotidien":["Plat ou dessert","Boisson","Vêtement","Partie du corps","Couleur","Moyen de transport","Chose dans une chambre"],
"💘 Pour le fun":["Surnom d'amour","Idée de rendez-vous","Cadeau","Qualité","Défaut","Excuse pour un retard"]};
// réponses libres : le dictionnaire ne les refuse pas, c'est l'adversaire qui juge
const LIBRES=["Surnom d'amour","Idée de rendez-vous","Excuse pour un retard","Chose dans une chambre","Chanson","Film ou série","Cadeau"];
const LETTRES="ABCDEFGHIJLMNOPRSTV";
let jeu="blind";
const pb={actif:false,vue:"salon",conf:{cats:["Prénom de fille","Animal","Pays","Fruit ou légume","Métier"],perso:[],manches:3,bonus:0},
 m:null,totaux:{},utilisees:[],reponses:{},res:null,timer:null,limite:null};

// Durée selon le nombre de catégories : 5 → 45 s, 15 → 60 s
const duree=(n,bonus)=>Math.round(n<=5?Math.max(30,n*9):45+(n-5)*1.5)+bonus;
const pbEnvoi=(type,data)=>canal.send({type:"broadcast",event:"pb",payload:{type,data,de:id}});
const nomDe=(i,j)=>(j||joueurs)[i]?.pseudo||"Parti";

function pbRecu({type,data,de}){
 if(hote){
  if(type==="cat")changerCat(data);
  if(type==="rep")recevoirRep(de,data);
  if(type==="juge")juger(de,data);
  return;
 }
 if(type==="jeu"){jeu=data.jeu;pb.conf=data.conf;if(jeu!=="blind"&&!manche)fin=null;if(jeu!=="bac")pb.actif=false;if(!pb.actif&&!jx.actif&&!manche&&!fin)ecranSalon()}
 if(type==="manche")pbJouer(data);
 if(type==="attente")pbAttente();
 if(type==="res")pbResultats(data);
 if(type==="fin")pbFin(data);
 if(type==="salon"){pb.actif=false;pb.m=null;fin=null;vueClassement=false;ecranSalon()}
}
const diffuserConf=()=>{pbEnvoi("jeu",{jeu,conf:pb.conf})};
// quelqu'un arrive ou revient : l'hôte lui renvoie l'écran en cours
function pbArrivee(){
 if(!hote)return;
 diffuserConf();pbEnvoi("historiquePB",null);
 if(!pb.actif)return;
 if(pb.vue==="jeu")pbEnvoi("manche",pb.m);
 if(pb.vue==="res")pbEnvoi("res",pb.res);
}

// ---------- Salon ----------
function changerCat({cat,ajout}){
 cat=String(cat||"").trim().slice(0,30);if(!cat||pb.actif)return;
 const c=pb.conf, connu=Object.values(RUBRIQUES).flat().concat(c.perso).find(x=>norm(x)===norm(cat));
 if(!connu){if(c.perso.length>=12)return;c.perso.push(cat)}
 const nom=connu||cat, i=c.cats.indexOf(nom);
 if(i>=0){if(!ajout)c.cats.splice(i,1)}else if(c.cats.length<15)c.cats.push(nom);
 diffuserConf();ecranSalon();
}
const demanderCat=d=>hote?changerCat(d):pbEnvoi("cat",d);

// choix du jeu, rangé par envie
const FAMILLES={"Musique et culture":["blind","quiz","emojis"],"Les mots":["bac","mots","pendu","motlong","interdit","cerveau"],
"En duel":["reflexe","code","puissance","morpion","bataille","dessin","chrono","sudoku","chevaux","uno"],"Entre vous":["prefere","jamais","connais","mensonge","menu","predictions","tribunal","limite"]};
function onglets(){
 const noms={blind:"🎧 Blind test",bac:"✏️ Petit Bac",...NOMS};
 const t=document.createElement("div");t.className="menu";
 t.innerHTML=Object.entries(FAMILLES).map(([f,l])=>`<h2>${f}</h2><div class="tuiles">${l.map(k=>{const i=noms[k].indexOf(" ");
  return `<button data-jeu="${k}" class="${jeu===k?"on":""}" aria-pressed="${jeu===k}" ${hote?"":"disabled"}><span>${noms[k].slice(0,i)}</span>${noms[k].slice(i+1)}</button>`}).join("")}</div>`).join("");
 app.appendChild(t);
 t.querySelectorAll("button").forEach(b=>b.onclick=()=>{jeu=b.dataset.jeu;diffuserConf();ecranSalon();window.scrollTo({top:0,behavior:"smooth"})});
}
function salonBac(){
 const saisie=$("#perso")?.value||"", c=pb.conf;
 const puce=x=>`<button class="puce ${c.cats.includes(x)?"on":""}" data-cat="${esc(x)}">${esc(x)}</button>`;
 app.innerHTML=`${duo()}
 <div class="card"><h2>Choisissez les catégories (${c.cats.length}/15)</h2>
 ${Object.entries(RUBRIQUES).map(([r,l])=>`<p class="small">${r}</p><div class="puces">${l.map(puce).join("")}</div>`).join("")}
 ${c.perso.length?`<p class="small">✨ Vos idées</p><div class="puces">${c.perso.map(puce).join("")}</div>`:""}
 <br><input type="text" id="perso" maxlength="30" placeholder="Propose ta catégorie…" value="${esc(saisie)}"><button class="alt" id="ajout">➕ Ajouter</button></div>
 <div class="card"><p class="small">⏱️ ${duree(c.cats.length,c.bonus)} secondes par manche</p>
 ${hote?`<br><select id="bonus">${[[0,"Chrono rapide"],[30,"Chrono normal (+30 s)"],[75,"Chrono tranquille (+75 s)"]].map(([v,n])=>`<option value="${v}" ${v===c.bonus?"selected":""}>${n}</option>`).join("")}</select>
 <select id="nb">${[1,3,5,7,10,15,20].map(v=>`<option value="${v}" ${v===c.manches?"selected":""}>${v} manche${v>1?"s":""}</option>`).join("")}</select>
 <button id="go-bac">🎲 Tirer la lettre</button>`:`<p class="small">Propose des catégories, l'hôte lance la partie 👑</p>`}</div>
 <button class="alt" id="cl">🏆 Classement Petit Bac</button>`;
 app.querySelectorAll("[data-cat]").forEach(b=>b.onclick=()=>demanderCat({cat:b.dataset.cat}));
 $("#ajout").onclick=()=>{const v=$("#perso").value;$("#perso").value="";demanderCat({cat:v,ajout:true})};
 $("#cl").onclick=()=>pbClassement(ecranSalon);
 if(!hote)return;
 $("#inv").onclick=inviter;
 $("#bonus").onchange=e=>{c.bonus=+e.target.value;diffuserConf();ecranSalon()};
 $("#nb").onchange=e=>{c.manches=+e.target.value;diffuserConf()};
 $("#go-bac").onclick=()=>{if(!c.cats.length)return alert("Choisis au moins une catégorie.");pb.totaux={};pb.utilisees=[];pb.num=0;pbSuivante()};
}

// ---------- Manche ----------
function pbSuivante(){
 let dispo=[...LETTRES].filter(l=>!pb.utilisees.includes(l));if(!dispo.length){pb.utilisees=[];dispo=[...LETTRES]}
 const lettre=dispo[Math.random()*dispo.length|0];pb.utilisees.push(lettre);
 const m={gid:Date.now().toString(36)+salon,num:++pb.num,total:pb.conf.manches,lettre,cats:[...pb.conf.cats],duree:duree(pb.conf.cats.length,pb.conf.bonus)};
 pb.reponses={};pbEnvoi("manche",m);pbJouer(m);
}
function pbJouer(m){
 if(pb.actif&&pb.vue!=="res"&&pb.m&&pb.m.gid===m.gid)return;
 jx.actif=false;pb.actif=true;pb.vue="jeu";pb.m=m;jeu="bac";vueClassement=false;clearInterval(pb.timer);clearTimeout(pb.limite);
 app.innerHTML=`<p class="small">Manche ${m.num}/${m.total}</p><div class="lettre" id="lettre">?</div><div class="bar"><i id="b"></i></div><h2 id="t">La lettre arrive…</h2>
 <div class="card">${m.cats.map((c,i)=>`<label class="champ">${esc(c)}<input type="text" data-i="${i}" maxlength="40" disabled autocomplete="off" autocorrect="off" spellcheck="false"></label>`).join("")}
 <button id="stop" disabled>✋ J'ai fini</button></div>`;
 const champs=[...app.querySelectorAll("[data-i]")];let envoye=false;
 const valider=()=>{if(envoye)return;envoye=true;clearInterval(pb.timer);
  const r={gid:m.gid,mots:champs.map(x=>x.value.trim().slice(0,40)),t:Date.now()};
  champs.forEach(x=>x.disabled=true);$("#stop").disabled=true;$("#t").textContent="Réponses envoyées ✅ On attend…";
  if(hote)recevoirRep(id,r);else pbEnvoi("rep",r)};
 // petit tirage animé avant de commencer
 let k=0;const anim=setInterval(()=>{if(pb.m!==m||!$("#lettre"))return clearInterval(anim);
  if(++k<15){$("#lettre").textContent=LETTRES[Math.random()*LETTRES.length|0];return}
  clearInterval(anim);$("#lettre").textContent=m.lettre;champs.forEach(x=>x.disabled=false);$("#stop").disabled=false;
  const debut=Date.now();
  pb.timer=setInterval(()=>{const reste=Math.max(0,m.duree-(Date.now()-debut)/1000);
   if($("#t"))$("#t").textContent=`⏱️ ${Math.ceil(reste)} s`;if($("#b"))$("#b").style.width=reste/m.duree*100+"%";
   if(!reste)valider()},200)},100);
 $("#stop").onclick=valider;
 // l'hôte corrige même si un téléphone ne répond pas
 if(hote)pb.limite=setTimeout(()=>{if(pb.m===m&&pb.vue==="jeu")corriger()},(m.duree+10)*1000);
}
function recevoirRep(de,r){
 if(!pb.m||r.gid!==pb.m.gid||pb.vue!=="jeu"||pb.reponses[de])return;
 pb.reponses[de]=r;
 const ids=Object.keys(joueurs);if(ids.length&&ids.every(i=>pb.reponses[i]))corriger();
}
function pbAttente(){clearInterval(pb.timer);app.innerHTML=`<div class="card"><h2>🔎 Vérification des mots…</h2></div>`}

// ---------- Vérification des mots (Wiktionnaire et Wikipédia) ----------
async function wiki(site,params){
 const ctl=new AbortController(), t=setTimeout(()=>ctl.abort(),6000);
 try{const r=await fetch(`https://fr.${site}.org/w/api.php?format=json&origin=*&${new URLSearchParams(params)}`,{signal:ctl.signal});return await r.json()}
 catch{return null}finally{clearTimeout(t)}
}
function distance(a,b){
 let l=[...Array(b.length+1).keys()];
 for(let i=1;i<=a.length;i++){const n=[i];for(let j=1;j<=b.length;j++)n[j]=Math.min(n[j-1]+1,l[j]+1,l[j-1]+(a[i-1]===b[j-1]?0:1));l=n}
 return l[b.length];
}
const maj=s=>s.charAt(0).toUpperCase()+s.slice(1);
const accents=s=>s.normalize("NFD")!==s;
async function verifier(mot){
 const bas=mot.toLowerCase(), titres=[...new Set([mot,bas,maj(bas),bas.replace(/(^|[\s-])\p{L}/gu,x=>x.toUpperCase())])].join("|").replace(/[#<>\[\]{}]/g,"");
 const existe=d=>Object.values(d?.query?.pages||{}).some(p=>!("missing"in p)&&!("invalid"in p));
 const [dico,ency,proches,proches2]=await Promise.all([
  wiki("wiktionary",{action:"query",titles:titres}),wiki("wikipedia",{action:"query",titles:titres,redirects:1}),
  wiki("wiktionary",{action:"opensearch",search:mot,limit:10,profile:"fuzzy"}),wiki("wikipedia",{action:"opensearch",search:mot,limit:6,profile:"fuzzy"})]);
 if(!dico&&!ency)return{etat:"inconnu_reseau"};
 const sugg=[...(proches?.[1]||[]),...(proches2?.[1]||[])].map(x=>x.replace(/\s*\(.*\)$/,""));
 const accentue=!accents(mot)&&sugg.find(x=>accents(x)&&norm(x)===norm(mot));
 if(existe(dico)||existe(ency))return{etat:"ok",sugg:accentue||""};
 const n=norm(mot), meme=sugg.find(x=>norm(x)===n);
 if(meme)return{etat:"ok",sugg:meme.toLowerCase()===bas?"":meme};
 const presque=sugg.map(x=>[distance(n,norm(x)),x]).sort((a,b)=>a[0]-b[0])[0];
 if(presque&&presque[0]<=(n.length>=7?2:n.length>=4?1:0))return{etat:"faute",sugg:presque[1]};
 return{etat:"inconnu",sugg:""};
}
const sansArticle=s=>s.replace(/^\s*(l['’]|(le|la|les|un|une|des)\s+)/i,"");
const bonneLettre=(mot,l)=>[mot,sansArticle(mot)].some(x=>norm(x).startsWith(l.toLowerCase()));

async function corriger(){
 if(pb.vue!=="jeu")return;pb.vue="corr";clearTimeout(pb.limite);
 pbEnvoi("attente");pbAttente();
 const m=pb.m, gens={...joueurs}, cases={};
 await Promise.all(Object.keys(gens).flatMap(i=>{cases[i]=[];return m.cats.map(async(cat,k)=>{
  const mot=String(pb.reponses[i]?.mots?.[k]||"").trim().slice(0,40);
  let c={mot,ok:false,note:""};cases[i][k]=c;
  if(!mot){c.note="Pas de réponse";return}
  if(!bonneLettre(mot,m.lettre)){c.note=`Ne commence pas par ${m.lettre}`;return}
  if(norm(mot).length<2){c.note="Trop court";return}
  const v=await verifier(mot), libre=LIBRES.includes(cat)||pb.conf.perso.includes(cat);
  c.ok=v.etat!=="inconnu"||libre;
  c.note=v.etat==="ok"?(v.sugg?`Bien joué ! Orthographe conseillée : ${v.sugg}`:"Mot reconnu"):
   v.etat==="faute"?`✏️ Petite faute ? Tu voulais dire « ${v.sugg} »`:
   v.etat==="inconnu_reseau"?"Non vérifié (pas de réseau)":
   libre?"🤔 Réponse libre : à vous de juger":"❓ Mot introuvable";
 })}));
 const premier=Object.entries(pb.reponses).sort((a,b)=>a[1].t-b[1].t)[0]?.[0];
 pb.res={gid:m.gid,num:m.num,total:m.total,lettre:m.lettre,cats:m.cats,cases,joueurs:gens,premier,avant:{...pb.totaux}};
 pb.vue="res";calculer();pbEnvoi("res",pb.res);pbResultats(pb.res);
}
// 10 points pour une réponse unique, 5 si les deux ont la même
function calculer(){
 const r=pb.res, ids=Object.keys(r.cases);r.gains={};
 ids.forEach(i=>r.gains[i]=0);
 r.cats.forEach((_,k)=>ids.forEach(i=>{const c=r.cases[i][k];
  c.pts=!c.ok?0:ids.some(j=>j!==i&&r.cases[j][k].ok&&norm(sansArticle(r.cases[j][k].mot))===norm(sansArticle(c.mot)))?5:10;
  r.gains[i]+=c.pts}));
 r.totaux={};ids.forEach(i=>r.totaux[i]=(r.avant[i]||0)+r.gains[i]);
}
function juger(de,{i,k}){
 const r=pb.res;if(pb.vue!=="res"||!r?.cases[i]?.[k])return;
 if(de===i&&Object.keys(r.cases).length>1&&!solo)return; // on ne valide pas ses propres mots
 const c=r.cases[i][k];if(!c.mot||!bonneLettre(c.mot,r.lettre))return;
 c.ok=!c.ok;calculer();pbEnvoi("res",r);pbResultats(r);
}
function remarque(r,i){
 const l=r.cases[i], n=l.filter(c=>c.ok).length, fautes=l.filter(c=>c.note.startsWith("✏️")).length;
 const t=[n===l.length?"💯 Grille parfaite !":n===0?"🙈 Page blanche… revanche obligatoire":n>=l.length*.7?"🔥 Très solide":"💪 Ça peut remonter"];
 if(i===r.premier&&n)t.push("⚡ A fini en premier");
 if(l.filter(c=>c.pts===10).length>=3)t.push("✨ Des idées originales");
 if(l.some(c=>c.pts===5))t.push("🤝 Vous pensez pareil");
 if(fautes)t.push(`📝 ${fautes} faute${fautes>1?"s":""} à surveiller`);
 return t.join(" · ");
}
function pbResultats(r){
 const defil=pb.vue==="res"&&pb.res?.gid===r.gid?window.scrollY:0;
 pb.actif=true;pb.vue="res";pb.res=r;jeu="bac";vueClassement=false;clearInterval(pb.timer);
 const ids=Object.keys(r.cases), seul=ids.length<2;
 app.innerHTML=`<h2>Lettre ${esc(r.lettre)} · manche ${r.num}/${r.total}</h2>
 <p class="small">Touche ✅ / ❌ sur les mots de l'autre pour valider ou refuser.</p><br>
 ${r.cats.map((cat,k)=>`<div class="card"><h2>${esc(cat)}</h2>${ids.map(i=>{const c=r.cases[i][k];
  return `<div class="row"><div style="flex:1"><small>${esc(nomDe(i,r.joueurs))}</small><br><b>${esc(c.mot||"—")}</b><br><small>${esc(c.note)}</small>${c.ok?"":(e=>e?`<br><small class="idee">💡 Exemple : ${esc(e)}</small>`:"")(exemple(cat,r.lettre,ids.map(j=>r.cases[j][k].mot),r.gid))}</div><span>${c.pts} pts</span>
  <button class="juge" data-i="${esc(i)}" data-k="${k}" ${i===id&&!seul&&!solo?"disabled":""}>${c.ok?"✅":"❌"}</button></div>`}).join("")}</div>`).join("")}
 <div class="card">${classement(r.totaux,r.joueurs).map(i=>`<div class="row">${avatar(r.joueurs[i]||{})}<b>${esc(nomDe(i,r.joueurs))}</b>+${r.gains[i]||0} → ${r.totaux[i]||0} pts</div><p class="small">${esc(remarque(r,i))}</p>`).join("")}
 ${hote?`<button id="suite">${r.num<r.total?"Lettre suivante ➡️":"Voir le gagnant 🏆"}</button>`:`<p class="small">L'hôte passe à la suite 👑</p>`}</div>`;
 window.scrollTo(0,defil);
 app.querySelectorAll(".juge").forEach(b=>b.onclick=()=>{const d={i:b.dataset.i,k:+b.dataset.k};hote?juger(id,d):pbEnvoi("juge",d)});
 if(hote)$("#suite").onclick=()=>{pb.totaux={...r.totaux};
  if(r.num<r.total)return pbSuivante();
  const f={gid:r.gid,n:r.total,scores:r.totaux,joueurs:r.joueurs};pbEnvoi("fin",f);pbFin(f)};
}

// ---------- Fin et classement (séparé du blind test) ----------
function pbFusion(liste){
 if(!Array.isArray(liste))return;
 const h=new Map(load("pb_hist",[]).map(g=>[g.gid,g]));
 liste.forEach(g=>{if(g&&g.gid&&Array.isArray(g.p))h.set(g.gid,g)});
 save("pb_hist",[...h.values()].slice(-200));
}
function pbFin(f){
 pb.actif=true;pb.vue="fin";vueClassement=false;
 const o=classement(f.scores,f.joueurs), top=f.scores[o[0]]||0;
 if(o.length>1)pbFusion([{gid:f.gid,n:f.n,p:o.map(i=>({k:nomDe(i,f.joueurs),e:f.joueurs[i]?.emoji,s:f.scores[i]||0}))}]);
 const g=o.filter(i=>(f.scores[i]||0)===top).map(i=>esc(nomDe(i,f.joueurs)));
 app.innerHTML=`<div class="card"><h2>🏆 ${g.length>1?"Égalité : "+g.join(" et "):g[0]+" gagne !"}</h2>
 ${o.map((i,k)=>`<div class="row">${["🥇","🥈","🥉"][k]||k+1}${avatar(f.joueurs[i]||{})}<b>${esc(nomDe(i,f.joueurs))}</b>${f.scores[i]||0} pts</div>`).join("")}
 ${hote?`<button id="re">🔁 Revanche</button>`:`<p class="small">L'hôte peut lancer une revanche.</p>`}</div><button class="alt" id="cl">🏆 Classement Petit Bac</button>`;
 $("#cl").onclick=()=>pbClassement(()=>pbFin(f));
 if(hote)$("#re").onclick=()=>{pb.actif=false;pb.m=null;pbEnvoi("salon");ecranSalon()};
}
function pbClassement(retour){
 vueClassement=true;
 const h=load("pb_hist",[]), t={};
 h.forEach(g=>{const top=Math.max(...g.p.map(j=>j.s)), seul=g.p.filter(j=>j.s===top).length===1;
  g.p.forEach(j=>{const c=t[norm(j.k)||j.k]??={k:j.k,e:j.e,v:0,j:0,r:0};c.j++;c.r=Math.max(c.r,j.s);if(seul&&j.s===top)c.v++})});
 const quandPB=g=>new Date(parseInt(g.gid.slice(0,8),36));
 app.innerHTML=`<div class="card"><h2>🏆 Classement Petit Bac</h2>${Object.values(t).sort((a,b)=>b.v-a.v||b.r-a.r).map((c,i)=>`<div class="row">${["🥇","🥈","🥉"][i]||i+1}<span class="av">${esc(c.e||"✏️")}</span><b>${esc(c.k)}<br><small>record ${Number(c.r)||0} pts</small></b><span>${c.v} victoire${c.v>1?"s":""}<br><small>${c.j} partie${c.j>1?"s":""}</small></span></div>`).join("")||`<p class="small">Jouez une partie à deux pour remplir le classement.</p>`}</div>
 ${h.length?`<div class="card"><h2>📜 Historique</h2>${h.slice().sort((a,b)=>quandPB(b)-quandPB(a)).slice(0,30).map(g=>`<p class="small">${quandPB(g).toLocaleDateString("fr-FR",{day:"numeric",month:"long"})} · ${Number(g.n)||0} manche(s)</p>${g.p.map(j=>`<div class="row"><span>${esc(j.e||"✏️")}</span><b>${esc(j.k)}</b>${Number(j.s)||0} pts</div>`).join("")}`).join("")}</div>`:""}
 <button id="ret">⬅️ Retour</button>`;
 $("#ret").onclick=()=>{vueClassement=false;retour()};
}
