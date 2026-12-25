// Μοντέλο δεδομένων: υπολογίζει παιδιά, αδέλφια, συζύγους (συμμετρικά) και γενιά.
// Λειτουργεί και στον browser και στο Node (για τους ελέγχους).
(function (root) {
  const entries = ENTRIES;
  const byId = {};
  entries.forEach(e => { byId[e.id] = e; });
  entries.forEach(e => {
    e.parents = e.parents || [];
    e.altParents = e.altParents || [];
    e.spouses = (e.spouses || []).slice();
    e.children = [];
    e.siblings = [];
  });
  // παιδιά
  entries.forEach(e => e.parents.forEach(pid => { if (byId[pid]) byId[pid].children.push(e.id); }));
  // σύζυγοι: συμμετρικά
  entries.forEach(e => (e.spouses || []).slice().forEach(sid => {
    const s = byId[sid];
    if (s && !s.spouses.includes(e.id)) s.spouses.push(e.id);
  }));
  // αδέλφια (και ετεροθαλή): μοιράζονται τουλάχιστον έναν γονέα
  entries.forEach(e => {
    const set = new Set();
    e.parents.forEach(pid => byId[pid] && byId[pid].children.forEach(c => { if (c !== e.id && !e.parents.includes(c)) set.add(c); }));
    e.siblings = [...set];
  });
  // γενιά (βάθος στο γενεαλογικό γράφημα)
  const memo = {};
  function gen(id, stack) {
    if (memo[id] !== undefined) return memo[id];
    const e = byId[id];
    if (stack.includes(id)) throw new Error("Κύκλος στη γενεαλογία: " + stack.concat(id).join(" > "));
    let g;
    if (e.gen !== undefined) g = e.gen;
    else {
      const ps = e.parents.filter(p => byId[p]);
      g = ps.length ? 1 + Math.max(...ps.map(p => gen(p, stack.concat(id)))) : 0;
    }
    memo[id] = g; return g;
  }
  entries.forEach(e => { e.generation = gen(e.id, []); });
  root.BYID = byId;
  if (typeof module !== "undefined") module.exports = { byId, entries };
})(typeof window !== "undefined" ? window : this);
