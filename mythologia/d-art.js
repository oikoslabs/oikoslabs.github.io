// Η μυθολογία στην τέχνη. Μουσείο και χρονολογία ελέγχθηκαν στη Wikipedia (Οκτ. 2026)· εικόνες μόνο με ελεύθερη άδεια από το Wikimedia Commons.
const ARTWORKS=[
{
"id": "a-francois",
"t": "Αγγείο François (κρατήρας)",
"a": "Κλειτίας (ζωγράφος) και Εργότιμος (κεραμέας)",
"d": "περ. 570/560 π.Χ.",
"m": "Εθνικό Αρχαιολογικό Μουσείο, Φλωρεντία",
"ids": [
"peleusthetis",
"centaurs",
"hephaistos",
"dionysus"
],
"n": "Μελανόμορφος κρατήρας με πολλές ζώνες μύθων, ανάμεσά τους ο γάμος του Πηλέα και της Θέτιδας και η μάχη Λαπιθών και Κενταύρων.",
"anc": true,
"img": "images/art/francois.jpg",
"lic": "CC BY-SA 3.0",
"by": "Ergotimos / Kleitias",
"src": "https://commons.wikimedia.org/wiki/File:Attic_Black-Figure_Volute-Krater,_known_as_the_Francois_vase,_ca._570-565_BCE.jpg",
"wp": "https://en.wikipedia.org/wiki/François_Vase"
},
{
"id": "a-exekias",
"t": "Αχιλλέας και Αίας παίζουν πεσσούς (αμφορέας)",
"a": "Εξηκίας",
"d": "540–530 π.Χ.",
"m": "Μουσεία Βατικανού (Museo Gregoriano Etrusco)",
"ids": [
"achilles",
"ajax",
"trojanwar"
],
"n": "Υπογραμμένος από τον Εξηκία ως κεραμέα και ζωγράφο. Η σκηνή δεν περιγράφεται στον Όμηρο.",
"anc": true,
"img": "images/art/exekias.jpg",
"lic": "Public domain",
"by": "Daderot",
"src": "https://commons.wikimedia.org/wiki/File:Achilles_and_Ajax_playing_dice,_Attic_black-figured_amphora,_signed_by_Exekias_as_both_painter_and_potter,_540-530_BC,_inv._16757_-_Museo_Gregoriano_Etrusco_-_Vatican_Museums_-_DSC01049.jpg",
"wp": "https://en.wikipedia.org/wiki/Exekias"
},
{
"id": "a-dioncup",
"t": "Η κύλικα του Διονύσου",
"a": "Εξηκίας",
"d": "540–530 π.Χ.",
"m": "Κρατικές Αρχαιοτήτων Συλλογές (Antikensammlungen), Μόναχο",
"ids": [
"dionysus"
],
"n": "Ο Διόνυσος ταξιδεύει σε πλοίο, ενώ αμπέλι φυτρώνει από το κατάρτι.",
"anc": true,
"img": "images/art/dioncup.jpg",
"lic": "Public domain",
"by": "Exekias",
"src": "https://commons.wikimedia.org/wiki/File:Exekias_Dionysos_Staatliche_Antikensammlungen_2044_n2.jpg",
"wp": "https://en.wikipedia.org/wiki/Dionysus_Cup"
},
{
"id": "a-euphronios",
"t": "Κρατήρας του Ευφρονίου (θάνατος του Σαρπηδόνα)",
"a": "Ευφρόνιος (ζωγράφος), Ευξίθεος (κεραμέας)",
"d": "περ. 520–510 π.Χ.",
"m": "Εθνικό Αρχαιολογικό Μουσείο Τσερβέτερι",
"ids": [
"thanatos",
"hypnos",
"hermes",
"trojanwar"
],
"n": "Ο Ύπνος και ο Θάνατος σηκώνουν το σώμα του Σαρπηδόνα, όπως στην Ιλιάδα (16.681–683), όπου τον μεταφέρουν στη Λυκία. Βρισκόταν στο Metropolitan της Νέας Υόρκης (1972–2008) και επιστράφηκε στην Ιταλία.",
"anc": true,
"img": "images/art/euphronios.jpg",
"lic": "CC BY 3.0",
"by": "Sailko",
"src": "https://commons.wikimedia.org/wiki/File:Eufronio,_cratere_modellato_da_euxitheos_con_morte_di_sarpedone,_520-510_ac_ca.,_dalla_necropoli_di_greppe_sant%27angelo_01.jpg",
"wp": "https://en.wikipedia.org/wiki/Euphronios_krater"
},
{
"id": "a-metopes",
"t": "Νότιες μετόπες του Παρθενώνα (Κενταυρομαχία)",
"a": "Εργαστήριο του Φειδία",
"d": "447–438 π.Χ.",
"m": "Βρετανικό Μουσείο, Λονδίνο (15 μετόπες), Λούβρο (1), Μουσείο Ακρόπολης",
"ids": [
"centaurs",
"athena",
"theseus"
],
"n": "Κάθε πλευρά είχε ένα θέμα: Αμαζονομαχία (δύση), άλωση της Τροίας (βορράς), Γιγαντομαχία (ανατολή), Λαπίθες και Κένταυροι (νότος).",
"anc": true,
"img": "images/art/metopes.jpg",
"lic": "CC BY 2.5",
"by": "Phidias",
"src": "https://commons.wikimedia.org/wiki/File:South_metope_27_Parthenon_BM.jpg",
"wp": "https://en.wikipedia.org/wiki/Metopes_of_the_Parthenon"
},
{
"id": "a-olympia",
"t": "Αετώματα του ναού του Δία στην Ολυμπία",
"a": "Άγνωστος («Δάσκαλος της Ολυμπίας»)",
"d": "περ. 472–456 π.Χ.",
"m": "Αρχαιολογικό Μουσείο Ολυμπίας",
"ids": [
"centaurs",
"pelops",
"apollo",
"f-olympia"
],
"n": "Ανατολικό αέτωμα: η αρματοδρομία Πέλοπα–Οινομάου. Δυτικό: Κενταυρομαχία με τον Απόλλωνα στο κέντρο. Η εικόνα είναι αναπαράσταση του ναού.",
"anc": true,
"img": "images/art/olympia.jpg",
"lic": "Public domain",
"by": "Wikimedia Commons",
"src": "https://commons.wikimedia.org/wiki/File:Olympia-ZeusTempelRestoration.jpg",
"wp": "https://en.wikipedia.org/wiki/Temple_of_Zeus,_Olympia"
},
{
"id": "a-artemision",
"t": "Ο Δίας (ή Ποσειδώνας) του Αρτεμισίου",
"a": "Άγνωστος",
"d": "περ. 460 π.Χ.",
"m": "Εθνικό Αρχαιολογικό Μουσείο, Αθήνα",
"ids": [
"zeus",
"poseidon"
],
"n": "Χάλκινο άγαλμα από ναυάγιο κοντά στο Αρτεμίσιο. Οι περισσότεροι μελετητές το θεωρούν Δία· άλλοι Ποσειδώνα.",
"anc": true,
"img": "images/art/artemision.jpg",
"lic": "CC BY 4.0",
"by": "Nikos Kitsakis",
"src": "https://commons.wikimedia.org/wiki/File:Artemision_in_Museum.jpg",
"wp": "https://en.wikipedia.org/wiki/Artemision_Bronze"
},
{
"id": "a-hermes",
"t": "Ερμής με τον μικρό Διόνυσο",
"a": "Αποδίδεται στον Πραξιτέλη",
"d": "4ος αι. π.Χ. (κατά την παράδοση· η χρονολόγηση συζητείται)",
"m": "Αρχαιολογικό Μουσείο Ολυμπίας",
"ids": [
"hermes",
"dionysus"
],
"n": "Βρέθηκε το 1877 στο Ηραίο της Ολυμπίας. Η απόδοση στον Πραξιτέλη στηρίζεται στον Παυσανία.",
"anc": true,
"img": "images/art/hermes.jpg",
"lic": "CC BY-SA 4.0",
"by": "Dwaisman",
"src": "https://commons.wikimedia.org/wiki/File:Hermes_and_the_infant_Dionysus_by_Praxiteles.jpg",
"wp": "https://en.wikipedia.org/wiki/Hermes_and_the_Infant_Dionysus"
},
{
"id": "a-mask",
"t": "Η «μάσκα του Αγαμέμνονα»",
"a": "Άγνωστος",
"d": "περ. 16ος αι. π.Χ.",
"m": "Εθνικό Αρχαιολογικό Μουσείο, Αθήνα",
"ids": [
"mycenae",
"agamemnon"
],
"n": "Χρυσή νεκρική μάσκα από τις Μυκήνες. Το όνομα το έδωσε ο Σλήμαν· είναι αιώνες παλαιότερη από την εποχή του μυθικού Τρωικού Πολέμου.",
"anc": true,
"img": "images/art/mask.jpg",
"lic": "Public domain",
"by": "Gleb Simonov",
"src": "https://commons.wikimedia.org/wiki/File:Athens_%E2%80%94_Mask_of_Agamemnon.jpg",
"wp": "https://en.wikipedia.org/wiki/Mask_of_Agamemnon"
},
{
"id": "a-milo",
"t": "Αφροδίτη της Μήλου",
"a": "Άγνωστος",
"d": "2ος αι. π.Χ. (ίσως 160–110 π.Χ.)",
"m": "Λούβρο, Παρίσι",
"ids": [
"aphrodite"
],
"n": "Βρέθηκε το 1820 στη Μήλο. Εκτίθεται στο Λούβρο από το 1821.",
"anc": true,
"img": "images/art/milo.jpg",
"lic": "CC BY-SA 4.0",
"by": "Livioandronico2013",
"src": "https://commons.wikimedia.org/wiki/File:Front_views_of_the_Venus_de_Milo.jpg",
"wp": "https://en.wikipedia.org/wiki/Venus_de_Milo"
},
{
"id": "a-pergamon",
"t": "Βωμός της Περγάμου (Γιγαντομαχία)",
"a": "Άγνωστοι γλύπτες",
"d": "α΄ μισό 2ου αι. π.Χ.",
"m": "Μουσείο Περγάμου, Βερολίνο",
"ids": [
"athena",
"zeus",
"gaia"
],
"n": "Η ζωφόρος δείχνει τη μάχη θεών και Γιγάντων. Στην εικόνα: η Αθηνά και η Νίκη.",
"anc": true,
"img": "images/art/pergamon.jpg",
"lic": "CC BY-SA 2.0",
"by": "Carole Raddato from FRANKFURT, Germany",
"src": "https://commons.wikimedia.org/wiki/File:Athena_%26_Nike,_East_Frieze,_Gigantomachy_Frieze,_Pergamon_Altar,_Pergamon_Museum,_Berlin_(5912953449).jpg",
"wp": "https://en.wikipedia.org/wiki/Pergamon_Altar"
},
{
"id": "a-laocoon",
"t": "Ο Λαοκόων και οι γιοι του",
"a": "Τρεις γλύπτες από τη Ρόδο (κατά τον Πλίνιο)",
"d": "Αβέβαιη (από 200 π.Χ. ως 70 μ.Χ.)",
"m": "Μουσεία Βατικανού (Museo Pio-Clementino)",
"ids": [
"trojanwar",
"troy"
],
"n": "Βρέθηκε στη Ρώμη το 1506. Ο ιερέας της Τροίας και οι γιοι του πνίγονται από φίδια.",
"anc": true,
"img": "images/art/laocoon.jpg",
"lic": "CC0",
"by": "Wilfredor",
"src": "https://commons.wikimedia.org/wiki/File:Laoco%C3%B6n_and_his_sons_group.jpg",
"wp": "https://en.wikipedia.org/wiki/Laocoön_and_His_Sons"
},
{
"id": "a-belvedere",
"t": "Απόλλων του Μπελβεντέρε",
"a": "Άγνωστος (ρωμαϊκό αντίγραφο)",
"d": "Μέσα 2ου αι. μ.Χ.",
"m": "Μουσεία Βατικανού (Museo Pio-Clementino)",
"ids": [
"apollo"
],
"n": "Στο Βατικανό από το 1511.",
"anc": true,
"img": "images/art/belvedere.jpg",
"lic": "CC BY-SA 4.0",
"by": "Livioandronico2013",
"src": "https://commons.wikimedia.org/wiki/File:Apollo_del_Belvedere.jpg",
"wp": "https://en.wikipedia.org/wiki/Apollo_Belvedere"
},
{
"id": "a-farnese",
"t": "Ηρακλής Farnese",
"a": "Γλύκων ο Αθηναίος (αντίγραφο έργου του Λυσίππου)",
"d": "Αρχές 3ου αι. μ.Χ.· πρότυπο 4ου αι. π.Χ.",
"m": "Εθνικό Αρχαιολογικό Μουσείο, Νάπολη",
"ids": [
"heracles",
"labors"
],
"n": "Ο κουρασμένος Ηρακλής ακουμπά στο ρόπαλο. Βρέθηκε το 1546 στα Λουτρά του Καρακάλλα.",
"anc": true,
"img": "images/art/farnese.jpg",
"lic": "CC BY 2.5",
"by": "Glycon of Athens (copy), Lysippos (original type)",
"src": "https://commons.wikimedia.org/wiki/File:Herakles_Farnese_MAN_Napoli_Inv6001_n01.jpg",
"wp": "https://en.wikipedia.org/wiki/Farnese_Hercules"
},
{
"id": "a-birthvenus",
"t": "Η γέννηση της Αφροδίτης",
"a": "Σάντρο Μποτιτσέλι",
"d": "Μέσα δεκαετίας 1480",
"m": "Πινακοθήκη Ουφίτσι, Φλωρεντία",
"ids": [
"aphrodite"
],
"n": "Η θεά φτάνει στην ακτή πάνω σε όστρακο.",
"anc": false,
"img": "images/art/birthvenus.jpg",
"lic": "Public domain",
"by": "Sandro Botticelli",
"src": "https://commons.wikimedia.org/wiki/File:Sandro_Botticelli_-_La_nascita_di_Venere_-_Google_Art_Project_-_edited.jpg",
"wp": "https://en.wikipedia.org/wiki/The_Birth_of_Venus"
},
{
"id": "a-bacchus",
"t": "Βάκχος και Αριάδνη",
"a": "Τιτσιάνο",
"d": "1520–1523",
"m": "Εθνική Πινακοθήκη, Λονδίνο",
"ids": [
"dionysus",
"ariadne"
],
"n": "",
"anc": false,
"img": "images/art/bacchus.jpg",
"lic": "Public domain",
"by": "Titian",
"src": "https://commons.wikimedia.org/wiki/File:Titian_Bacchus_and_Ariadne.jpg",
"wp": "https://en.wikipedia.org/wiki/Bacchus_and_Ariadne"
},
{
"id": "a-daphne",
"t": "Απόλλων και Δάφνη",
"a": "Τζαν Λορέντζο Μπερνίνι",
"d": "1622–1625",
"m": "Galleria Borghese, Ρώμη",
"ids": [
"apollo",
"nymphs"
],
"n": "Η νύμφη μεταμορφώνεται σε δάφνη, όπως στις Μεταμορφώσεις του Οβιδίου.",
"anc": false,
"img": "images/art/daphne.jpg",
"lic": "CC BY-SA 4.0",
"by": "Architas",
"src": "https://commons.wikimedia.org/wiki/File:Apollo_and_Daphne_(Bernini)_(cropped).jpg",
"wp": "https://en.wikipedia.org/wiki/Apollo_and_Daphne_(Bernini)"
},
{
"id": "a-proserpina",
"t": "Η αρπαγή της Περσεφόνης",
"a": "Τζαν Λορέντζο Μπερνίνι",
"d": "1621–1622",
"m": "Galleria Borghese, Ρώμη",
"ids": [
"persephoneabduction",
"hades",
"persephone",
"cerberus"
],
"n": "",
"anc": false,
"img": "images/art/proserpina.jpg",
"lic": "CC BY-SA 4.0",
"by": "Alvesgaspar",
"src": "https://commons.wikimedia.org/wiki/File:Rape_of_Prosepina_September_2015-3a.jpg",
"wp": "https://en.wikipedia.org/wiki/The_Rape_of_Proserpina"
},
{
"id": "a-europa",
"t": "Η αρπαγή της Ευρώπης",
"a": "Τιτσιάνο",
"d": "περ. 1560–1562",
"m": "Isabella Stewart Gardner Museum, Βοστόνη",
"ids": [
"europa",
"zeus"
],
"n": "",
"anc": false,
"img": "images/art/europa.jpg",
"lic": "Public domain",
"by": "Titian",
"src": "https://commons.wikimedia.org/wiki/File:Tizian_085.jpg",
"wp": "https://en.wikipedia.org/wiki/The_Rape_of_Europa_(Titian)"
},
{
"id": "a-cellini",
"t": "Ο Περσέας με το κεφάλι της Μέδουσας",
"a": "Μπενβενούτο Τσελίνι",
"d": "1545–1554",
"m": "Loggia dei Lanzi, Φλωρεντία",
"ids": [
"perseus",
"medusa"
],
"n": "Χάλκινο άγαλμα σε υπαίθριο χώρο.",
"anc": false,
"img": "images/art/cellini.jpg",
"lic": "CC BY-SA 3.0",
"by": "Morio",
"src": "https://commons.wikimedia.org/wiki/File:Perseus_(Benvenuto_Cellini)_2013_February.jpg",
"wp": "https://en.wikipedia.org/wiki/Perseus_with_the_Head_of_Medusa"
},
{
"id": "a-medusa",
"t": "Μέδουσα (ασπίδα)",
"a": "Καραβάτζιο",
"d": "περ. 1597",
"m": "Πινακοθήκη Ουφίτσι, Φλωρεντία",
"ids": [
"medusa",
"perseus"
],
"n": "Υπάρχουν δύο εκδοχές· αυτή είναι η δεύτερη.",
"anc": false,
"img": "images/art/medusa.jpg",
"lic": "Public domain",
"by": "Caravaggio",
"src": "https://commons.wikimedia.org/wiki/File:Caravaggio_-_Medusa_-_Google_Art_Project.jpg",
"wp": "https://en.wikipedia.org/wiki/Medusa_(Caravaggio)"
},
{
"id": "a-canova",
"t": "Θησέας και Μινώταυρος",
"a": "Αντόνιο Κανόβα",
"d": "1781–1782",
"m": "Victoria and Albert Museum, Λονδίνο",
"ids": [
"theseus",
"minotaur"
],
"n": "",
"anc": false,
"img": "images/art/canova.jpg",
"lic": "CC0",
"by": "Art Gallery ErgsArt",
"src": "https://commons.wikimedia.org/wiki/File:Teseo_e_Minotauro,_Canova.jpg",
"wp": "https://en.wikipedia.org/wiki/Theseus_and_the_Minotaur_(sculpture)"
},
{
"id": "a-icarus",
"t": "Τοπίο με την πτώση του Ίκαρου",
"a": "Παλαιότερα: Πίτερ Μπρίγκελ ο Πρεσβύτερος· σήμερα θεωρείται αντίγραφο",
"d": "Ίσως δεκαετία 1560",
"m": "Βασιλικά Μουσεία Καλών Τεχνών, Βρυξέλλες",
"ids": [
"icarus",
"daedalus"
],
"n": "Η απόδοση στον Μπρίγκελ θεωρείται πολύ αμφίβολη μετά τις τεχνικές εξετάσεις του 1996.",
"anc": false,
"img": "images/art/icarus.jpg",
"lic": "Public domain",
"by": "After Pieter Brueghel the Elder",
"src": "https://commons.wikimedia.org/wiki/File:Pieter_Bruegel_the_Elder_-_Landscape_with_the_Fall_of_Icarus_-_Brussels,_Royal_Museums_of_Fine_Arts_of_Belgium_-_Google_Arts_%26_Culture.jpg",
"wp": "https://en.wikipedia.org/wiki/Landscape_with_the_Fall_of_Icarus"
},
{
"id": "a-sirens",
"t": "Ο Οδυσσέας και οι Σειρήνες",
"a": "Τζον Γουίλιαμ Γουότερχαουζ",
"d": "1891",
"m": "National Gallery of Victoria, Μελβούρνη",
"ids": [
"odysseus",
"sirens",
"odyssey"
],
"n": "",
"anc": false,
"img": "images/art/sirens.jpg",
"lic": "Public domain",
"by": "John William Waterhouse",
"src": "https://commons.wikimedia.org/wiki/File:WATERHOUSE_-_Ulises_y_las_Sirenas_(National_Gallery_of_Victoria,_Melbourne,_1891._%C3%93leo_sobre_lienzo,_100.6_x_202_cm).jpg",
"wp": "https://en.wikipedia.org/wiki/Ulysses_and_the_Sirens_(Waterhouse)"
},
{
"id": "a-goya",
"t": "Ο Κρόνος τρώει τον γιο του",
"a": "Φρανσίσκο Γκόγια",
"d": "1820–1823 (περίπου)",
"m": "Μουσείο Πράδο, Μαδρίτη",
"ids": [
"kronos"
],
"n": "Ένας από τους «Μαύρους Πίνακες» που ζωγράφισε στους τοίχους του σπιτιού του.",
"anc": false,
"img": "images/art/goya.jpg",
"lic": "Public domain",
"by": "Francisco Goya",
"src": "https://commons.wikimedia.org/wiki/File:Francisco_de_Goya,_Saturno_devorando_a_su_hijo_(1819-1823).jpg",
"wp": "https://en.wikipedia.org/wiki/Saturn_Devouring_His_Son"
},
{
"id": "a-rubens",
"t": "Ο Κρόνος (Saturn)",
"a": "Πέτερ Πάουλ Ρούμπενς",
"d": "1636",
"m": "Μουσείο Πράδο, Μαδρίτη",
"ids": [
"kronos"
],
"n": "",
"anc": false,
"img": "images/art/rubens.jpg",
"lic": "Public domain",
"by": "Peter Paul Rubens",
"src": "https://commons.wikimedia.org/wiki/File:Rubens_saturn.jpg",
"wp": "https://en.wikipedia.org/wiki/Saturn_(Rubens)"
},
{
"id": "a-ingres",
"t": "Ο Οιδίπους και η Σφίγγα",
"a": "Ζαν-Ωγκύστ-Ντομινίκ Ενγκρ",
"d": "1808, ολοκληρώθηκε 1827",
"m": "Λούβρο, Παρίσι",
"ids": [
"oedipus",
"sphinx"
],
"n": "",
"anc": false,
"img": "images/art/ingres.jpg",
"lic": "Public domain",
"by": "Jean-Auguste-Dominique Ingres",
"src": "https://commons.wikimedia.org/wiki/File:%C5%92dipe_explique_l%27%C3%A9nigme_du_sphinx_-_Jean-Auguste_Dominique_Ingres_-_Mus%C3%A9e_du_Louvre_Peintures_RF_218.jpg",
"wp": "https://en.wikipedia.org/wiki/Oedipus_and_the_Sphinx_(Ingres)"
},
{
"id": "a-forge",
"t": "Ο Απόλλων στο σιδηρουργείο του Ηφαίστου",
"a": "Ντιέγκο Βελάσκεθ",
"d": "1630",
"m": "Μουσείο Πράδο, Μαδρίτη",
"ids": [
"apollo",
"hephaistos",
"aphrodite",
"ares"
],
"n": "Ο Απόλλων λέει στον Ήφαιστο για τον δεσμό της Αφροδίτης με τον Άρη.",
"anc": false,
"img": "images/art/forge.jpg",
"lic": "Public domain",
"by": "Diego Velázquez",
"src": "https://commons.wikimedia.org/wiki/File:Vel%C3%A1zquez_-_La_Fragua_de_Vulcano_(Museo_del_Prado,_1630).jpg",
"wp": "https://en.wikipedia.org/wiki/Apollo_in_the_Forge_of_Vulcan"
},
{
"id": "a-echo",
"t": "Ηχώ και Νάρκισσος",
"a": "Τζον Γουίλιαμ Γουότερχαουζ",
"d": "1903",
"m": "Walker Art Gallery, Λίβερπουλ",
"ids": [
"narcissus",
"nymphs"
],
"n": "",
"anc": false,
"img": "images/art/echo.jpg",
"lic": "Public domain",
"by": "John William Waterhouse",
"src": "https://commons.wikimedia.org/wiki/File:John_William_Waterhouse_-_Echo_and_Narcissus_-_Google_Art_Project.jpg",
"wp": "https://en.wikipedia.org/wiki/Echo_and_Narcissus_(Waterhouse_painting)"
},
{
"id": "a-hylas",
"t": "Ο Ύλας και οι Νύμφες",
"a": "Τζον Γουίλιαμ Γουότερχαουζ",
"d": "1896",
"m": "Manchester Art Gallery, Μάντσεστερ",
"ids": [
"nymphs",
"argonauts",
"heracles"
],
"n": "",
"anc": false,
"img": "images/art/hylas.jpg",
"lic": "Public domain",
"by": "John William Waterhouse",
"src": "https://commons.wikimedia.org/wiki/File:Waterhouse_Hylas_and_the_Nymphs_Manchester_Art_Gallery_1896.15.jpg",
"wp": "https://en.wikipedia.org/wiki/Hylas_and_the_Nymphs_(painting)"
}
];
