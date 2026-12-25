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
  const head=(title,sub,cr)=>{setCrumbs(cr||[["Αρχική","#/"],[title]]);show("page");page.innerHTML="";
    page.append(el("h2","page-title",title));if(sub)page.append(el("p","page-sub",sub))};
  const chips=ids=>{const b=el("div","chips links");ids.filter(i=>BYID[i]).forEach(i=>b.appendChild(link("#/e/"+i,null,BYID[i].name)));return b};
  const ext=(href,txt)=>{const a=link(href,null,txt);a.target="_blank";a.rel="noopener";return a};

  // ---- γραμμή ρυθμίσεων στην κεφαλίδα ----
  function settingsBar(onChange){
    const bar=el("div","prefs");bar.setAttribute("role","toolbar");bar.setAttribute("aria-label","Ρυθμίσεις εμφάνισης");
    const mk=(txt,title,fn)=>{const b=el("button",null,txt);b.type="button";b.title=title;b.setAttribute("aria-label",title);b.onclick=()=>{fn();applyPrefs();sync();onChange&&onChange()};bar.appendChild(b);return b};
    const dark=mk("🌙","Σκοτεινή λειτουργία",()=>Prefs.set("dark",!Prefs.get("dark",false)));
    mk("A−","Μικρότερα γράμματα",()=>Prefs.set("font",Math.max(0,Prefs.get("font",1)-1)));
    mk("A+","Μεγαλύτερα γράμματα",()=>Prefs.set("font",Math.min(FONT_STEPS.length-1,Prefs.get("font",1)+1)));
    const kids=mk("🧒 Για παιδιά","Λειτουργία για παιδιά",()=>Prefs.set("kids",!Prefs.get("kids",false)));
    kids.id="kids-toggle";dark.id="dark-toggle";
    function sync(){dark.textContent=Prefs.get("dark",false)?"☀️":"🌙";dark.setAttribute("aria-pressed",Prefs.get("dark",false));kids.setAttribute("aria-pressed",Prefs.get("kids",false));kids.classList.toggle("on",!!Prefs.get("kids",false))}
    sync();return bar}

  // ---- Αποσπάσματα ----
  function quoteBox(q,withLinks){
    const d=el("article","quote");d.id=q.id;
    const h=el("h4");h.append(document.createTextNode(q.au+", "+q.w+" "+q.ref+" "));const b=el("span","vbadge mini","✓");b.title="Το αρχαίο κείμενο αντιγράφηκε και ελέγχθηκε στο PerseusDL";h.appendChild(b);d.appendChild(h);
    const two=el("div","q-two");const g=el("blockquote","q-gr");g.lang="grc";g.textContent=q.gr;const m=el("blockquote","q-el");m.textContent=q.el;
    two.append(g,m);d.appendChild(two);if(q.note)d.appendChild(el("p","q-note",q.note));
    if(withLinks)d.appendChild(chips(q.ids));return d}
  function quotes(){
    head("Πρωτότυπα αποσπάσματα","Σύντομα χωρία από τον Όμηρο, τον Ησίοδο, τους Ομηρικούς Ύμνους, τον Πίνδαρο και τους τραγικούς. Αριστερά το αρχαίο κείμενο, δεξιά πιστή μετάφραση στα νέα ελληνικά.");
    page.appendChild(el("p","disclaimer","Αρχαίο κείμενο: Perseus Digital Library (PerseusDL, ελεύθερα κείμενα). Οι μεταφράσεις γράφτηκαν ειδικά για την εφαρμογή, κατά λέξη όσο γίνεται· δεν είναι αντιγραφή σύγχρονων εκδόσεων. Η αρίθμηση των στίχων ακολουθεί τις εκδόσεις του Perseus."));
    const authors=[...new Set(QUOTES.map(q=>q.au))];const bar=el("div","subnav");const box=el("div","quotes");
    const draw=a=>{box.innerHTML="";QUOTES.filter(q=>!a||q.au===a).forEach(q=>box.appendChild(quoteBox(q,true)));[...bar.children].forEach(c=>c.classList.toggle("active",c.dataset.a===(a||"")))};
    [["","Όλα"],...authors.map(a=>[a,a])].forEach(([a,t])=>{const l=link("#/quotes",null,t);l.dataset.a=a;l.onclick=ev=>{ev.preventDefault();draw(a)};bar.appendChild(l)});
    page.append(bar,box);draw("")}

  // ---- Περιοχές ----
  function regions(id){
    const r=id&&REGIONS.find(x=>x.id===id);
    if(r){head(r.name,r.desc,[["Αρχική","#/"],["Μύθοι ανά περιοχή","#/regions"],[r.name]]);
      const sn=el("div","subnav");REGIONS.forEach(o=>sn.appendChild(link("#/regions/"+o.id,o.id===r.id?"active":"",o.name)));page.appendChild(sn);
      page.appendChild(link("#/map/r/"+r.id,"maplink big","🗺️ Δες την περιοχή στον χάρτη"));
      const grid=el("section","grid");r.ids.forEach(i=>BYID[i]&&grid.appendChild(card(BYID[i])));page.appendChild(grid);return}
    head("Μύθοι ανά περιοχή","Οι καρτέλες και οι μύθοι κάθε περιοχής του ελληνικού κόσμου. Πάτησε μια περιοχή για τις καρτέλες της ή δες τη στον χάρτη.");
    page.appendChild(el("p","disclaimer","Μια καρτέλα μπαίνει σε περιοχή όταν ο τόπος αναφέρεται στο ίδιο το περιεχόμενό της. Πολλοί μύθοι ανήκουν σε περισσότερες περιοχές."));
    const g=el("div","tiles");REGIONS.forEach(o=>{const t=link("#/regions/"+o.id,"tile region-tile");t.append(el("h3",null,o.name),el("p",null,o.desc),el("div","t-names",o.ids.slice(0,6).map(i=>BYID[i].name).join(" · ")+(o.ids.length>6?" …":"")),el("span","t-count",o.ids.length+" καρτέλες"));
      const m=link("#/map/r/"+o.id,"maplink","🗺️ Στον χάρτη");m.onclick=ev=>ev.stopPropagation();t.appendChild(m);g.appendChild(t)});
    page.appendChild(g)}

  // ---- Τέχνη ----
  function artFig(a,small){
    const f=el("figure","art-fig"+(small?" small":""));const i=el("img");i.src=a.img;i.alt=a.t;i.loading="lazy";i.onerror=()=>i.remove();f.appendChild(i);
    const c=el("figcaption");c.append(document.createTextNode("Εικόνα: "+a.by+" · "+a.lic+" · "),ext(a.src,"Wikimedia Commons"));f.appendChild(c);return f}
  function artCard(a){
    const d=el("article","art");d.id=a.id;d.appendChild(artFig(a));
    const t=el("div","art-text");t.append(el("span","badge "+(a.anc?"b-anc":"b-mod"),a.anc?"Αρχαίο έργο":"Νεότερο έργο"),el("h3",null,a.t));
    const dl=el("dl");[["Καλλιτέχνης",a.a],["Χρονολογία",a.d],["Πού βρίσκεται",a.m]].forEach(([k,v])=>{dl.append(el("dt",null,k),el("dd",null,v))});t.appendChild(dl);
    if(a.n)t.appendChild(el("p",null,a.n));
    const v=el("p","art-src");const b=el("span","vbadge mini","✓");b.title="Μουσείο και χρονολογία ελέγχθηκαν στη Wikipedia";v.append(b,document.createTextNode(" Μουσείο και χρονολογία: "),ext(a.wp,"Wikipedia"));t.appendChild(v);
    t.appendChild(chips(a.ids));d.appendChild(t);return d}
  function art(){
    head("Η μυθολογία στην τέχνη","Τριάντα διάσημα έργα, αρχαία και νεότερα, με τον μύθο που απεικονίζουν και το μουσείο όπου βρίσκονται.");
    page.appendChild(el("p","disclaimer","Οι εικόνες προέρχονται από το Wikimedia Commons και μπαίνουν μόνο όταν η άδειά τους είναι ελεύθερη (κοινό κτήμα, CC0, CC BY, CC BY-SA). Η άδεια και ο δημιουργός της φωτογραφίας γράφονται κάτω από κάθε εικόνα."));
    const bar=el("div","subnav");const box=el("div","arts");
    const draw=k=>{box.innerHTML="";ARTWORKS.filter(a=>k==="all"||(k==="anc")===a.anc).forEach(a=>box.appendChild(artCard(a)));[...bar.children].forEach(c=>c.classList.toggle("active",c.dataset.k===k))};
    [["all","Όλα"],["anc","Αρχαία έργα"],["mod","Νεότερα έργα"]].forEach(([k,t])=>{const l=link("#/art",null,t);l.dataset.k=k;l.onclick=ev=>{ev.preventDefault();draw(k)};bar.appendChild(l)});
    page.append(bar,box);draw("all")}

  // ---- Για παιδιά ----
  function kidsBox(id){const s=KIDS[id];if(!s)return null;const b=el("div","kids-box");b.append(el("strong",null,"🧒 Με απλά λόγια"),el("p",null,s));return b}
  function kids(){
    head("Για παιδιά","Απλές ιστορίες και ένα εύκολο κουίζ.");
    if(!Prefs.get("kids",false)){const p=el("p","hint","Συμβουλή: πάτησε «🧒 Για παιδιά» πάνω δεξιά για να βλέπεις απλές περιλήψεις σε κάθε καρτέλα.");page.appendChild(p)}
    page.appendChild(el("h3","page-title","🎯 Εύκολο κουίζ"));
    const qz=el("div","kids-quiz");page.appendChild(qz);
    let order=[...KIDS_QUIZ].sort(()=>Math.random()-0.5).slice(0,10),n=0,score=0;
    function next(){qz.innerHTML="";
      if(n>=order.length){if(typeof Progress!=="undefined")Progress.kidsDone();qz.append(el("p","kq-end","Τέλος! Βρήκες "+score+" από "+order.length+(score>=8?" 🌟 Μπράβο!":score>=5?" 👍 Πολύ καλά!":" Δοκίμασε ξανά!")));const again=el("button","kq-btn","Ξανά από την αρχή");again.onclick=()=>{order=[...KIDS_QUIZ].sort(()=>Math.random()-0.5).slice(0,10);n=0;score=0;next()};qz.appendChild(again);return}
      const [q,a,o,id]=order[n];qz.append(el("p","kq-count","Ερώτηση "+(n+1)+" από "+order.length),el("h4",null,q));
      const opts=el("div","kq-opts");[a,...o].sort(()=>Math.random()-0.5).forEach(x=>{const b=el("button","kq-btn",x);b.onclick=()=>{
        [...opts.children].forEach(c=>{c.disabled=true;if(c.textContent===a)c.classList.add("ok")});
        if(x===a)score++;else b.classList.add("no");
        const fb=el("p","kq-fb",(x===a?"✔ Σωστά! ":"✘ Η σωστή απάντηση: "+a+". ")+(KIDS[id]||""));qz.appendChild(fb);
        const nb=el("button","kq-next","Επόμενη ›");nb.onclick=()=>{n++;next()};qz.appendChild(nb)};opts.appendChild(b)});
      qz.appendChild(opts)}
    next();
    page.appendChild(el("h3","page-title","📖 Μικρές ιστορίες"));
    const grid=el("div","kids-grid");Object.keys(KIDS).forEach(id=>{const e=BYID[id];const a=link("#/e/"+id,"kids-card");a.append(el("span","k-ic",e.icon),el("b",null,e.name),el("p",null,KIDS[id]));grid.appendChild(a)});page.appendChild(grid)}

  // ---- σύνδεση με καρτέλες ----
  const quotesFor=id=>QUOTES.filter(q=>q.ids.includes(id));
  const artFor=id=>ARTWORKS.filter(a=>a.ids.includes(id));
  const regionsFor=id=>REGIONS.filter(r=>r.ids.includes(id));
  return {settingsBar,quotes,quoteBox,regions,art,artCard,artFig,kids,kidsBox,quotesFor,artFor,regionsFor}
}
