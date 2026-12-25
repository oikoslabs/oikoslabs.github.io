// Πλοήγηση με hash routing: #/ · #/c/<ενότητα> · #/c/<ενότητα>/<ομάδα> · #/e/<id> · #/tree[/<δέντρο>] · #/s/<αναζήτηση>
(function(){
  const $=id=>document.getElementById(id);
  const page=$("view-page"), tree=$("view-tree"), crumbs=$("crumbs"), search=$("search");
  const norm=s=>String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/ς/g,"σ");
  const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
  const link=(href,cls,txt)=>{const a=el("a",cls,txt);a.href=href;return a};
  const haystack=e=>norm([e.name,e.tag,e.roman||"",e.life||"",...(e.history||[]).flatMap(m=>[m.title,...m.text]),e.desc,e.origin||"",e.cult||"",...(e.symbols||[]),...(e.epithets||[]),
    ...(e.myths||[]).flatMap(m=>[m.title,...m.text]),...(e.frags||[]).flatMap(f=>[f.gr,f.el,f.ref])].join(" "));
  ENTRIES.forEach(e=>{e._h=haystack(e)});
  const secById=id=>SECTIONS.find(s=>s.id===id);
  const secCount=s=>new Set(s.groups.flatMap(groupIds)).size;
  const go=h=>{if(location.hash!==h)location.hash=h;else route()};

  function setCrumbs(items){
    crumbs.innerHTML="";
    items.forEach(([txt,href],i)=>{
      if(i)crumbs.appendChild(el("span","sep","›"));
      crumbs.appendChild(href&&i<items.length-1?link(href,null,txt):el("span","cur",txt));
    });
  }
  function card(e){
    const c=link("#/e/"+e.id,"card");
    c.append(thumb(e,"icon"),el("span","badge b-"+e.cat,CATEGORIES[e.cat]),el("h3",null,e.name),
      el("small",null,e.tag),el("p",null,e.desc.split(". ")[0].replace(/\.$/,"")+"."));
    return c;
  }
  function thumb(e,cls){const im=IMAGES[e.id];if(!im)return el("div",cls,e.icon);
    const i=el("img",cls+" thumb");i.src=im.src;i.alt=e.name;i.loading="lazy";const dm=typeof IMG_DIMS!=="undefined"&&IMG_DIMS[im.src];if(dm){i.width=dm[0];i.height=dm[1]}i.onerror=()=>i.replaceWith(el("div",cls,e.icon));return i}
  function figure(e){const im=IMAGES[e.id];if(!im)return el("div","icon big",e.icon);
    const f=el("figure","e-fig"),i=el("img");i.src=im.src;const dm=typeof IMG_DIMS!=="undefined"&&IMG_DIMS[im.src];if(dm){i.width=dm[0];i.height=dm[1]}i.alt=e.name;i.onerror=()=>f.replaceWith(el("div","icon big",e.icon));
    const c=el("figcaption");c.append(document.createTextNode(im.artist+" · "+im.license+" · "),link(im.page,null,"Wikimedia Commons"));
    c.lastChild.target="_blank";c.lastChild.rel="noopener";f.append(i,c);return f}
  // ---- ανάγνωση φωναχτά ----
  function speechBar(getText,label){
    const b=el("div","tts");const play=el("button","tts-play","🔊 "+(label||"Ανάγνωση"));
    const pause=el("button",null,"⏯");pause.title="Παύση / συνέχεια";const stop=el("button",null,"⏹");stop.title="Διακοπή";
    const rate=el("select");[["0.75","Αργά"],["1","Κανονικά"],["1.25","Γρήγορα"],["1.5","Πολύ γρήγορα"]].forEach(([v,t])=>{const o=el("option",null,t);o.value=v;if(+v===Speech.rate)o.selected=true;rate.appendChild(o)});
    rate.title="Ταχύτητα";const msg=el("span","tts-msg");
    rate.onchange=()=>{Speech.rate=+rate.value};
    play.onclick=()=>{if(!Speech.ok){msg.textContent="Ο φυλλομετρητής δεν υποστηρίζει ανάγνωση φωναχτά.";return}
      msg.textContent=Speech.voice()?"":"Δεν βρέθηκε ελληνική φωνή στο σύστημα· η ανάγνωση γίνεται με την προεπιλεγμένη φωνή και ίσως δεν είναι κατανοητή. Εγκαταστήστε ελληνική φωνή από τις ρυθμίσεις του συστήματος.";
      Speech.play(getText())};
    pause.onclick=()=>Speech.pause();stop.onclick=()=>Speech.stop();
    b.append(play,pause,stop,rate,msg);return b}
  function tile(href,icon,title,desc,count,cls){
    const t=link(href,"tile "+(cls||""));
    t.append(el("div","t-icon",icon),el("h3",null,title),el("p",null,desc));
    if(count!=null)t.appendChild(el("span","t-count",count+(count===1?" καταχώριση":" καταχωρίσεις")));
    return t;
  }
  function show(which){page.hidden=which!=="page";tree.hidden=which!=="tree";window.scrollTo(0,0)}

  function home(){
    setCrumbs([["Αρχική"]]);show("page");page.innerHTML="";
    page.appendChild(el("h2","page-title","Εξερεύνησε τη μυθολογία"));
    const g=el("div","tiles big");
    SECTIONS.forEach(s=>g.appendChild(tile("#/c/"+s.id,s.icon,s.title,s.desc,secCount(s))));
    g.appendChild(tile("#/tree","🌳","Γενεαλογικό δέντρο","Διαδραστικά δέντρα: θεοί, οίκος Περσέα–Ηρακλή, Ατρείδες, Θήβες, Κρήτη, τέρατα.",null,"tree-tile"));
    [["#/map","🗺️","Χάρτης","Διαδραστικός χάρτης τόπων και οι διαδρομές του Οδυσσέα και των Αργοναυτών."],
     ["#/quiz","❓","Κουίζ","Ερωτήσεις ανά κατηγορία σε τρία επίπεδα, με βαθμολογία και εξήγηση."],
     ["#/timeline","⏳","Χρονολόγιο","Από το Χάος ως τον νόστο του Οδυσσέα."],
     ["#/words","🔤","Λέξεις από τη μυθολογία","Σύγχρονες λέξεις και εκφράσεις με την ετυμολογία τους."],
     ["#/roman","🏛️","Ελληνικοί και Ρωμαίοι θεοί","Πίνακας αντιστοίχισης ονομάτων."],
     ["#/quotes","📖","Πρωτότυπα αποσπάσματα","Σύντομα χωρία από Όμηρο, Ησίοδο, Πίνδαρο και τραγικούς, με μετάφραση."],
     ["#/regions","📍","Μύθοι ανά περιοχή","Κρήτη, Αττική, Πελοπόννησος, Βοιωτία, Θεσσαλία και άλλες περιοχές."],
     ["#/art","🎨","Η μυθολογία στην τέχνη","Τριάντα διάσημα έργα, αρχαία και νεότερα, και πού βρίσκονται."],
     ["#/kids","🧒","Για παιδιά","Απλές ιστορίες και εύκολο κουίζ."],
     ["#/progress","🏅","Η πρόοδός μου","Καρτέλες που διάβασες, σερί στο κουίζ και επιτεύγματα."],
     ["#/fav","★","Αγαπημένα","Οι καρτέλες που αποθήκευσες ("+Fav.all().length+")."]].forEach(a=>g.appendChild(tile(...a,null,"tool-tile")));
    page.appendChild(g);
    page.insertBefore(X.daily(),g);
    const pv=el("p","home-privacy");pv.appendChild(link("#/privacy",null,"🔒 Απόρρητο: τι δεδομένα χρησιμοποιεί η εφαρμογή"));page.appendChild(pv);
  }
  function section(s){
    setCrumbs([["Αρχική","#/"],[s.title]]);show("page");page.innerHTML="";
    page.append(el("h2","page-title",s.icon+" "+s.title),el("p","page-sub",s.desc));
    const g=el("div","tiles");
    s.groups.forEach(gr=>{const ids=groupIds(gr);const t=tile("#/c/"+s.id+"/"+gr.id,BYID[ids[0]].icon,gr.title,gr.desc,ids.length);
      const pv=el("div","t-names",ids.slice(0,5).map(i=>BYID[i].name).join(" · ")+(ids.length>5?" …":""));t.appendChild(pv);g.appendChild(t)});
    page.appendChild(g);
  }
  function group(s,gr){
    setCrumbs([["Αρχική","#/"],[s.title,"#/c/"+s.id],[gr.title]]);show("page");page.innerHTML="";
    page.append(el("h2","page-title",gr.title),el("p","page-sub",gr.desc));
    const other=el("div","subnav");
    s.groups.forEach(o=>{const a=link("#/c/"+s.id+"/"+o.id,o.id===gr.id?"active":"",o.title);other.appendChild(a)});
    page.appendChild(other);
    const grid=el("section","grid");groupIds(gr).forEach(id=>grid.appendChild(card(BYID[id])));page.appendChild(grid);
  }
  function results(q){
    setCrumbs([["Αρχική","#/"],["Αναζήτηση: «"+q+"»"]]);show("page");page.innerHTML="";
    const nq=norm(q.trim());const list=ENTRIES.filter(e=>e._h.includes(nq));
    page.append(el("h2","page-title","Αποτελέσματα αναζήτησης"),el("p","page-sub",list.length+(list.length===1?" αποτέλεσμα":" αποτελέσματα")+" για «"+q+"»"));
    const grid=el("section","grid");list.forEach(e=>grid.appendChild(card(e)));
    const wl=WORDS.filter(w=>norm(w.w+" "+w.m+" "+w.e).includes(nq));
    if(!list.length&&!wl.length&&!QUOTES.some(x=>norm([x.au,x.w,x.gr,x.el,x.note||""].join(" ")).includes(nq))&&!ARTWORKS.some(x=>norm([x.t,x.a,x.m,x.n].join(" ")).includes(nq)))grid.appendChild(el("p",null,"Δεν βρέθηκαν αποτελέσματα."));
    page.appendChild(grid);
    if(wl.length){page.appendChild(el("h3","page-title","Λέξεις από τη μυθολογία"));page.appendChild(X.wordList(wl))}
    const ql=QUOTES.filter(x=>norm([x.au,x.w,x.gr,x.el,x.note||""].join(" ")).includes(nq));
    if(ql.length){page.appendChild(el("h3","page-title","Αποσπάσματα"));ql.forEach(x=>page.appendChild(Y.quoteBox(x,true)))}
    const al=ARTWORKS.filter(x=>norm([x.t,x.a,x.m,x.n].join(" ")).includes(nq));
    if(al.length){page.appendChild(el("h3","page-title","Έργα τέχνης"));al.forEach(x=>page.appendChild(Y.artCard(x)))}
  }

  // ---- σελίδα καρτέλας ----
  function chips(ids){const b=el("div","chips links");ids.filter(i=>BYID[i]).forEach(i=>b.appendChild(link("#/e/"+i,null,BYID[i].name)));return b}
  function listOf(items){const ul=el("ul","plain");items.forEach(i=>ul.appendChild(el("li",null,i)));return ul}
  const VB=()=>{const b=el("span","vbadge","✓ επαληθευμένο");b.title="Η παραπομπή ελέγχθηκε στο αρχαίο κείμενο";return b};
  // κείμενο με σήμα σε κάθε επαληθευμένη παραπομπή μέσα σε παρένθεση
  function citeText(tag,cls,text,e){const p=el(tag,cls);if(!e||!e.citesVerified){p.textContent=text;return p}
    const un=e.unverifiedCites||[];let last=0;const re=/\(([^()]*\d[^()]*)\)/g;let m;
    while((m=re.exec(text))){const end=m.index+m[0].length;p.appendChild(document.createTextNode(text.slice(last,end)));
      if(!un.includes(m[1].trim())){const b=el("span","vbadge mini","✓");b.title="επαληθευμένο: η παραπομπή ελέγχθηκε στο αρχαίο κείμενο";p.appendChild(b)}last=end}
    p.appendChild(document.createTextNode(text.slice(last)));return p}
  function citeList(items,e){const ul=el("ul","plain");items.forEach(i=>ul.appendChild(citeText("li",null,i,e)));return ul}
  function sourceList(items){const ul=el("ul","plain sources-list");items.forEach(x=>{const t=typeof x==="string"?x:x.t;const li=el("li",null,t);
    if(x&&x.verified){li.appendChild(document.createTextNode(" "));li.appendChild(VB())}ul.appendChild(li)});return ul}
  function famRows(e){
    const rows=[];
    const add=(label,ids,note)=>{const ok=(ids||[]).filter(i=>BYID[i]);if(!ok.length&&!note)return;
      const r=el("div","famrow");r.appendChild(el("strong",null,label));if(ok.length)r.appendChild(chips(ok));if(note)r.appendChild(citeText("p","note",note,e));rows.push(r)};
    add("Γονείς",e.parents,e.familyNote);
    if(e.altParents&&e.altParents.length)add("Γονείς κατά άλλη παράδοση",e.altParents);
    add("Σύζυγοι και σύντροφοι",e.spouses,e.spouseNote);
    add("Παιδιά",e.children);add("Αδέλφια (και ετεροθαλή)",e.siblings);
    return rows;
  }
  function entry(id){
    const e=BYID[id];if(!e)return home();
    const loc=locate(id);
    const cr=[["Αρχική","#/"]];if(loc){cr.push([loc.s.title,"#/c/"+loc.s.id],[loc.g.title,"#/c/"+loc.s.id+"/"+loc.g.id])}cr.push([e.name]);
    setCrumbs(cr);show("page");page.innerHTML="";
    const art=el("article","entry");
    const head=el("header","entry-head");
    head.append(figure(e),el("div","eh-text"));
    head.lastChild.append(el("span","badge b-"+e.cat,CATEGORIES[e.cat]),el("h2",null,e.name),el("em",null,e.tag));
    if(e.life)head.lastChild.appendChild(el("div","e-life","🕰️ "+e.life+(e.cat==="context"?" · ιστορική περίοδος":e.cat==="philosophers"?" · φιλόσοφος":" · ιστορικό πρόσωπο")));
    if(e.roman)head.lastChild.appendChild(el("div","e-roman","Ρωμαϊκό όνομα: "+e.roman));
    head.lastChild.appendChild(el("p","lead",e.desc));
    const fav=el("button","favbtn");const setF=()=>{const f=Fav.has(id);fav.textContent=f?"★ Στα αγαπημένα":"☆ Προσθήκη στα αγαπημένα";fav.classList.toggle("on",f)};
    fav.onclick=()=>{Fav.toggle(id);setF()};setF();
    const acts=el("div","e-actions");acts.append(fav,Share.bar(e.name+" — "+e.tag,Share.entryUrl(e.id)),Report.button(e),speechBar(()=>entryText(e),"Ανάγνωση καρτέλας"));head.lastChild.appendChild(acts);
    art.appendChild(head);
    if(Prefs.get("kids",false)){const kb=Y.kidsBox(id);if(kb)art.appendChild(kb)}
    const toc=el("nav","toc");art.appendChild(toc);
    const body=el("div","entry-body"),mainCol=el("div","e-main"),side=el("aside","e-side");
    body.append(mainCol,side);art.appendChild(body);
    let n=0;
    const sec=(col,title,content,cls)=>{const s=el("section","esec "+(cls||""));s.id="sec-"+(++n);s.appendChild(el("h3",null,title));
      if(typeof content==="string")s.appendChild(el("p",null,content));else if(content)s.appendChild(content);col.appendChild(s);
      const a=el("a",null,title);a.href="#";a.onclick=ev=>{ev.preventDefault();s.scrollIntoView({behavior:"smooth"})};toc.appendChild(a);return s};
    // πλαϊνή στήλη: σύντομα στοιχεία
    const fam=famRows(e);
    if(fam.length){const box=el("div");fam.forEach(r=>box.appendChild(r));sec(side,"Οικογένεια",box,"card-sec")}
    if(e.symbols&&e.symbols.length){const ch=el("div","chips");e.symbols.forEach(s=>ch.appendChild(el("span",null,s)));sec(side,"Σύμβολα",ch,"card-sec")}
    if(e.epithets&&e.epithets.length)sec(side,"Επίθετα",listOf(e.epithets),"card-sec");
    // κύρια στήλη
    const T={myths:["Πηγές και πλαίσιο"],places:["Τόπος και ιστορία"],historical:["Καταγωγή και πηγές","Κληρονομιά και τιμές","Θρύλοι και παραδόσεις (όχι ιστορικά τεκμηριωμένα)"],
      constellations:["Ο αστερισμός",null,"Μύθοι του αστερισμού"],festivals:["Ιστορία και οργάνωση","Τελετουργία και έθιμα","Μύθοι της ίδρυσης"],context:["Τι συνέβη","Κληρονομιά","Πλαίσιο και σύνδεση με τον μύθο"],philosophers:["Βιογραφία, δάσκαλοι και μαθητές","Επίδραση","Ιδέες και σύνδεση με τον μύθο"]}[e.cat]||[];
    if(e.origin)sec(mainCol,T[0]||"Καταγωγή και γέννηση",citeText("p",null,e.origin,e));
    if(e.stars)sec(mainCol,"Σχηματικό διάγραμμα αστέρων",X.starChart(e));
    if(e.cult)sec(mainCol,T[1]||"Ιερά και λατρεία",citeText("p",null,e.cult,e));
    if(e.history&&e.history.length){const box=el("div","hist-box");box.appendChild(el("p","hist-note","🏛️ Ιστορικά γεγονότα, κατά τις αρχαίες πηγές (Αρριανός, Πλούταρχος, Διόδωρος, Κούρτιος, Ηρόδοτος κ.ά.)."));
      e.history.forEach(m=>{box.appendChild(el("h4",null,m.title));box.appendChild(speechBar(()=>m.title+". "+m.text.join(" "),"Ανάγνωση"));m.text.forEach(t=>box.appendChild(el("p","myth",t)))});
      sec(mainCol,"Ιστορικά γεγονότα",box,"hist-sec")}
    if(e.myths&&e.myths.length){const box=el("div");e.myths.forEach(m=>{box.appendChild(el("h4",null,m.title));box.appendChild(speechBar(()=>m.title+". "+m.text.join(" "),"Ανάγνωση μύθου"));m.text.forEach(t=>box.appendChild(citeText("p","myth",t,e)))});
      if(e.history)box.prepend(el("p","legend-note","📜 Θρύλοι, ανέκδοτα και μεταγενέστερες παραδόσεις. Δεν είναι ιστορικά τεκμηριωμένα γεγονότα."));
      sec(mainCol,T[2]||(e.cat==="myths"||e.cat==="places"?"Η αφήγηση":"Κύριοι μύθοι"),box,e.history?"legend-sec":"")}
    if(e.frags&&e.frags.length){const b=el("div","frags");e.frags.forEach(f=>{const d=el("div","frag");d.appendChild(el("p","frag-gr",f.gr));d.appendChild(el("p","frag-el",f.el));d.appendChild(el("p","frag-ref","— "+f.ref+(f.verified?" ✓ ελεγμένο στο κείμενο (Perseus)":" · δεν ελέγχθηκε στο πρωτότυπο")));if(f.note)d.appendChild(el("p","frag-note",f.note));b.appendChild(d)});sec(mainCol,"Αποσπάσματα (πρωτότυπο και μετάφραση)",b,"frags-sec")}
    if(e.variants&&e.variants.length)sec(mainCol,"Παραλλαγές των παραδόσεων",citeList(e.variants,e));
    {const qs=Y.quotesFor(id);if(qs.length){const b=el("div");qs.forEach(q=>b.appendChild(Y.quoteBox(q,false)));b.appendChild(link("#/quotes","more","Όλα τα αποσπάσματα ›"));sec(mainCol,"Από τα αρχαία κείμενα",b,"quotes-sec")}}
    {const as=Y.artFor(id);if(as.length){const b=el("div","art-mini");as.forEach(x=>{const l=link("#/art","art-link");l.onclick=ev=>{ev.preventDefault();location.hash="#/art";setTimeout(()=>{const t=document.getElementById(x.id);if(t)t.scrollIntoView()},60)};l.append(Y.artFig(x,true),el("span",null,x.t+" — "+x.a+", "+x.d+" ("+x.m+")"));b.appendChild(l)});sec(mainCol,"Στην τέχνη",b,"art-sec")}}
    {const rs=Y.regionsFor(id);if(rs.length){const b=el("div","chips links");rs.forEach(r=>b.appendChild(link("#/regions/"+r.id,null,"📍 "+r.name)));sec(side,"Περιοχές",b,"card-sec")}}
    if(e.rel&&e.rel.length){
      const known=new Set([...e.parents,...(e.altParents||[]),...e.spouses,...e.children,...e.siblings]);
      const ul=el("ul","rels");
      e.rel.forEach(([rid,txt])=>{const t=BYID[rid];if(!t||known.has(rid))return;const li=el("li");li.append(link("#/e/"+rid,null,t.name),document.createTextNode(" — "+txt));ul.appendChild(li)});
      if(ul.children.length)sec(side,"Άλλες σχέσεις",ul,"card-sec");
    }
    if(e.sources&&e.sources.length){const box=el("div");box.appendChild(sourceList(e.sources));
      if(e.sources.some(x=>x&&x.verified)||e.citesVerified)box.appendChild(el("p","vnote","✓ επαληθευμένο: η παραπομπή ελέγχθηκε στο αρχαίο κείμενο (ελληνικά κείμενα του Perseus) και λέει αυτό που γράφει η καρτέλα."));
      sec(mainCol,"Πηγές",box,"sources")}
    if(Tree.has(id)){const box=el("div");Tree.viewsOf(id).forEach(v=>box.appendChild(link("#/tree/"+v.id+"/"+id,"treebtn","🌳 "+v.title)));sec(side,"Στο γενεαλογικό δέντρο",box,"card-sec")}
    if(loc){const ids=groupIds(loc.g),i=ids.indexOf(id),pn=el("nav","prevnext");
      if(i>0)pn.appendChild(link("#/e/"+ids[i-1],"prev","‹ "+BYID[ids[i-1]].name));else pn.appendChild(el("span"));
      if(i<ids.length-1)pn.appendChild(link("#/e/"+ids[i+1],"next",BYID[ids[i+1]].name+" ›"));
      art.appendChild(pn)}
    page.appendChild(art);
    document.title=e.name+" · Ελληνική Μυθολογία";
  }
  function entryText(e){return [e.name+".",e.tag+".",e.desc,e.origin||"",e.cult||"",...(e.history||[]).flatMap(m=>[m.title+".",...m.text]),...(e.myths||[]).flatMap(m=>[m.title+".",...m.text]),
    ...(e.variants&&e.variants.length?["Παραλλαγές.",...e.variants]:[])].join(" ")}
  const X=Features({el,link,card,setCrumbs,show,page,go,thumb});
  const Y=Features2({el,link,card,setCrumbs,show,page});
  applyPrefs();document.querySelector("header.top").appendChild(Y.settingsBar(()=>route()));
  function treePage(vid,focus){
    const v=TREE_VIEWS.find(x=>x.id===vid);
    setCrumbs([["Αρχική","#/"],["Γενεαλογικό δέντρο",v?"#/tree":null],...(v?[[v.title]]:[])]);
    show("tree");Tree.show(vid);if(focus)setTimeout(()=>Tree.focus(focus,vid),50);
  }

  function route(){route0();try{pageMeta()}catch(e){}}
  function pageMeta(){const h=location.hash.replace(/^#\/?/,""),p=decodeURIComponent(h).split("/");const S=" · Ελληνική Μυθολογία";
    if(p[0]==="e"&&BYID[p[1]]){const e=BYID[p[1]];Progress.markRead(e.id);const im=IMAGES[e.id];setMeta(e.name+" — "+e.tag+S,e.desc,Share.entryUrl(e.id),im?SITE+"/"+im.src:null);return}
    if(["map","tree","timeline","quotes","art","regions"].includes(p[0]))Progress.visit(p[0]);
    if(!h){setMeta("Ελληνική Μυθολογία · Εγκυκλοπαίδεια θεών, ηρώων και μύθων","Εγκυκλοπαίδεια ελληνικής μυθολογίας στα ελληνικά: θεοί, Τιτάνες, ήρωες, τέρατα, μύθοι, τόποι, αστερισμοί, αρχαία κείμενα και έργα τέχνης, με ελεγμένες πηγές.",SITE+"/");return}
    const cur=document.querySelector("#crumbs .cur"),sub=document.querySelector("#view-page .page-sub");
    setMeta((cur?cur.textContent:"Ελληνική Μυθολογία")+S,sub?sub.textContent:"Εγκυκλοπαίδεια ελληνικής μυθολογίας.",SITE+"/#/"+h)}
  function route0(){
    Speech.stop();
    const h=decodeURIComponent(location.hash.replace(/^#\/?/,"")),p=h.split("/");
    document.title="Ελληνική Μυθολογία · Εγκυκλοπαίδεια";
    if(p[0]!=="s"&&document.activeElement!==search)search.value="";
    if(!h)return home();
    if(p[0]==="c"){const s=secById(p[1]);if(!s)return home();const g=p[2]&&s.groups.find(x=>x.id===p[2]);return g?group(s,g):section(s)}
    if(p[0]==="e")return entry(p[1]);
    if(p[0]==="tree")return treePage(p[1],p[2]);
    if(p[0]==="map")return X.map(p[1],p[2]);
    if(p[0]==="quotes")return Y.quotes();
    if(p[0]==="regions")return Y.regions(p[1]);
    if(p[0]==="art")return Y.art();
    if(p[0]==="kids")return Y.kids();
    if(p[0]==="progress")return progressPage({el,link,setCrumbs,show,page});
    if(p[0]==="privacy")return privacyPage({el,link,setCrumbs,show,page});
    if(p[0]==="words")return X.words();
    if(p[0]==="roman")return X.roman();
    if(p[0]==="quiz")return X.quiz();
    if(p[0]==="timeline")return X.timeline();
    if(p[0]==="fav")return X.fav();
    if(p[0]==="s")return results(p.slice(1).join("/"));
    if(BYID[p[0]])return location.replace("#/e/"+p[0]); // παλιοί σύνδεσμοι #/id
    home();
  }
  let t;
  search.addEventListener("input",()=>{clearTimeout(t);t=setTimeout(()=>{const q=search.value.trim();
    if(!q)return;const h="#/s/"+encodeURIComponent(q);if(location.hash.startsWith("#/s/"))location.replace(h);else location.hash=h;},250)});
  search.addEventListener("keydown",ev=>{if(ev.key==="Enter"&&search.value.trim()){clearTimeout(t);go("#/s/"+encodeURIComponent(search.value.trim()))}});
  Tree.init(id=>go("#/e/"+id));
  registerSW();
  window.addEventListener("hashchange",route);
  route();
})();
