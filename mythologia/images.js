// Εικόνες από το Wikimedia Commons (ελεύθερες άδειες). Δημιουργός, άδεια και σελίδα πηγής ανά εικόνα.
const IMAGES = {
"gaia": {
"src": "images/gaia.jpg",
"file": "Gaia mosaic antioch.png",
"page": "https://commons.wikimedia.org/wiki/File:Gaia_mosaic_antioch.png",
"license": "CC BY-SA 4.0",
"artist": "Sglbl"
},
"ouranos": {
"src": "images/ouranos.jpg",
"file": "Altar Pérgamo Urano 01.JPG",
"page": "https://commons.wikimedia.org/wiki/File:Altar_P%C3%A9rgamo_Urano_01.JPG",
"license": "CC BY-SA 4.0",
"artist": "Miguel Hermoso Cuesta"
},
"nyx": {
"src": "images/nyx.jpg",
"file": "Terracotta lekythos (oil flask) MET DP225322 (cropped).jpg",
"page": "https://commons.wikimedia.org/wiki/File:Terracotta_lekythos_(oil_flask)_MET_DP225322_(cropped).jpg",
"license": "CC0",
"artist": "Sappho Painter (original work), Metropolitan Museum of Art (photograph), User:Pharos (original upload), User:Michael Aur"
},
"eros": {
"src": "images/eros.jpg",
"file": "Eros Farnese Nápoles 05.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Eros_Farnese_N%C3%A1poles_05.jpg",
"license": "CC BY-SA 4.0",
"artist": "Miguel Hermoso Cuesta"
},
"hemera": {
"src": "images/hemera.jpg",
"file": "Aphrodisias Museum Hemera or Day 4627.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Aphrodisias_Museum_Hemera_or_Day_4627.jpg",
"license": "CC BY-SA 4.0",
"artist": "Dosseman"
},
"kronos": {
"src": "images/kronos.jpg",
"file": "Rhea handing a swaddled stone to Cronus, Attic terracotta pelike, c. 460–450 BC, Met 06.1021.144.jpg (cropped).jpg",
"page": "https://commons.wikimedia.org/wiki/File:Rhea_handing_a_swaddled_stone_to_Cronus,_Attic_terracotta_pelike,_c._460%E2%80%93450_BC,_Met_06.1021.144.jpg_(cropped).jpg",
"license": "CC0",
"artist": "Original painter: Unknown, attributed to the Nausicaä Painter\nPhotograph: Met museum\n\nCropped version: User:Michael Aure"
},
"rhea": {
"src": "images/rhea.jpg",
"file": "Rhea MKL1888.png",
"page": "https://commons.wikimedia.org/wiki/File:Rhea_MKL1888.png",
"license": "Public domain",
"artist": "Άγνωστος"
},
"okeanos": {
"src": "images/okeanos.jpg",
"file": "Oceanus Mosaic from Antioch.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Oceanus_Mosaic_from_Antioch.jpg",
"license": "CC BY 4.0",
"artist": "Sglbl"
},
"theia": {
"src": "images/theia.jpg",
"file": "Altar Pérgamo Theia 02.JPG",
"page": "https://commons.wikimedia.org/wiki/File:Altar_P%C3%A9rgamo_Theia_02.JPG",
"license": "CC BY-SA 4.0",
"artist": "Miguel Hermoso Cuesta"
},
"phoibe": {
"src": "images/phoibe.jpg",
"file": "Altar Pérgamo Phoibe 01.JPG",
"page": "https://commons.wikimedia.org/wiki/File:Altar_P%C3%A9rgamo_Phoibe_01.JPG",
"license": "CC BY-SA 4.0",
"artist": "Miguel Hermoso Cuesta"
},
"mnemosyne": {
"src": "images/mnemosyne.jpg",
"file": "Mosaïque murale Mnémosyne.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Mosa%C3%AFque_murale_Mn%C3%A9mosyne.jpg",
"license": "CC0",
"artist": "Unknown authorUnknown author"
},
"themis": {
"src": "images/themis.jpg",
"file": "0029MAN-Themis.jpg",
"page": "https://commons.wikimedia.org/wiki/File:0029MAN-Themis.jpg",
"license": "CC BY-SA 3.0",
"artist": "Ricardo André Frantz (User:Tetraktys)"
},
"atlas": {
"src": "images/atlas.jpg",
"file": "MAN Atlante fronte 1040572.JPG",
"page": "https://commons.wikimedia.org/wiki/File:MAN_Atlante_fronte_1040572.JPG",
"license": "CC BY-SA 4.0",
"artist": "Lalupa"
},
"epimetheus": {
"src": "images/epimetheus.jpg",
"file": "Comparable to the Group of Polygnotos - ARV 1562 - birth of Pandora - Theseus pursuing woman - Oxford AM V 525 - 04.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Comparable_to_the_Group_of_Polygnotos_-_ARV_1562_-_birth_of_Pandora_-_Theseus_pursuing_woman_-_Oxford_AM_V_525_-_04.jpg",
"license": "CC BY-SA 4.0",
"artist": "ArchaiOptix"
},
"prometheus": {
"src": "images/prometheus.jpg",
"file": "Prometheus and Atlas, Laconian black-figure kylix, by the Arkesilas Painter, 560-550 BC, inv. 16592 - Museo Gregoriano Etrusco - Vatican Museums - DSC01069.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Prometheus_and_Atlas,_Laconian_black-figure_kylix,_by_the_Arkesilas_Painter,_560-550_BC,_inv._16592_-_Museo_Gregoriano_Etrusco_-_Vatican_Museums_-_DSC01069.jpg",
"license": "Public domain",
"artist": "Daderot"
},
"zeus": {
"src": "images/zeus.jpg",
"file": "Zeus Otricoli Pio-Clementino Inv257.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Zeus_Otricoli_Pio-Clementino_Inv257.jpg",
"license": "Public domain",
"artist": "Unknown artistUnknown artist"
},
"hera": {
"src": "images/hera.jpg",
"file": "Hera Campana Louvre Ma2283.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Hera_Campana_Louvre_Ma2283.jpg",
"license": "Public domain",
"artist": "Marie-Lan Nguyen"
},
"poseidon": {
"src": "images/poseidon.jpg",
"file": "Statue of Poseidon NAMA 235 (DerHexer), part 2.JPG",
"page": "https://commons.wikimedia.org/wiki/File:Statue_of_Poseidon_NAMA_235_(DerHexer),_part_2.JPG",
"license": "CC BY-SA 3.0",
"artist": "—DerHexer (Talk)"
},
"demeter": {
"src": "images/demeter.jpg",
"file": "Demeter Altemps Inv8546.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Demeter_Altemps_Inv8546.jpg",
"license": "CC BY 2.5",
"artist": "Άγνωστος"
},
"hades": {
"src": "images/hades.jpg",
"file": "Persephone Hades BM Vase E82 (cropped).jpg",
"page": "https://commons.wikimedia.org/wiki/File:Persephone_Hades_BM_Vase_E82_(cropped).jpg",
"license": "CC BY 2.5",
"artist": "Template:Peintre Codrus"
},
"hestia": {
"src": "images/hestia.jpg",
"file": "Hestia Giustiniani.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Hestia_Giustiniani.jpg",
"license": "Public domain",
"artist": "anonymous"
},
"athena": {
"src": "images/athena.jpg",
"file": "Mattei Athena Louvre Ma530 n2.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Mattei_Athena_Louvre_Ma530_n2.jpg",
"license": "Public domain",
"artist": "Jastrow"
},
"apollo": {
"src": "images/apollo.jpg",
"file": "Italy-3104 - Apollo (5378415112).jpg",
"page": "https://commons.wikimedia.org/wiki/File:Italy-3104_-_Apollo_(5378415112).jpg",
"license": "CC BY-SA 2.0",
"artist": "Dennis G. Jarvis"
},
"artemis": {
"src": "images/artemis.jpg",
"file": "Diane de Versailles - Musée du Louvre AGER Ma 589.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Diane_de_Versailles_-_Mus%C3%A9e_du_Louvre_AGER_Ma_589.jpg",
"license": "CC0",
"artist": "Shonagon"
},
"aphrodite": {
"src": "images/aphrodite.jpg",
"file": "Cnidus Aphrodite Altemps Inv8619.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Cnidus_Aphrodite_Altemps_Inv8619.jpg",
"license": "Public domain",
"artist": "Copy of Praxiteles; restorer: Ippolito Buzzi (Italian, 1562–1634)"
},
"ares": {
"src": "images/ares.jpg",
"file": "Ο Άρης (Borghese-Λούβρου).jpg",
"page": "https://commons.wikimedia.org/wiki/File:%CE%9F_%CE%86%CF%81%CE%B7%CF%82_(Borghese-%CE%9B%CE%BF%CF%8D%CE%B2%CF%81%CE%BF%CF%85).jpg",
"license": "CC BY-SA 4.0",
"artist": "Wikipedia  Commons"
},
"hermes": {
"src": "images/hermes.jpg",
"file": "Hermes Ingenui Pio-Clementino Inv544.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Hermes_Ingenui_Pio-Clementino_Inv544.jpg",
"license": "Public domain",
"artist": "Άγνωστος"
},
"hephaistos": {
"src": "images/hephaistos.jpg",
"file": "Hephaistos Thetis at Kylix by the Foundry Painter Antikensammlung Berlin F2294.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Hephaistos_Thetis_at_Kylix_by_the_Foundry_Painter_Antikensammlung_Berlin_F2294.jpg",
"license": "Public domain",
"artist": "Foundry Painter (name vase)"
},
"dionysus": {
"src": "images/dionysus.jpg",
"file": "Dionysos Louvre Ma87 n2.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Dionysos_Louvre_Ma87_n2.jpg",
"license": "CC BY 2.5",
"artist": "Marie-Lan Nguyen"
},
"persephone": {
"src": "images/persephone.jpg",
"file": "Terracotta votive plaque from Eleusis, 450 BC, NAMA, 190875.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Terracotta_votive_plaque_from_Eleusis,_450_BC,_NAMA,_190875.jpg",
"license": "CC BY-SA 4.0",
"artist": "Zde"
},
"pan": {
"src": "images/pan.jpg",
"file": "PanandDaphnis.jpg",
"page": "https://commons.wikimedia.org/wiki/File:PanandDaphnis.jpg",
"license": "Public domain",
"artist": "Άγνωστος"
},
"hekate": {
"src": "images/hekate.jpg",
"file": "Relief triplicate Hekate marble, Hadrian clasicism, Prague Kinsky, NM-H10 4742, 140995.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Relief_triplicate_Hekate_marble,_Hadrian_clasicism,_Prague_Kinsky,_NM-H10_4742,_140995.jpg",
"license": "CC BY-SA 3.0",
"artist": "Zde"
},
"hebe": {
"src": "images/hebe.jpg",
"file": "Cropped image of the goddess Hebe.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Cropped_image_of_the_goddess_Hebe.jpg",
"license": "CC BY-SA 4.0",
"artist": "Unknown authorUnknown author"
},
"eirene": {
"src": "images/eirene.jpg",
"file": "Eirene Ploutos Glyptothek Munich 219 n4.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Eirene_Ploutos_Glyptothek_Munich_219_n4.jpg",
"license": "Public domain",
"artist": "Unknown (Greek original by Kephisodotos)"
},
"nemesis": {
"src": "images/nemesis.jpg",
"file": "Nemesis of Rhamnous Type (Farnese Collection) 1.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Nemesis_of_Rhamnous_Type_(Farnese_Collection)_1.jpg",
"license": "CC BY-SA 2.0",
"artist": "Jamie Heath"
},
"tyche": {
"src": "images/tyche.jpg",
"file": "Istanbul - Museo archeol. - Tyche e Plutone - sec. II d.C. - Foto G. Dall'Orto 28-5-2006.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Istanbul_-_Museo_archeol._-_Tyche_e_Plutone_-_sec._II_d.C._-_Foto_G._Dall%27Orto_28-5-2006.jpg",
"license": "Attribution",
"artist": "Άγνωστος"
},
"charites": {
"src": "images/charites.jpg",
"file": "The Three Graces, from Pompeii (fresco).jpg",
"page": "https://commons.wikimedia.org/wiki/File:The_Three_Graces,_from_Pompeii_(fresco).jpg",
"license": "Public domain",
"artist": "Άγνωστος"
},
"moirai": {
"src": "images/moirai.jpg",
"file": "Paphos Haus des Theseus - Mosaik Achilles 3 Moiren.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Paphos_Haus_des_Theseus_-_Mosaik_Achilles_3_Moiren.jpg",
"license": "CC BY-SA 3.0",
"artist": "Wolfgang Sauber"
},
"horai": {
"src": "images/horai.jpg",
"file": "Dionysos Horai Louvre MR720.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Dionysos_Horai_Louvre_MR720.jpg",
"license": "Public domain",
"artist": "Unknown authorUnknown author"
},
"thanatos": {
"src": "images/thanatos.jpg",
"file": "Column temple Artemis Ephesos BM Sc1206 n3.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Column_temple_Artemis_Ephesos_BM_Sc1206_n3.jpg",
"license": "CC BY 2.5",
"artist": "Unknown artistUnknown artist"
},
"hypnos": {
"src": "images/hypnos.jpg",
"file": "Head of Hypnos in Palazzo Massimo alle Terme (Rome).jpg",
"page": "https://commons.wikimedia.org/wiki/File:Head_of_Hypnos_in_Palazzo_Massimo_alle_Terme_(Rome).jpg",
"license": "CC BY-SA 4.0",
"artist": "Livioandronico2013"
},
"helios": {
"src": "images/helios.jpg",
"file": "Ilion---metopa.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Ilion---metopa.jpg",
"license": "Public domain",
"artist": "original file by Gryffindor"
},
"selene": {
"src": "images/selene.jpg",
"file": "Brygos Painter 370 10 Selene - gigantomachy (03).jpg",
"page": "https://commons.wikimedia.org/wiki/File:Brygos_Painter_370_10_Selene_-_gigantomachy_(03).jpg",
"license": "Public domain",
"artist": "ArchaiOptix"
},
"eos": {
"src": "images/eos.jpg",
"file": "A terracotta lekanis dish depicting dawn eos on chariot with four horses eros a woman and a swan late 4th century metropolitan museum of art cropped detail eos.jpg",
"page": "https://commons.wikimedia.org/wiki/File:A_terracotta_lekanis_dish_depicting_dawn_eos_on_chariot_with_four_horses_eros_a_woman_and_a_swan_late_4th_century_metropolitan_museum_of_art_cropped_detail_eos.jpg",
"license": "CC0",
"artist": "Unknown, Deiadameian (cropped detail)"
},
"leto": {
"src": "images/leto.jpg",
"file": "Tityos Leto Louvre G42.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Tityos_Leto_Louvre_G42.jpg",
"license": "Public domain",
"artist": "Phintias"
},
"heracles": {
"src": "images/heracles.jpg",
"file": "Herakles Farnese MAN Napoli Inv6001 n01.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Herakles_Farnese_MAN_Napoli_Inv6001_n01.jpg",
"license": "CC BY 2.5",
"artist": "Glycon of Athens (copy), Lysippos (original type)"
},
"theseus": {
"src": "images/theseus.jpg",
"file": "Kylix Theseus Aison MNA Inv11365 n1.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Kylix_Theseus_Aison_MNA_Inv11365_n1.jpg",
"license": "CC BY 2.5",
"artist": "Aison"
},
"perseus": {
"src": "images/perseus.jpg",
"file": "Perseo con la testa di medusa, originale di età flavia o traianea, dalle terme presso porta laurentina, 01.JPG",
"page": "https://commons.wikimedia.org/wiki/File:Perseo_con_la_testa_di_medusa,_originale_di_et%C3%A0_flavia_o_traianea,_dalle_terme_presso_porta_laurentina,_01.JPG",
"license": "CC BY 3.0",
"artist": "Sailko"
},
"achilles": {
"src": "images/achilles.jpg",
"file": "Achilles fighting against Memnon Leiden Rijksmuseum voor Oudheden.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Achilles_fighting_against_Memnon_Leiden_Rijksmuseum_voor_Oudheden.jpg",
"license": "CC0",
"artist": "Jona Lendering"
},
"odysseus": {
"src": "images/odysseus.jpg",
"file": "Head Odysseus MAR Sperlonga.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Head_Odysseus_MAR_Sperlonga.jpg",
"license": "Public domain",
"artist": "Jastrow"
},
"orpheus": {
"src": "images/orpheus.jpg",
"file": "DSC00355 - Orfeo (epoca romana) - Foto G. Dall'Orto.jpg",
"page": "https://commons.wikimedia.org/wiki/File:DSC00355_-_Orfeo_(epoca_romana)_-_Foto_G._Dall%27Orto.jpg",
"license": "Public domain",
"artist": "Giovanni Dall'Orto"
},
"jason": {
"src": "images/jason.jpg",
"file": "Jasão e o Velo de ouro - Bertel Thorvaldsen - 1803.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Jas%C3%A3o_e_o_Velo_de_ouro_-_Bertel_Thorvaldsen_-_1803.jpg",
"license": "Public domain",
"artist": "Bertel Thorvaldsen"
},
"bellerophon": {
"src": "images/bellerophon.jpg",
"file": "Bellerophon - Aphrodisias (7471674250).jpg",
"page": "https://commons.wikimedia.org/wiki/File:Bellerophon_-_Aphrodisias_(7471674250).jpg",
"license": "CC BY 2.0",
"artist": "William Neuheisel from DC, US"
},
"cadmus": {
"src": "images/cadmus.jpg",
"file": "Kadmos dragon Louvre N3157.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Kadmos_dragon_Louvre_N3157.jpg",
"license": "Public domain",
"artist": "Python"
},
"oedipus": {
"src": "images/oedipus.jpg",
"file": "Oedipus and Sphinx, pelike, 450-440 BC, Berlin F 2355, 141646.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Oedipus_and_Sphinx,_pelike,_450-440_BC,_Berlin_F_2355,_141646.jpg",
"license": "CC BY-SA 4.0",
"artist": "Zde"
},
"antigone": {
"src": "images/antigone.jpg",
"file": "Darius Painter - RVAp 18-23 - Antigone - judgement of Paris - Eros with youths and women - Berlin AS F 3240 - 04.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Darius_Painter_-_RVAp_18-23_-_Antigone_-_judgement_of_Paris_-_Eros_with_youths_and_women_-_Berlin_AS_F_3240_-_04.jpg",
"license": "CC BY-SA 4.0",
"artist": "ArchaiOptix"
},
"atalanta": {
"src": "images/atalanta.jpg",
"file": "Atalanta Lekythos, 500-490 BC, Greek, Attic, attributed to Douris, ceramic - Cleveland Museum of Art - DSC08212.JPG",
"page": "https://commons.wikimedia.org/wiki/File:Atalanta_Lekythos,_500-490_BC,_Greek,_Attic,_attributed_to_Douris,_ceramic_-_Cleveland_Museum_of_Art_-_DSC08212.JPG",
"license": "CC0",
"artist": "Daderot"
},
"meleager": {
"src": "images/meleager.jpg",
"file": "Meleager Skopas BM GR1906.1-17.1.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Meleager_Skopas_BM_GR1906.1-17.1.jpg",
"license": "CC BY 2.5",
"artist": "Copy of Skopas?"
},
"helen": {
"src": "images/helen.jpg",
"file": "Helen of Sparta boards a ship for Troy fresco from the House of the Tragic Poet in Pompeii.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Helen_of_Sparta_boards_a_ship_for_Troy_fresco_from_the_House_of_the_Tragic_Poet_in_Pompeii.jpg",
"license": "Public domain",
"artist": "Unknown authorUnknown author"
},
"agamemnon": {
"src": "images/agamemnon.jpg",
"file": "Lekanis Agamemnon MNA Taranto.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Lekanis_Agamemnon_MNA_Taranto.jpg",
"license": "Public domain",
"artist": "Jastrow"
},
"menelaus": {
"src": "images/menelaus.jpg",
"file": "Brogi, Giacomo (1822-1881) - n. 4140 - Roma - Vaticano - Menelao - Busto in marmo.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Brogi,_Giacomo_(1822-1881)_-_n._4140_-_Roma_-_Vaticano_-_Menelao_-_Busto_in_marmo.jpg",
"license": "Public domain",
"artist": "Giacomo Brogi"
},
"hector": {
"src": "images/hector.jpg",
"file": "Hector Cassandra Pomarici Santomasi.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Hector_Cassandra_Pomarici_Santomasi.jpg",
"license": "Public domain",
"artist": "Jastrow"
},
"paris": {
"src": "images/paris.jpg",
"file": "Aphaia pediment Paris W-XI Glyptothek Munich 81.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Aphaia_pediment_Paris_W-XI_Glyptothek_Munich_81.jpg",
"license": "Public domain",
"artist": "Άγνωστος"
},
"ajax": {
"src": "images/ajax.jpg",
"file": "Antimenes Painter - Black-figure Amphora with Ajax Carrying the Dead Achilles - Walters 4817 - Side A.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Antimenes_Painter_-_Black-figure_Amphora_with_Ajax_Carrying_the_Dead_Achilles_-_Walters_4817_-_Side_A.jpg",
"license": "Public domain",
"artist": "Antimenes Painter"
},
"diomedes": {
"src": "images/diomedes.jpg",
"file": "Diomedes Louvre Ma890 n3.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Diomedes_Louvre_Ma890_n3.jpg",
"license": "Public domain",
"artist": "Copy of Nausykles or Kresilas (?)"
},
"clytemnestra": {
"src": "images/clytemnestra.jpg",
"file": "Clytemnestra by John Collier, 1882.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Clytemnestra_by_John_Collier,_1882.jpg",
"license": "Public domain",
"artist": "John Collier (d. 1934)"
},
"aegisthus": {
"src": "images/aegisthus.jpg",
"file": "Murder Aegisthus Louvre K320.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Murder_Aegisthus_Louvre_K320.jpg",
"license": "Public domain",
"artist": "Wind Group"
},
"orestes": {
"src": "images/orestes.jpg",
"file": "Orestes Apollo Louvre Cp710.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Orestes_Apollo_Louvre_Cp710.jpg",
"license": "Public domain",
"artist": "Eumenides Painter"
},
"electra": {
"src": "images/electra.jpg",
"file": "Orestes Electra Python MAN.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Orestes_Electra_Python_MAN.jpg",
"license": "CC BY 2.5",
"artist": "Python"
},
"iphigenia": {
"src": "images/iphigenia.jpg",
"file": "Hippolyte Painter - RVAp 18-extra - Iphigenia in Tauris - youth with maenad and satyr - Basel ASuSL BS 1469 - 02.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Hippolyte_Painter_-_RVAp_18-extra_-_Iphigenia_in_Tauris_-_youth_with_maenad_and_satyr_-_Basel_ASuSL_BS_1469_-_02.jpg",
"license": "CC BY-SA 4.0",
"artist": "ArchaiOptix"
},
"medea": {
"src": "images/medea.jpg",
"file": "Relief of Medea and the Peliades Antikensammlung Berlin.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Relief_of_Medea_and_the_Peliades_Antikensammlung_Berlin.jpg",
"license": "CC BY-SA 3.0",
"artist": "Picture taken by Marcus Cyron"
},
"daedalus": {
"src": "images/daedalus.jpg",
"file": "Gaziantep Zeugma Museum Daedalus mosaic 1873.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Gaziantep_Zeugma_Museum_Daedalus_mosaic_1873.jpg",
"license": "CC BY-SA 4.0",
"artist": "Dosseman"
},
"midas": {
"src": "images/midas.jpg",
"file": "Red-figure stamnos Silenos Mida 440BC Cropped.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Red-figure_stamnos_Silenos_Mida_440BC_Cropped.jpg",
"license": "CC BY-SA 4.0",
"artist": "The Midas Painter"
},
"sisyphus": {
"src": "images/sisyphus.jpg",
"file": "Nekyia Staatliche Antikensammlungen 1494 n2.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Nekyia_Staatliche_Antikensammlungen_1494_n2.jpg",
"license": "Public domain",
"artist": "Swing Painter"
},
"pyrrha": {
"src": "images/pyrrha.jpg",
"file": "Virgil Solis - Deucalion Pyrrha.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Virgil_Solis_-_Deucalion_Pyrrha.jpg",
"license": "Public domain",
"artist": "Scan by Hans jean paul gautier"
},
"eurydice": {
"src": "images/eurydice.jpg",
"file": "Ermes, Euridice, Orfeo.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Ermes,_Euridice,_Orfeo.jpg",
"license": "CC BY 3.0",
"artist": "Xinstalker at Italian Wikipedia"
},
"ariadne": {
"src": "images/ariadne.jpg",
"file": "Dioniso scopre arianna, da casa dei capitelli colorati a pompei, 9278 (cropped).JPG",
"page": "https://commons.wikimedia.org/wiki/File:Dioniso_scopre_arianna,_da_casa_dei_capitelli_colorati_a_pompei,_9278_(cropped).JPG",
"license": "CC BY-SA 3.0",
"artist": "Sailko"
},
"narcissus": {
"src": "images/narcissus.jpg",
"file": "Narcissus on a Pompeian fresco.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Narcissus_on_a_Pompeian_fresco.jpg",
"license": "CC0",
"artist": "Unknown authorUnknown author"
},
"pandora": {
"src": "images/pandora.jpg",
"file": "Abel-josef-1764-1818-austria-prometheus-merkur-und-die-pand.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Abel-josef-1764-1818-austria-prometheus-merkur-und-die-pand.jpg",
"license": "Public domain",
"artist": "Josef Abel"
},
"minos": {
"src": "images/minos.jpg",
"file": "Syriskos Painter - ARV 259 1 - Theseus killing the Minotauros in the presence of Minos and Ariadne and lookers - Athens NAM 15115.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Syriskos_Painter_-_ARV_259_1_-_Theseus_killing_the_Minotauros_in_the_presence_of_Minos_and_Ariadne_and_lookers_-_Athens_NAM_15115.jpg",
"license": "CC BY-SA 4.0",
"artist": "ArchaiOptix"
},
"pasiphae": {
"src": "images/pasiphae.jpg",
"file": "Pasiphae and the baby Minotaur, red-figure kylix found at Etruscan Vulci, 4th century BC, Cabinet des Médailles, Paris (22614392466).jpg",
"page": "https://commons.wikimedia.org/wiki/File:Pasiphae_and_the_baby_Minotaur,_red-figure_kylix_found_at_Etruscan_Vulci,_4th_century_BC,_Cabinet_des_M%C3%A9dailles,_Paris_(22614392466).jpg",
"license": "CC BY-SA 2.0",
"artist": "Carole Raddato from FRANKFURT, Germany"
},
"aegeus": {
"src": "images/aegeus.jpg",
"file": "Themis Aigeus Antikensammlung Berlin F2538 n2.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Themis_Aigeus_Antikensammlung_Berlin_F2538_n2.jpg",
"license": "Public domain",
"artist": "Kodros Painter"
},
"danae": {
"src": "images/danae.jpg",
"file": "Danae gold shower Louvre CA925.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Danae_gold_shower_Louvre_CA925.jpg",
"license": "Public domain",
"artist": "Unknown artistUnknown artist"
},
"andromeda": {
"src": "images/andromeda.jpg",
"file": "Perseus Andromeda MAN Napoli Inv8998.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Perseus_Andromeda_MAN_Napoli_Inv8998.jpg",
"license": "Public domain",
"artist": "Άγνωστος"
},
"laius": {
"src": "images/laius.jpg",
"file": "Joseph Blanc Le meurtre de Laïus.JPG",
"page": "https://commons.wikimedia.org/wiki/File:Joseph_Blanc_Le_meurtre_de_La%C3%AFus.JPG",
"license": "CC BY-SA 3.0",
"artist": "VladoubidoOo"
},
"jocasta": {
"src": "images/jocasta.jpg",
"file": "Cabanel Oedipus Separating from Jocasta.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Cabanel_Oedipus_Separating_from_Jocasta.jpg",
"license": "Public domain",
"artist": "Alexandre Cabanel"
},
"polynices": {
"src": "images/polynices.jpg",
"file": "Etruschi, urnetta cineraria con reciproca uccisione di eteocle e polinice, in terracotta policroma, III secolo ac, dalla tomba dei cumni a santa mustiola 22.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Etruschi,_urnetta_cineraria_con_reciproca_uccisione_di_eteocle_e_polinice,_in_terracotta_policroma,_III_secolo_ac,_dalla_tomba_dei_cumni_a_santa_mustiola_22.jpg",
"license": "CC BY-SA 4.0",
"artist": "Francesco Bini"
},
"typhon": {
"src": "images/typhon.jpg",
"file": "Zeus Typhon Staatliche Antikensammlungen 596.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Zeus_Typhon_Staatliche_Antikensammlungen_596.jpg",
"license": "Public domain",
"artist": "User:Bibi Saint-Pol"
},
"cerberus": {
"src": "images/cerberus.jpg",
"file": "Herakles Kerberos Eurystheus Louvre E701.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Herakles_Kerberos_Eurystheus_Louvre_E701.jpg",
"license": "Public domain",
"artist": "Eagle Painter"
},
"hydra": {
"src": "images/hydra.jpg",
"file": "Lernaean Hydra Getty Villa 83.AE.346.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Lernaean_Hydra_Getty_Villa_83.AE.346.jpg",
"license": "CC BY-SA 3.0",
"artist": "Wolfgang Sauber (User:Xenophon). Image renamed from Image:Herakles gegen Hydra.jpg"
},
"chimera": {
"src": "images/chimera.jpg",
"file": "Chimera Apulia Louvre K362.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Chimera_Apulia_Louvre_K362.jpg",
"license": "Public domain",
"artist": "Lampas Group"
},
"sphinx": {
"src": "images/sphinx.jpg",
"file": "Sphinx CdM Paris DeRidder865 n2.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Sphinx_CdM_Paris_DeRidder865_n2.jpg",
"license": "CC BY 2.5",
"artist": "Άγνωστος"
},
"nemeanlion": {
"src": "images/nemeanlion.jpg",
"file": "Mosaic Heracles Nemean lion 3rd c AD AM Paros 177040.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Mosaic_Heracles_Nemean_lion_3rd_c_AD_AM_Paros_177040.jpg",
"license": "CC BY-SA 4.0",
"artist": "Zde"
},
"cyclopes": {
"src": "images/cyclopes.jpg",
"file": "Head of a Cyclops Colosseum.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Head_of_a_Cyclops_Colosseum.jpg",
"license": "CC BY-SA 4.0",
"artist": "Steven Lek"
},
"sirens": {
"src": "images/sirens.jpg",
"file": "NAMA Sirène.jpg",
"page": "https://commons.wikimedia.org/wiki/File:NAMA_Sir%C3%A8ne.jpg",
"license": "CC BY 2.5",
"artist": "No machine-readable author provided. Marsyas assumed (based on copyright claims)."
},
"scylla": {
"src": "images/scylla.jpg",
"file": "Scylla Louvre CA1341.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Scylla_Louvre_CA1341.jpg",
"license": "Public domain",
"artist": "Unknown artistUnknown artist"
},
"charybdis": {
"src": "images/charybdis.jpg",
"file": "Johann Heinrich Füssli 054.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Johann_Heinrich_F%C3%BCssli_054.jpg",
"license": "Public domain",
"artist": "Henry Fuseli"
},
"pegasus": {
"src": "images/pegasus.jpg",
"file": "Lakonian Black-Figure Kylix; detached fragments.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Lakonian_Black-Figure_Kylix;_detached_fragments.jpg",
"license": "Public domain",
"artist": "The J. Paul Getty Museum, Villa Collection, Malibu, California\n\nDigital image courtesy of the Getty's Open Content Progr"
},
"medusa": {
"src": "images/medusa.jpg",
"file": "Gorgona pushkin.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Gorgona_pushkin.jpg",
"license": "CC BY-SA 3.0",
"artist": "user:shakko"
},
"gorgons": {
"src": "images/gorgons.jpg",
"file": "Berlin Painter ARV 197 11 Gorgo pursuing Perseus (02).jpg",
"page": "https://commons.wikimedia.org/wiki/File:Berlin_Painter_ARV_197_11_Gorgo_pursuing_Perseus_(02).jpg",
"license": "CC BY-SA 4.0",
"artist": "Berlin Painter"
},
"minotaur": {
"src": "images/minotaur.jpg",
"file": "Tondo Minotaur London E4 MAN.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Tondo_Minotaur_London_E4_MAN.jpg",
"license": "CC BY 2.5",
"artist": "Painter of London E 4"
},
"trojanwar": {
"src": "images/trojanwar.jpg",
"file": "Akhilleus Patroklos Antikensammlung Berlin F2278.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Akhilleus_Patroklos_Antikensammlung_Berlin_F2278.jpg",
"license": "Public domain",
"artist": "Sosias (potter, signed). Painting attributed to the Sosias Painter (name piece for Beazley, overriding attribution) or t"
},
"argonauts": {
"src": "images/argonauts.jpg",
"file": "Krater Niobid Painter A Louvre G341.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Krater_Niobid_Painter_A_Louvre_G341.jpg",
"license": "Public domain",
"artist": "Niobid Painter"
},
"sevenagainstthebes": {
"src": "images/sevenagainstthebes.jpg",
"file": "The Oath Of The Seven Chiefs - Project Gutenberg eText 14994.png",
"page": "https://commons.wikimedia.org/wiki/File:The_Oath_Of_The_Seven_Chiefs_-_Project_Gutenberg_eText_14994.png",
"license": "Public domain",
"artist": "Flaxman"
},
"odyssey": {
"src": "images/odyssey.jpg",
"file": "Fragment Odyssee 2245 2.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Fragment_Odyssee_2245_2.jpg",
"license": "CC BY-SA 4.0",
"artist": "Zunkir"
},
"calydonian": {
"src": "images/calydonian.jpg",
"file": "Fresco of Atalanta and Meleager resting after the successful Calydonian Boar hunt.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Fresco_of_Atalanta_and_Meleager_resting_after_the_successful_Calydonian_Boar_hunt.jpg",
"license": "CC BY-SA 4.0",
"artist": "Chappsnet"
},
"titanomachy": {
"src": "images/titanomachy.jpg",
"file": "Cornelis Cornelisz. van Haarlem - The Fall of the Titans - Google Art Project.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Cornelis_Cornelisz._van_Haarlem_-_The_Fall_of_the_Titans_-_Google_Art_Project.jpg",
"license": "Public domain",
"artist": "Cornelis van Haarlem"
},
"olympus": {
"src": "images/olympus.jpg",
"file": "Olympus National Park 30.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Olympus_National_Park_30.jpg",
"license": "CC BY-SA 4.0",
"artist": "kallerna"
},
"delphi": {
"src": "images/delphi.jpg",
"file": "Delphi, Greece - panoramio.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Delphi,_Greece_-_panoramio.jpg",
"license": "CC BY-SA 3.0",
"artist": "tamara semina"
},
"underworld": {
"src": "images/underworld.jpg",
"file": "Hermes Psykhopompos Staatliche Antikensammlungen 2797 n2.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Hermes_Psykhopompos_Staatliche_Antikensammlungen_2797_n2.jpg",
"license": "Public domain",
"artist": "Phiale Painter"
},
"eleusis": {
"src": "images/eleusis.jpg",
"file": "General view of sanctuary of Demeter and Kore and the Telesterion (Initiation Hall), center for the Eleusinian Mysteries, Eleusis (8191841684).jpg",
"page": "https://commons.wikimedia.org/wiki/File:General_view_of_sanctuary_of_Demeter_and_Kore_and_the_Telesterion_(Initiation_Hall),_center_for_the_Eleusinian_Mysteries,_Eleusis_(8191841684).jpg",
"license": "CC BY-SA 2.0",
"artist": "Carole Raddato from FRANKFURT, Germany"
},
"troy": {
"src": "images/troy.jpg",
"file": "Walls of Troy (2).jpg",
"page": "https://commons.wikimedia.org/wiki/File:Walls_of_Troy_(2).jpg",
"license": "CC BY-SA 3.0",
"artist": "CherryX"
},
"mycenae": {
"src": "images/mycenae.jpg",
"file": "Path upto the Lion Gate, Mycenae (28693130016).jpg",
"page": "https://commons.wikimedia.org/wiki/File:Path_upto_the_Lion_Gate,_Mycenae_(28693130016).jpg",
"license": "CC BY 2.0",
"artist": "Andy Hay from UK"
},
"thebes": {
"src": "images/thebes.jpg",
"file": "Vue Nord Ville - Thèbes (GR03) - 2022-03-21 - 3.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Vue_Nord_Ville_-_Th%C3%A8bes_(GR03)_-_2022-03-21_-_3.jpg",
"license": "CC BY-SA 4.0",
"artist": "Chabe01"
},
"dodona": {
"src": "images/dodona.jpg",
"file": "Dodona-Greece-April-2008-107.JPG",
"page": "https://commons.wikimedia.org/wiki/File:Dodona-Greece-April-2008-107.JPG",
"license": "CC BY-SA 3.0",
"artist": "Marcus Cyron"
},
"alexander": {
"src": "images/alexander.jpg",
"file": "Alexander Mosaic detail of Alexander the Great (3x4 cropped).jpg",
"page": "https://commons.wikimedia.org/wiki/File:Alexander_Mosaic_detail_of_Alexander_the_Great_(3x4_cropped).jpg",
"license": "Public domain",
"artist": "Άγνωστος (ψηφιδωτό του Αλεξάνδρου, Πομπηία, Εθνικό Αρχαιολογικό Μουσείο Νάπολης)"
},
"homer": {
"src": "images/homer.jpg",
"file": "Homer At the British Museum 2024 (3x4 cropped).jpg",
"page": "https://commons.wikimedia.org/wiki/File:Homer_At_the_British_Museum_2024_(3x4_cropped).jpg",
"license": "CC BY-SA 4.0",
"artist": "Φωτογραφία: Mike Peel (www.mikepeel.net)"
},
"herodotus": {
"src": "images/herodotus.jpg",
"file": "Marble bust of Herodotos MET DT11742 (cropped).jpg",
"page": "https://commons.wikimedia.org/wiki/File:Marble_bust_of_Herodotos_MET_DT11742_(cropped).jpg",
"license": "CC0",
"artist": "Άγνωστος (ρωμαϊκή προτομή, Metropolitan Museum)"
},
"pausanias": {
"src": "images/pausanias.jpg",
"file": "Pausanias, Florence, BML, Plut. 56.11.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Pausanias,_Florence,_BML,_Plut._56.11.jpg",
"license": "Public domain",
"artist": "Χειρόγραφο, Biblioteca Medicea Laurenziana, Plut. 56.11"
},
"f-olympia": {
"src": "images/f-olympia.jpg",
"file": "GR-olympia-palaestra.jpg",
"page": "https://commons.wikimedia.org/wiki/File:GR-olympia-palaestra.jpg",
"license": "CC BY-SA 3.0",
"artist": "Bgabel"
},
"f-panathenaia": {
"src": "images/f-panathenaia.jpg",
"file": "Greek vase with runners at the panathenaic games 530 bC.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Greek_vase_with_runners_at_the_panathenaic_games_530_bC.jpg",
"license": "CC BY 2.5",
"artist": "Φωτογραφία: Matthias Kabel"
},
"f-mysteria": {
"src": "images/f-mysteria.jpg",
"file": "NAMA Mystères d'Eleusis.jpg",
"page": "https://commons.wikimedia.org/wiki/File:NAMA_Myst%C3%A8res_d%27Eleusis.jpg",
"license": "Public domain",
"artist": "Φωτογραφία: Marsyas"
},
"f-pythia": {
"src": "images/f-pythia.jpg",
"file": "Sanctuary of Apollo at Delphi from the Phaedriades 01.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Sanctuary_of_Apollo_at_Delphi_from_the_Phaedriades_01.jpg",
"license": "CC BY-SA 4.0",
"artist": "Mark Landon"
},
"f-nemea": {
"src": "images/f-nemea.jpg",
"file": "Stadion of Nemea.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Stadion_of_Nemea.jpg",
"license": "CC BY-SA 3.0",
"artist": "Robin Iversen Rönnlund"
},
"f-anthesteria": {
"src": "images/f-anthesteria.jpg",
"file": "Greek - Red-Figure Chous with Eros - Walters 48206.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Greek_-_Red-Figure_Chous_with_Eros_-_Walters_48206.jpg",
"license": "Public domain",
"artist": "Άγνωστος αγγειογράφος (Walters Art Museum)"
},
"mousai": {
"src": "images/mousai.jpg",
"file": "Muse reading Louvre CA2220.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Muse_reading_Louvre_CA2220.jpg",
"license": "Public domain",
"artist": "Klügmann Painter"
}
};
// Νέες εικόνες (Οκτ. 2026)
Object.assign(IMAGES,{
"c-orion": {
"src": "images/c-orion.jpg",
"file": "Sidney Hall - Urania's Mirror - Orion (best currently available version - 2014).jpg",
"page": "https://commons.wikimedia.org/wiki/File:Sidney_Hall_-_Urania%27s_Mirror_-_Orion_(best_currently_available_version_-_2014).jpg",
"license": "Public domain",
"artist": "Sidney Hall, Urania's Mirror (1824)"
},
"c-perseus": {
"src": "images/c-perseus.jpg",
"file": "Sidney Hall - Urania's Mirror - Perseus.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Sidney_Hall_-_Urania%27s_Mirror_-_Perseus.jpg",
"license": "Public domain",
"artist": "Sidney Hall, Urania's Mirror (1824)"
},
"c-andromeda": {
"src": "images/c-andromeda.jpg",
"file": "Sidney Hall - Urania's Mirror - Gloria Frederici, Andromeda, and Triangula.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Sidney_Hall_-_Urania%27s_Mirror_-_Gloria_Frederici,_Andromeda,_and_Triangula.jpg",
"license": "Public domain",
"artist": "Sidney Hall, Urania's Mirror (1824)"
},
"c-cassiopeia": {
"src": "images/c-cassiopeia.jpg",
"file": "Sidney Hall - Urania's Mirror - Cassiopeia (image right side up).jpg",
"page": "https://commons.wikimedia.org/wiki/File:Sidney_Hall_-_Urania%27s_Mirror_-_Cassiopeia_(image_right_side_up).jpg",
"license": "Public domain",
"artist": "Sidney Hall, Urania's Mirror (1824)"
},
"c-cepheus": {
"src": "images/c-cepheus.jpg",
"file": "Sidney Hall - Urania's Mirror - Cepheus.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Sidney_Hall_-_Urania%27s_Mirror_-_Cepheus.jpg",
"license": "Public domain",
"artist": "Sidney Hall, Urania's Mirror (1824)"
},
"c-cetus": {
"src": "images/c-cetus.jpg",
"file": "Sidney Hall - Urania's Mirror - Psalterium Georgii, Fluvius Eridanus, Cetus, Officina Sculptoris, Fornax Chemica, and Machina Electrica.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Sidney_Hall_-_Urania%27s_Mirror_-_Psalterium_Georgii,_Fluvius_Eridanus,_Cetus,_Officina_Sculptoris,_Fornax_Chemica,_and_Machina_Electrica.jpg",
"license": "Public domain",
"artist": "Sidney Hall, Urania's Mirror (1824)"
},
"c-pegasus": {
"src": "images/c-pegasus.jpg",
"file": "Sidney Hall - Urania's Mirror - Pegasus and Equuleus (best currently available version - 2014).jpg",
"page": "https://commons.wikimedia.org/wiki/File:Sidney_Hall_-_Urania%27s_Mirror_-_Pegasus_and_Equuleus_(best_currently_available_version_-_2014).jpg",
"license": "Public domain",
"artist": "Sidney Hall, Urania's Mirror (1824)"
},
"c-hercules": {
"src": "images/c-hercules.jpg",
"file": "Sidney Hall - Urania's Mirror - Hercules and Corona Borealis.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Sidney_Hall_-_Urania%27s_Mirror_-_Hercules_and_Corona_Borealis.jpg",
"license": "Public domain",
"artist": "Sidney Hall, Urania's Mirror (1824)"
},
"c-corona": {
"src": "images/c-corona.jpg",
"file": "Sidney Hall - Urania's Mirror - Hercules and Corona Borealis.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Sidney_Hall_-_Urania%27s_Mirror_-_Hercules_and_Corona_Borealis.jpg",
"license": "Public domain",
"artist": "Sidney Hall, Urania's Mirror (1824)"
},
"c-ursamajor": {
"src": "images/c-ursamajor.jpg",
"file": "Sidney Hall - Urania's Mirror - Ursa Major.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Sidney_Hall_-_Urania%27s_Mirror_-_Ursa_Major.jpg",
"license": "Public domain",
"artist": "Sidney Hall, Urania's Mirror (1824)"
},
"c-ursaminor": {
"src": "images/c-ursaminor.jpg",
"file": "Sidney Hall - Urania's Mirror - Draco and Ursa Minor.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Sidney_Hall_-_Urania%27s_Mirror_-_Draco_and_Ursa_Minor.jpg",
"license": "Public domain",
"artist": "Sidney Hall, Urania's Mirror (1824)"
},
"c-pleiades": {
"src": "images/c-pleiades.jpg",
"file": "Sidney Hall - Urania's Mirror - Taurus.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Sidney_Hall_-_Urania%27s_Mirror_-_Taurus.jpg",
"license": "Public domain",
"artist": "Sidney Hall, Urania's Mirror (1824)"
},
"c-gemini": {
"src": "images/c-gemini.jpg",
"file": "Sidney Hall - Urania's Mirror - Gemini.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Sidney_Hall_-_Urania%27s_Mirror_-_Gemini.jpg",
"license": "Public domain",
"artist": "Sidney Hall, Urania's Mirror (1824)"
},
"c-scorpius": {
"src": "images/c-scorpius.jpg",
"file": "Sidney Hall - Urania's Mirror - Scorpio.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Sidney_Hall_-_Urania%27s_Mirror_-_Scorpio.jpg",
"license": "Public domain",
"artist": "Sidney Hall, Urania's Mirror (1824)"
},
"c-leo": {
"src": "images/c-leo.jpg",
"file": "Sidney Hall - Urania's Mirror - Leo Major and Leo Minor.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Sidney_Hall_-_Urania%27s_Mirror_-_Leo_Major_and_Leo_Minor.jpg",
"license": "Public domain",
"artist": "Sidney Hall, Urania's Mirror (1824)"
},
"c-cancer": {
"src": "images/c-cancer.jpg",
"file": "Sidney Hall - Urania's Mirror - Cancer.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Sidney_Hall_-_Urania%27s_Mirror_-_Cancer.jpg",
"license": "Public domain",
"artist": "Sidney Hall, Urania's Mirror (1824)"
},
"c-hydra": {
"src": "images/c-hydra.jpg",
"file": "Sidney Hall - Urania's Mirror - Noctua, Corvus, Crater, Sextans Uraniæ, Hydra, Felis, Lupus, Centaurus, Antlia Pneumatica, Argo Navis, and Pyxis Nautica.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Sidney_Hall_-_Urania%27s_Mirror_-_Noctua,_Corvus,_Crater,_Sextans_Urani%C3%A6,_Hydra,_Felis,_Lupus,_Centaurus,_Antlia_Pneumatica,_Argo_Navis,_and_Pyxis_Nautica.jpg",
"license": "Public domain",
"artist": "Sidney Hall, Urania's Mirror (1824)"
},
"c-argo": {
"src": "images/c-argo.jpg",
"file": "Sidney Hall - Urania's Mirror - Noctua, Corvus, Crater, Sextans Uraniæ, Hydra, Felis, Lupus, Centaurus, Antlia Pneumatica, Argo Navis, and Pyxis Nautica.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Sidney_Hall_-_Urania%27s_Mirror_-_Noctua,_Corvus,_Crater,_Sextans_Urani%C3%A6,_Hydra,_Felis,_Lupus,_Centaurus,_Antlia_Pneumatica,_Argo_Navis,_and_Pyxis_Nautica.jpg",
"license": "Public domain",
"artist": "Sidney Hall, Urania's Mirror (1824)"
},
"c-lyra": {
"src": "images/c-lyra.jpg",
"file": "Sidney Hall - Urania's Mirror - Lacerta, Cygnus, Lyra, Vulpecula and Anser.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Sidney_Hall_-_Urania%27s_Mirror_-_Lacerta,_Cygnus,_Lyra,_Vulpecula_and_Anser.jpg",
"license": "Public domain",
"artist": "Sidney Hall, Urania's Mirror (1824)"
},
"c-cygnus": {
"src": "images/c-cygnus.jpg",
"file": "Sidney Hall - Urania's Mirror - Lacerta, Cygnus, Lyra, Vulpecula and Anser.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Sidney_Hall_-_Urania%27s_Mirror_-_Lacerta,_Cygnus,_Lyra,_Vulpecula_and_Anser.jpg",
"license": "Public domain",
"artist": "Sidney Hall, Urania's Mirror (1824)"
},
"c-bootes": {
"src": "images/c-bootes.jpg",
"file": "Sidney Hall - Urania's Mirror - Bootes, Canes Venatici, Coma Berenices, and Quadrans Muralis.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Sidney_Hall_-_Urania%27s_Mirror_-_Bootes,_Canes_Venatici,_Coma_Berenices,_and_Quadrans_Muralis.jpg",
"license": "Public domain",
"artist": "Sidney Hall, Urania's Mirror (1824)"
},
"amazons": {
"src": "images/amazons.jpg",
"file": "Amazzone_ferita_-_Musei_Capitolini.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Amazzone_ferita_-_Musei_Capitolini.jpg",
"license": "CC BY-SA 3.0",
"artist": "Copy after original by Phidias. Head is a copy from Polyclitus' original."
},
"phaethon": {
"src": "images/phaethon.jpg",
"file": "Peter_Paul_Rubens_-_The_Fall_of_Phaeton_(National_Gallery_of_Art).jpg",
"page": "https://commons.wikimedia.org/wiki/File:Peter_Paul_Rubens_-_The_Fall_of_Phaeton_(National_Gallery_of_Art).jpg",
"license": "Public domain",
"artist": "Peter Paul Rubens"
},
"semele": {
"src": "images/semele.jpg",
"file": "Jupiter_and_Semele_by_Gustave_Moreau.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Jupiter_and_Semele_by_Gustave_Moreau.jpg",
"license": "Public domain",
"artist": "Gustave Moreau"
},
"labors": {
"src": "images/labors.jpg",
"file": "LLÍRIA_(SPAIN)_MOSAIC_OF_THE_LABORS_OF_HERACLES.jpg",
"page": "https://commons.wikimedia.org/wiki/File:LL%C3%8DRIA_(SPAIN)_MOSAIC_OF_THE_LABORS_OF_HERACLES.jpg",
"license": "CC BY-SA 4.0",
"artist": "Jcremolina"
},
"chiron": {
"src": "images/chiron.jpg",
"file": "Achilleus_Lyra.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Achilleus_Lyra.jpg",
"license": "Public domain",
"artist": "upload by muesse"
},
"alcmene": {
"src": "images/alcmene.jpg",
"file": "Birth_of_Heracles_by_Jean_Jacques_Francois_Le_Barbier.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Birth_of_Heracles_by_Jean_Jacques_Francois_Le_Barbier.jpg",
"license": "Public domain",
"artist": "Jean Jacques Francois Le Barbier (1738-1826)"
},
"europa": {
"src": "images/europa.jpg",
"file": "Tizian_085.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Tizian_085.jpg",
"license": "Public domain",
"artist": "Titian"
},
"persephoneabduction": {
"src": "images/persephoneabduction.jpg",
"file": "Rape_of_Prosepina_September_2015-3a.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Rape_of_Prosepina_September_2015-3a.jpg",
"license": "CC BY-SA 4.0",
"artist": "Alvesgaspar"
},
"icarus": {
"src": "images/icarus.jpg",
"file": "Pieter_Bruegel_the_Elder_-_Landscape_with_the_Fall_of_Icarus_-_Brussels,_Royal_Museums_of_Fine_Arts_of_Belgium_-_Google_Arts_&_Culture.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Pieter_Bruegel_the_Elder_-_Landscape_with_the_Fall_of_Icarus_-_Brussels,_Royal_Museums_of_Fine_Arts_of_Belgium_-_Google_Arts_%26_Culture.jpg",
"license": "Public domain",
"artist": "After Pieter Brueghel the Elder"
},
"centaurs": {
"src": "images/centaurs.jpg",
"file": "South_metope_27_Parthenon_BM.jpg",
"page": "https://commons.wikimedia.org/wiki/File:South_metope_27_Parthenon_BM.jpg",
"license": "CC BY 2.5",
"artist": "Phidias"
},
"nymphs": {
"src": "images/nymphs.jpg",
"file": "Waterhouse_Hylas_and_the_Nymphs_Manchester_Art_Gallery_1896.15.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Waterhouse_Hylas_and_the_Nymphs_Manchester_Art_Gallery_1896.15.jpg",
"license": "Public domain",
"artist": "John William Waterhouse"
},
"peleusthetis": {
"src": "images/peleusthetis.jpg",
"file": "Attic_Black-Figure_Volute-Krater,_known_as_the_Francois_vase,_ca._570-565_BCE.jpg",
"page": "https://commons.wikimedia.org/wiki/File:Attic_Black-Figure_Volute-Krater,_known_as_the_Francois_vase,_ca._570-565_BCE.jpg",
"license": "CC BY-SA 3.0",
"artist": "Ergotimos / Kleitias"
}
});
