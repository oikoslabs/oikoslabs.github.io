// Νέες σελίδες: Αποσπάσματα, Περιοχές, Τέχνη, Λειτουργία για παιδιά, Ρυθμίσεις εμφάνισης.
const Prefs={
  get(k,d){try{const v=localStorage.getItem("myth-"+k);return v===null?d:JSON.parse(v)}catch(e){return d}},
  set(k,v){try{localStorage.setItem("myth-"+k,JSON.stringify(v))}catch(e){}}
};
const FONT_STEPS=[0.9,1,1.12,1.25,1.4];
function applyPrefs(){const b=document.body;b.classList.toggle("dark",!!Prefs.get("dark",false));b.classList.toggle("kids",!!Prefs.get("kids",false));
  const i=Prefs.get("font",1);document.documentElement.style.fontSize=(FONT_STEPS[i]||1)*100+"%";}
function Features2(U){
  const {el,link,setCrumbs,show,page,card}=U;
  const T=(k,...a)=>typeof t==="function"?t(k,...a):k;
  const head=(title,sub,cr)=>{setCrumbs(cr||[[T("home"),"#/"],[title]]);show("page");page.innerHTML="";
    page.append(el("h2","page-title",title));if(sub)page.appendChild(el("p","page-sub",sub))};
  const chips=ids=>{const b=el("div","chips links");ids.filter(i=>BYID[i]).forEach(i=>b.appendChild(link("#/e/"+i,null,BYID[i].name)));return b};
  const ext=(href,txt)=>{const a=link(href,null,txt);a.target="_blank";a.rel="noopener";return a};

  // ---- γραμμή ρυθμίσεων στην κεφαλίδα ----
  function settingsBar(onChange){
    const bar=el("div","prefs");bar.setAttribute("role","toolbar");bar.setAttribute("aria-label",T("prefsAria"));
    // Compact ΕΛ / EN toggle
    const langBtn=el("button","lang-btn");langBtn.type="button";langBtn.id="lang-toggle";
    langBtn.title=T("langTitle");langBtn.setAttribute("aria-label",T("langTitle"));
    const sEl=el("span",null,"ΕΛ");sEl.dataset.l="el";
    const sSep=document.createTextNode(" / ");
    const sEn=el("span",null,"EN");sEn.dataset.l="en";
    langBtn.append(sEl,sSep,sEn);
    langBtn.onclick=()=>{if(typeof Lang!=="undefined")Lang.set(Lang.isEn()?"el":"en",()=>{sync();onChange&&onChange()})};
    bar.appendChild(langBtn);

    const mk=(txt,title,fn,id)=>{const b=el("button",null,txt);b.type="button";if(id)b.id=id;b.title=title;b.setAttribute("aria-label",title);b.onclick=()=>{fn();applyPrefs();sync();onChange&&onChange()};bar.appendChild(b);return b};
    const dark=mk("🌙",T("darkTitle"),()=>Prefs.set("dark",!Prefs.get("dark",false)),"dark-toggle");
    mk("A−",T("fontDecTitle"),()=>Prefs.set("font",Math.max(0,Prefs.get("font",1)-1)),"font-dec");
    mk("A+",T("fontIncTitle"),()=>Prefs.set("font",Math.min(FONT_STEPS.length-1,Prefs.get("font",1)+1)),"font-inc");
    const kids=mk(T("kidsBtn"),T("kidsTitle"),()=>Prefs.set("kids",!Prefs.get("kids",false)),"kids-toggle");
    function sync(){
      const curL=typeof Lang!=="undefined"?Lang.get():"el";
      sEl.classList.toggle("active",curL==="el");sEn.classList.toggle("active",curL==="en");
      dark.textContent=Prefs.get("dark",false)?"☀️":"🌙";dark.setAttribute("aria-pressed",Prefs.get("dark",false));
      kids.textContent=T("kidsBtn");kids.setAttribute("aria-pressed",Prefs.get("kids",false));kids.classList.toggle("on",!!Prefs.get("kids",false));
    }
    sync();return bar}

  // ---- Αποσπάσματα ----
  function quoteBox(q,withLinks){
    const d=el("article","quote");d.id=q.id;
    const h=el("h4");h.append(document.createTextNode(q.au+", "+q.w+" "+q.ref+" "));const b=el("span","vbadge mini","✓");b.title=T("quoteBadgeTitle");h.appendChild(b);d.appendChild(h);
    const two=el("div","q-two");const g=el("blockquote","q-gr");g.lang="grc";g.textContent=q.gr;const m=el("blockquote","q-el");m.textContent=q.el;
    two.append(g,m);d.appendChild(two);if(q.note)d.appendChild(el("p","q-note",q.note));
    if(withLinks)d.appendChild(chips(q.ids));return d}
  function quotes(){
    head(T("quotesTitle"),T("quotesSub"));
    page.appendChild(el("p","disclaimer",T("quotesDisc")));
    const authors=[...new Set(QUOTES.map(q=>q.au))];const bar=el("div","subnav");const box=el("div","quotes");
    const draw=a=>{box.innerHTML="";QUOTES.filter(q=>!a||q.au===a).forEach(q=>box.appendChild(quoteBox(q,true)));[...bar.children].forEach(c=>c.classList.toggle("active",c.dataset.a===(a||"")))};
    [["",T("all")],...authors.map(a=>[a,a])].forEach(([a,t0])=>{const l=link("#/quotes",null,t0);l.dataset.a=a;l.onclick=ev=>{ev.preventDefault();draw(a)};bar.appendChild(l)});
    page.append(bar,box);draw("")}

  // ---- Περιοχές ----
  function regions(id){
    const r=id&&REGIONS.find(x=>x.id===id);
    if(r){head(r.name,r.desc,[[T("home"),"#/"],[T("regionsPageTitle"),"#/regions"],[r.name]]);
      const sn=el("div","subnav");REGIONS.forEach(o=>sn.appendChild(link("#/regions/"+o.id,o.id===r.id?"active":"",o.name)));page.appendChild(sn);
      page.appendChild(link("#/map/r/"+r.id,"maplink big",T("seeRegionMap")));
      const grid=el("section","grid");r.ids.forEach(i=>BYID[i]&&grid.appendChild(card(BYID[i])));page.appendChild(grid);return}
    head(T("regionsPageTitle"),T("regionsPageSub"));
    page.appendChild(el("p","disclaimer",T("regionsDisc")));
    const g=el("div","tiles");REGIONS.forEach(o=>{const t0=link("#/regions/"+o.id,"tile region-tile");t0.append(el("h3",null,o.name),el("p",null,o.desc),el("div","t-names",o.ids.slice(0,6).map(i=>BYID[i].name).join(" · ")+(o.ids.length>6?" …":"")),el("span","t-count",o.ids.length+(o.ids.length===1?T("cardOne"):T("cardMany"))));
      const m=link("#/map/r/"+o.id,"maplink",T("onMap"));m.onclick=ev=>ev.stopPropagation();t0.appendChild(m);g.appendChild(t0)});
    page.appendChild(g)}

  // ---- Τέχνη ----
  function artFig(a,small){
    const f=el("figure","art-fig"+(small?" small":""));const i=el("img");i.src=a.img;i.alt=a.t;i.loading="lazy";i.onerror=()=>i.remove();f.appendChild(i);
    const c=el("figcaption");c.append(document.createTextNode(T("artImgLabel")+a.by+" · "+a.lic+" · "),ext(a.src,"Wikimedia Commons"));f.appendChild(c);return f}
  function artCard(a){
    const d=el("article","art");d.id=a.id;d.appendChild(artFig(a));
    const t0=el("div","art-text");t0.append(el("span","badge "+(a.anc?"b-anc":"b-mod"),a.anc?T("artAnc"):T("artMod")),el("h3",null,a.t));
    const dl=el("dl");[[T("artArtist"),a.a],[T("artDate"),a.d],[T("artMuseum"),a.m]].forEach(([k,v])=>{dl.append(el("dt",null,k),el("dd",null,v))});t0.appendChild(dl);
    if(a.n)t0.appendChild(el("p",null,a.n));
    const v=el("p","art-src");const b=el("span","vbadge mini","✓");b.title=T("artVerifiedTitle");v.append(b,document.createTextNode(T("artMuseumSrc")),ext(a.wp,"Wikipedia"));t0.appendChild(v);
    t0.appendChild(chips(a.ids));d.appendChild(t0);return d}
  function art(){
    head(T("artPageTitle"),T("artPageSub"));
    page.appendChild(el("p","disclaimer",T("artDisc")));
    const bar=el("div","subnav");const box=el("div","arts");
    const draw=k=>{box.innerHTML="";ARTWORKS.filter(a=>k==="all"||(k==="anc")===a.anc).forEach(a=>box.appendChild(artCard(a)));[...bar.children].forEach(c=>c.classList.toggle("active",c.dataset.k===k))};
    [["all",T("all")],["anc",T("artAncPl")],["mod",T("artModPl")]].forEach(([k,t0])=>{const l=link("#/art",null,t0);l.dataset.k=k;l.onclick=ev=>{ev.preventDefault();draw(k)};bar.appendChild(l)});
    page.append(bar,box);draw("all")}

  // ---- Για παιδιά ----
  function kidsBox(id){const s=KIDS[id];if(!s)return null;const b=el("div","kids-box");b.append(el("strong",null,T("kidsBoxTitle")),el("p",null,s));return b}
  function kids(){
    head(T("kidsPageTitle"),T("kidsPageSub"));
    if(!Prefs.get("kids",false)){const p=el("p","hint",T("kidsTip"));page.appendChild(p)}
    page.appendChild(el("h3","page-title",T("kidsQuizTitle")));
    const qz=el("div","kids-quiz");page.appendChild(qz);
    let order=[...KIDS_QUIZ].sort(()=>Math.random()-0.5).slice(0,10),n=0,score=0;
    function next(){qz.innerHTML="";
      if(n>=order.length){if(typeof Progress!=="undefined")Progress.kidsDone();qz.append(el("p","kq-end",T("kidsEnd",score,order.length)+(score>=8?T("kidsEndGreat"):score>=5?T("kidsEndGood"):T("kidsEndTry"))));const again=el("button","kq-btn",T("kidsAgain"));again.onclick=()=>{order=[...KIDS_QUIZ].sort(()=>Math.random()-0.5).slice(0,10);n=0;score=0;next()};qz.appendChild(again);return}
      const [q,a,o,id]=order[n];qz.append(el("p","kq-count",T("kidsQCount",n+1,order.length)),el("h4",null,q));
      const opts=el("div","kq-opts");[a,...o].sort(()=>Math.random()-0.5).forEach(x=>{const b=el("button","kq-btn",x);b.onclick=()=>{
        [...opts.children].forEach(c=>{c.disabled=true;if(c.textContent===a)c.classList.add("ok")});
        if(x===a)score++;else b.classList.add("no");
        const fb=el("p","kq-fb",(x===a?T("kidsOk"):T("kidsNo",a))+(KIDS[id]||""));qz.appendChild(fb);
        const nb=el("button","kq-next",T("quizNext"));nb.onclick=()=>{n++;next()};qz.appendChild(nb)};opts.appendChild(b)});
      qz.appendChild(opts)}
    next();
    page.appendChild(el("h3","page-title",T("kidsStoriesTitle")));
    const grid=el("div","kids-grid");Object.keys(KIDS).forEach(id=>{const e=BYID[id];const a=link("#/e/"+id,"kids-card");a.append(el("span","k-ic",e.icon),el("b",null,e.name),el("p",null,KIDS[id]));grid.appendChild(a)});page.appendChild(grid)}

  // ---- σύνδεση με καρτέλες ----
  const quotesFor=id=>QUOTES.filter(q=>q.ids.includes(id));
  const artFor=id=>ARTWORKS.filter(a=>a.ids.includes(id));
  const regionsFor=id=>REGIONS.filter(r=>r.ids.includes(id));
  return {settingsBar,quotes,quoteBox,regions,art,artCard,artFig,kids,kidsBox,quotesFor,artFor,regionsFor}
}
