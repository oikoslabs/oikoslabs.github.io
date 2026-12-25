// Κοινοποίηση, αναφορά λάθους, πρόοδος/επιτεύγματα, μεταδεδομένα SEO, service worker.
const SITE="https://oikoslabs.github.io/mythologia";
const REPORT_EMAIL="oikoslabs.apps@gmail.com";
const _el=(t0,c,x)=>{const e=document.createElement(t0);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const _T=(k,...a)=>typeof t==="function"?t(k,...a):k;

// ---- Κοινοποίηση ----
const Share={
  entryUrl:id=>SITE+(typeof Lang!=="undefined"&&Lang.isEn()?"/en/k/":"/k/")+encodeURIComponent(id),
  appUrl:h=>SITE+"/"+(h||""),
  links(text,url){const t0=encodeURIComponent(text),u=encodeURIComponent(url),tu=encodeURIComponent(text+" "+url);
    return [["Viber","viber://forward?text="+tu],["WhatsApp","https://wa.me/?text="+tu],["Facebook","https://www.facebook.com/sharer/sharer.php?u="+u],["X","https://x.com/intent/post?text="+t0+"&url="+u]]},
  bar(text,url,label){
    const wrap=_el("div","share");const b=_el("button","sharebtn","📤 "+(label||_T("share")));b.type="button";
    const menu=_el("div","share-menu");menu.hidden=true;
    Share.links(text,url).forEach(([n,h])=>{const a=_el("a","sh-"+n.toLowerCase(),n);a.href=h;a.target="_blank";a.rel="noopener";menu.appendChild(a)});
    const cp=_el("button","sh-copy",_T("copyLink"));cp.type="button";const msg=_el("span","sh-msg");
    cp.onclick=async()=>{let ok=false;try{await navigator.clipboard.writeText(url);ok=true}catch(e){const ta=_el("textarea");ta.value=url;document.body.appendChild(ta);ta.select();try{ok=document.execCommand("copy")}catch(_){}ta.remove()}
      msg.textContent=ok?_T("copied"):_T("copyFallback")+url};
    menu.append(cp,msg);
    b.onclick=async()=>{if(navigator.share){try{await navigator.share({title:text,text,url});return}catch(e){if(e&&e.name==="AbortError")return}}menu.hidden=!menu.hidden};
    wrap.append(b,menu);return wrap}
};

// ---- Αναφορά λάθους (mailto) ----
const Report={
  href(subject,body){return "mailto:"+REPORT_EMAIL+"?subject="+encodeURIComponent(subject)+"&body="+encodeURIComponent(body||"")},
  forEntry(e){return Report.href(_T("reportSubj",e.name),_T("reportBody",e.name,Share.entryUrl(e.id)))},
  button(e){const a=_el("a","reportbtn",_T("reportBtn"));a.href=Report.forEntry(e);a.title=_T("reportTitle");return a}
};

// ---- Πρόοδος ----
const Progress={
  K:"myth-progress",
  load(){try{return Object.assign({read:{},quizzes:0,perfect:0,best:0,streak:0,bestStreak:0,answered:0,correct:0,days:[],pages:{},kids:0},JSON.parse(localStorage.getItem(this.K)||"{}"))}catch(e){return {read:{},quizzes:0,perfect:0,best:0,streak:0,bestStreak:0,answered:0,correct:0,days:[],pages:{},kids:0}}},
  save(p){try{localStorage.setItem(this.K,JSON.stringify(p))}catch(e){}},
  today(){const d=new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")},
  touch(p){const t0=this.today();if(!p.days.includes(t0)){p.days.push(t0);p.days=p.days.slice(-60)}},
  markRead(id){const p=this.load();if(!p.read[id])p.read[id]=Date.now();this.touch(p);this.save(p)},
  visit(page){const p=this.load();p.pages[page]=1;this.save(p)},
  answer(ok){const p=this.load();p.answered++;if(ok){p.correct++;p.streak++;p.bestStreak=Math.max(p.bestStreak,p.streak)}else p.streak=0;this.touch(p);this.save(p)},
  quizDone(score,n){const p=this.load();p.quizzes++;p.best=Math.max(p.best,Math.round(100*score/n));if(score===n)p.perfect++;this.save(p)},
  kidsDone(){const p=this.load();p.kids++;this.save(p)},
  dayRun(p){const s=new Set(p.days);let n=0;const d=new Date();for(;;){const k=d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");if(!s.has(k))break;n++;d.setDate(d.getDate()-1)}return n},
  reset(){localStorage.removeItem(this.K)}
};
function BADGES(p){const r=Object.keys(p.read).filter(i=>BYID[i]);const inCat=c=>ENTRIES.filter(e=>c.includes(e.cat)).every(e=>p.read[e.id]);
  const B=_T("badges");
  const conds=[
    ["📖",r.length>=1],["📚",r.length>=10],["🏛️",r.length>=50],["🦉",r.length>=ENTRIES.length],
    ["⚡",inCat(["primordial","titans","gods","minor"])],["🛡️",inCat(["heroes"])],["🐉",inCat(["monsters"])],["✨",inCat(["constellations"])],
    ["❓",p.quizzes>=1],["🏆",p.perfect>=1],["🔥",p.bestStreak>=5],["🌟",p.bestStreak>=15],
    ["📅",Progress.dayRun(p)>=3],["🧭",["map","tree","timeline","quotes","art","regions"].every(k=>p.pages[k])],["🧒",p.kids>=1]
  ];
  return conds.map(([ic,ok],i)=>[ic,B[i][0],B[i][1],ok])}
function progressPage(U){const {el,link,setCrumbs,show,page}=U;
  setCrumbs([[_T("home"),"#/"],[_T("progTitle")]]);show("page");page.innerHTML="";
  const p=Progress.load();const read=Object.keys(p.read).filter(i=>BYID[i]);
  page.append(el("h2","page-title",_T("progTitle")),el("p","page-sub",_T("progSub")));
  const st=el("div","stats");const pc=Math.round(100*read.length/ENTRIES.length);
  const L=_T("progStats");
  [[L[0],read.length+" / "+ENTRIES.length+" ("+pc+"%)"],[L[1],p.quizzes],[L[2],p.best+"%"],[L[3],p.streak],[L[4],p.bestStreak],
   [L[5],p.correct+" / "+p.answered],[L[6],Progress.dayRun(p)]].forEach(([k,v])=>{const d=el("div","stat");d.append(el("b",null,String(v)),el("span",null,k));st.appendChild(d)});
  const bar=el("div","pbar");const f=el("i");f.style.width=pc+"%";bar.appendChild(f);page.append(st,bar);
  page.appendChild(el("h3","page-title",_T("progAch")));const bg=el("div","badges");
  BADGES(p).forEach(([i,t0,d,ok])=>{const b=el("div","badge-card"+(ok?" got":""));b.append(el("span","bi",ok?i:"🔒"),el("b",null,t0),el("small",null,d));bg.appendChild(b)});page.appendChild(bg);
  page.appendChild(el("h3","page-title",_T("progBySec")));const ul=el("ul","plain prog-secs");
  SECTIONS.forEach(s=>{const ids=[...new Set(s.groups.flatMap(groupIds))];const n=ids.filter(i=>p.read[i]).length;const li=el("li");li.append(link("#/c/"+s.id,null,s.icon+" "+s.title),document.createTextNode(": "+n+" / "+ids.length));ul.appendChild(li)});page.appendChild(ul);
  const un=ENTRIES.filter(e=>!p.read[e.id]).slice(0,12);if(un.length){page.appendChild(el("h3","page-title",_T("progSuggest")));const c=el("div","chips links");un.forEach(e=>c.appendChild(link("#/e/"+e.id,null,e.name)));page.appendChild(c)}
  const rs=el("button","reset-prog",_T("progReset"));rs.onclick=()=>{if(confirm(_T("progResetConfirm"))){Progress.reset();progressPage(U)}};page.appendChild(rs)}

// ---- SEO: τίτλος, περιγραφή, Open Graph ανά σελίδα ----
function setMeta(title,desc,url,img){
  document.title=title;
  const m=(sel,attr,name,val)=>{let t0=document.head.querySelector(sel);if(!t0){t0=document.createElement(sel.startsWith("link")?"link":"meta");if(attr)t0.setAttribute(attr,name);document.head.appendChild(t0)}t0.setAttribute(sel.startsWith("link")?"href":"content",val)};
  const d=(desc||"").replace(/\s+/g," ").trim().slice(0,158);
  m('meta[name="description"]',"name","description",d);
  m('meta[property="og:locale"]',"property","og:locale",(typeof Lang!=="undefined"&&Lang.isEn())?"en_US":"el_GR");
  m('meta[property="og:title"]',"property","og:title",title);m('meta[property="og:description"]',"property","og:description",d);
  m('meta[property="og:url"]',"property","og:url",url);m('meta[property="og:image"]',"property","og:image",img||SITE+"/icons/og-image.jpg");
  m('meta[name="twitter:title"]',"name","twitter:title",title);m('meta[name="twitter:description"]',"name","twitter:description",d);m('meta[name="twitter:image"]',"name","twitter:image",img||SITE+"/icons/og-image.jpg");
  let c=document.head.querySelector('link[rel="canonical"]');if(!c){c=document.createElement("link");c.rel="canonical";document.head.appendChild(c)}c.href=url}

// ---- Service worker (μόνο σε http/https) ----
function registerSW(){
  if(!("serviceWorker" in navigator)||!/^https?:$/.test(location.protocol))return;
  navigator.serviceWorker.register("sw.js").then(reg=>{
    const offer=w=>{if(document.getElementById("sw-update"))return;const b=_el("div","sw-update");b.id="sw-update";b.append(_el("span",null,_T("swUpdate")));
      const r=_el("button",null,_T("swReload"));r.onclick=()=>w.postMessage("skipWaiting");b.appendChild(r);document.body.appendChild(b)};
    if(reg.waiting&&navigator.serviceWorker.controller)offer(reg.waiting);
    reg.addEventListener("updatefound",()=>{const w=reg.installing;w&&w.addEventListener("statechange",()=>{if(w.state==="installed"&&navigator.serviceWorker.controller)offer(w)})});
    setInterval(()=>reg.update().catch(()=>{}),60*60*1000)}).catch(()=>{});
  let reloaded=false;navigator.serviceWorker.addEventListener("controllerchange",()=>{if(reloaded)return;reloaded=true;location.reload()})}

// ---- Απόρρητο ----
function privacyPage(U){const {el,link,setCrumbs,show,page}=U;
  setCrumbs([[_T("home"),"#/"],[_T("privTitle")]]);show("page");page.innerHTML="";
  page.append(el("h2","page-title",_T("privTitle")),el("p","page-sub",_T("privSub")));
  const box=el("div","privacy");
  const S=(h,...ps)=>{box.appendChild(el("h3",null,h));ps.forEach(p=>box.appendChild(typeof p==="string"?el("p",null,p):p))};
  S(_T("privS1H"),_T("privS1P"));
  S(_T("privS2H"),_T("privS2P"));
  const msg=el("p","del-msg");const del=el("button","reset-prog",_T("privDelBtn"));
  del.onclick=async()=>{if(!confirm(_T("privDelConfirm")))return;
    try{Object.keys(localStorage).filter(k=>k.startsWith("myth-")).forEach(k=>localStorage.removeItem(k))}catch(e){}
    try{if(window.caches){const ks=await caches.keys();await Promise.all(ks.filter(k=>k.startsWith("mythologia-")).map(k=>caches.delete(k)))}}catch(e){}
    applyPrefs();msg.textContent=_T("privDelDone")};
  box.append(del,msg);
  S(_T("privS3H"),_T("privS3P"));
  S(_T("privS4H"),_T("privS4P"));
  const c=el("p");c.append(document.createTextNode(_T("privS5P")));const a=link("mailto:"+REPORT_EMAIL,null,REPORT_EMAIL);c.appendChild(a);S(_T("privS5H"),c);
  page.appendChild(box)}
