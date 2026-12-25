// Κοινοποίηση, αναφορά λάθους, πρόοδος/επιτεύγματα, μεταδεδομένα SEO, service worker.
const SITE="https://oikoslabs.github.io/mythologia";
const REPORT_EMAIL="oikoslabs.apps@gmail.com";
const _el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};

// ---- Κοινοποίηση ----
const Share={
  entryUrl:id=>SITE+"/k/"+encodeURIComponent(id),
  appUrl:h=>SITE+"/"+(h||""),
  links(text,url){const t=encodeURIComponent(text),u=encodeURIComponent(url),tu=encodeURIComponent(text+" "+url);
    return [["Viber","viber://forward?text="+tu],["WhatsApp","https://wa.me/?text="+tu],["Facebook","https://www.facebook.com/sharer/sharer.php?u="+u],["X","https://x.com/intent/post?text="+t+"&url="+u]]},
  bar(text,url,label){
    const wrap=_el("div","share");const b=_el("button","sharebtn","📤 "+(label||"Κοινοποίηση"));b.type="button";
    const menu=_el("div","share-menu");menu.hidden=true;
    Share.links(text,url).forEach(([n,h])=>{const a=_el("a","sh-"+n.toLowerCase(),n);a.href=h;a.target="_blank";a.rel="noopener";menu.appendChild(a)});
    const cp=_el("button","sh-copy","🔗 Αντιγραφή συνδέσμου");cp.type="button";const msg=_el("span","sh-msg");
    cp.onclick=async()=>{let ok=false;try{await navigator.clipboard.writeText(url);ok=true}catch(e){const ta=_el("textarea");ta.value=url;document.body.appendChild(ta);ta.select();try{ok=document.execCommand("copy")}catch(_){}ta.remove()}
      msg.textContent=ok?"✔ Αντιγράφηκε":"Αντέγραψε: "+url};
    menu.append(cp,msg);
    b.onclick=async()=>{if(navigator.share){try{await navigator.share({title:text,text,url});return}catch(e){if(e&&e.name==="AbortError")return}}menu.hidden=!menu.hidden};
    wrap.append(b,menu);return wrap}
};

// ---- Αναφορά λάθους (mailto) ----
const Report={
  href(subject,body){return "mailto:"+REPORT_EMAIL+"?subject="+encodeURIComponent(subject)+"&body="+encodeURIComponent(body||"")},
  forEntry(e){return Report.href("Μυθολογία: λάθος στην καρτέλα "+e.name,"Καρτέλα: "+e.name+" ("+Share.entryUrl(e.id)+")\n\nΤι είναι λάθος:\n\nΠηγή ή σωστή πληροφορία (αν την ξέρετε):\n")},
  button(e){const a=_el("a","reportbtn","⚠️ Αναφορά λάθους");a.href=Report.forEntry(e);a.title="Στείλτε μας email για λάθος σε αυτή την καρτέλα";return a}
};

// ---- Πρόοδος ----
const Progress={
  K:"myth-progress",
  load(){try{return Object.assign({read:{},quizzes:0,perfect:0,best:0,streak:0,bestStreak:0,answered:0,correct:0,days:[],pages:{},kids:0},JSON.parse(localStorage.getItem(this.K)||"{}"))}catch(e){return {read:{},quizzes:0,perfect:0,best:0,streak:0,bestStreak:0,answered:0,correct:0,days:[],pages:{},kids:0}}},
  save(p){try{localStorage.setItem(this.K,JSON.stringify(p))}catch(e){}},
  today(){const d=new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")},
  touch(p){const t=this.today();if(!p.days.includes(t)){p.days.push(t);p.days=p.days.slice(-60)}},
  markRead(id){const p=this.load();if(!p.read[id])p.read[id]=Date.now();this.touch(p);this.save(p)},
  visit(page){const p=this.load();p.pages[page]=1;this.save(p)},
  answer(ok){const p=this.load();p.answered++;if(ok){p.correct++;p.streak++;p.bestStreak=Math.max(p.bestStreak,p.streak)}else p.streak=0;this.touch(p);this.save(p)},
  quizDone(score,n){const p=this.load();p.quizzes++;p.best=Math.max(p.best,Math.round(100*score/n));if(score===n)p.perfect++;this.save(p)},
  kidsDone(){const p=this.load();p.kids++;this.save(p)},
  dayRun(p){const s=new Set(p.days);let n=0;const d=new Date();for(;;){const k=d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");if(!s.has(k))break;n++;d.setDate(d.getDate()-1)}return n},
  reset(){localStorage.removeItem(this.K)}
};
function BADGES(p){const r=Object.keys(p.read).filter(i=>BYID[i]);const inCat=c=>ENTRIES.filter(e=>c.includes(e.cat)).every(e=>p.read[e.id]);
  return [
  ["📖","Πρώτη ανάγνωση","Διάβασες την πρώτη σου καρτέλα.",r.length>=1],
  ["📚","Αναγνώστης","Διάβασες 10 καρτέλες.",r.length>=10],
  ["🏛️","Μελετητής","Διάβασες 50 καρτέλες.",r.length>=50],
  ["🦉","Σοφός σαν την Αθηνά","Διάβασες όλες τις καρτέλες.",r.length>=ENTRIES.length],
  ["⚡","Ολύμπιος","Διάβασες όλους τους θεούς.",inCat(["primordial","titans","gods","minor"])],
  ["🛡️","Φίλος των ηρώων","Διάβασες όλους τους ήρωες και θνητούς.",inCat(["heroes"])],
  ["🐉","Τερατομάχος","Διάβασες όλα τα τέρατα.",inCat(["monsters"])],
  ["✨","Αστρονόμος","Διάβασες όλους τους αστερισμούς.",inCat(["constellations"])],
  ["❓","Πρώτο κουίζ","Ολοκλήρωσες ένα κουίζ.",p.quizzes>=1],
  ["🏆","Τέλειο σκορ","Απάντησες σωστά σε όλες τις ερωτήσεις ενός κουίζ.",p.perfect>=1],
  ["🔥","Σερί 5","5 σωστές απαντήσεις στη σειρά.",p.bestStreak>=5],
  ["🌟","Σερί 15","15 σωστές απαντήσεις στη σειρά.",p.bestStreak>=15],
  ["📅","Τρεις μέρες","Διάβασες τρεις συνεχόμενες μέρες.",Progress.dayRun(p)>=3],
  ["🧭","Εξερευνητής","Άνοιξες χάρτη, δέντρο, χρονολόγιο, αποσπάσματα, τέχνη και περιοχές.",["map","tree","timeline","quotes","art","regions"].every(k=>p.pages[k])],
  ["🧒","Μικρός μυθολόγος","Ολοκλήρωσες το κουίζ για παιδιά.",p.kids>=1]]}
function progressPage(U){const {el,link,setCrumbs,show,page}=U;
  setCrumbs([["Αρχική","#/"],["Η πρόοδός μου"]]);show("page");page.innerHTML="";
  const p=Progress.load();const read=Object.keys(p.read).filter(i=>BYID[i]);
  page.append(el("h2","page-title","Η πρόοδός μου"),el("p","page-sub","Αποθηκεύεται μόνο σε αυτή τη συσκευή (localStorage)."));
  const st=el("div","stats");const pc=Math.round(100*read.length/ENTRIES.length);
  [["Καρτέλες που διάβασες",read.length+" / "+ENTRIES.length+" ("+pc+"%)"],["Κουίζ",p.quizzes],["Καλύτερο σκορ",p.best+"%"],["Τρέχον σερί σωστών",p.streak],["Καλύτερο σερί",p.bestStreak],
   ["Σωστές απαντήσεις",p.correct+" / "+p.answered],["Συνεχόμενες μέρες",Progress.dayRun(p)]].forEach(([k,v])=>{const d=el("div","stat");d.append(el("b",null,String(v)),el("span",null,k));st.appendChild(d)});
  const bar=el("div","pbar");const f=el("i");f.style.width=pc+"%";bar.appendChild(f);page.append(st,bar);
  page.appendChild(el("h3","page-title","Επιτεύγματα"));const bg=el("div","badges");
  BADGES(p).forEach(([i,t,d,ok])=>{const b=el("div","badge-card"+(ok?" got":""));b.append(el("span","bi",ok?i:"🔒"),el("b",null,t),el("small",null,d));bg.appendChild(b)});page.appendChild(bg);
  page.appendChild(el("h3","page-title","Ανά ενότητα"));const ul=el("ul","plain prog-secs");
  SECTIONS.forEach(s=>{const ids=[...new Set(s.groups.flatMap(groupIds))];const n=ids.filter(i=>p.read[i]).length;const li=el("li");li.append(link("#/c/"+s.id,null,s.icon+" "+s.title),document.createTextNode(": "+n+" / "+ids.length));ul.appendChild(li)});page.appendChild(ul);
  const un=ENTRIES.filter(e=>!p.read[e.id]).slice(0,12);if(un.length){page.appendChild(el("h3","page-title","Προτάσεις για διάβασμα"));const c=el("div","chips links");un.forEach(e=>c.appendChild(link("#/e/"+e.id,null,e.name)));page.appendChild(c)}
  const rs=el("button","reset-prog","Μηδενισμός προόδου");rs.onclick=()=>{if(confirm("Να διαγραφεί όλη η πρόοδος από αυτή τη συσκευή;")){Progress.reset();progressPage(U)}};page.appendChild(rs)}

// ---- SEO: τίτλος, περιγραφή, Open Graph ανά σελίδα ----
function setMeta(title,desc,url,img){
  document.title=title;
  const m=(sel,attr,name,val)=>{let t=document.head.querySelector(sel);if(!t){t=document.createElement(sel.startsWith("link")?"link":"meta");if(attr)t.setAttribute(attr,name);document.head.appendChild(t)}t.setAttribute(sel.startsWith("link")?"href":"content",val)};
  const d=(desc||"").replace(/\s+/g," ").trim().slice(0,158);
  m('meta[name="description"]',"name","description",d);
  m('meta[property="og:title"]',"property","og:title",title);m('meta[property="og:description"]',"property","og:description",d);
  m('meta[property="og:url"]',"property","og:url",url);m('meta[property="og:image"]',"property","og:image",img||SITE+"/icons/og-image.jpg");
  m('meta[name="twitter:title"]',"name","twitter:title",title);m('meta[name="twitter:description"]',"name","twitter:description",d);m('meta[name="twitter:image"]',"name","twitter:image",img||SITE+"/icons/og-image.jpg");
  let c=document.head.querySelector('link[rel="canonical"]');if(!c){c=document.createElement("link");c.rel="canonical";document.head.appendChild(c)}c.href=url}

// ---- Service worker (μόνο σε http/https) ----
function registerSW(){
  if(!("serviceWorker" in navigator)||!/^https?:$/.test(location.protocol))return;
  navigator.serviceWorker.register("sw.js").then(reg=>{
    const offer=w=>{if(document.getElementById("sw-update"))return;const b=_el("div","sw-update");b.id="sw-update";b.append(_el("span",null,"Υπάρχει νέα έκδοση της εφαρμογής."));
      const r=_el("button",null,"Ανανέωση");r.onclick=()=>w.postMessage("skipWaiting");b.appendChild(r);document.body.appendChild(b)};
    if(reg.waiting&&navigator.serviceWorker.controller)offer(reg.waiting);
    reg.addEventListener("updatefound",()=>{const w=reg.installing;w&&w.addEventListener("statechange",()=>{if(w.state==="installed"&&navigator.serviceWorker.controller)offer(w)})});
    setInterval(()=>reg.update().catch(()=>{}),60*60*1000)}).catch(()=>{});
  let reloaded=false;navigator.serviceWorker.addEventListener("controllerchange",()=>{if(reloaded)return;reloaded=true;location.reload()})}

// ---- Απόρρητο ----
function privacyPage(U){const {el,link,setCrumbs,show,page}=U;
  setCrumbs([["Αρχική","#/"],["Απόρρητο"]]);show("page");page.innerHTML="";
  page.append(el("h2","page-title","Απόρρητο"),el("p","page-sub","Τι δεδομένα χρησιμοποιεί η εφαρμογή, με απλά λόγια."));
  const box=el("div","privacy");
  const S=(h,...ps)=>{box.appendChild(el("h3",null,h));ps.forEach(p=>box.appendChild(typeof p==="string"?el("p",null,p):p))};
  S("Στατιστικά επισκέψεων","Η ιστοσελίδα χρησιμοποιεί το Cloudflare Web Analytics για να μετρά πόσες επισκέψεις έχει και ποιες σελίδες διαβάζονται. Κατά την Cloudflare, η υπηρεσία δεν χρησιμοποιεί cookies και δεν συλλέγει προσωπικά στοιχεία των επισκεπτών. Εμείς βλέπουμε μόνο συνολικούς αριθμούς.");
  S("Τι μένει στη συσκευή σου","Η πρόοδος, τα αγαπημένα και οι ρυθμίσεις (σκοτεινή λειτουργία, μέγεθος γραμμάτων, λειτουργία για παιδιά) αποθηκεύονται μόνο στη δική σου συσκευή, στον χώρο localStorage του φυλλομετρητή. Δεν στέλνονται πουθενά. Επίσης, για να δουλεύει η εφαρμογή χωρίς σύνδεση, ο φυλλομετρητής κρατά αντίγραφο των αρχείων της.");
  const msg=el("p","del-msg");const del=el("button","reset-prog","🗑️ Διαγραφή των δεδομένων μου");
  del.onclick=async()=>{if(!confirm("Να διαγραφούν η πρόοδος, τα αγαπημένα και οι ρυθμίσεις από αυτή τη συσκευή;"))return;
    try{Object.keys(localStorage).filter(k=>k.startsWith("myth-")).forEach(k=>localStorage.removeItem(k))}catch(e){}
    try{if(window.caches){const ks=await caches.keys();await Promise.all(ks.filter(k=>k.startsWith("mythologia-")).map(k=>caches.delete(k)))}}catch(e){}
    applyPrefs();msg.textContent="✔ Τα δεδομένα διαγράφηκαν από αυτή τη συσκευή."};
  box.append(del,msg);
  S("Αναφορά λάθους","Το κουμπί «Αναφορά λάθους» ανοίγει το δικό σου πρόγραμμα email. Η εφαρμογή δεν στέλνει τίποτε μόνη της. Αν μας γράψεις, η διεύθυνση email σου χρησιμοποιείται μόνο για να σου απαντήσουμε.");
  S("Φιλοξενία","Η ιστοσελίδα φιλοξενείται στο Cloudflare Pages. Όπως κάθε διακομιστής, η Cloudflare επεξεργάζεται τεχνικά στοιχεία της σύνδεσης (π.χ. διεύθυνση IP) για να παραδώσει τις σελίδες.");
  const c=el("p");c.append(document.createTextNode("Για ερωτήσεις: "));const a=link("mailto:"+REPORT_EMAIL,null,REPORT_EMAIL);c.appendChild(a);S("Επικοινωνία",c);
  page.appendChild(box)}
