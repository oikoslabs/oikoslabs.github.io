// Σελίδες των πρόσθετων λειτουργιών. Καλείται από το app.js με βοηθητικές συναρτήσεις.
function Features(U){
  const {el,link,card,setCrumbs,show,page}=U;
  const SVGNS="http://www.w3.org/2000/svg";
  const sv=(t,a)=>{const e=document.createElementNS(SVGNS,t);for(const k in a)e.setAttribute(k,a[k]);return e};
  const head=(title,sub,cr)=>{setCrumbs([["Αρχική","#/"],[cr||title]]);show("page");page.innerHTML="";
    page.append(el("h2","page-title",title));if(sub)page.append(el("p","page-sub",sub))};
  const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
  const first=s=>s.split(". ")[0].replace(/\.$/,"")+".";

  // ---- Μύθος της ημέρας ----
  function daily(){
    const {e,m}=mythOfDay();const b=el("section","daily");
    b.append(el("div","d-label","📜 Μύθος της ημέρας"),el("h3",null,m.title),el("p",null,m.text[0]));
    const a=link("#/e/"+e.id,"d-link","Διάβασε τον μύθο στην καρτέλα «"+e.name+"» ›");b.appendChild(a);return b}

  // Τοποθέτηση ετικετών χωρίς επικαλύψεις: για κάθε ετικέτα δοκιμάζονται 8 θέσεις γύρω από τον σταθμό
  // και κρατιέται η πρώτη που δεν πέφτει πάνω σε άλλη ετικέτα ή σταθμό· αν καμία δεν χωρά, η λιγότερο κακή.
  function placeLabels(L,pts,W,H){const boxes=[];const FS=10,CW=5.6;
    const hit=(a,b)=>a.x<b.x+b.w&&b.x<a.x+a.w&&a.y<b.y+b.h&&b.y<a.y+a.h;
    const ptBoxes=pts.map(([x,y])=>({x:x-4,y:y-4,w:8,h:8}));
    L.sort((a,b)=>a.x-b.x).forEach(l=>{const w=l.txt.length*CW+4,h=FS+2;
      const C=[[6,-5,"start"],[6,10,"start"],[-6,-5,"end"],[-6,10,"end"],[0,-9,"middle"],[0,17,"middle"],[8,2,"start"],[-8,2,"end"],[6,-16,"start"],[-6,-16,"end"],[6,21,"start"],[-6,21,"end"]];
      let best=null,bs=1e9;
      for(const [dx,dy,an] of C){const tx=l.x+dx,ty=l.y+dy;const bx=an==="start"?tx:an==="end"?tx-w:tx-w/2;const b={x:bx,y:ty-FS,w,h};
        let s=0;if(b.x<0||b.x+b.w>W||b.y<0||b.y+b.h>H)s+=50;boxes.forEach(o=>{if(hit(b,o))s+=10});ptBoxes.forEach(o=>{if(hit(b,o))s+=3});
        if(s<bs){bs=s;best={tx,ty,an,b}}if(s===0)break}
      boxes.push(best.b);l.ok=bs<10;
      const t=sv("text",{x:best.tx.toFixed(1),y:best.ty.toFixed(1),"text-anchor":best.an,class:"stop-label"+(l.bat?" battle":"")});t.textContent=l.txt;l.grp.appendChild(t)});
    placeLabels.last=L}

  // ---- Χάρτης ----
  function map(view,sub){
    const alex=view==="alexander";const reg=view==="r"&&typeof REGIONS!=="undefined"?REGIONS.find(r=>r.id===sub):null;
    if(alex){setCrumbs([["Αρχική","#/"],["Χάρτης","#/map"],["Εκστρατεία του Αλεξάνδρου"]]);show("page");page.innerHTML="";
      page.append(el("h2","page-title","Η εκστρατεία του Μεγάλου Αλεξάνδρου"),el("p","page-sub","Ιστορική διαδρομή (334–323 π.Χ.). Πάτησε έναν σταθμό για την καρτέλα του Αλεξάνδρου."))}
    else if(reg){setCrumbs([["Αρχική","#/"],["Μύθοι ανά περιοχή","#/regions"],[reg.name,"#/regions/"+reg.id],["Χάρτης"]]);show("page");page.innerHTML="";page.append(el("h2","page-title","Χάρτης: "+reg.name),el("p","page-sub",reg.desc))}
    else head("Χάρτης του μυθικού κόσμου","Πάτησε ένα σημείο για να ανοίξει η καρτέλα του. Ενεργοποίησε ή απενεργοποίησε τις διαδρομές.","Χάρτης");
    const tabs=el("div","subnav");tabs.append(link("#/map",alex?"":"active","🗺️ Μυθικός κόσμος"),link("#/map/alexander",alex?"active":"","👑 Εκστρατεία του Αλεξάνδρου (ιστορική)"));page.appendChild(tabs);
    const g=alex?MAP_GEO_WIDE:MAP_GEO;const XY=(lon,lat)=>[(lon-g.l0)*g.k*g.c,(g.b1-lat)*g.k];
    if(alex)page.appendChild(el("p","disclaimer hist","🏛️ Ιστορική διαδρομή, όχι μύθος. "+ALEX_ROUTE.note));
    else page.appendChild(el("p","disclaimer","⚠️ Οι ταυτίσεις των μυθικών τόπων με πραγματικές τοποθεσίες είναι παραδοσιακές και αβέβαιες. Ιδίως για τις διαδρομές του Οδυσσέα και των Αργοναυτών, ήδη οι αρχαίοι συγγραφείς διαφωνούσαν· ο χάρτης δείχνει τις πιο γνωστές εκδοχές, κατά προσέγγιση."));
    const ctr=el("div","map-ctrl");page.appendChild(ctr);
    const wrap=el("div","map-wrap");page.appendChild(wrap);
    const svg=sv("svg",{viewBox:`0 0 ${g.w} ${g.h}`,id:"map-svg",role:"img","aria-label":"Χάρτης της Μεσογείου"});
    svg.append(sv("rect",{x:0,y:0,width:g.w,height:g.h,class:"sea"}),sv("path",{d:g.land,class:"land"}));
    if(!alex&&typeof REGIONS!=="undefined")REGIONS.forEach(r=>{const [x,y]=XY(r.lon,r.lat);const on=reg&&reg.id===r.id;if(reg&&!on)return;
      const a=sv("a",{href:"#/regions/"+r.id,class:"region"+(on?" on":""),"data-region":r.id});a.append(sv("ellipse",{cx:x,cy:y,rx:r.r*g.k*g.c,ry:r.r*g.k}));
      if(on){const t=sv("text",{x:x,y:y-r.r*g.k-4,"text-anchor":"middle",class:"region-label"});t.textContent=r.name;a.appendChild(t)}
      const tt=sv("title");tt.textContent="Περιοχή: "+r.name;a.appendChild(tt);svg.appendChild(a)});
    const info=el("div","map-info","Πέρασε πάνω από έναν σταθμό για να δεις την ταύτιση.");
    const ROUTES=alex?[Object.assign({id:"alexander",link:"alexander"},ALEX_ROUTE)]:MAP_ROUTES;
    const LABS=[];
    ROUTES.forEach(r=>{
      const grp=sv("g",{class:"route",id:"route-"+r.id});
      const pts=r.stops.map(s=>XY(s[1],s[2]));
      const cut=r.retFrom||pts.length;
      const mk=(a,cls)=>grp.appendChild(sv("polyline",{points:a.map(p=>p.join(",")).join(" "),class:cls,stroke:r.color}));
      mk(pts.slice(0,cut),"r-out");if(r.retFrom)mk(pts.slice(cut-1),"r-ret");
      const seen=new Set();
      r.stops.forEach((s,i)=>{const [x,y]=pts[i];const bat=s[3]==="battle";const c=sv("circle",{cx:x,cy:y,r:alex?(bat?5:3.6):3.2,fill:bat?"#c0392b":r.color,class:"stop"+(bat?" battle":"")});
        const short=s[0].replace(/^⚔️ /,"").replace(/ \(.*$/,"");
        if(alex&&!seen.has(short)){seen.add(short);LABS.push({x,y,txt:(bat?"⚔ ":"")+short,bat,grp})}
        const tt=sv("title");tt.textContent=(i+1)+". "+s[0];c.appendChild(tt);
        c.addEventListener("mouseenter",()=>{info.textContent=r.title+" — "+(i+1)+". "+s[0]});
        c.addEventListener("click",()=>{location.hash="#/e/"+(s[3]&&s[3]!=="battle"?s[3]:r.link)});grp.appendChild(c)});
      svg.appendChild(grp);
      const lab=el("label","rt");const cb=el("input");cb.type="checkbox";cb.checked=true;cb.onchange=()=>{grp.style.display=cb.checked?"":"none"};
      const sw=el("b");sw.style.background=r.color;lab.append(cb,sw,document.createTextNode(" "+r.title+(r.retFrom?" (διακεκομμένη: επιστροφή)":"")));ctr.appendChild(lab)});
    if(alex)placeLabels(LABS,ROUTES.flatMap(r=>r.stops.map(s=>XY(s[1],s[2]))),g.w,g.h);
    (alex?[]:MAP_POINTS).forEach(p=>{const e=BYID[p.id];if(!e)return;const [x,y]=XY(p.lon,p.lat);
      const a=sv("a",{href:"#/e/"+p.id,class:"place"+(p.hist?" hist":""),"data-id":p.id});
      a.append(sv("circle",{cx:x,cy:y,r:6}));const t=sv("text",{x:x+8,y:y+4+(p.dy||0)});t.textContent=p.label||e.name.replace(/ \(.*\)/,"");a.appendChild(t);
      const tt=sv("title");tt.textContent=e.name+" — "+e.tag;a.appendChild(tt);
      a.addEventListener("click",ev=>{ev.preventDefault();location.hash="#/e/"+p.id});
      a.addEventListener("mouseenter",()=>{info.textContent=e.name+": "+(p.note||e.tag)});svg.appendChild(a)});
    wrap.appendChild(svg);page.appendChild(info);
    if(!alex&&typeof REGIONS!=="undefined"){const rb=el("div","chips links region-chips");rb.appendChild(el("span","rc-l","📍 Περιοχές:"));
      if(reg)rb.appendChild(link("#/map",null,"Όλος ο χάρτης"));REGIONS.forEach(r=>rb.appendChild(link("#/map/r/"+r.id,reg&&reg.id===r.id?"active":"",r.name)));page.insertBefore(rb,wrap)}
    const notes=el("div","map-notes");
    ROUTES.forEach(r=>{const d=el("div");d.append(el("h4",null,r.title),el("p",null,r.note));
      const ol=el("ol");r.stops.forEach(s=>ol.appendChild(el("li",null,s[0])));d.appendChild(ol);d.appendChild(link("#/e/"+r.link,null,"Η καρτέλα του μύθου ›"));notes.appendChild(d)});
    page.appendChild(notes);
    page.appendChild(el("p","hint","Ακτογραμμές: Natural Earth (public domain)."));
  }

  // ---- Χρονολόγιο ----
  function timeline(){
    head("Χρονολόγιο του μυθικού κόσμου","Από το Χάος ως την επιστροφή του Οδυσσέα στην Ιθάκη. Πάτησε ένα γεγονός για λεπτομέρειες.","Χρονολόγιο");
    page.appendChild(el("p","disclaimer","Η σειρά ακολουθεί τη συμβατική χρονολόγηση των μυθογράφων (Ησίοδος, Απολλόδωρος). Ο μύθος δεν έχει ακριβή χρονολογία· αρκετά γεγονότα της ηρωικής εποχής θεωρούνται σύγχρονα (π.χ. ο Ηρακλής και ο Θησέας συμμετέχουν, κατά ορισμένες πηγές, στην Αργοναυτική εκστρατεία)."));
    const bar=el("div","subnav tl-filter");const all=link("#",null,"Όλα");bar.appendChild(all);
    const tl=el("div","timeline");
    TIMELINE.forEach((era,ei)=>{const sec=el("section","tl-era");sec.dataset.era=ei;if(era.hist)sec.classList.add("hist");sec.appendChild(el("h3",null,era.era+(era.hist?" · 🏛️ ιστορικά πρόσωπα και γεγονότα":"")));
      const a=link("#",null,era.era);a.onclick=ev=>{ev.preventDefault();[...tl.children].forEach(c=>c.hidden=c!==sec);[...bar.children].forEach(c=>c.classList.toggle("active",c===a))};bar.appendChild(a);
      era.items.forEach(it=>{const d=el("details","tl-item"+(it.hist?" hist":""));const s=el("summary",null,it.t);if(it.hist)s.prepend(el("span","hbadge","ΙΣΤΟΡΙΚΟ"));d.appendChild(s);d.appendChild(el("p",null,it.x));
        const ch=el("div","chips links");it.ids.filter(i=>BYID[i]).forEach(i=>ch.appendChild(link("#/e/"+i,null,BYID[i].name)));
        if(it.map)ch.appendChild(link(typeof it.map==="string"?it.map:"#/map","maplink","🗺️ Στον χάρτη"));d.appendChild(ch);sec.appendChild(d)});
      tl.appendChild(sec)});
    all.onclick=ev=>{ev.preventDefault();[...tl.children].forEach(c=>c.hidden=false);[...bar.children].forEach(c=>c.classList.toggle("active",c===all))};all.classList.add("active");
    page.append(bar,tl);
  }

  // ---- Αγαπημένα ----
  function fav(){
    const ids=Fav.all().filter(i=>BYID[i]);
    head("Αγαπημένα",ids.length?ids.length+(ids.length===1?" αποθηκευμένη καρτέλα":" αποθηκευμένες καρτέλες"):"Δεν έχεις ακόμα αγαπημένα. Πάτησε «☆ Προσθήκη στα αγαπημένα» σε μια καρτέλα.");
    const grid=el("section","grid");ids.forEach(i=>grid.appendChild(card(BYID[i])));page.appendChild(grid);
    page.appendChild(el("p","hint","Τα αγαπημένα αποθηκεύονται μόνο σε αυτόν τον φυλλομετρητή (localStorage)."));
  }

  // ---- Κουίζ ----
  const LV={1:"Εύκολο",2:"Μέτριο",3:"Δύσκολο"};
  const secOf=id=>{const l=locate(id);return l?l.s.id:null};
  const label=s=>s.replace(/\s*\(.*\)\s*$/,"").split(" — ")[0].trim();
  function generated(){
    const Q=[],E=ENTRIES;
    const pick=(pool,n,bad)=>shuffle(pool.filter(x=>!bad(x))).slice(0,n);
    E.forEach(e=>{const sec=secOf(e.id);
      // 1: ταυτότητα από τον χαρακτηρισμό
      const same=E.filter(o=>o.cat===e.cat&&o.id!==e.id);
      if(same.length>=3)Q.push({sec,lv:1,q:"Ποιος ή ποια (ή ποιο) περιγράφεται ως «"+e.tag+"»;",a:e.name,o:pick(same,3,()=>false).map(o=>o.name),x:first(e.desc),id:e.id});
      // 2: γονείς (μόνο όπου δεν υπάρχει εναλλακτική παράδοση)
      if(e.parents&&e.parents.length&&!(e.altParents&&e.altParents.length)){
        const ans=e.parents.map(p=>BYID[p]&&BYID[p].name).filter(Boolean).join(" και ");
        const others=[...new Set(E.filter(o=>o.parents&&o.parents.length&&o.parents.join()!==e.parents.join()).map(o=>o.parents.map(p=>BYID[p]&&BYID[p].name).filter(Boolean).join(" και ")))].filter(x=>x&&x!==ans);
        if(ans&&others.length>=3)Q.push({sec,lv:2,q:"Ποιοι αναφέρονται ως γονείς του προσώπου «"+e.name+"»"+(e.parents.length===1?" (ένας γονέας)":"")+";",a:ans,o:shuffle(others).slice(0,3),x:(e.familyNote||first(e.desc)),id:e.id})}
      // 2: σύμβολα
      (e.symbols||[]).slice(0,2).forEach(s=>{const k=label(s).toLowerCase();if(k.length<3)return;
        const pool=E.filter(o=>o.id!==e.id&&o.cat===e.cat&&!(o.symbols||[]).some(x=>label(x).toLowerCase()===k));
        if(pool.length>=3)Q.push({sec,lv:2,q:"Σε ποιον ή ποια συνδέεται το σύμβολο «"+label(s)+"»;",a:e.name,o:pick(pool,3,()=>false).map(o=>o.name),x:"Σύμβολα: "+e.symbols.join(", ")+".",id:e.id})});
      // 3: επίθετα
      (e.epithets||[]).slice(0,3).forEach(s=>{const k=label(s);if(k.length<3)return;
        const pool=E.filter(o=>o.id!==e.id&&o.cat===e.cat&&!(o.epithets||[]).some(x=>label(x)===k));
        if(pool.length>=3)Q.push({sec,lv:3,q:"Σε ποιον ή ποια αποδίδεται το επίθετο «"+k+"»;",a:e.name,o:pick(pool,3,()=>false).map(o=>o.name),x:"«"+s+"» — επίθετο του προσώπου «"+e.name+"».",id:e.id})});
      // 3: παιδιά
      const kids=(e.children||[]).filter(i=>BYID[i]);
      if(kids.length){const k=BYID[kids[Math.floor(Math.random()*kids.length)]];
        const pool=E.filter(o=>o.cat===k.cat&&!kids.includes(o.id)&&o.id!==e.id&&!(o.parents||[]).includes(e.id)&&!(o.altParents||[]).includes(e.id));
        if(pool.length>=3)Q.push({sec,lv:3,q:"Ποιο από τα παρακάτω πρόσωπα είναι παιδί του προσώπου «"+e.name+"»;",a:k.name,o:pick(pool,3,()=>false).map(o=>o.name),x:"Παιδιά: "+kids.map(i=>BYID[i].name).join(", ")+".",id:k.id})}
    });
    // λέξεις
    const wn=WORDS.filter(w=>w.id&&BYID[w.id]);
    wn.forEach((w,i)=>{const ans=BYID[w.id].name;const pool=[...new Set(wn.filter(o=>BYID[o.id].name!==ans).map(o=>BYID[o.id].name))];
      Q.push({sec:"words",lv:i<22?1:2,q:"Η λέξη ή έκφραση «"+w.w+"» συνδέεται με την καρτέλα…",a:ans,o:shuffle(pool).slice(0,3),x:w.e,id:w.id})});
    WORDS.forEach(w=>{const pool=WORDS.filter(o=>o!==w).map(o=>o.m);Q.push({sec:"words",lv:3,q:"Τι σημαίνει σήμερα «"+w.w+"»;",a:w.m,o:shuffle(pool).slice(0,3),x:w.e,id:w.id})});
    // ρωμαϊκά ονόματα
    const rm=Object.entries(ROMAN).filter(([id,r])=>BYID[id]&&!r[2]);
    rm.forEach(([id,r])=>{const pool=rm.filter(([o])=>o!==id).map(([,x])=>x[0]+" ("+x[1]+")");const a=r[0]+" ("+r[1]+")";
      Q.push({sec:secOf(id),lv:2,q:"Ποιο είναι το ρωμαϊκό όνομα: "+BYID[id].name+";",a,o:shuffle(pool).slice(0,3),x:BYID[id].name+" = "+a+".",id});
      Q.push({sec:secOf(id),lv:3,q:"Σε ποιον Έλληνα θεό ή ήρωα αντιστοιχεί ο ρωμαϊκός «"+r[1]+"»;",a:BYID[id].name,o:shuffle(rm.filter(([o])=>o!==id).map(([o])=>BYID[o].name)).slice(0,3),x:r[1]+" = "+BYID[id].name+".",id})});
    return Q;
  }
  function quiz(){
    head("Κουίζ μυθολογίας","Διάλεξε ενότητα και επίπεδο. Κάθε γύρος έχει 10 ερωτήσεις.","Κουίζ");
    const st={sec:"all",lv:1};const box=el("div","quiz");
    const opts=el("div","quiz-opts");
    const mkSel=(lab,items,key)=>{const w=el("div","qo");w.appendChild(el("strong",null,lab));
      items.forEach(([v,t])=>{const b=el("button",null,t);b.dataset.v=v;b.onclick=()=>{st[key]=isNaN(v)?v:+v;[...w.querySelectorAll("button")].forEach(x=>x.classList.toggle("active",x===b))};if(String(st[key])===String(v))b.classList.add("active");w.appendChild(b)});return w};
    opts.append(mkSel("Ενότητα:",[["all","Όλες"],...SECTIONS.map(s=>[s.id,s.title]),["words","Λέξεις"]],"sec"),mkSel("Επίπεδο:",[[1,LV[1]],[2,LV[2]],[3,LV[3]]],"lv"));
    const start=el("button","quiz-start","Ξεκίνα");opts.appendChild(start);
    page.append(opts,box);
    start.onclick=()=>run();
    function run(){
      const pool=[...QUIZ_HAND.map(q=>Object.assign({hand:true},q)),...generated()].filter(q=>q.lv===st.lv&&(st.sec==="all"||q.sec===st.sec));
      const hand=shuffle(pool.filter(q=>q.hand)).slice(0,3),gen=shuffle(pool.filter(q=>!q.hand));
      const qs=shuffle([...hand,...gen].slice(0,10));
      let i=0,score=0;box.innerHTML="";
      if(!qs.length){box.appendChild(el("p",null,"Δεν υπάρχουν αρκετές ερωτήσεις για αυτόν τον συνδυασμό."));return}
      const next=()=>{box.innerHTML="";if(i>=qs.length)return end();
        const q=qs[i];const c=el("div","q-card");
        c.append(el("div","q-meta","Ερώτηση "+(i+1)+" από "+qs.length+" · "+LV[q.lv]+" · Βαθμολογία: "+score),el("h3",null,q.q));
        const ans=el("div","q-ans");const ex=el("div","q-ex");
        shuffle([q.a,...q.o]).forEach(o=>{const b=el("button",null,o);b.onclick=()=>{
          [...ans.children].forEach(x=>{x.disabled=true;if(x.textContent===q.a)x.classList.add("right")});
          if(typeof Progress!=="undefined")Progress.answer(o===q.a);if(o===q.a){score++;ex.appendChild(el("strong","ok","✔ Σωστά!"))}else{b.classList.add("wrong");ex.appendChild(el("strong","no","✘ Λάθος. Σωστή απάντηση: "+q.a))}
          ex.appendChild(el("p",null,q.x));if(q.id&&BYID[q.id])ex.appendChild(link("#/e/"+q.id,null,"Δες την καρτέλα «"+BYID[q.id].name+"» ›"));
          const n=el("button","q-next",i+1<qs.length?"Επόμενη ›":"Αποτέλεσμα ›");n.onclick=()=>{i++;next()};ex.appendChild(n)};ans.appendChild(b)});
        c.append(ans,ex);box.appendChild(c)};
      const end=()=>{const c=el("div","q-card q-end");const pct=Math.round(100*score/qs.length);
        c.append(el("h3",null,"Βαθμολογία: "+score+" / "+qs.length+" ("+pct+"%)"),el("p",null,pct>=80?"Εξαιρετικά! Γνωρίζεις καλά τη μυθολογία.":pct>=50?"Καλή προσπάθεια!":"Συνέχισε να διαβάζεις τις καρτέλες και δοκίμασε ξανά."));
        const again=el("button","quiz-start","Νέος γύρος");again.onclick=run;c.appendChild(again);if(typeof Progress!=="undefined"){Progress.quizDone(score,qs.length);c.appendChild(Share.bar("Πέτυχα "+score+"/"+qs.length+" στο κουίζ ελληνικής μυθολογίας! Δοκίμασε κι εσύ:",Share.appUrl("#/quiz"),"Κοινοποίηση αποτελέσματος"))}box.appendChild(c)};
      next();
    }
  }
  // ---- Λέξεις ----
  function wordList(list){const box=el("div","words");
    list.forEach(w=>{const d=el("article","word");d.append(el("h3",null,w.w),el("p","w-mean",w.m),el("p","w-ety","Προέλευση: "+w.e));
      if(w.id&&BYID[w.id])d.appendChild(link("#/e/"+w.id,"w-link","→ "+BYID[w.id].name));box.appendChild(d)});return box}
  function words(){
    head("Λέξεις από τη μυθολογία",WORDS.length+" σύγχρονες λέξεις και εκφράσεις με την προέλευσή τους.");
    const inp=el("input","w-filter");inp.type="search";inp.placeholder="Φιλτράρισμα λέξεων…";page.appendChild(inp);
    const nn=s=>String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");
    const sorted=WORDS.slice().sort((a,b)=>a.w.localeCompare(b.w,"el"));let box=wordList(sorted);page.appendChild(box);
    inp.oninput=()=>{const q=nn(inp.value);const nb=wordList(sorted.filter(w=>nn(w.w+" "+w.m+" "+w.e).includes(q)));box.replaceWith(nb);box=nb};
    page.appendChild(el("p","hint","Όπου η προέλευση μιας λέξης είναι αβέβαιη, σημειώνεται ρητά."));
  }
  // ---- Ελληνικοί/Ρωμαίοι θεοί ----
  function roman(){
    head("Ελληνικοί και Ρωμαίοι θεοί","Οι Ρωμαίοι ταύτισαν πολλούς δικούς τους θεούς με τους ελληνικούς (interpretatio Romana). Η ταύτιση δεν είναι πάντα πλήρης: πολλές ρωμαϊκές θεότητες είχαν δική τους, ανεξάρτητη αρχή και λατρεία.");
    const t=el("table","roman");const hr=el("tr");["Ελληνικό όνομα","Ρωμαϊκό όνομα","Λατινικά","Σημείωση"].forEach(h=>hr.appendChild(el("th",null,h)));t.appendChild(hr);
    Object.entries(ROMAN).forEach(([id,r])=>{const e=BYID[id];if(!e)return;const tr=el("tr");const td=el("td");td.appendChild(link("#/e/"+id,null,e.name));
      tr.append(td,el("td",null,r[0]),el("td","lat",r[1]),el("td",null,r[2]?"Μερική ταύτιση":(CATEGORIES[e.cat])));t.appendChild(tr)});
    const w=el("div","table-wrap");w.appendChild(t);page.appendChild(w);
  }
  // ---- Διάγραμμα αστέρων (προβολή στο εφαπτόμενο επίπεδο) ----
  function starChart(e){
    const S=e.stars,rad=Math.PI/180;const ra0=S.reduce((a,s)=>a+s[1],0)/S.length*15*rad,de0=S.reduce((a,s)=>a+s[2],0)/S.length*rad;
    let P=S.map(s=>{const a=s[1]*15*rad,d=s[2]*rad;const c=Math.sin(de0)*Math.sin(d)+Math.cos(de0)*Math.cos(d)*Math.cos(a-ra0);
      return[-(Math.cos(d)*Math.sin(a-ra0))/c,-(Math.cos(de0)*Math.sin(d)-Math.sin(de0)*Math.cos(d)*Math.cos(a-ra0))/c]});
    const xs=P.map(p=>p[0]),ys=P.map(p=>p[1]);const W=420,H=300,m=40;const sx=Math.max(...xs)-Math.min(...xs)||1,sy=Math.max(...ys)-Math.min(...ys)||1;const k=Math.min((W-2*m)/sx,(H-2*m)/sy);
    const ox=(W-sx*k)/2-Math.min(...xs)*k,oy=(H-sy*k)/2-Math.min(...ys)*k;P=P.map(p=>[p[0]*k+ox,p[1]*k+oy]);
    const svg=sv("svg",{viewBox:`0 0 ${W} ${H}`,class:"starchart",role:"img","aria-label":"Διάγραμμα αστέρων: "+e.name});
    svg.appendChild(sv("rect",{x:0,y:0,width:W,height:H,rx:12,class:"sky"}));
    e.lines.forEach(([a,b])=>svg.appendChild(sv("line",{x1:P[a][0],y1:P[a][1],x2:P[b][0],y2:P[b][1],class:"cl"})));
    S.forEach((s,i)=>{svg.appendChild(sv("circle",{cx:P[i][0],cy:P[i][1],r:i===0?4.5:3.5,class:"st"}));const t=sv("text",{x:P[i][0]+6,y:P[i][1]-6});t.textContent=s[0];svg.appendChild(t)});
    const f=el("figure","chart");f.appendChild(svg);f.appendChild(el("figcaption",null,"Σχηματικό διάγραμμα με τις θέσεις των κύριων αστέρων (κατά προσέγγιση), όπως φαίνονται στον ουρανό· οι γραμμές είναι συμβατικές."));return f}
  return {daily,map,quiz,timeline,fav,generated,words,wordList,roman,starChart};
}
