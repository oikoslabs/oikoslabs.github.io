// Μύθοι ανά περιοχή. Κάθε καρτέλα μπαίνει σε περιοχή μόνο όταν ο τόπος αναφέρεται στο ίδιο το περιεχόμενό της.
const REGIONS=[
{id:"crete",name:"Κρήτη",lon:24.9,lat:35.25,r:1.3,desc:"Το νησί του Μίνωα, του Λαβύρινθου και της Ευρώπης. Εδώ, κατά τον Ησίοδο, η Ρέα έκρυψε τον νεογέννητο Δία.",ids:["knossos","minos","pasiphae","minotaur","daedalus","europa","zeus"]},
{id:"attica",name:"Αττική",lon:23.75,lat:38.05,r:0.55,desc:"Η Αθήνα της Αθηνάς και του Θησέα, η Ελευσίνα των Μυστηρίων.",ids:["athena","theseus","aegeus","eleusis","demeter","persephoneabduction","amazons","f-panathenaia","f-dionysia","f-anthesteria","f-mysteria","f-thesmophoria"]},
{id:"peloponnese",name:"Πελοπόννησος",lon:22.3,lat:37.45,r:1.1,desc:"Μυκήνες, Άργος, Σπάρτη, Ολυμπία και Νεμέα: ο κόσμος του Περσέα, του Ηρακλή και των Ατρειδών.",ids:["mycenae","perseus","danae","acrisius","heracles","labors","nemeanlion","hydra","pelops","atreus","thyestes","agamemnon","menelaus","helen","nestor","bellerophon","underworld","centaurs","leonidas","f-olympia","f-nemea","f-isthmia","f-heraia","pausanias"]},
{id:"boeotia",name:"Βοιωτία",lon:23.2,lat:38.4,r:0.45,desc:"Η Θήβα του Κάδμου και του Οιδίποδα, ο Ελικώνας των Μουσών.",ids:["thebes","cadmus","semele","oedipus","laius","jocasta","eteocles","polynices","sevenagainstthebes","sphinx","amphitryon","mousai","hesiod","pindar","phrixushelle"]},
{id:"thessaly",name:"Θεσσαλία",lon:22.4,lat:39.5,r:0.85,desc:"Ο Όλυμπος, το Πήλιο των Κενταύρων και η Ιωλκός των Αργοναυτών.",ids:["olympus","peleusthetis","chiron","centaurs","jason","argonauts","achilles","deucalion"]},
{id:"macthrace",name:"Μακεδονία και Θράκη",lon:24.0,lat:40.9,r:1.0,desc:"Η πατρίδα του Ορφέα και του Μεγάλου Αλεξάνδρου.",ids:["orpheus","alexander"]},
{id:"epirus",name:"Ήπειρος",lon:20.75,lat:39.55,r:0.6,desc:"Η Δωδώνη, το αρχαιότερο μαντείο του Δία κατά τον Ηρόδοτο.",ids:["dodona","zeus"]},
{id:"aegean",name:"Νησιά του Αιγαίου",lon:25.3,lat:37.6,r:1.4,desc:"Νάξος, Δήλος, Χίος, Λήμνος, Σέριφος και άλλα νησιά των μύθων.",ids:["ariadne","apollo","artemis","leto","homer","hephaistos","argonauts","perseus","danae","icarus"]},
{id:"asiaminor",name:"Μικρά Ασία",lon:28.3,lat:39.0,r:2.0,desc:"Η Τροία, η Φρυγία του Μίδα, η Λυκία της Χίμαιρας και ο Ελλήσποντος.",ids:["troy","trojanwar","priam","hector","paris","midas","pelops","bellerophon","chimera","amazons","phrixushelle","herodotus","alexander"]},
{id:"ionian",name:"Ιόνια νησιά",lon:20.4,lat:38.7,r:0.9,desc:"Η Ιθάκη του Οδυσσέα και η Σχερία των Φαιάκων (παραδοσιακά η Κέρκυρα).",ids:["ithaca","odysseus","penelope","odyssey"]}
];
