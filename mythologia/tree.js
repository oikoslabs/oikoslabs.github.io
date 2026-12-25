// Διαδραστικό γενεαλογικό δέντρο σε SVG, με επιλογή ανάμεσα σε πολλά δέντρα (TREE_VIEWS).
(function () {
  const NS = "http://www.w3.org/2000/svg";
  const NW = 104, NH = 40, GX = 14, RH = 120, PAD = 40;
  const COLORS = { primordial: "#5b3f8c", titans: "#8a5a2b", gods: "#0d5eaf", minor: "#2f7d6d", heroes: "#a23b3b", monsters: "#3d6b3a" };
  const T = (k, ...a) => typeof t === "function" ? t(k, ...a) : k;
  const state = {};            // id προβολής -> {svg, nodes, nodeEl, edgeEls, w, h}
  let wrap, scale = 1, current = null, onOpen = () => {};

  function svgEl(tag, attrs, parent) {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }
  const viewById = id => TREE_VIEWS.find(v => v.id === id);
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

  function layout(v, nodes) {
    const G = localGens(v, nodes), ids = new Set(nodes.map(n => n.id));
    const maxGen = Math.max(...Object.values(G));
    const rows = [];
    for (let g = 0; g <= maxGen; g++) rows.push(nodes.filter(n => G[n.id] === g));
    const X = {};
    const widest = Math.max(...rows.map(r => r.length));
    const total = widest * (NW + GX);
    rows.forEach(r => r.forEach((n, i) => { X[n.id] = (i + 0.5) * total / r.length; }));
    for (let pass = 0; pass < 6; pass++) {
      for (let g = 0; g < rows.length; g++) {
        const r = rows[g];
        if (!r.length) continue;
        r.forEach(n => {
          const refs = n.parents.filter(p => ids.has(p) && X[p] !== undefined && G[p] < g).map(p => X[p]);
          n._t = refs.length ? refs.reduce((a, b) => a + b, 0) / refs.length : null;
        });
        // όσοι δεν έχουν γονείς στο δέντρο μένουν δίπλα στον/στη σύζυγο
        r.forEach(n => {
          if (n._t !== null) return;
          const sp = n.spouses.map(s => BYID[s]).find(s => s && ids.has(s.id) && G[s.id] === g && s._t !== null && s._t !== undefined);
          n._t = sp ? sp._t + NW / 2 + GX : X[n.id];
        });
        r.sort((a, b) => a._t - b._t);
        let prev = -Infinity;
        r.forEach(n => { const x = Math.max(n._t, prev + NW + GX); X[n.id] = x; prev = x; });
        const shift = r.reduce((a, n) => a + (n._t - X[n.id]), 0) / r.length;
        r.forEach(n => { X[n.id] += shift; });
      }
    }
    const minX = Math.min(...nodes.map(n => X[n.id]));
    const pos = {};
    nodes.forEach(n => { pos[n.id] = { x: X[n.id] - minX + PAD + NW / 2, y: PAD + G[n.id] * RH }; });
    const w = Math.max(...nodes.map(n => pos[n.id].x)) + NW / 2 + PAD;
    const h = (maxGen + 1) * RH + PAD;
    return { w, h, pos, ids };
  }

  function build(v) {
    const nodes = members(v);
    const { w, h, pos, ids } = layout(v, nodes);
    const svg = svgEl("svg", { class: "tree-svg", width: w, height: h, viewBox: `0 0 ${w} ${h}`, role: "img", "aria-label": T("treeAria", v.title) });
    svg.dataset.w = w; svg.dataset.h = h;
    const gEdges = svgEl("g", {}, svg), gNodes = svgEl("g", {}, svg);
    const edgeEls = [], nodeEl = {};
    const curve = (a, b, cls, type) => {
      const x1 = pos[a].x, y1 = pos[a].y + NH, x2 = pos[b].x, y2 = pos[b].y, my = (y1 + y2) / 2;
      const el = svgEl("path", { d: `M${x1},${y1} C${x1},${my} ${x2},${my} ${x2},${y2}`, class: cls }, gEdges);
      edgeEls.push({ el, a, b, type });
    };
    nodes.forEach(c => {
      c.parents.forEach(pid => { if (ids.has(pid)) curve(pid, c.id, "edge", "child"); });
      (c.altParents || []).forEach(pid => { if (ids.has(pid)) curve(pid, c.id, "edge alt", "alt"); });
    });
    const seen = new Set();
    nodes.forEach(a => a.spouses.forEach(sid => {
      if (!ids.has(sid)) return;
      const key = [a.id, sid].sort().join("|"); if (seen.has(key)) return; seen.add(key);
      const pa = pos[a.id], pb = pos[sid];
      let d;
      if (pa.y === pb.y) { const y = pa.y + NH; d = `M${pa.x},${y} Q${(pa.x + pb.x) / 2},${y + 30} ${pb.x},${y}`; }
      else d = `M${pa.x},${pa.y + NH / 2} L${pb.x},${pb.y + NH / 2}`;
      const el = svgEl("path", { d, class: "edge spouse" }, gEdges);
      edgeEls.push({ el, a: a.id, b: sid, type: "spouse" });
    }));
    nodes.forEach(n => {
      const p = pos[n.id];
      const g = svgEl("g", { class: "node", tabindex: 0, transform: `translate(${p.x - NW / 2},${p.y})`, "data-id": n.id, role: "button", "aria-label": n.name }, gNodes);
      svgEl("rect", { width: NW, height: NH, rx: 10, fill: COLORS[n.cat] || "#555" }, g);
      const t = svgEl("text", { x: NW / 2, y: NH / 2 + 4, "text-anchor": "middle" }, g);
      t.textContent = n.name.length > 15 ? n.name.slice(0, 14) + "…" : n.name;
      const tt = svgEl("title", {}, g); tt.textContent = n.name;
      g.addEventListener("click", () => onOpen(n.id));
      g.addEventListener("keydown", ev => { if (ev.key === "Enter") onOpen(n.id); });
      g.addEventListener("mouseenter", () => highlight(v.id, n.id));
      g.addEventListener("focus", () => highlight(v.id, n.id));
      g.addEventListener("mouseleave", () => clearHi(v.id));
      g.addEventListener("blur", () => clearHi(v.id));
      nodeEl[n.id] = g;
    });
    state[v.id] = { svg, nodes, nodeEl, edgeEls, pos, w, h };
  }

  function highlight(vid, id) {
    const s = state[vid];
    const rel = new Set([id]);
    s.edgeEls.forEach(e => { if (e.a === id) rel.add(e.b); if (e.b === id) rel.add(e.a); });
    s.svg.classList.add("dim");
    Object.entries(s.nodeEl).forEach(([k, el]) => el.classList.toggle("hi", rel.has(k)));
    s.edgeEls.forEach(e => e.el.classList.toggle("hi", e.a === id || e.b === id));
  }
  function clearHi(vid) {
    const s = state[vid];
    s.svg.classList.remove("dim");
    Object.values(s.nodeEl).forEach(el => el.classList.remove("hi"));
    s.edgeEls.forEach(e => e.el.classList.remove("hi"));
  }
  const isMobile = () => window.matchMedia("(max-width:600px)").matches;
  let relMode = null; // {id, full} όταν δείχνουμε μόνο τους άμεσους συγγενείς
  function fitScale() {
    const st = state[current];
    if (!st || !wrap.clientWidth) return 1;
    const f = Math.min(1, (wrap.clientWidth - 8) / st.w);
    return relMode && relMode.vid === current ? Math.max(f, 0.6) : f;
  }
  function setScale(s) {
    scale = Math.max(0.1, Math.min(2.5, s));
    if (!current) return;
    const st = state[current];
    st.svg.setAttribute("width", st.w * scale);
    st.svg.setAttribute("height", st.h * scale);
    wrap.style.height = isMobile() ? Math.min(window.innerHeight * 0.6, st.h * scale + 12) + "px" : "";
  }
  function legend(v) {
    const cats = [...new Set(state[v.id].nodes.map(n => n.cat))];
    const box = document.getElementById("tree-legend");
    box.innerHTML = "";
    cats.forEach(c => {
      const s = document.createElement("span"); s.className = "legend";
      const i = document.createElement("i"); i.style.background = COLORS[c] || "#555";
      s.append(i, document.createTextNode(CATEGORIES[c]));
      box.appendChild(s);
    });
  }
  // κινητό: ολόκληρο δέντρο ως λίστα ανά γενιά, με οικογένειες που ανοίγουν
  const getGenNames = () => T("genNames");
  function buildList(v) {
    const st = state[v.id], nodes = st.nodes, ids = new Set(nodes.map(n => n.id));
    const G = localGens(v, nodes), maxGen = Math.max(...Object.values(G));
    const box = document.createElement("div"); box.className = "tree-list";
    const link = n => {
      const a = document.createElement("a"); a.href = "#/e/" + n.id; a.className = "tl-name"; a.dataset.id = n.id;
      a.style.borderLeftColor = COLORS[n.cat] || "#555";
      a.textContent = (n.icon ? n.icon + " " : "") + n.name;
      a.addEventListener("click", ev => { ev.preventDefault(); onOpen(n.id); });
      return a;
    };
    st.listEl = {};
    for (let g = 0; g <= maxGen; g++) {
      const row = nodes.filter(n => G[n.id] === g);
      if (!row.length) continue;
      const sec = document.createElement("section"); sec.className = "tl-gen";
      const h = document.createElement("h3"); h.textContent = (getGenNames()[g] || T("genFallback", g + 1)) + " (" + row.length + ")";
      sec.appendChild(h);
      // ομάδες ανά ζεύγος γονέων μέσα στο δέντρο
      const groups = new Map();
      row.forEach(n => {
        const ps = n.parents.filter(p => ids.has(p)).sort();
        const k = ps.join("+");
        if (!groups.has(k)) groups.set(k, { ps, kids: [] });
        groups.get(k).kids.push(n);
      });
      groups.forEach(({ ps, kids }) => {
        let list;
        if (!ps.length) { list = document.createElement("div"); list.className = "tl-items"; sec.appendChild(list); }
        else {
          const d = document.createElement("details"); d.className = "tl-fam";
          const sm = document.createElement("summary");
          sm.textContent = T("kidsOf", ps.map(p => BYID[p].name).join(" & "), kids.length);
          d.appendChild(sm);
          list = document.createElement("div"); list.className = "tl-items"; d.appendChild(list);
          sec.appendChild(d);
        }
        kids.forEach(n => {
          const a = link(n); list.appendChild(a); st.listEl[n.id] = a;
          const sp = n.spouses.filter(x => ids.has(x));
          if (sp.length) { const s = document.createElement("small"); s.textContent = T("spouseOf", sp.map(x => BYID[x].name).join(", ")); a.appendChild(s); }
        });
      });
      box.appendChild(sec);
    }
    st.list = box;
  }
  function select(vid) {
    const v = viewById(vid) || TREE_VIEWS[0];
    if (!state[v.id]) build(v);
    current = v.id;
    wrap.innerHTML = "";
    const asList = isMobile() && !v.hidden;
    wrap.classList.toggle("as-list", asList);
    document.getElementById("view-tree").classList.toggle("list-mode", asList);
    document.querySelectorAll(".zoom").forEach(z => z.hidden = asList);
    if (asList) {
      if (!state[v.id].list) buildList(v);
      wrap.appendChild(state[v.id].list);
      wrap.style.height = "";
    } else {
      wrap.appendChild(state[v.id].svg);
      setScale(isMobile() ? fitScale() : scale);
    }
    legend(v);
    document.getElementById("tree-note").textContent = v.note || "";
    document.querySelectorAll("#tree-views button").forEach(b => b.classList.toggle("active", b.dataset.view === v.id));
    wrap.scrollTo(0, 0);
    const tg = document.getElementById("tree-full");
    if (tg) tg.hidden = !(relMode && relMode.vid === v.id);
  }
  // όψη μόνο με γονείς, αδέλφια, παιδιά, συζύγους
  function relView(id, full) {
    const n = BYID[id], set = new Set([id]);
    n.parents.forEach(p => set.add(p));
    (n.spouses || []).forEach(p => set.add(p));
    ENTRIES.forEach(e => {
      if (e.parents.includes(id)) set.add(e.id);
      if (e.id !== id && n.parents.length && n.parents.some(p => e.parents.includes(p))) set.add(e.id);
    });
    const vid = "rel-" + id;
    if (!viewById(vid)) TREE_VIEWS.push({ id: vid, hidden: true, title: T("relTitle", n.name), ids: [...set], note: T("relNote", n.name) });
    relMode = { vid, id, full };
    return vid;
  }
  // σύρσιμο και τσίμπημα (pinch) μόνο μέσα στο πλαίσιο
  function enableGestures() {
    const pts = new Map();
    let startDist = 0, startScale = 1, moved = false, last = null;
    wrap.addEventListener("pointerdown", e => {
      pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
      moved = false; last = { x: e.clientX, y: e.clientY };
      if (pts.size === 2) { const [a, b] = [...pts.values()]; startDist = Math.hypot(a.x - b.x, a.y - b.y); startScale = scale; }
    });
    wrap.addEventListener("pointermove", e => {
      if (!pts.has(e.pointerId)) return;
      pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (pts.size === 2 && startDist) {
        const [a, b] = [...pts.values()];
        setScale(startScale * Math.hypot(a.x - b.x, a.y - b.y) / startDist); moved = true;
      } else if (pts.size === 1 && last && e.pointerType !== "mouse") {
        const dx = e.clientX - last.x, dy = e.clientY - last.y;
        if (Math.abs(dx) + Math.abs(dy) > 3) moved = true;
        wrap.scrollLeft -= dx; wrap.scrollTop -= dy; last = { x: e.clientX, y: e.clientY };
      }
    });
    const end = e => { pts.delete(e.pointerId); if (pts.size < 2) startDist = 0; if (!pts.size) last = null; };
    ["pointerup", "pointercancel", "pointerleave"].forEach(t => wrap.addEventListener(t, end));
    wrap.addEventListener("click", e => { if (moved) { e.stopPropagation(); e.preventDefault(); moved = false; } }, true);
  }

  window.Tree = {
    buildButtons() {
      const bar = document.getElementById("tree-views");
      if (!bar) return;
      bar.innerHTML = "";
      TREE_VIEWS.filter(v => !v.hidden).forEach(v => {
        const b = document.createElement("button");
        b.textContent = v.title; b.dataset.view = v.id; b.onclick = () => { location.hash = "#/tree/" + v.id; };
        bar.appendChild(b);
      });
    },
    reset() {
      for (const k in state) delete state[k];
      for (let i = TREE_VIEWS.length - 1; i >= 0; i--) { if (TREE_VIEWS[i].hidden) TREE_VIEWS.splice(i, 1); }
      relMode = null;
      this.buildButtons();
      const vt = document.getElementById("view-tree");
      if (vt && !vt.hidden && current) select(viewById(current) ? current : TREE_VIEWS[0].id);
    },
    init(openFn) {
      onOpen = openFn;
      wrap = document.getElementById("tree-wrap");
      this.buildButtons();
      document.getElementById("zoom-in").onclick = () => setScale(scale + 0.15);
      document.getElementById("zoom-out").onclick = () => setScale(scale - 0.15);
      document.getElementById("zoom-reset").onclick = () => setScale(isMobile() ? fitScale() : 1);
      const tg = document.getElementById("tree-full");
      if (tg) tg.onclick = () => { const r = relMode; relMode = null; if (r) this.focus(r.id, r.full, true); };
      enableGestures();
    },
    show(vid) { relMode = null; this._show(vid); },
    _show(vid) { if (vid && viewById(vid)) select(vid); else if (!current || viewById(current).hidden) select(TREE_VIEWS[0].id); else select(current); },
    // προβολές στις οποίες συμμετέχει μια καταχώριση
    viewsOf(id) { return TREE_VIEWS.filter(v => !v.hidden).filter(v => members(v).some(n => n.id === id)); },
    has(id) { return this.viewsOf(id).length > 0; },
    focus(id, vid, noRel) {
      const views = this.viewsOf(id).filter(x => !x.hidden);
      if (!views.length) return;
      let v = views.find(x => x.id === vid) || views.find(x => x.id === current) || views[0];
      if (isMobile() && !noRel) v = viewById(relView(id, v.id)); else relMode = null;
      select(v.id);
      const st = state[v.id];
      if (wrap.classList.contains("as-list")) {
        const a = st.listEl[id]; if (!a) return;
        const d = a.closest("details"); if (d) d.open = true;
        a.scrollIntoView({ block: "center" });
        a.classList.add("pulse"); setTimeout(() => a.classList.remove("pulse"), 2500);
        return;
      }
      const el = st.nodeEl[id], p = st.pos[id];
      wrap.scrollTo({ left: Math.max(0, p.x * scale - wrap.clientWidth / 2), top: Math.max(0, p.y * scale - wrap.clientHeight / 2), behavior: "smooth" });
      el.classList.add("pulse"); setTimeout(() => el.classList.remove("pulse"), 2500);
    }
  };
})();
