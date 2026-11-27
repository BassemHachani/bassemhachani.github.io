/* Bassem Hachani portfolio: rendering, languages, filters, modal, video. */
(function(){
"use strict";
const UI=window.UI, LANGS=window.LANGS;
let L=0;
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const isRtl=()=>LANGS[L]==="ar";
const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
function T(path){
  const [k,...rest]=path.split(".");
  let v=UI[k];
  if(Array.isArray(v)) v=v[L]; else { while(rest.length&&!Array.isArray(v)) v=v[rest.shift()]; v=v[L]; }
  for(const p of rest) v=v[p];
  return v;
}
const fmt=n=>n>=1000?(n/1000).toFixed(n>=10000?0:1).replace(/\.0$/,"")+"K":String(n);
const yt=id=>"https://www.youtube.com/watch?v="+id;
const thumb=(id,cls="",eager)=>`<img class="${cls}" src="https://i.ytimg.com/vi/${id}/hqdefault.jpg" alt="" ${eager?"":'loading="lazy"'} decoding="async" onerror="this.remove()">`;
const desc=w=>(DESC[w.id]||[])[L]||w.d;
const career=i=>CAREER_TXT[L][i];

/* ---------- nav ---------- */
const NAV=["about","work","services","career","showreel","contact"];
function renderNav(){
  $("#menu").innerHTML=NAV.map(k=>`<li><a href="#${k}" data-nav="${k}">${UI.n2[k][L]}</a></li>`).join("");
  $("#mobileNav").innerHTML=NAV.map((k,i)=>`<a href="#${k}" data-nav="${k}">${UI.n2[k][L]}<small>0${i+2}</small></a>`).join("");
  $("#langs").innerHTML=LANGS.map((c,i)=>`<button lang="${c}" data-lang="${c}" aria-pressed="${i===L}" aria-label="${LANG_NAME[c]}" title="${LANG_NAME[c]}">${LANG_LABEL[c]}</button>`).join("");
  $("#langs").setAttribute("aria-label",T("langLabel"));
  setBurger(!$("#mobile").hidden);
}
function setBurger(open){
  $("#mobile").hidden=!open;
  $("#burger").setAttribute("aria-expanded",open);
  $("#burger").setAttribute("aria-label",open?T("menuClose"):T("menuOpen"));
  document.body.style.overflow=open?"hidden":"";
  $("#nav").classList.toggle("solid",open||scrollY>40);
}
$("#burger").addEventListener("click",()=>setBurger($("#mobile").hidden));
$("#mobile").addEventListener("click",e=>{if(e.target.closest("a"))setBurger(false)});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!$("#mobile").hidden){setBurger(false);$("#burger").focus()}});
$("#langs").addEventListener("click",e=>{const b=e.target.closest("[data-lang]");if(b)setLang(b.dataset.lang,true)});

/* hide on scroll down, show on scroll up; solid after hero starts scrolling */
let lastY=scrollY, ticking=false;
function onScroll(){
  const y=scrollY, nav=$("#nav");
  nav.classList.toggle("solid",y>40);
  nav.classList.toggle("away",y>innerHeight*.6&&y>lastY+2&&$("#mobile").hidden&&!nav.contains(document.activeElement));
  if(y<lastY-2) nav.classList.remove("away");
  lastY=y;
  if(!reduce&&y<innerHeight*1.2) $("#mosaic").style.setProperty("--py",(y*.25)+"px");
  ticking=false;
}
addEventListener("scroll",()=>{if(!ticking){ticking=true;requestAnimationFrame(onScroll)}},{passive:true});

/* active section indicator */
const secIO=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting){const id=e.target.id;$$("[data-nav]").forEach(a=>{const on=a.dataset.nav===id;a.classList.toggle("on",on);on?a.setAttribute("aria-current","true"):a.removeAttribute("aria-current")})}})},{rootMargin:"-45% 0px -50% 0px"});
["home",...NAV].forEach(id=>secIO.observe(document.getElementById(id)));

/* reveal on scroll */
const revIO=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");revIO.unobserve(e.target)}}),{rootMargin:"0px 0px -8% 0px"});
$$(".reveal").forEach(el=>revIO.observe(el));

/* ---------- static strings ---------- */
function applyStatic(){
  $$("[data-t]").forEach(el=>{el.innerHTML=T(el.dataset.t)});
  $$("[data-t-alt]").forEach(el=>el.alt=T(el.dataset.tAlt));
  $$("[data-t-aria]").forEach(el=>el.setAttribute("aria-label",T(el.dataset.tAria)));
  $("#aboutP").innerHTML=T("aboutP").map(p=>`<p>${esc(p)}</p>`).join("");
  $("#headline").innerHTML=T("headline").map(x=>`<i>${esc(x)}</i>`).join("");
  $("#caps").innerHTML=T("caps").map(x=>`<li>${esc(x)}</li>`).join("");
  $("#channels").innerHTML=T("channels").map(x=>`<li>${esc(x)}</li>`).join("");
  $("#brands").innerHTML=BRANDS.map(x=>`<li>${esc(x)}</li>`).join("");
  $("#statWorks").textContent=WORK.length;
  $("#filters").setAttribute("aria-label",T("workTitle").replace(/<[^>]+>/g,""));
}

/* ---------- hero ---------- */
$("#mosaic").innerHTML=HERO_IDS.map((id,i)=>`<div>${thumb(id,"",i<4)}</div>`).join("");
function startHeroVideo(){
  const v=$("#heroVideo"), c=navigator.connection;
  if(reduce||innerWidth<760||(c&&(c.saveData||/2g/.test(c.effectiveType||"")))) return;
  v.src=SHOWREEL.src;
  v.addEventListener("playing",()=>v.classList.add("on"),{once:true});
  v.play().catch(()=>{});
}
addEventListener("load",()=>setTimeout(startHeroVideo,600));

/* ---------- work ---------- */
let filter="all", expanded=false;
const PAGE=12;
function projCard(w,i){
  const big=i===0&&filter==="all";
  const kick=w.cats.map(c=>UI.f[c][L]).slice(0,2).join(" · ");
  const org=w.career>=0?career(w.career)[1]:"";
  return `<button class="proj${big?" big":""}" data-id="${w.id}" aria-haspopup="dialog">
    <span class="shot">${thumb(w.id,"",i<3)}<span class="pl">${esc(T("openProject"))}</span><span class="tri" aria-hidden="true"></span></span>
    <span class="meta"><span class="kick">${esc(kick)}</span><h3 dir="auto">${esc(w.t)}</h3>
    <span class="sub">${org?`<span>${esc(org)}</span>`:""}<span class="ltr">${w.y}</span><span>${fmt(w.v)} ${esc(T("views"))}</span></span></span></button>`;
}
function renderFilters(){
  $("#filters").innerHTML=["all",...PROJECT_CATS].map(k=>{const n=k==="all"?WORK.length:WORK.filter(w=>w.cats.includes(k)).length;
    return `<button class="chip" data-f="${k}" aria-pressed="${k===filter}">${esc(UI.f[k][L])}<span class="n">${n}</span></button>`}).join("");
}
function renderGrid(){
  const list=filter==="all"?WORK:WORK.filter(w=>w.cats.includes(filter));
  const shown=expanded?list:list.slice(0,PAGE);
  $("#grid").innerHTML=shown.map(projCard).join("");
  const mb=$("#moreBtn");
  mb.hidden=list.length<=PAGE;
  mb.textContent=expanded?T("showLess"):T("showAll").replace("{n}",list.length);
  mb.setAttribute("aria-expanded",expanded);
  $$("#filters .chip").forEach(b=>b.setAttribute("aria-pressed",b.dataset.f===filter));
}
$("#filters").addEventListener("click",e=>{const b=e.target.closest(".chip");if(!b)return;filter=b.dataset.f;expanded=false;renderGrid();
  history.replaceState(null,"",filter==="all"?"#work":"#work-"+filter)});
$("#moreBtn").addEventListener("click",()=>{expanded=!expanded;renderGrid();if(!expanded)$("#work").scrollIntoView()});
$("#grid").addEventListener("click",e=>{const b=e.target.closest("[data-id]");if(b)openProject(b.dataset.id,b)});

function renderMusic(){
  const top=[...MUSIC].sort((a,b)=>b.v-a.v).slice(0,3);
  $("#tracks").innerHTML=top.map(w=>`<li><a href="${yt(w.id)}" target="_blank" rel="noopener"><span class="shot">${thumb(w.id)}</span><b dir="auto">${esc(w.t)}</b><span>${fmt(w.v)} ${esc(T("views"))} · <span class="ltr">${w.y}</span></span></a></li>`).join("");
}

/* ---------- modal ---------- */
const modal=$("#modal"); let opener=null;
function openProject(id,from){
  const w=byId[id]; if(!w) return; opener=from||null;
  $("#mTags").textContent=w.cats.map(c=>UI.f[c][L]).join(" · ");
  $("#mTitle").textContent=w.t;
  const c=w.career>=0?career(w.career):null;
  const facts=[
    [T("mClient"),c?c[1]:T("tbc")],
    [T("mRole"),c?c[0]:T("tbc")],
    [T("mYear"),`<span class="ltr">${w.y}</span>`,1],
    [T("mLen"),`<span class="ltr">${w.len}</span>`,1],
    [T("mViews"),`<span class="ltr">${w.v.toLocaleString("en-US")}</span>`,1],
    [T("mContrib"),desc(w),0,"wide"]
  ];
  $("#mFacts").innerHTML=facts.map(([k,v,raw,cls])=>`<div class="${cls||""}"><dt>${esc(k)}</dt><dd>${raw?v:esc(v)}</dd></div>`).join("");
  $("#mYt").href=yt(w.id);
  $("#mVideo").innerHTML=`<iframe src="https://www.youtube-nocookie.com/embed/${w.id}?autoplay=1&rel=0&modestbranding=1" title="${esc(w.t)}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen loading="lazy"></iframe>`;
  if(typeof modal.showModal==="function") modal.showModal(); else window.open(yt(w.id),"_blank","noopener");
}
function closeModal(){ if(modal.open) modal.close(); }
modal.addEventListener("close",()=>{$("#mVideo").innerHTML="";if(opener)opener.focus()});
$("#mClose").addEventListener("click",closeModal);
modal.addEventListener("click",e=>{if(e.target===modal)closeModal()});

/* ---------- services ---------- */
function renderServices(){
  $("#svcList").innerHTML=T("svc").map(([t,d,li],i)=>{const m=SVC_META[i];return `<li class="svc reveal in">
    <span class="no ltr">0${i+1}</span>
    <div><h3>${esc(t)}</h3></div>
    <div class="txt"><p>${esc(d)}</p><ul>${li.map(x=>`<li>${esc(x)}</li>`).join("")}</ul></div>
    <a class="pic" href="#work-${m.cat}" data-filter="${m.cat}">${thumb(m.img)}<span>${esc(T("seeWork"))}</span></a></li>`}).join("");
}
$("#svcList").addEventListener("click",e=>{const a=e.target.closest("[data-filter]");if(!a)return;e.preventDefault();filter=a.dataset.filter;expanded=false;renderGrid();history.replaceState(null,"","#work-"+filter);$("#work").scrollIntoView({behavior:reduce?"auto":"smooth"})});

/* ---------- career ---------- */
let tlOpen=false; const TL_SHOW=7;
function renderCareer(){
  $("#tl").innerHTML=CAREER_BASE.map((c,i)=>{const [r,t,li]=career(i);const rel=c.ids.filter(id=>byId[id]&&!MUSIC.includes(byId[id]));
    return `<li ${i>=TL_SHOW&&!tlOpen?"hidden":""}><div class="yr">${esc(c.y.replace("{now}",T("now")))}</div><h3>${esc(t)}</h3><div class="role">${esc(r)}</div>
    <ul>${li.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>
    ${rel.length?`<div class="rel" aria-label="${esc(T("related"))}">${rel.map(id=>`<button data-id="${id}" dir="auto" aria-haspopup="dialog">${esc(byId[id].t)}</button>`).join("")}</div>`:""}</li>`}).join("");
  $("#tlMore").textContent=tlOpen?T("fewer"):T("earlier");
  $("#tlMore").setAttribute("aria-expanded",tlOpen);
  const sk=SKILLS_TXT[L];
  const certs=sk.find(b=>b.list), langs=sk.find(b=>b.bars);
  $("#certs").innerHTML=`<h3>${esc(certs.t)}</h3><ul>${certs.list.map(([y,t,o])=>`<li><span class="yr ltr">${y}</span><b>${esc(t)}</b><span>${esc(o)}</span></li>`).join("")}</ul>`;
  $("#langsBox").innerHTML=`<h3>${esc(langs.t)}</h3><ul>${langs.bars.map(([n,l])=>`<li class="lang-row"><b>${esc(n)}</b><span>${esc(l)}</span></li>`).join("")}</ul>`;
}
$("#tlMore").addEventListener("click",()=>{tlOpen=!tlOpen;renderCareer();if(!tlOpen)$("#career").scrollIntoView()});
$("#tl").addEventListener("click",e=>{const b=e.target.closest("[data-id]");if(b)openProject(b.dataset.id,b)});

/* ---------- showreel ---------- */
const reel=$("#reel"), player=$("#player");
player.style.backgroundImage=`url("${SHOWREEL.poster}")`;
reel.poster=SHOWREEL.poster;
$("#playBtn").addEventListener("click",()=>{
  if(!reel.src) reel.src=SHOWREEL.src;
  player.classList.add("playing");
  const hv=$("#heroVideo"); if(!hv.paused) hv.pause();
  reel.play().catch(()=>{});
  reel.focus();
});
reel.addEventListener("ended",()=>player.classList.remove("playing"));

/* ---------- contact ---------- */
document.addEventListener("click",async e=>{const b=e.target.closest("[data-copy]");if(!b)return;
  const out=$("#copied");
  try{await navigator.clipboard.writeText(b.dataset.copy);out.textContent=T("copied")+" · "+b.dataset.copy}catch(err){out.textContent=b.dataset.copy}
  setTimeout(()=>out.textContent="",2600)});

/* ---------- language ---------- */
function setLang(code,save){
  const i=LANGS.indexOf(code); if(i<0) return;
  L=i;
  const root=document.documentElement;
  root.lang=code; root.dir=isRtl()?"rtl":"ltr";
  if(save){try{localStorage.setItem("bh-lang",code)}catch(e){}
    try{const u=new URL(location.href);u.searchParams.set("lang",code);history.replaceState(null,"",u)}catch(e){}}
  renderNav(); applyStatic(); renderFilters(); renderGrid(); renderMusic(); renderServices(); renderCareer();
}

/* ---------- old links (v1–v8 used #portfolio-*, #skills, …) ---------- */
function legacyHash(){
  const h=location.hash.slice(1); if(!h) return;
  const OLD={video:"all",music:"all",tv:"broadcast",news:"broadcast",promo:"broadcast",ads:"commercial",doc:"documentary",drama:"documentary",mv:"digital"};
  let m;
  if((m=h.match(/^(?:work|portfolio)(?:-(.+))?$/))){
    const k=m[1]; filter=PROJECT_CATS.includes(k)?k:(OLD[k]||"all"); renderGrid();
    if(h.startsWith("portfolio")) history.replaceState(null,"","#work"+(filter==="all"?"":"-"+filter));
    $("#work").scrollIntoView();
  } else if(h==="skills"){ $("#about").scrollIntoView() }
  else if(h.startsWith("services-")){ $("#services").scrollIntoView() }
}

(function init(){
  let code=null;
  try{code=new URLSearchParams(location.search).get("lang")}catch(e){}
  if(!LANGS.includes(code)){try{code=localStorage.getItem("bh-lang")}catch(e){}}
  if(!LANGS.includes(code)){const nav=(navigator.languages||[navigator.language||"en"]).map(x=>String(x).slice(0,2).toLowerCase());code=nav.find(x=>LANGS.includes(x))||"en"}
  setLang(code,false);
  legacyHash();
  addEventListener("hashchange",legacyHash);
  onScroll();
})();
})();
