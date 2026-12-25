// Γενεαλογικό δέντρο: «Εστίαση» σε πρόσωπο (γονείς · πρόσωπο · παιδιά) και «Ανά γενιά», με επιλογή οικογένειας (TREE_VIEWS).
(function () {
  const COLORS = { primordial: "#5b3f8c", titans: "#8a5a2b", gods: "#0d5eaf", minor: "#2f7d6d", heroes: "#a23b3b", monsters: "#3d6b3a" };
  const ANCHORS = { gods: "zeus", perseids: "perseus", atreids: "atreus", thebans: "oedipus", cretans: "minos", monsters: "typhon" };
  const T = (k, ...a) => typeof t === "function" ? t(k, ...a) : k;
  const viewById = id => TREE_VIEWS.find(v => v.id === id);
  const publicViews = () => TREE_VIEWS.filter(v => !v.hidden);
  function members(v) {
    if (v.cats) return ENTRIES.filter(e => v.cats.includes(e.cat));
    return v.ids.map(id => BYID[id]).filter(Boolean);
  }
  // γενιά μέσα στην προβολή (μόνο οι γονείς που συμμετέχουν μετρούν)
  function localGens(v, nodes) {
    const set = new Set(nodes.map(n => n.id)), memo = {};
    const gen = id => {
      if (memo[id] !== undefined) return memo[id];
      const n = BYID[id];
      let g;
      if (v.gen && v.gen[id] !== undefined) g = v.gen[id];
      else if (v.useEntryGen && n.gen !== undefined) g = n.gen;
      else {
        const ps = n.parents.filter(p => set.has(p));
        g = ps.length ? 1 + Math.max(...ps.map(gen)) : 0;
      }
      return (memo[id] = g);
    };
    nodes.forEach(n => gen(n.id));
    return memo;
  }
  const norm = s => String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/ς/g, "σ");
  const el = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };
  const color = n => COLORS[n.cat] || "#555";

  let wrap, current = null, focusId = null, mode = "focus", stack = [], langRefresh = false;
  let ui = {};

  function viewsOf(id) { return publicViews().filter(v => members(v).some(n => n.id === id)); }
  function anchorFor(v) {
    const a = ANCHORS[v.id];
    if (a && BYID[a] && members(v).some(n => n.id === a)) return a;
    const m = members(v);
    return m.length ? m[0].id : null;
  }
  function syncUrl() {
    if (!current || !focusId) return;
    const h = "#/tree/" + current + "/" + focusId;
    if (location.hash !== h) { try { history.replaceState(history.state, "", h); } catch (e) {} }
  }

  // ---------- μικρά στοιχεία ----------
  function pill(n, cls) {
    const b = el("button", "fp " + (cls || ""));
    b.type = "button"; b.dataset.id = n.id; b.style.setProperty("--c", color(n));
    if (n.icon) b.appendChild(el("span", "fp-ic", n.icon));
    b.appendChild(el("span", "fp-nm", n.name));
    b.title = n.name;
    b.onclick = () => goTo(n.id);
    return b;
  }
  function pillRow(ids, cls) {
    const row = el("div", "fp-row");
    ids.map(i => BYID[i]).filter(Boolean).forEach(n => row.appendChild(pill(n, cls)));
    return row;
  }
  function tier(label, content, cls) {
    const s = el("section", "ft " + (cls || ""));
    s.appendChild(el("h3", "ft-label", label));
    s.appendChild(content);
    return s;
  }
  function connector() { return el("div", "ft-link"); }

  // ---------- Εστίαση ----------
  function renderFocus() {
    const n = BYID[focusId];
    const box = el("div", "focus");
    if (!n) { box.appendChild(el("p", "hint", T("treeNoResults"))); return box; }

    // Γονείς
    const parents = (n.parents || []).filter(p => BYID[p]);
    const alt = (n.altParents || []).filter(p => BYID[p] && !parents.includes(p));
    const pWrap = el("div", "ft-parents");
    if (parents.length) pWrap.appendChild(pillRow(parents));
    if (alt.length) {
      const a = el("div", "ft-alt");
      a.appendChild(el("span", "ft-alt-label", T("treeAltTradition") + ":"));
      a.appendChild(pillRow(alt, "alt"));
      pWrap.appendChild(a);
    }
    if (n.familyNote) pWrap.appendChild(el("p", "ft-note", n.familyNote));
    if (!parents.length && !alt.length && !n.familyNote) pWrap.appendChild(el("p", "ft-empty", T("treeNoParents")));
    box.appendChild(tier(T("treeParents"), pWrap, "ft-top"));
    box.appendChild(connector());

    // Κεντρική κάρτα
    const card = el("article", "fc");
    card.style.setProperty("--c", color(n));
    card.dataset.id = n.id;
    const head = el("div", "fc-head");
    if (stack.length) {
      const back = el("button", "fc-back", T("treeBack")); back.type = "button"; back.onclick = goBack;
      head.appendChild(back);
    }
    head.appendChild(el("span", "fc-cat", CATEGORIES[n.cat] || ""));
    card.appendChild(head);
    const title = el("div", "fc-title");
    if (n.icon) title.appendChild(el("span", "fc-icon", n.icon));
    const tt = el("div", "fc-tt");
    tt.append(el("h2", "fc-name", n.name), el("p", "fc-tag", n.tag || ""));
    title.appendChild(tt);
    card.appendChild(title);
    const open = el("a", "fc-open", T("treeOpenEntry")); open.href = "#/e/" + n.id;
    card.appendChild(open);

    const spouses = (n.spouses || []).filter(s => BYID[s]);
    if (spouses.length || n.spouseNote) {
      const r = el("div", "fc-rel");
      r.appendChild(el("h4", null, T("treeSpouses")));
      if (spouses.length) r.appendChild(pillRow(spouses, "spouse"));
      if (n.spouseNote) r.appendChild(el("p", "ft-note", n.spouseNote));
      card.appendChild(r);
    }
    const sibs = (n.siblings || []).filter(s => BYID[s]);
    if (sibs.length || n.siblingsNote) {
      const r = el("div", "fc-rel");
      r.appendChild(el("h4", null, T("treeSiblings")));
      if (sibs.length) r.appendChild(pillRow(sibs));
      if (n.siblingsNote) r.appendChild(el("p", "ft-note", n.siblingsNote));
      card.appendChild(r);
    }
    box.appendChild(card);

    // Παιδιά
    const kids = (n.children || []).filter(c => BYID[c]);
    box.appendChild(connector());
    const kWrap = el("div");
    if (kids.length) { const row = pillRow(kids); row.classList.add("fp-kids"); kWrap.appendChild(row); }
    else kWrap.appendChild(el("p", "ft-empty", T("treeNoChildren")));
    box.appendChild(tier(T("treeChildren") + (kids.length ? " (" + kids.length + ")" : ""), kWrap, "ft-bottom"));
    return box;
  }

  // ---------- Ανά γενιά ----------
  function renderGens() {
    const v = viewById(current);
    const nodes = members(v), ids = new Set(nodes.map(n => n.id));
    const G = localGens(v, nodes), maxGen = Math.max(...Object.values(G));
    const box = el("div", "gens");
    const names = T("genNames") || [];
    for (let g = 0; g <= maxGen; g++) {
      const row = nodes.filter(n => G[n.id] === g);
      if (!row.length) continue;
      const d = el("details", "gen"); d.open = true;
      const sm = el("summary");
      sm.append(el("span", "gen-name", names[g] || T("genFallback", g + 1)), el("span", "gen-count", String(row.length)));
      d.appendChild(sm);
      const groups = new Map();
      row.forEach(n => {
        const ps = n.parents.filter(p => ids.has(p)).sort();
        const k = ps.join("+");
        if (!groups.has(k)) groups.set(k, { ps, kids: [] });
        groups.get(k).kids.push(n);
      });
      groups.forEach(({ ps, kids }) => {
        let list;
        if (!ps.length || groups.size === 1) { list = el("div", "gen-items"); if (ps.length && groups.size === 1) { const lab = el("p", "gen-sub", T("kidsOf", ps.map(p => BYID[p].name).join(" & "), kids.length)); d.appendChild(lab); } d.appendChild(list); }
        else {
          const f = el("details", "gen-fam"); f.open = true;
          f.appendChild(el("summary", null, T("kidsOf", ps.map(p => BYID[p].name).join(" & "), kids.length)));
          list = el("div", "gen-items"); f.appendChild(list); d.appendChild(f);
        }
        kids.forEach(n => {
          const p = pill(n, n.id === focusId ? "on" : "");
          const sp = n.spouses.filter(x => ids.has(x));
          if (sp.length) p.title = n.name + " · " + T("spouseOf", sp.map(x => BYID[x].name).join(", "));
          list.appendChild(p);
        });
      });
      box.appendChild(d);
    }
    return box;
  }

  function render(opts) {
    if (!wrap) return;
    const keepScroll = opts && opts.keepScroll;
    const y = window.scrollY;
    wrap.innerHTML = "";
    wrap.appendChild(mode === "gens" ? renderGens() : renderFocus());
    const v = viewById(current);
    document.getElementById("tree-note").textContent = (v && v.note) || "";
    document.querySelectorAll("#tree-views button").forEach(b => {
      const on = b.dataset.view === current;
      b.classList.toggle("active", on); b.setAttribute("aria-selected", on ? "true" : "false");
    });
    if (ui.modes) ui.modes.forEach(b => {
      const on = b.dataset.mode === mode;
      b.classList.toggle("active", on); b.setAttribute("aria-selected", on ? "true" : "false");
    });
    if (ui.jump) { ui.jump.value = ""; hideSuggest(); }
    if (keepScroll) window.scrollTo(0, y);
  }

  function goTo(id) {
    if (!BYID[id] || id === focusId && mode === "focus") { if (mode !== "focus") { mode = "focus"; render(); } return; }
    if (focusId) stack.push({ view: current, id: focusId });
    const vs = viewsOf(id);
    if (vs.length && !vs.some(v => v.id === current)) current = vs[0].id;
    focusId = id; mode = "focus";
    render(); syncUrl();
    const c = wrap.querySelector(".fc"); if (c) c.scrollIntoView({ block: "nearest" });
  }
  function goBack() {
    const prev = stack.pop();
    if (!prev) return;
    current = viewById(prev.view) ? prev.view : current; focusId = prev.id; mode = "focus";
    render(); syncUrl();
  }

  // ---------- Αναζήτηση προσώπου ----------
  function candidates() {
    const inTrees = new Set(publicViews().flatMap(v => members(v).map(n => n.id)));
    return ENTRIES.filter(e => inTrees.has(e.id) || e.parents.length || e.children.length || e.spouses.length);
  }
  function hideSuggest() { if (ui.list) { ui.list.hidden = true; ui.list.innerHTML = ""; } }
  function showSuggest() {
    const q = norm(ui.jump.value.trim());
    ui.list.innerHTML = "";
    if (!q) return hideSuggest();
    const all = candidates();
    const starts = all.filter(e => norm(e.name).startsWith(q));
    const rest = all.filter(e => !norm(e.name).startsWith(q) && norm(e.name).includes(q));
    const hits = starts.concat(rest).slice(0, 8);
    if (!hits.length) ui.list.appendChild(el("li", "jump-none", T("treeNoResults")));
    hits.forEach(e => {
      const li = el("li"); const b = el("button", "jump-item"); b.type = "button"; b.dataset.id = e.id;
      b.style.setProperty("--c", color(e));
      b.append(el("span", "fp-ic", e.icon || ""), el("span", null, e.name), el("small", null, CATEGORIES[e.cat] || ""));
      b.onmousedown = ev => ev.preventDefault();
      b.onclick = () => { ui.jump.value = ""; hideSuggest(); ui.jump.blur(); if (e.id === focusId) { mode = "focus"; render(); } else goTo(e.id); };
      li.appendChild(b); ui.list.appendChild(li);
    });
    ui.list.hidden = false;
    ui.hits = hits;
  }

  function buildToolbar() {
    const sec = document.getElementById("view-tree");
    let bar = document.getElementById("tree-tools");
    if (bar) bar.remove();
    bar = el("div", "tree-tools"); bar.id = "tree-tools";
    const seg = el("div", "tree-mode"); seg.setAttribute("role", "tablist"); seg.setAttribute("aria-label", T("treeModeAria"));
    ui.modes = [["focus", "treeModeFocus"], ["gens", "treeModeGens"]].map(([m, k]) => {
      const b = el("button", null, T(k)); b.type = "button"; b.dataset.mode = m; b.setAttribute("role", "tab");
      b.onclick = () => { if (mode !== m) { mode = m; render({ keepScroll: true }); } };
      seg.appendChild(b); return b;
    });
    const jw = el("div", "tree-jump");
    const inp = el("input"); inp.type = "search"; inp.id = "tree-jump"; inp.autocomplete = "off";
    inp.placeholder = T("treeJumpPh"); inp.setAttribute("aria-label", T("treeJumpAria"));
    const list = el("ul", "jump-list"); list.hidden = true; list.id = "tree-jump-list";
    inp.oninput = showSuggest;
    inp.onfocus = () => { if (inp.value.trim()) showSuggest(); };
    inp.onblur = () => setTimeout(hideSuggest, 150);
    inp.onkeydown = ev => {
      if (ev.key === "Enter") { ev.preventDefault(); const first = list.querySelector(".jump-item"); if (first) first.click(); }
      else if (ev.key === "Escape") { inp.value = ""; hideSuggest(); }
    };
    jw.append(inp, list);
    bar.append(seg, jw);
    sec.insertBefore(bar, document.getElementById("tree-wrap"));
    ui.jump = inp; ui.list = list;
  }

  window.Tree = {
    buildButtons() {
      const bar = document.getElementById("tree-views");
      if (!bar) return;
      bar.innerHTML = "";
      publicViews().forEach(v => {
        const b = el("button", null, v.title);
        b.type = "button"; b.dataset.view = v.id; b.setAttribute("role", "tab");
        b.onclick = () => { const h = "#/tree/" + v.id; if (location.hash !== h) location.hash = h; else this.open(v.id); };
        bar.appendChild(b);
      });
    },
    // αλλαγή γλώσσας: ξαναχτίζουμε τα κείμενα κρατώντας πρόσωπο, καρτέλα και ιστορικό
    reset() {
      langRefresh = true;
      this.buildButtons();
      buildToolbar();
    },
    init() {
      wrap = document.getElementById("tree-wrap");
      this.buildButtons();
      buildToolbar();
    },
    show(vid) { this.open(vid); },
    // Καλείται από τη δρομολόγηση: #/tree , #/tree/<view> , #/tree/<view>/<id>
    open(vid, id) {
      const refresh = langRefresh; langRefresh = false;
      let v = vid ? viewById(vid) : null;
      const person = id && BYID[id] ? id : null;
      if (refresh && current && focusId && (!vid || vid === current || (person && person === focusId))) {
        // ίδια κατάσταση, άλλη γλώσσα
        if (person) focusId = person;
        render({ keepScroll: true }); syncUrl(); return;
      }
      if (!v && person) v = viewsOf(person)[0] || null;
      if (!v) v = vid ? null : (viewById(current) && !person ? viewById(current) : null);
      if (!v || v.hidden) v = publicViews()[0];
      current = v.id;
      // νέα πλοήγηση από hash (deep link, κουμπί οικογένειας, επιστροφή από καρτέλα): καθαρό ιστορικό «Πίσω»
      stack = [];
      focusId = person || anchorFor(v);
      mode = "focus";
      if (!focusId || !BYID[focusId]) focusId = anchorFor(v);
      render(); syncUrl();
    },
    viewsOf,
    has(id) { return viewsOf(id).length > 0; },
    focus(id, vid) { this.open(vid, id); },
    state() { return { view: current, id: focusId, mode, stack: stack.length }; }
  };
})();
