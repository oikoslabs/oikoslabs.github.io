// Πλοήγηση με hash routing: #/ · #/c/<ενότητα> · #/c/<ενότητα>/<ομάδα> · #/e/<id> · #/tree[/<δέντρο>] · #/s/<αναζήτηση>
(function(){
  const $=id=>document.getElementById(id);
  const T=(k,...a)=>typeof t==="function"?t(k,...a):k;
  const page=$("view-page"), tree=$("view-tree"), crumbs=$("crumbs"), search=$("search");
  const norm=s=>String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/ς/g,"σ");
  const el=(t0,c,x)=>{const e=document.createElement(t0);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
  const link=(href,cls,txt)=>{const a=el("a",cls,txt);a.href=href;return a};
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
  // ---- ηχητική αφήγηση (MP3 + fallback σε Web Speech) ----
  let activeAudioStop=null;
  function stopActiveAudio(){if(activeAudioStop){try{activeAudioStop()}catch(_){}activeAudioStop=null}Speech.stop()}
  function fmtTime(s){if(!isFinite(s)||s<0)return "--:--";const m=Math.floor(s/60),sec=Math.floor(s%60);return m+":"+(sec<10?"0":"")+sec}
  function audioPlayer(e){
    const lang=(typeof Lang!=="undefined"&&Lang.isEn())?"en":"el";
    const src="audio/"+lang+"/"+e.id+".mp3";
    const wrap=el("div","audio-player");wrap.setAttribute("role","region");wrap.setAttribute("aria-label",T("audioTitle"));
    const row=el("div","ap-row");
    const play=el("button","ap-play","▶ "+T("audioPlay"));play.type="button";
    const stop=el("button","ap-stop","⏹");stop.type="button";stop.title=T("audioStop");stop.setAttribute("aria-label",T("audioStop"));
    const seek=el("input","ap-seek");seek.type="range";seek.min="0";seek.max="100";seek.step="0.1";seek.value="0";seek.setAttribute("aria-label",T("audioSeek"));
    const timeEl=el("span","ap-time","0:00 / --:--");
    const rate=el("select","ap-rate");rate.title=T("audioSpeed");rate.setAttribute("aria-label",T("audioSpeed"));
    const savedRate=Number(Prefs.get("audioRate",1));
    const initRate=[0.85,1,1.25].includes(savedRate)?savedRate:1;
    T("audioRates").forEach(([v,lbl])=>{const o=el("option",null,lbl);o.value=v;if(Number(v)===initRate)o.selected=true;rate.appendChild(o)});
    const note=el("div","ap-note");note.hidden=true;
    const audio=document.createElement("audio");audio.preload="metadata";audio.src=src;audio.playbackRate=initRate;
    let fallback=false,fbPlaying=false,fbPaused=false,seeking=false;

    const setPct=p=>{const v=Math.max(0,Math.min(100,isFinite(p)?p:0));seek.style.setProperty("--pct",v+"%")};
    const updateTime=()=>{const d=audio.duration,c=audio.currentTime||0;timeEl.textContent=fmtTime(c)+" / "+fmtTime(d);if(!seeking&&isFinite(d)&&d>0){const p=(c/d)*100;seek.value=String(p);setPct(p)}};
    const setPlayBtn=(state)=>{
      play.classList.toggle("playing",state==="playing");
      play.classList.toggle("loading",state==="loading");
      if(state==="loading")play.textContent="⏳ "+T("audioLoading");
      else if(state==="playing")play.textContent="⏸ "+T("audioPause");
      else if(state==="paused")play.textContent="▶ "+T("audioResume");
      else play.textContent="▶ "+T("audioPlay");
    };
    const resetAll=()=>{
      if(fallback){stopActiveAudio();fbPlaying=false;fbPaused=false}
      else{try{audio.pause();audio.currentTime=0}catch(_){}}
      seek.value="0";setPct(0);setPlayBtn("idle");
      timeEl.textContent="0:00 / "+fmtTime(audio.duration);
    };
    const startFallback=()=>{
      fallback=true;seek.disabled=true;setPct(0);
      note.hidden=false;note.textContent=Speech.ok?T("audioFallback"):T("ttsUnsupported");
      if(!Speech.ok){setPlayBtn("idle");return}
      Speech.rate=Number(rate.value)||1;
      fbPlaying=true;fbPaused=false;setPlayBtn("playing");
      activeAudioStop=resetAll;
      Speech.play(entryText(e),()=>{fbPlaying=false;fbPaused=false;setPlayBtn("idle")});
    };

    audio.addEventListener("loadedmetadata",()=>{audio.playbackRate=Number(rate.value)||1;updateTime()});
    audio.addEventListener("timeupdate",updateTime);
    audio.addEventListener("waiting",()=>{if(!audio.paused)setPlayBtn("loading")});
    audio.addEventListener("playing",()=>{audio.playbackRate=Number(rate.value)||1;setPlayBtn("playing")});
    audio.addEventListener("pause",()=>{if(!audio.ended&&audio.currentTime>0.1)setPlayBtn("paused");else setPlayBtn("idle")});
    audio.addEventListener("ended",()=>{seek.value="0";setPct(0);audio.currentTime=0;setPlayBtn("idle");updateTime()});
    audio.addEventListener("error",()=>{if(!audio.paused||play.classList.contains("loading"))startFallback()});

    play.onclick=()=>{
      if(fallback){
        if(!fbPlaying){startFallback()}
        else{Speech.pause();fbPaused=!fbPaused;setPlayBtn(fbPaused?"paused":"playing")}
        return;
      }
      if(!audio.paused){audio.pause();return}
      if(activeAudioStop&&activeAudioStop!==resetAll)stopActiveAudio();
      activeAudioStop=resetAll;
      audio.playbackRate=Number(rate.value)||1;
      setPlayBtn("loading");
      const p=audio.play();
      if(p&&typeof p.catch==="function"){p.catch(err=>{if(err&&err.name==="AbortError")return;startFallback()})}
    };
    stop.onclick=()=>{resetAll();if(activeAudioStop===resetAll)activeAudioStop=null};
    seek.addEventListener("input",()=>{seeking=true;const p=Number(seek.value)||0;setPct(p);if(isFinite(audio.duration)&&audio.duration>0)timeEl.textContent=fmtTime((p/100)*audio.duration)+" / "+fmtTime(audio.duration)});
    seek.addEventListener("change",()=>{seeking=false;if(isFinite(audio.duration)&&audio.duration>0)audio.currentTime=(Number(seek.value)/100)*audio.duration;updateTime()});
    rate.onchange=()=>{const r=Number(rate.value)||1;Prefs.set("audioRate",r);audio.playbackRate=r;Speech.rate=r};

    const progRow=el("div","ap-prog");progRow.append(seek,timeEl);
    row.append(play,stop,progRow,rate);
    wrap.append(row,note,audio);
    return wrap;
  }
  function tile(href,icon,title,desc,count,cls){
    const t0=link(href,"tile "+(cls||""));
    t0.append(el("div","t-icon",icon),el("h3",null,title),el("p",null,desc));
    if(count!=null)t0.appendChild(el("span","t-count",count+(count===1?T("entryOne"):T("entryMany"))));
    return t0;
  }
  function show(which){page.hidden=which!=="page";tree.hidden=which!=="tree";window.scrollTo(0,0)}

  function home(){
    setCrumbs([[T("home")]]);show("page");page.innerHTML="";
    page.appendChild(el("h2","page-title",T("exploreTitle")));
    const g=el("div","tiles big");
    SECTIONS.forEach(s=>g.appendChild(tile("#/c/"+s.id,s.icon,s.title,s.desc,secCount(s))));
    g.appendChild(tile("#/tree","🌳",T("toolTree")[0],T("toolTree")[1],null,"tree-tile"));
    [["#/map","🗺️",...T("toolMap")],
     ["#/quiz","❓",...T("toolQuiz")],
     ["#/timeline","⏳",...T("toolTimeline")],
     ["#/words","🔤",...T("toolWords")],
     ["#/roman","🏛️",...T("toolRoman")],
     ["#/quotes","📖",...T("toolQuotes")],
     ["#/regions","📍",...T("toolRegions")],
     ["#/art","🎨",...T("toolArt")],
     ["#/kids","🧒",...T("toolKids")],
     ["#/progress","🏅",...T("toolProgress")],
     ["#/fav","★",T("toolFav")[0],T("toolFav")[1].replace("{0}",Fav.all().length)]].forEach(a=>g.appendChild(tile(...a,null,"tool-tile")));
    page.appendChild(g);
    page.insertBefore(X.daily(),g);
    const pv=el("p","home-privacy");pv.appendChild(link("#/privacy",null,T("homePrivacy")));page.appendChild(pv);
  }
  function section(s){
    setCrumbs([[T("home"),"#/"],[s.title]]);show("page");page.innerHTML="";
    page.append(el("h2","page-title",s.icon+" "+s.title),el("p","page-sub",s.desc));
    const g=el("div","tiles");
    s.groups.forEach(gr=>{const ids=groupIds(gr);const t0=tile("#/c/"+s.id+"/"+gr.id,BYID[ids[0]].icon,gr.title,gr.desc,ids.length);
      const pv=el("div","t-names",ids.slice(0,5).map(i=>BYID[i].name).join(" · ")+(ids.length>5?" …":""));t0.appendChild(pv);g.appendChild(t0)});
    page.appendChild(g);
  }
  function group(s,gr){
    setCrumbs([[T("home"),"#/"],[s.title,"#/c/"+s.id],[gr.title]]);show("page");page.innerHTML="";
    page.append(el("h2","page-title",gr.title),el("p","page-sub",gr.desc));
    const other=el("div","subnav");
    s.groups.forEach(o=>{const a=link("#/c/"+s.id+"/"+o.id,o.id===gr.id?"active":"",o.title);other.appendChild(a)});
    page.appendChild(other);
    const grid=el("section","grid");groupIds(gr).forEach(id=>grid.appendChild(card(BYID[id])));page.appendChild(grid);
  }
  function results(q){
    setCrumbs([[T("home"),"#/"],[T("searchCrumb",q)]]);show("page");page.innerHTML="";
    const nq=norm(q.trim());const list=ENTRIES.filter(e=>e._h.includes(nq));
    page.append(el("h2","page-title",T("searchTitle")),el("p","page-sub",list.length===1?T("searchCountOne",q):T("searchCountMany",list.length,q)));
    const grid=el("section","grid");list.forEach(e=>grid.appendChild(card(e)));
    const wl=WORDS.filter(w=>norm(w.w+" "+w.m+" "+w.e).includes(nq));
    const ql=QUOTES.filter(x=>norm([x.au,x.w,x.gr,x.el,x.note||""].join(" ")).includes(nq));
    const al=ARTWORKS.filter(x=>norm([x.t,x.a,x.m,x.n].join(" ")).includes(nq));
    if(!list.length&&!wl.length&&!ql.length&&!al.length)grid.appendChild(el("p",null,T("noResults")));
    page.appendChild(grid);
    if(wl.length){page.appendChild(el("h3","page-title",T("secWords")));page.appendChild(X.wordList(wl))}
    if(ql.length){page.appendChild(el("h3","page-title",T("secQuotes")));ql.forEach(x=>page.appendChild(Y.quoteBox(x,true)))}
    if(al.length){page.appendChild(el("h3","page-title",T("secArt")));al.forEach(x=>page.appendChild(Y.artCard(x)))}
  }

  // ---- σελίδα καρτέλας ----
  function chips(ids){const b=el("div","chips links");ids.filter(i=>BYID[i]).forEach(i=>b.appendChild(link("#/e/"+i,null,BYID[i].name)));return b}
  function listOf(items){const ul=el("ul","plain");items.forEach(i=>ul.appendChild(el("li",null,i)));return ul}
  const VB=()=>{const b=el("span","vbadge",T("verified"));b.title=T("verifiedTitle");return b};
  function citeText(tag,cls,text,e){const p=el(tag,cls);if(!e||!e.citesVerified){p.textContent=text;return p}
    const un=e.unverifiedCites||[];let last=0;const re=/\(([^()]*\d[^()]*)\)/g;let m;
    while((m=re.exec(text))){const end=m.index+m[0].length;p.appendChild(document.createTextNode(text.slice(last,end)));
      if(!un.includes(m[1].trim())){const b=el("span","vbadge mini","✓");b.title=T("verifiedMiniTitle");p.appendChild(b)}last=end}
    p.appendChild(document.createTextNode(text.slice(last)));return p}
  function citeList(items,e){const ul=el("ul","plain");items.forEach(i=>ul.appendChild(citeText("li",null,i,e)));return ul}
  function sourceList(items){const ul=el("ul","plain sources-list");items.forEach(x=>{const t0=typeof x==="string"?x:x.t;const li=el("li",null,t0);
    if(x&&x.verified){li.appendChild(document.createTextNode(" "));li.appendChild(VB())}ul.appendChild(li)});return ul}
  function famRows(e){
    const rows=[];
    const add=(label,ids,note)=>{const ok=(ids||[]).filter(i=>BYID[i]);if(!ok.length&&!note)return;
      const r=el("div","famrow");r.appendChild(el("strong",null,label));if(ok.length)r.appendChild(chips(ok));if(note)r.appendChild(citeText("p","note",note,e));rows.push(r)};
    add(T("parents"),e.parents,e.familyNote);
    if(e.altParents&&e.altParents.length)add(T("altParents"),e.altParents);
    add(T("spouses"),e.spouses,e.spouseNote);
    add(T("children"),e.children);add(T("siblings"),e.siblings);
    return rows;
  }
  function entry(id){
    const e=BYID[id];if(!e)return home();
    const loc=locate(id);
    const cr=[[T("home"),"#/"]];if(loc){cr.push([loc.s.title,"#/c/"+loc.s.id],[loc.g.title,"#/c/"+loc.s.id+"/"+loc.g.id])}cr.push([e.name]);
    setCrumbs(cr);show("page");page.innerHTML="";
    const art=el("article","entry");
    const head=el("header","entry-head");
    head.append(figure(e),el("div","eh-text"));
    head.lastChild.append(el("span","badge b-"+e.cat,CATEGORIES[e.cat]),el("h2",null,e.name),el("em",null,e.tag));
    if(e.life)head.lastChild.appendChild(el("div","e-life","🕰️ "+e.life+(e.cat==="context"?T("lifeContext"):e.cat==="philosophers"?T("lifePhilo"):T("lifeHist"))));
    if(e.roman)head.lastChild.appendChild(el("div","e-roman",T("romanLabel")+e.roman));
    head.lastChild.appendChild(el("p","lead",e.desc));
    const fav=el("button","favbtn");const setF=()=>{const f=Fav.has(id);fav.textContent=f?T("favOn"):T("favOff");fav.classList.toggle("on",f)};
    fav.onclick=()=>{Fav.toggle(id);setF()};setF();
    const acts=el("div","e-actions");acts.append(fav,Share.bar(e.name+" — "+e.tag,Share.entryUrl(e.id)),Report.button(e));head.lastChild.appendChild(acts);head.lastChild.appendChild(audioPlayer(e));
    art.appendChild(head);
    if(Prefs.get("kids",false)){const kb=Y.kidsBox(id);if(kb)art.appendChild(kb)}
    const toc=el("nav","toc");art.appendChild(toc);
    const body=el("div","entry-body"),mainCol=el("div","e-main"),side=el("aside","e-side");
    body.append(mainCol,side);art.appendChild(body);
    let n=0;
    const sec=(col,title,content,cls)=>{const s=el("section","esec "+(cls||""));s.id="sec-"+(++n);s.appendChild(el("h3",null,title));
      if(typeof content==="string")s.appendChild(el("p",null,content));else if(content)s.appendChild(content);col.appendChild(s);
      const a=el("a",null,title);a.href="#";a.onclick=ev=>{ev.preventDefault();s.scrollIntoView({behavior:"smooth"})};toc.appendChild(a);return s};
    const fam=famRows(e);
    if(fam.length){const box=el("div");fam.forEach(r=>box.appendChild(r));sec(side,T("famTitle"),box,"card-sec")}
    if(e.symbols&&e.symbols.length){const ch=el("div","chips");e.symbols.forEach(s=>ch.appendChild(el("span",null,s)));sec(side,T("symbols"),ch,"card-sec")}
    if(e.epithets&&e.epithets.length)sec(side,T("epithets"),listOf(e.epithets),"card-sec");
    const CT=T("catTitles")[e.cat]||[];
    if(e.origin)sec(mainCol,CT[0]||T("originDefault"),citeText("p",null,e.origin,e));
    if(e.stars)sec(mainCol,T("starChartTitle"),X.starChart(e));
    if(e.cult)sec(mainCol,CT[1]||T("cultDefault"),citeText("p",null,e.cult,e));
    if(e.history&&e.history.length){const box=el("div","hist-box");box.appendChild(el("p","hist-note",T("histNote")));
      e.history.forEach(m=>{box.appendChild(el("h4",null,m.title));m.text.forEach(t0=>box.appendChild(el("p","myth",t0)))});
      sec(mainCol,T("histTitle"),box,"hist-sec")}
    if(e.myths&&e.myths.length){const box=el("div");e.myths.forEach(m=>{box.appendChild(el("h4",null,m.title));m.text.forEach(t0=>box.appendChild(citeText("p","myth",t0,e)))});
      if(e.history)box.prepend(el("p","legend-note",T("legendNote")));
      sec(mainCol,CT[2]||(e.cat==="myths"||e.cat==="places"?T("narrativeTitle"):T("mythsDefault")),box,e.history?"legend-sec":"")}
    if(e.frags&&e.frags.length){const b=el("div","frags");e.frags.forEach(f=>{const d=el("div","frag");const pg=el("p","frag-gr",f.gr);pg.lang="grc";d.appendChild(pg);d.appendChild(el("p","frag-el",f.el));d.appendChild(el("p","frag-ref","— "+f.ref+(f.verified?T("fragChecked"):T("fragUnchecked"))));if(f.note)d.appendChild(el("p","frag-note",f.note));b.appendChild(d)});sec(mainCol,T("fragsTitle"),b,"frags-sec")}
    if(e.variants&&e.variants.length)sec(mainCol,T("variantsTitle"),citeList(e.variants,e));
    {const qs=Y.quotesFor(id);if(qs.length){const b=el("div");qs.forEach(q=>b.appendChild(Y.quoteBox(q,false)));b.appendChild(link("#/quotes","more",T("allQuotes")));sec(mainCol,T("fromAncient"),b,"quotes-sec")}}
    {const as=Y.artFor(id);if(as.length){const b=el("div","art-mini");as.forEach(x=>{const l=link("#/art","art-link");l.onclick=ev=>{ev.preventDefault();location.hash="#/art";setTimeout(()=>{const t0=document.getElementById(x.id);if(t0)t0.scrollIntoView()},60)};l.append(Y.artFig(x,true),el("span",null,x.t+" — "+x.a+", "+x.d+" ("+x.m+")"));b.appendChild(l)});sec(mainCol,T("inArt"),b,"art-sec")}}
    {const rs=Y.regionsFor(id);if(rs.length){const b=el("div","chips links");rs.forEach(r=>b.appendChild(link("#/regions/"+r.id,null,"📍 "+r.name)));sec(side,T("regionsTitle"),b,"card-sec")}}
    if(e.rel&&e.rel.length){
      const known=new Set([...e.parents,...(e.altParents||[]),...e.spouses,...e.children,...e.siblings]);
      const ul=el("ul","rels");
      e.rel.forEach(([rid,txt])=>{const t0=BYID[rid];if(!t0||known.has(rid))return;const li=el("li");li.append(link("#/e/"+rid,null,t0.name),document.createTextNode(" — "+txt));ul.appendChild(li)});
      if(ul.children.length)sec(side,T("otherRels"),ul,"card-sec");
    }
    if(e.sources&&e.sources.length){const box=el("div");box.appendChild(sourceList(e.sources));
      if(e.sources.some(x=>x&&x.verified)||e.citesVerified)box.appendChild(el("p","vnote",T("sourcesNote")));
      sec(mainCol,T("sourcesTitle"),box,"sources")}
    if(Tree.has(id)){const box=el("div");Tree.viewsOf(id).forEach(v=>box.appendChild(link("#/tree/"+v.id+"/"+id,"treebtn","🌳 "+v.title)));sec(side,T("inTree"),box,"card-sec")}
    if(loc){const ids=groupIds(loc.g),i=ids.indexOf(id),pn=el("nav","prevnext");
      if(i>0)pn.appendChild(link("#/e/"+ids[i-1],"prev","‹ "+BYID[ids[i-1]].name));else pn.appendChild(el("span"));
      if(i<ids.length-1)pn.appendChild(link("#/e/"+ids[i+1],"next",BYID[ids[i+1]].name+" ›"));
      art.appendChild(pn)}
    page.appendChild(art);
    document.title=e.name+" · "+T("siteName");
  }
  function entryText(e){return [e.name+".",e.tag+".",e.desc,e.origin||"",e.cult||"",...(e.history||[]).flatMap(m=>[m.title+".",...m.text]),...(e.myths||[]).flatMap(m=>[m.title+".",...m.text]),
    ...(e.variants&&e.variants.length?[T("variantsSpeech"),...e.variants]:[])].join(" ")}
  const X=Features({el,link,card,setCrumbs,show,page,go,thumb});
  const Y=Features2({el,link,card,setCrumbs,show,page});
  applyPrefs();document.querySelector("header.top").appendChild(Y.settingsBar(()=>route()));
  function treePage(vid,focus){
    const v=TREE_VIEWS.find(x=>x.id===vid);
    setCrumbs([[T("home"),"#/"],[T("treeCrumb"),v?"#/tree":null],...(v?[[v.title]]:[])]);
    show("tree");Tree.open(vid,focus);
  }

  function cleanHash(){
    const raw=location.hash.replace(/^#\/?/,"");
    const qi=raw.indexOf("?");
    return decodeURIComponent(qi>=0?raw.slice(0,qi):raw);
  }
  function route(){
    const ul=typeof Lang!=="undefined"?Lang.readUrlLang():null;
    if(ul&&ul!==Lang.get()){Lang.set(ul,()=>route());return}
    route0();try{pageMeta()}catch(e){}
  }
  function pageMeta(){const h=cleanHash(),p=h.split("/");const S=" · "+T("siteName");
    if(p[0]==="e"&&BYID[p[1]]){const e=BYID[p[1]];Progress.markRead(e.id);const im=IMAGES[e.id];setMeta(e.name+" — "+e.tag+S,e.desc,Share.entryUrl(e.id),im?SITE+"/"+im.src:null);return}
    if(["map","tree","timeline","quotes","art","regions"].includes(p[0]))Progress.visit(p[0]);
    if(!h){setMeta(T("siteMetaTitle"),T("siteMetaDesc"),SITE+(typeof Lang!=="undefined"&&Lang.isEn()?"/en/":"/"));return}
    const cur=document.querySelector("#crumbs .cur"),sub=document.querySelector("#view-page .page-sub");
    setMeta((cur?cur.textContent:T("siteName"))+S,sub?sub.textContent:T("siteMetaDescShort"),SITE+"/#/"+h)}
  function route0(){
    Speech.stop();
    const h=cleanHash(),p=h.split("/");
    document.title=T("siteTitleShort");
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
    if(BYID[p[0]])return location.replace("#/e/"+p[0]);
    home();
  }
  let tm;
  search.addEventListener("input",()=>{clearTimeout(tm);tm=setTimeout(()=>{const q=search.value.trim();
    if(!q)return;const h="#/s/"+encodeURIComponent(q);if(location.hash.startsWith("#/s/"))location.replace(h);else location.hash=h;},250)});
  search.addEventListener("keydown",ev=>{if(ev.key==="Enter"&&search.value.trim()){clearTimeout(tm);go("#/s/"+encodeURIComponent(search.value.trim()))}});
  const start=()=>{Tree.init();registerSW();window.addEventListener("hashchange",()=>{stopActiveAudio();route()});route()};
  if(typeof Lang!=="undefined")Lang.init(start);else start();
})();
