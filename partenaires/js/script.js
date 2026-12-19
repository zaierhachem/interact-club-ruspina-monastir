// ===== CONFIG : informations officielles uniquement =====
const CONFIG={whatsapp:"21654518495"}; // numéro WhatsApp du projet : +216 54518495
const $=s=>document.querySelector(s),$$=s=>document.querySelectorAll(s);
document.documentElement.classList.add("js");
const rm=matchMedia("(prefers-reduced-motion:reduce)").matches;
const LOGO="assets/logos/interact-club-ruspina-white.png";
const F='<span class="face fr"><span class="top"><span class="wm">Ruspina<b>Privilege</b></span><img class="lgo" data-asset="club-logo" alt="" src="'+LOGO+'"></span><span><small>Membre · exemple</small><span class="nm">PRÉNOM NOM</span><small>Valable 20XX</small></span></span>';
const B='<span class="face bk"><span class="st"></span><p>Carte personnelle et non cessible. Valable du 1er janvier au 31 décembre de l’année indiquée.</p><small>Texte indicatif</small></span>';
$$("[data-card]").forEach(e=>{e.innerHTML=e.dataset.card==="front"?F:B;e.style.display="contents"});
$$(".c3 [data-card=back]").forEach(e=>{const p=e.parentElement;if(p.getAttribute("role")==="img"){p.querySelector(".face").style.transform="none"}});
$$(".phone .c3").forEach(e=>e.style.pointerEvents="none");
$("#flogo").src=LOGO;
// menu
const mb=$(".mb"),mn=$("#menu");mb.onclick=()=>mb.setAttribute("aria-expanded",mn.classList.toggle("open"));
mn.addEventListener("click",e=>{if(e.target.tagName==="A"){mn.classList.remove("open");mb.setAttribute("aria-expanded","false")}});
// reveal
const io="IntersectionObserver"in window?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.08}):null;
$$(".rv").forEach(el=>io?io.observe(el):el.classList.add("in"));
// carte : retournement + inclinaison
const c=$("#hc");
c.onclick=()=>{const f=c.classList.toggle("flip");c.setAttribute("aria-pressed",f);c.style.transform=""};
if(!rm&&matchMedia("(hover:hover)").matches){c.addEventListener("pointermove",e=>{if(c.classList.contains("flip"))return;const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform="rotateY("+x*14+"deg) rotateX("+-y*14+"deg)"});c.addEventListener("pointerleave",()=>{if(!c.classList.contains("flip"))c.style.transform=""})}
// niveaux de partenariat : propositions, confirmées dans l’accord écrit
const PK=[
{p:10,n:"Essentiel",h:"Une première présence au sein de Ruspina Privilege.",t:"Petits commerces, cafés et entreprises qui veulent rejoindre le réseau simplement.",c:"Un avantage de 10% sur une sélection de produits ou de services définie avec le club.",inc:"",add:["Une fiche officielle dans l’annuaire digital des partenaires","Un badge numérique Privilege Partner","Une place dans l’annonce collective de lancement"],m:"Bonjour, je souhaite découvrir la formule Essentiel à 10% de Ruspina Privilege pour mon établissement."},
{p:20,n:"Signature",rec:1,h:"Donnez davantage de visibilité à votre établissement.",t:"Restaurants, salles de sport, instituts de beauté, boutiques et centres de formation.",c:"Un avantage de 20% sur des produits, des services ou un forfait précis, définis avec le club.",inc:"tout ce qui est compris dans Essentiel",add:["Une story Instagram dédiée à votre établissement","Une place mise en avant dans l’annuaire digital","Un visuel promotionnel personnalisé, que vous pouvez aussi partager"],m:"Bonjour, je souhaite discuter de la formule Signature à 20% et de ses possibilités de visibilité."},
{p:25,n:"Fondateur",h:"Faites partie des premiers partenaires de Ruspina Privilege.",t:"Le statut fondateur s’applique aux établissements officiellement confirmés avant le lancement de la première édition.",c:"Un avantage de 25% sur une offre précise, une sélection de produits ou un service, définis avec le club.",inc:"tout ce qui est compris dans Signature",add:["La reconnaissance « Partenaire Fondateur — Première Édition »","Une publication Instagram dédiée (post ou carrousel)","Une place dans la section Partenaires Fondateurs","Un certificat numérique de Partenaire Fondateur"],m:"Bonjour, je souhaite échanger au sujet de la formule Fondateur à 25% et rejoindre la première édition de Ruspina Privilege."}];
const PKT=$$(".pk-tab"),PKP=$("#pk-p");
function pkShow(i){const d=PK[i];PKT.forEach((t,k)=>{t.setAttribute("aria-selected",k==i);t.tabIndex=k==i?0:-1});
PKP.dataset.l=i+1;PKP.setAttribute("aria-labelledby",PKT[i].id);
PKP.innerHTML='<div class="pkc"><p class="mono">Formule · '+d.n+(d.rec?' · <mark>Recommandée</mark>':'')+'</p><p class="pct" aria-hidden="true">'+d.p+'<small>%</small></p><h3 class="d pk-h">'+d.h+'</h3><p class="pk-t">'+d.t+'</p><div class="pk-c"><div><h4>Ce que vous proposez aux membres</h4><p>'+d.c+'</p></div><div><h4>Ce que le club propose</h4>'+(d.inc?'<p>Inclus : '+d.inc+'.</p>':'')+'<ul>'+d.add.map(x=>'<li>'+x+'</li>').join('')+'</ul></div></div><div class="row"><a class="btn" target="_blank" rel="noopener noreferrer" href="https://wa.me/'+CONFIG.whatsapp+'?text='+encodeURIComponent(d.m)+'">Discuter de ce niveau</a></div><p class="pk-f">S’ouvre dans WhatsApp avec un message prêt : rien n’est envoyé automatiquement. Une story ou une publication dédiée correspond à une seule parution prévue, confirmée dans l’accord écrit selon le calendrier du club. Aucun support imprimé n’est inclus.</p></div>'}
PKT.forEach((t,i)=>{t.onclick=()=>pkShow(i);t.onkeydown=e=>{const k={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];let j=k?(i+k+3)%3:e.key==="Home"?0:e.key==="End"?2:-1;if(j>=0){e.preventDefault();pkShow(j);PKT[j].focus()}}});
pkShow(0);
// onglets (les deux panneaux restent visibles sans JavaScript)
const T=[$("#ta"),$("#tb")],P=[$("#pa"),$("#pb")];
function show(i){T.forEach((t,k)=>{t.setAttribute("aria-selected",k==i);t.tabIndex=k==i?0:-1;P[k].hidden=k!=i})}
show(0);T.forEach((t,i)=>{t.onclick=()=>show(i);t.onkeydown=e=>{if(e.key==="ArrowRight"||e.key==="ArrowLeft"){show(1-i);T[1-i].focus()}}});
$$("[data-t]").forEach(a=>a.addEventListener("click",()=>show(a.dataset.t==="b"?1:0)));
// contact
// Messages préremplis, encodés avec encodeURIComponent
const WA_MSG={partner:"Bonjour, j'ai consulté la présentation Ruspina Privilege et je souhaite échanger au sujet d'une éventuelle collaboration en tant que Privilege Partner.",sponsor:"Bonjour, j'ai découvert Ruspina Privilege et je souhaite discuter des possibilités de soutien au lancement du projet.",tech:"Bonjour, je souhaite échanger au sujet d'une éventuelle contribution technique ou en nature au projet Ruspina Privilege."};
const num=(CONFIG.whatsapp||"").replace(/\D/g,""),ok=/^216\d{8}$/.test(num);
$$("[data-wa]").forEach(a=>{if(ok){a.href="https://wa.me/"+num+"?text="+encodeURIComponent(WA_MSG[a.dataset.wa]);a.target="_blank";a.rel="noopener noreferrer"}else a.addEventListener("click",e=>{e.preventDefault();$("#wa-note").textContent="Le numéro WhatsApp du projet sera ajouté prochainement. Aucun message n’a été envoyé."})});
