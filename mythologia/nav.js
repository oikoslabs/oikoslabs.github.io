// Δομή πλοήγησης: μεγάλες κατηγορίες και υποομάδες (μόνο οργάνωση, χωρίς περιεχόμενο).
const SECTIONS = [
  {id: "gods", title: "Θεοί", icon: "⚡", desc: "Πρωταρχικές θεότητες, Τιτάνες, Ολύμπιοι και δευτερεύοντες θεοί.",
   groups: [
     {id: "primordial", title: "Πρωταρχικοί", desc: "Οι πρώτες δυνάμεις του κόσμου κατά τη Θεογονία.", cat: "primordial"},
     {id: "titans", title: "Τιτάνες", desc: "Τα παιδιά του Ουρανού και της Γαίας και οι απόγονοί τους.", cat: "titans"},
     {id: "olympians", title: "Ολύμπιοι", desc: "Οι θεοί του Ολύμπου.", cat: "gods"},
     {id: "minor", title: "Δευτερεύοντες", desc: "Προσωποποιήσεις, ομάδες θεοτήτων και τοπικοί θεοί.", cat: "minor"}]},
  {id: "heroes", title: "Ήρωες & Θνητοί", icon: "🛡️", desc: "Ήρωες, βασιλείς, ηρωίδες και θνητοί των μεγάλων μυθικών κύκλων.",
   groups: [
     {id: "great", title: "Μεγάλοι ήρωες", desc: "Οι ήρωες των άθλων και των εκστρατειών.", ids: ["heracles","theseus","perseus","jason","orpheus","bellerophon","cadmus","meleager"]},
     {id: "trojan", title: "Τρωικός κύκλος", desc: "Αχαιοί και Τρώες της Ιλιάδας και της Οδύσσειας.", ids: ["achilles","odysseus","agamemnon","menelaus","hector","paris","ajax","nestor","diomedes","priam"]},
     {id: "atreids", title: "Οίκος των Ατρειδών", desc: "Από τον Πέλοπα ως τον Ορέστη.", ids: ["pelops","atreus","thyestes","aegisthus","orestes"]},
     {id: "theban", title: "Θηβαϊκός κύκλος", desc: "Ο οίκος του Λάιου και του Οιδίποδα.", ids: ["oedipus","laius","eteocles","polynices"]},
     {id: "women", title: "Γυναίκες του μύθου", desc: "Βασίλισσες, ηρωίδες και μητέρες ηρώων.", ids: ["helen","penelope","antigone","medea","ariadne","europa","atalanta","eurydice","pandora","pyrrha","clytemnestra","electra","iphigenia","jocasta","danae","alcmene","andromeda","semele","harmonia","pasiphae"]},
     {id: "kings", title: "Βασιλείς και πρόγονοι ηρώων", desc: "Πρόσωπα που δένουν τις ηρωικές γενεαλογίες.", ids: ["minos","aegeus","acrisius","electryon","amphitryon"]},
     {id: "others", title: "Τιμωρημένοι και άλλοι θνητοί", desc: "Θνητοί που τιμωρήθηκαν, μεταμορφώθηκαν ή επέζησαν.", ids: ["tantalus","sisyphus","midas","narcissus","phaethon","icarus","daedalus","deucalion"]}]},
  {id: "monsters", title: "Τέρατα", icon: "🐉", desc: "Τα πλάσματα που αντιμετώπισαν θεοί και ήρωες.",
   groups: [
     {id: "typhonids", title: "Τυφώνας, Έχιδνα και τα παιδιά τους", desc: "Η οικογένεια των τεράτων κατά τον Ησίοδο.", ids: ["typhon","echidna","cerberus","hydra","chimera","sphinx","nemeanlion"]},
     {id: "gorgons", title: "Γοργόνες και Πήγασος", desc: "Η Μέδουσα, οι αδελφές της και το παιδί της.", ids: ["gorgons","medusa","pegasus"]},
     {id: "sea", title: "Τέρατα του ταξιδιού", desc: "Οι κίνδυνοι των ναυτικών και των Αργοναυτών.", ids: ["sirens","scylla","charybdis","harpies"]},
     {id: "other", title: "Άλλα τέρατα", desc: "Κύκλωπες και Μινώταυρος.", ids: ["cyclopes","minotaur"]},
     {id: "beings", title: "Κένταυροι, Αμαζόνες και Νύμφες", desc: "Πλάσματα και λαοί του μύθου που δεν είναι τέρατα.", cat: "beings"}]},
  {id: "myths", title: "Μύθοι", icon: "📜", desc: "Οι μεγάλες αφηγήσεις: πόλεμοι, εκστρατείες και κατάρες.",
   groups: [
     {id: "divine", title: "Μύθοι των θεών", desc: "Η εποχή των θεών και των πρώτων ανθρώπων.", ids: ["titanomachy","flood","persephoneabduction","peleusthetis"]},
     {id: "quests", title: "Ηρωικές εκστρατείες", desc: "Άθλοι, ταξίδια και κυνήγια.", ids: ["labors","argonauts","calydonian","phrixushelle"]},
     {id: "trojan", title: "Τρωικός κύκλος", desc: "Ο πόλεμος, ο γυρισμός και ο οίκος των Ατρειδών.", ids: ["trojanwar","odyssey","atreides"]},
     {id: "theban", title: "Θηβαϊκός κύκλος", desc: "Ο πόλεμος για τον θρόνο της Θήβας.", ids: ["sevenagainstthebes"]}]},
  {id: "places", title: "Τόποι", icon: "🏛️", desc: "Ιερά, μαντεία, πόλεις και ο Κάτω Κόσμος.",
   groups: [
     {id: "sacred", title: "Ιερά, μαντεία και κόσμοι των θεών", desc: "Όλυμπος, μαντεία, Ελευσίνα και Κάτω Κόσμος.", ids: ["olympus","delphi","dodona","eleusis","underworld"]},
     {id: "cities", title: "Πόλεις και βασίλεια", desc: "Οι πόλεις των ηρωικών κύκλων.", ids: ["troy","mycenae","thebes","knossos","ithaca"]}]},
  {id: "sky", title: "Αστερισμοί", icon: "✨", desc: "Οι μύθοι του ουρανού: ήρωες, θεοί και ζώα που έγιναν αστερισμοί.",
   groups: [
     {id: "perseus", title: "Η οικογένεια της Ανδρομέδας", desc: "Ο μύθος του Περσέα γραμμένος στον ουρανό.", ids: ["c-perseus","c-andromeda","c-cassiopeia","c-cepheus","c-cetus","c-pegasus"]},
     {id: "zodiac", title: "Ζωδιακοί αστερισμοί", desc: "Αστερισμοί πάνω στην πορεία του ήλιου.", ids: ["c-gemini","c-cancer","c-leo","c-scorpius"]},
     {id: "north", title: "Ο βόρειος ουρανός", desc: "Οι Άρκτοι, ο Βοώτης και οι αστερισμοί του καλοκαιριού.", ids: ["c-ursamajor","c-ursaminor","c-bootes","c-hercules","c-lyra","c-cygnus","c-corona"]},
     {id: "others", title: "Ωρίων και άλλοι", desc: "Ο κυνηγός, οι Πλειάδες, η Ύδρα και η Αργώ.", ids: ["c-orion","c-pleiades","c-hydra","c-argo"]}]},
  {id: "festivals", title: "Αγώνες και γιορτές", icon: "🏅", desc: "Οι πανελλήνιοι αγώνες και οι μεγάλες θρησκευτικές γιορτές.",
   groups: [
     {id: "games", title: "Πανελλήνιοι αγώνες", desc: "Ολυμπιακοί, Πύθια, Ίσθμια, Νέμεα και τα Ηραία.", ids: ["f-olympia","f-pythia","f-isthmia","f-nemea","f-heraia"]},
     {id: "feasts", title: "Γιορτές και μυστήρια", desc: "Παναθήναια, Διονύσια, Ανθεστήρια, Ελευσίνια και Θεσμοφόρια.", ids: ["f-panathenaia","f-dionysia","f-anthesteria","f-mysteria","f-thesmophoria"]}]},
  {id: "context", title: "Ιστορικό πλαίσιο", icon: "🏺", desc: "Οι πόλεις, οι πόλεμοι και οι θεσμοί μέσα στους οποίους η σκέψη πέρασε από τον μύθο στον λόγο.",
   groups: [
     {id: "ctx-archaic", title: "Αρχαϊκή εποχή", desc: "Από τη Μίλητο ως τους Περσικούς πολέμους.", ids: ["ctx-mythos","ctx-miletus","ctx-solon","ctx-persian"]},
     {id: "ctx-classical", title: "Κλασική και ελληνιστική εποχή", desc: "Η Αθήνα του Περικλή, οι σοφιστές, ο πόλεμος, οι σχολές και ο κόσμος μετά τον Αλέξανδρο.", ids: ["ctx-pericles","ctx-sophists","ctx-pelop","ctx-socratestrial","ctx-academy","ctx-hellenistic"]}]},
  {id: "philosophers", title: "Φιλόσοφοι", icon: "🦉", desc: "Οι αρχαίοι Έλληνες φιλόσοφοι: βιογραφία, ιδέες με απλά λόγια, αποσπάσματα στο πρωτότυπο με μετάφραση και η σχέση τους με τους μύθους.",
   groups: [
     {id: "presocratics", title: "Προσωκρατικοί", desc: "Από τον Θαλή ως τους σοφιστές.", ids: ["thales","anaximander","anaximenes","pythagoras","xenophanes","heraclitus","parmenides","zenoelea","empedocles","anaxagoras","democritus","protagoras"]},
     {id: "classical", title: "Κλασικοί", desc: "Σωκράτης, Πλάτων, Αριστοτέλης.", ids: ["socrates","plato","aristotle"]},
     {id: "hellenistic", title: "Ελληνιστικοί και ύστεροι", desc: "Κυνικοί, Κήπος, Στοά, Σκεπτικοί και η Υπατία.", ids: ["diogenes","epicurus","zenocitium","pyrrho","hypatia"]}]},
  {id: "history", title: "Από τον μύθο στην ιστορία", icon: "👑", desc: "Ιστορικά πρόσωπα που συνδέονται με τον μύθο: ποιητές, ιστορικοί, βασιλείς. Τα ιστορικά γεγονότα χωρίζονται ρητά από τους θρύλους.",
   groups: [
     {id: "rulers", title: "Βασιλείς και στρατηλάτες", desc: "Ο Μέγας Αλέξανδρος και ο Λεωνίδας.", ids: ["alexander","leonidas"]},
     {id: "writers", title: "Ποιητές και συγγραφείς", desc: "Αυτοί που κατέγραψαν και διαμόρφωσαν τους μύθους.", ids: ["homer","hesiod","pindar","herodotus","pausanias"]}]},
];
function groupIds(g) { return g.ids ? g.ids : ENTRIES.filter(e => e.cat === g.cat).map(e => e.id); }
function locate(id) {
  for (const s of SECTIONS) for (const g of s.groups) if (groupIds(g).includes(id)) return { s, g };
  return null;
}
