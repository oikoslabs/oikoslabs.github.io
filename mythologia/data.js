// Βασικά δεδομένα: κατηγορίες και κοινός πίνακας καταχωρίσεων.
// Οι καταχωρίσεις προστίθενται από τα αρχεία d-*.js.
const CATEGORIES = {
  primordial: "Πρωταρχικές θεότητες",
  titans: "Τιτάνες",
  gods: "Ολύμπιοι",
  minor: "Δευτερεύοντες θεοί",
  heroes: "Ήρωες και θνητοί",
  monsters: "Τέρατα",
  myths: "Μύθοι",
  places: "Τόποι",
  historical: "Ιστορικά πρόσωπα",
  constellations: "Αστερισμοί",
  festivals: "Αγώνες και γιορτές",
  beings: "Πλάσματα και λαοί του μύθου"
};
const DEITY_CATS = ["primordial", "titans", "gods", "minor"]; // εμφανίζονται στο γενεαλογικό δέντρο
const ENTRIES = [];
const M = (title, ...text) => ({ title, text });

// Προβολές του γενεαλογικού δέντρου. «ids»: συμμετέχοντες κόμβοι· «gen»: χειροκίνητη γενιά όπου χρειάζεται (π.χ. σύζυγοι χωρίς γονείς στο δέντρο).
const TREE_VIEWS = [
  {id: "gods", title: "Θεοί και Τιτάνες", cats: DEITY_CATS, useEntryGen: true,
   note: "Η γενεαλογία ακολουθεί κυρίως τη Θεογονία του Ησιόδου."},
  {id: "perseids", title: "Περσέας – Ηρακλής",
   ids: ["acrisius","danae","zeus","hera","perseus","andromeda","electryon","alcmene","amphitryon","heracles","hebe"],
   gen: {zeus: 1, hera: 1, andromeda: 2, amphitryon: 4, hebe: 5},
   note: "Από τον Ακρίσιο του Άργους ως τον Ηρακλή. Ο Ηρακλής είναι γιος του Δία και της Αλκμήνης, δισέγγονης του Περσέα· ψευδοπατέρας του ο Αμφιτρύων."},
  {id: "atreids", title: "Ατρείδες και Τροία",
   ids: ["zeus","tantalus","pelops","atreus","thyestes","agamemnon","menelaus","aegisthus","clytemnestra","helen","paris","priam","hector","orestes","electra","iphigenia"],
   gen: {helen: 4, clytemnestra: 4, priam: 3},
   note: "Ο οίκος του Τάνταλου ως τον Ορέστη, μαζί με τον Πρίαμο και τα παιδιά του. Η Ελένη ήταν κόρη του Δία και της Λήδας, η Κλυταιμνήστρα κόρη του Τυνδάρεω και της Λήδας."},
  {id: "thebans", title: "Θήβες: Κάδμος και Οιδίπους",
   ids: ["ares","aphrodite","cadmus","harmonia","zeus","semele","dionysus","laius","jocasta","oedipus","antigone","eteocles","polynices"],
   gen: {zeus: 0, aphrodite: 1, cadmus: 1, laius: 3, jocasta: 3},
   note: "Ο Κάδμος και η Αρμονία, η Σεμέλη και ο Διόνυσος, και ο οίκος του Λάιου ως τα παιδιά του Οιδίποδα. Ο Λάιος κατάγεται από τον Κάδμο μέσω του Λάβδακου (δεν εμφανίζεται εδώ)."},
  {id: "cretans", title: "Κρήτη και Αθήνα",
   ids: ["zeus","helios","poseidon","minos","pasiphae","minotaur","ariadne","dionysus","aegeus","theseus","daedalus","icarus"],
   gen: {helios: 0, poseidon: 0, dionysus: 3, daedalus: 1},
   note: "Ο οίκος του Μίνωα, ο Θησέας (γιος του Αιγέα και, κατά άλλη παράδοση, του Ποσειδώνα· διακεκομμένη γραμμή) και ο Δαίδαλος με τον Ίκαρο."},
  {id: "monsters", title: "Τέρατα: Τυφώνας και Έχιδνα",
   ids: ["gaia","tartarus","typhon","echidna","cerberus","hydra","chimera","sphinx","nemeanlion","poseidon","medusa","pegasus"],
   gen: {echidna: 1, poseidon: 1, medusa: 1},
   note: "Τα παιδιά του Τυφώνα και της Έχιδνας κατά τη Θεογονία και τον Απολλόδωρο· ο Πήγασος γεννήθηκε από τον Ποσειδώνα και τη Μέδουσα."}
];
