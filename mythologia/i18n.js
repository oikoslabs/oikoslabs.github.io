// Δίγλωσση υποστήριξη (ΕΛ / EN) — UI strings, state, and data overlay.
// Διατηρεί τα αρχαία ελληνικά κείμενα (gr) αυτούσια στο πρωτότυπο.
(function (root) {
  const I18N = {
    el: {
      siteName: "Ελληνική Μυθολογία",
      siteTitle: "Μυθολογία · Εγκυκλοπαίδεια Ελληνικής Μυθολογίας",
      siteTitleShort: "Ελληνική Μυθολογία · Εγκυκλοπαίδεια",
      siteMetaTitle: "Ελληνική Μυθολογία · Εγκυκλοπαίδεια θεών, ηρώων και μύθων",
      siteMetaDesc: "Εγκυκλοπαίδεια ελληνικής μυθολογίας στα ελληνικά: θεοί, Τιτάνες, ήρωες, τέρατα, μύθοι, τόποι, αστερισμοί, αρχαία κείμενα και έργα τέχνης, με ελεγμένες πηγές.",
      siteMetaDescShort: "Εγκυκλοπαίδεια ελληνικής μυθολογίας.",
      heroSub: "Εγκυκλοπαίδεια θεών, ηρώων, τεράτων, μύθων και τόπων",
      searchPh: "Αναζήτηση σε ονόματα, επίθετα, μύθους…",
      searchAria: "Αναζήτηση",
      crumbsAria: "Διαδρομή",
      home: "Αρχική",
      exploreTitle: "Εξερεύνησε τη μυθολογία",
      entryOne: " καταχώριση",
      entryMany: " καταχωρίσεις",
      cardMany: " καρτέλες",
      cardOne: " καρτέλα",
      footerText: "Ελληνική Μυθολογία · Εγκυκλοπαίδεια · Θεοί, Τιτάνες, ήρωες, τέρατα, μύθοι και τόποι",
      privacy: "Απόρρητο",
      allEntries: "Όλες οι καρτέλες",
      homePrivacy: "🔒 Απόρρητο: τι δεδομένα χρησιμοποιεί η εφαρμογή",
      // Tools on home
      toolTree: ["Γενεαλογικό δέντρο", "Διαδραστικά δέντρα: θεοί, οίκος Περσέα–Ηρακλή, Ατρείδες, Θήβες, Κρήτη, τέρατα."],
      toolMap: ["Χάρτης", "Διαδραστικός χάρτης τόπων και οι διαδρομές του Οδυσσέα και των Αργοναυτών."],
      toolQuiz: ["Κουίζ", "Ερωτήσεις ανά κατηγορία σε τρία επίπεδα, με βαθμολογία και εξήγηση."],
      toolTimeline: ["Χρονολόγιο", "Από το Χάος ως τον νόστο του Οδυσσέα."],
      toolWords: ["Λέξεις από τη μυθολογία", "Σύγχρονες λέξεις και εκφράσεις με την ετυμολογία τους."],
      toolRoman: ["Ελληνικοί και Ρωμαίοι θεοί", "Πίνακας αντιστοίχισης ονομάτων."],
      toolQuotes: ["Πρωτότυπα αποσπάσματα", "Σύντομα χωρία από Όμηρο, Ησίοδο, Πίνδαρο και τραγικούς, με μετάφραση."],
      toolRegions: ["Μύθοι ανά περιοχή", "Κρήτη, Αττική, Πελοπόννησος, Βοιωτία, Θεσσαλία και άλλες περιοχές."],
      toolArt: ["Η μυθολογία στην τέχνη", "Τριάντα διάσημα έργα, αρχαία και νεότερα, και πού βρίσκονται."],
      toolKids: ["Για παιδιά", "Απλές ιστορίες και εύκολο κουίζ."],
      toolProgress: ["Η πρόοδός μου", "Καρτέλες που διάβασες, σερί στο κουίζ και επιτεύγματα."],
      toolFav: ["Αγαπημένα", "Οι καρτέλες που αποθήκευσες ({0})."],
      // Search
      searchCrumb: "Αναζήτηση: «{0}»",
      searchTitle: "Αποτελέσματα αναζήτησης",
      searchCountOne: "1 αποτέλεσμα για «{0}»",
      searchCountMany: "{0} αποτελέσματα για «{1}»",
      noResults: "Δεν βρέθηκαν αποτελέσματα.",
      secWords: "Λέξεις από τη μυθολογία",
      secQuotes: "Αποσπάσματα",
      secArt: "Έργα τέχνης",
      // Entry
      lifeContext: " · ιστορική περίοδος",
      lifePhilo: " · φιλόσοφος",
      lifeHist: " · ιστορικό πρόσωπο",
      romanLabel: "Ρωμαϊκό όνομα: ",
      favOn: "★ Στα αγαπημένα",
      favOff: "☆ Προσθήκη στα αγαπημένα",
      readCard: "Ανάγνωση καρτέλας",
      read: "Ανάγνωση",
      readMyth: "Ανάγνωση μύθου",
    audioTitle: "Ηχητική αφήγηση",
    audioPlay: "Ακρόαση αφήγησης",
    audioPause: "Παύση",
    audioResume: "Συνέχεια",
    audioLoading: "Φόρτωση…",
    audioStop: "Διακοπή",
    audioSeek: "Θέση αφήγησης",
    audioSpeed: "Ταχύτητα αφήγησης",
    audioFallback: "Χρήση φωνής συσκευής (χωρίς σύνδεση).",
    audioRates: [["0.85", "0.85×"], ["1", "1×"], ["1.25", "1.25×"]],
      pauseTitle: "Παύση / συνέχεια",
      stopTitle: "Διακοπή",
      speedTitle: "Ταχύτητα",
      rates: [["0.75", "Αργά"], ["1", "Κανονικά"], ["1.25", "Γρήγορα"], ["1.5", "Πολύ γρήγορα"]],
      ttsUnsupported: "Ο φυλλομετρητής δεν υποστηρίζει ανάγνωση φωναχτά.",
      ttsNoVoice: "Δεν βρέθηκε ελληνική φωνή στο σύστημα· η ανάγνωση γίνεται με την προεπιλεγμένη φωνή και ίσως δεν είναι κατανοητή. Εγκαταστήστε ελληνική φωνή από τις ρυθμίσεις του συστήματος.",
      verified: "✓ επαληθευμένο",
      verifiedTitle: "Η παραπομπή ελέγχθηκε στο αρχαίο κείμενο",
      verifiedMiniTitle: "επαληθευμένο: η παραπομπή ελέγχθηκε στο αρχαίο κείμενο",
      famTitle: "Οικογένεια",
      parents: "Γονείς",
      altParents: "Γονείς κατά άλλη παράδοση",
      spouses: "Σύζυγοι και σύντροφοι",
      children: "Παιδιά",
      siblings: "Αδέλφια (και ετεροθαλή)",
      symbols: "Σύμβολα",
      epithets: "Επίθετα",
      originDefault: "Καταγωγή και γέννηση",
      cultDefault: "Ιερά και λατρεία",
      starChartTitle: "Σχηματικό διάγραμμα αστέρων",
      starChartAria: "Διάγραμμα αστέρων: {0}",
      starChartCap: "Σχηματικό διάγραμμα με τις θέσεις των κύριων αστέρων (κατά προσέγγιση), όπως φαίνονται στον ουρανό· οι γραμμές είναι συμβατικές.",
      histNote: "🏛️ Ιστορικά γεγονότα, κατά τις αρχαίες πηγές (Αρριανός, Πλούταρχος, Διόδωρος, Κούρτιος, Ηρόδοτος κ.ά.).",
      histTitle: "Ιστορικά γεγονότα",
      legendNote: "📜 Θρύλοι, ανέκδοτα και μεταγενέστερες παραδόσεις. Δεν είναι ιστορικά τεκμηριωμένα γεγονότα.",
      narrativeTitle: "Η αφήγηση",
      mythsDefault: "Κύριοι μύθοι",
      catTitles: {
        myths: ["Πηγές και πλαίσιο"],
        places: ["Τόπος και ιστορία"],
        historical: ["Καταγωγή και πηγές", "Κληρονομιά και τιμές", "Θρύλοι και παραδόσεις (όχι ιστορικά τεκμηριωμένα)"],
        constellations: ["Ο αστερισμός", null, "Μύθοι του αστερισμού"],
        festivals: ["Ιστορία και οργάνωση", "Τελετουργία και έθιμα", "Μύθοι της ίδρυσης"],
        context: ["Τι συνέβη", "Κληρονομιά", "Πλαίσιο και σύνδεση με τον μύθο"],
        philosophers: ["Βιογραφία, δάσκαλοι και μαθητές", "Επίδραση", "Ιδέες και σύνδεση με τον μύθο"]
      },
      fragsTitle: "Αποσπάσματα (πρωτότυπο και μετάφραση)",
      fragChecked: " ✓ ελεγμένο στο κείμενο (Perseus)",
      fragUnchecked: " · δεν ελέγχθηκε στο πρωτότυπο",
      variantsTitle: "Παραλλαγές των παραδόσεων",
      variantsSpeech: "Παραλλαγές.",
      fromAncient: "Από τα αρχαία κείμενα",
      allQuotes: "Όλα τα αποσπάσματα ›",
      inArt: "Στην τέχνη",
      regionsTitle: "Περιοχές",
      otherRels: "Άλλες σχέσεις",
      sourcesTitle: "Πηγές",
      sourcesNote: "✓ επαληθευμένο: η παραπομπή ελέγχθηκε στο αρχαίο κείμενο (ελληνικά κείμενα του Perseus) και λέει αυτό που γράφει η καρτέλα.",
      inTree: "Στο γενεαλογικό δέντρο",
      // Tree
      treeTabAria: "Επιλογή δέντρου",
      treeModeFocus: "Εστίαση",
      treeModeGens: "Ανά γενιά",
      treeModeAria: "Τρόπος προβολής δέντρου",
      treeParents: "Γονείς",
      treeAltTradition: "Άλλη παράδοση",
      treeSpouses: "Σύζυγοι / Σύντροφοι",
      treeSiblings: "Αδέλφια",
      treeChildren: "Παιδιά",
      treeOpenEntry: "Άνοιγμα καρτέλας ›",
      treeBack: "← Πίσω",
      treeJumpPh: "Βρες πρόσωπο…",
      treeJumpAria: "Μετάβαση σε πρόσωπο",
      treeNoParents: "Δεν αναφέρονται γονείς",
      treeNoChildren: "Δεν αναφέρονται παιδιά",
      treeNoResults: "Κανένα αποτέλεσμα",
      treeLineParent: "γονέας → παιδί",
      treeLineAlt: "κατά άλλη παράδοση",
      treeLineSpouse: "σύζυγοι / σύντροφοι",
      zoomOut: "Σμίκρυνση",
      zoomReset: "Επαναφορά",
      zoomIn: "Μεγέθυνση",
      treeFull: "🌳 Δείτε όλο το δέντρο",
      treeAria: "Γενεαλογικό δέντρο: {0}",
      treeCrumb: "Γενεαλογικό δέντρο",
      genNames: ["Πρώτη γενιά", "Δεύτερη γενιά", "Τρίτη γενιά", "Τέταρτη γενιά", "Πέμπτη γενιά", "Έκτη γενιά", "Έβδομη γενιά"],
      genFallback: "Γενιά {0}",
      kidsOf: "Παιδιά: {0} ({1})",
      spouseOf: "σύζυγος: {0}",
      relTitle: "Συγγενείς: {0}",
      relNote: "Άμεσοι συγγενείς του/της {0}. Πατήστε «Δείτε όλο το δέντρο» για όλη την οικογένεια.",
      // Settings bar
      prefsAria: "Ρυθμίσεις εμφάνισης",
      darkTitle: "Σκοτεινή λειτουργία",
      fontDecTitle: "Μικρότερα γράμματα",
      fontIncTitle: "Μεγαλύτερα γράμματα",
      kidsBtn: "🧒 Για παιδιά",
      kidsTitle: "Λειτουργία για παιδιά",
      langTitle: "Αλλαγή γλώσσας (Ελληνικά / English)",
      // Daily myth
      dailyLabel: "📜 Μύθος της ημέρας",
      dailyLink: "Διάβασε τον μύθο στην καρτέλα «{0}» ›",
      // Map
      mapCrumb: "Χάρτης",
      mapTitle: "Χάρτης του μυθικού κόσμου",
      mapSub: "Πάτησε ένα σημείο για να ανοίξει η καρτέλα του. Ενεργοποίησε ή απενεργοποίησε τις διαδρομές.",
      mapAlexCrumb: "Εκστρατεία του Αλεξάνδρου",
      mapAlexTitle: "Η εκστρατεία του Μεγάλου Αλεξάνδρου",
      mapAlexSub: "Ιστορική διαδρομή (334–323 π.Χ.). Πάτησε έναν σταθμό για την καρτέλα του Αλεξάνδρου.",
      mapRegTitle: "Χάρτης: {0}",
      mapTabMyth: "🗺️ Μυθικός κόσμος",
      mapTabAlex: "👑 Εκστρατεία του Αλεξάνδρου (ιστορική)",
      mapAlexDisc: "🏛️ Ιστορική διαδρομή, όχι μύθος. ",
      mapMythDisc: "⚠️ Οι ταυτίσεις των μυθικών τόπων με πραγματικές τοποθεσίες είναι παραδοσιακές και αβέβαιες. Ιδίως για τις διαδρομές του Οδυσσέα και των Αργοναυτών, ήδη οι αρχαίοι συγγραφείς διαφωνούσαν· ο χάρτης δείχνει τις πιο γνωστές εκδοχές, κατά προσέγγιση.",
      mapAria: "Χάρτης της Μεσογείου",
      mapRegionPrefix: "Περιοχή: ",
      mapHoverHint: "Πέρασε πάνω από έναν σταθμό για να δεις την ταύτιση.",
      mapDashedRet: " (διακεκομμένη: επιστροφή)",
      mapRegionsLabel: "📍 Περιοχές:",
      mapAll: "Όλος ο χάρτης",
      mapMythLink: "Η καρτέλα του μύθου ›",
      mapCoastlines: "Ακτογραμμές: Natural Earth (public domain).",
      // Timeline
      tlTitle: "Χρονολόγιο του μυθικού κόσμου",
      tlSub: "Από το Χάος ως την επιστροφή του Οδυσσέα στην Ιθάκη. Πάτησε ένα γεγονός για λεπτομέρειες.",
      tlCrumb: "Χρονολόγιο",
      tlDisc: "Η σειρά ακολουθεί τη συμβατική χρονολόγηση των μυθογράφων (Ησίοδος, Απολλόδωρος). Ο μύθος δεν έχει ακριβή χρονολογία· αρκετά γεγονότα της ηρωικής εποχής θεωρούνται σύγχρονα (π.χ. ο Ηρακλής και ο Θησέας συμμετέχουν, κατά ορισμένες πηγές, στην Αργοναυτική εκστρατεία).",
      all: "Όλα",
      tlHistEra: " · 🏛️ ιστορικά πρόσωπα και γεγονότα",
      tlHistBadge: "ΙΣΤΟΡΙΚΟ",
      onMap: "🗺️ Στον χάρτη",
      // Favorites
      favTitle: "Αγαπημένα",
      favOne: "1 αποθηκευμένη καρτέλα",
      favMany: "{0} αποθηκευμένες καρτέλες",
      favEmpty: "Δεν έχεις ακόμα αγαπημένα. Πάτησε «☆ Προσθήκη στα αγαπημένα» σε μια καρτέλα.",
      favHint: "Τα αγαπημένα αποθηκεύονται μόνο σε αυτόν τον φυλλομετρητή (localStorage).",
      // Quiz
      quizLevels: { 1: "Εύκολο", 2: "Μέτριο", 3: "Δύσκολο" },
      quizTitle: "Κουίζ μυθολογίας",
      quizSub: "Διάλεξε ενότητα και επίπεδο. Κάθε γύρος έχει 10 ερωτήσεις.",
      quizCrumb: "Κουίζ",
      quizSecLabel: "Ενότητα:",
      quizSecAll: "Όλες",
      quizSecWords: "Λέξεις",
      quizLvLabel: "Επίπεδο:",
      quizStart: "Ξεκίνα",
      quizNotEnough: "Δεν υπάρχουν αρκετές ερωτήσεις για αυτόν τον συνδυασμό.",
      quizMeta: "Ερώτηση {0} από {1} · {2} · Βαθμολογία: {3}",
      quizOk: "✔ Σωστά!",
      quizNo: "✘ Λάθος. Σωστή απάντηση: {0}",
      quizSeeCard: "Δες την καρτέλα «{0}» ›",
      quizNext: "Επόμενη ›",
      quizResult: "Αποτέλεσμα ›",
      quizScore: "Βαθμολογία: {0} / {1} ({2}%)",
      quizGreat: "Εξαιρετικά! Γνωρίζεις καλά τη μυθολογία.",
      quizGood: "Καλή προσπάθεια!",
      quizTry: "Συνέχισε να διαβάζεις τις καρτέλες και δοκίμασε ξανά.",
      quizAgain: "Νέος γύρος",
      quizShareText: "Πέτυχα {0}/{1} στο κουίζ ελληνικής μυθολογίας! Δοκίμασε κι εσύ:",
      quizShareBtn: "Κοινοποίηση αποτελέσματος",
      // Generated quiz templates
      qTag: "Ποιος ή ποια (ή ποιο) περιγράφεται ως «{0}»;",
      qParents: "Ποιοι αναφέρονται ως γονείς του προσώπου «{0}»{1};",
      qOneParent: " (ένας γονέας)",
      qAnd: " και ",
      qSymbol: "Σε ποιον ή ποια συνδέεται το σύμβολο «{0}»;",
      qSymbolsEx: "Σύμβολα: {0}.",
      qEpithet: "Σε ποιον ή ποια αποδίδεται το επίθετο «{0}»;",
      qEpithetEx: "«{0}» — επίθετο του προσώπου «{1}».",
      qChild: "Ποιο από τα παρακάτω πρόσωπα είναι παιδί του προσώπου «{0}»;",
      qChildrenEx: "Παιδιά: {0}.",
      qWordCard: "Η λέξη ή έκφραση «{0}» συνδέεται με την καρτέλα…",
      qWordMean: "Τι σημαίνει σήμερα «{0}»;",
      qRomanOf: "Ποιο είναι το ρωμαϊκό όνομα: {0};",
      qGreekOf: "Σε ποιον Έλληνα θεό ή ήρωα αντιστοιχεί ο ρωμαϊκός «{0}»;",
      // Words
      wordsTitle: "Λέξεις από τη μυθολογία",
      wordsSub: "{0} σύγχρονες λέξεις και εκφράσεις με την προέλευσή τους.",
      wordsFilterPh: "Φιλτράρισμα λέξεων…",
      wordsOrigin: "Προέλευση: ",
      wordsHint: "Όπου η προέλευση μιας λέξης είναι αβέβαιη, σημειώνεται ρητά.",
      // Roman
      romanTitle: "Ελληνικοί και Ρωμαίοι θεοί",
      romanSub: "Οι Ρωμαίοι ταύτισαν πολλούς δικούς τους θεούς με τους ελληνικούς (interpretatio Romana). Η ταύτιση δεν είναι πάντα πλήρης: πολλές ρωμαϊκές θεότητες είχαν δική τους, ανεξάρτητη αρχή και λατρεία.",
      romanCols: ["Ελληνικό όνομα", "Ρωμαϊκό όνομα", "Λατινικά", "Σημείωση"],
      romanPartial: "Μερική ταύτιση",
      // Quotes
      quotesTitle: "Πρωτότυπα αποσπάσματα",
      quotesSub: "Σύντομα χωρία από τον Όμηρο, τον Ησίοδο, τους Ομηρικούς Ύμνους, τον Πίνδαρο και τους τραγικούς. Αριστερά το αρχαίο κείμενο, δεξιά πιστή μετάφραση στα νέα ελληνικά.",
      quotesDisc: "Αρχαίο κείμενο: Perseus Digital Library (PerseusDL, ελεύθερα κείμενα). Οι μεταφράσεις γράφτηκαν ειδικά για την εφαρμογή, κατά λέξη όσο γίνεται· δεν είναι αντιγραφή σύγχρονων εκδόσεων. Η αρίθμηση των στίχων ακολουθεί τις εκδόσεις του Perseus.",
      quoteBadgeTitle: "Το αρχαίο κείμενο αντιγράφηκε και ελέγχθηκε στο PerseusDL",
      // Regions
      regionsPageTitle: "Μύθοι ανά περιοχή",
      regionsPageSub: "Οι καρτέλες και οι μύθοι κάθε περιοχής του ελληνικού κόσμου. Πάτησε μια περιοχή για τις καρτέλες της ή δες τη στον χάρτη.",
      regionsDisc: "Μια καρτέλα μπαίνει σε περιοχή όταν ο τόπος αναφέρεται στο ίδιο το περιεχόμενό της. Πολλοί μύθοι ανήκουν σε περισσότερες περιοχές.",
      seeRegionMap: "🗺️ Δες την περιοχή στον χάρτη",
      // Art
      artPageTitle: "Η μυθολογία στην τέχνη",
      artPageSub: "Τριάντα διάσημα έργα, αρχαία και νεότερα, με τον μύθο που απεικονίζουν και το μουσείο όπου βρίσκονται.",
      artDisc: "Οι εικόνες προέρχονται από το Wikimedia Commons και μπαίνουν μόνο όταν η άδειά τους είναι ελεύθερη (κοινό κτήμα, CC0, CC BY, CC BY-SA). Η άδεια και ο δημιουργός της φωτογραφίας γράφονται κάτω από κάθε εικόνα.",
      artImgLabel: "Εικόνα: ",
      artAnc: "Αρχαίο έργο",
      artMod: "Νεότερο έργο",
      artAncPl: "Αρχαία έργα",
      artModPl: "Νεότερα έργα",
      artArtist: "Καλλιτέχνης",
      artDate: "Χρονολογία",
      artMuseum: "Πού βρίσκεται",
      artVerifiedTitle: "Μουσείο και χρονολογία ελέγχθηκαν στη Wikipedia",
      artMuseumSrc: " Μουσείο και χρονολογία: ",
      // Kids
      kidsBoxTitle: "🧒 Με απλά λόγια",
      kidsPageTitle: "Για παιδιά",
      kidsPageSub: "Απλές ιστορίες και ένα εύκολο κουίζ.",
      kidsTip: "Συμβουλή: πάτησε «🧒 Για παιδιά» πάνω δεξιά για να βλέπεις απλές περιλήψεις σε κάθε καρτέλα.",
      kidsQuizTitle: "🎯 Εύκολο κουίζ",
      kidsEnd: "Τέλος! Βρήκες {0} από {1}",
      kidsEndGreat: " 🌟 Μπράβο!",
      kidsEndGood: " 👍 Πολύ καλά!",
      kidsEndTry: " Δοκίμασε ξανά!",
      kidsAgain: "Ξανά από την αρχή",
      kidsQCount: "Ερώτηση {0} από {1}",
      kidsOk: "✔ Σωστά! ",
      kidsNo: "✘ Η σωστή απάντηση: {0}. ",
      kidsStoriesTitle: "📖 Μικρές ιστορίες",
      // Share & Report
      share: "Κοινοποίηση",
      copyLink: "🔗 Αντιγραφή συνδέσμου",
      copied: "✔ Αντιγράφηκε",
      copyFallback: "Αντέγραψε: ",
      reportBtn: "⚠️ Αναφορά λάθους",
      reportTitle: "Στείλτε μας email για λάθος σε αυτή την καρτέλα",
      reportSubj: "Μυθολογία: λάθος στην καρτέλα {0}",
      reportBody: "Καρτέλα: {0} ({1})\n\nΤι είναι λάθος:\n\nΠηγή ή σωστή πληροφορία (αν την ξέρετε):\n",
      // Progress
      progTitle: "Η πρόοδός μου",
      progSub: "Αποθηκεύεται μόνο σε αυτή τη συσκευή (localStorage).",
      progStats: ["Καρτέλες που διάβασες", "Κουίζ", "Καλύτερο σκορ", "Τρέχον σερί σωστών", "Καλύτερο σερί", "Σωστές απαντήσεις", "Συνεχόμενες μέρες"],
      progAch: "Επιτεύγματα",
      progBySec: "Ανά ενότητα",
      progSuggest: "Προτάσεις για διάβασμα",
      progReset: "Μηδενισμός προόδου",
      progResetConfirm: "Να διαγραφεί όλη η πρόοδος από αυτή τη συσκευή;",
      badges: [
        ["Πρώτη ανάγνωση", "Διάβασες την πρώτη σου καρτέλα."],
        ["Αναγνώστης", "Διάβασες 10 καρτέλες."],
        ["Μελετητής", "Διάβασες 50 καρτέλες."],
        ["Σοφός σαν την Αθηνά", "Διάβασες όλες τις καρτέλες."],
        ["Ολύμπιος", "Διάβασες όλους τους θεούς."],
        ["Φίλος των ηρώων", "Διάβασες όλους τους ήρωες και θνητούς."],
        ["Τερατομάχος", "Διάβασες όλα τα τέρατα."],
        ["Αστρονόμος", "Διάβασες όλους τους αστερισμούς."],
        ["Πρώτο κουίζ", "Ολοκλήρωσες ένα κουίζ."],
        ["Τέλειο σκορ", "Απάντησες σωστά σε όλες τις ερωτήσεις ενός κουίζ."],
        ["Σερί 5", "5 σωστές απαντήσεις στη σειρά."],
        ["Σερί 15", "15 σωστές απαντήσεις στη σειρά."],
        ["Τρεις μέρες", "Διάβασες τρεις συνεχόμενες μέρες."],
        ["Εξερευνητής", "Άνοιξες χάρτη, δέντρο, χρονολόγιο, αποσπάσματα, τέχνη και περιοχές."],
        ["Μικρός μυθολόγος", "Ολοκλήρωσες το κουίζ για παιδιά."]
      ],
      // SW
      swUpdate: "Υπάρχει νέα έκδοση της εφαρμογής.",
      swReload: "Ανανέωση",
      // Privacy
      privTitle: "Απόρρητο",
      privSub: "Τι δεδομένα χρησιμοποιεί η εφαρμογή, με απλά λόγια.",
      privS1H: "Στατιστικά επισκέψεων",
      privS1P: "Η ιστοσελίδα χρησιμοποιεί το Cloudflare Web Analytics για να μετρά πόσες επισκέψεις έχει και ποιες σελίδες διαβάζονται. Κατά την Cloudflare, η υπηρεσία δεν χρησιμοποιεί cookies και δεν συλλέγει προσωπικά στοιχεία των επισκεπτών. Εμείς βλέπουμε μόνο συνολικούς αριθμούς.",
      privS2H: "Τι μένει στη συσκευή σου",
      privS2P: "Η πρόοδος, τα αγαπημένα και οι ρυθμίσεις (σκοτεινή λειτουργία, μέγεθος γραμμάτων, λειτουργία για παιδιά, γλώσσα) αποθηκεύονται μόνο στη δική σου συσκευή, στον χώρο localStorage του φυλλομετρητή. Δεν στέλνονται πουθενά. Επίσης, για να δουλεύει η εφαρμογή χωρίς σύνδεση, ο φυλλομετρητής κρατά αντίγραφο των αρχείων της.",
      privDelBtn: "🗑️ Διαγραφή των δεδομένων μου",
      privDelConfirm: "Να διαγραφούν η πρόοδος, τα αγαπημένα και οι ρυθμίσεις από αυτή τη συσκευή;",
      privDelDone: "✔ Τα δεδομένα διαγράφηκαν από αυτή τη συσκευή.",
      privS3H: "Αναφορά λάθους",
      privS3P: "Το κουμπί «Αναφορά λάθους» ανοίγει το δικό σου πρόγραμμα email. Η εφαρμογή δεν στέλνει τίποτε μόνη της. Αν μας γράψεις, η διεύθυνση email σου χρησιμοποιείται μόνο για να σου απαντήσουμε.",
      privS4H: "Φιλοξενία",
      privS4P: "Η ιστοσελίδα φιλοξενείται στο Cloudflare Pages. Όπως κάθε διακομιστής, η Cloudflare επεξεργάζεται τεχνικά στοιχεία της σύνδεσης (π.χ. διεύθυνση IP) για να παραδώσει τις σελίδες.",
      privS5H: "Επικοινωνία",
      privS5P: "Για ερωτήσεις: "
    },
    en: {
      siteName: "Greek Mythology",
      siteTitle: "Greek Mythology · Encyclopedia of Gods, Heroes & Myths",
      siteTitleShort: "Greek Mythology · Encyclopedia",
      siteMetaTitle: "Greek Mythology · Encyclopedia of Gods, Heroes and Myths",
      siteMetaDesc: "Encyclopedia of Greek mythology and ancient philosophy: gods, Titans, heroes, monsters, myths, places, constellations, original Ancient Greek texts, and artworks.",
      siteMetaDescShort: "Encyclopedia of Greek mythology and ancient philosophy.",
      heroSub: "Encyclopedia of gods, heroes, monsters, myths, places & philosophers",
      searchPh: "Search names, epithets, myths, quotes…",
      searchAria: "Search",
      crumbsAria: "Breadcrumb",
      home: "Home",
      exploreTitle: "Explore Greek Mythology",
      entryOne: " entry",
      entryMany: " entries",
      cardMany: " entries",
      cardOne: " entry",
      footerText: "Greek Mythology · Encyclopedia · Gods, Titans, heroes, monsters, myths & places",
      privacy: "Privacy",
      allEntries: "All entries",
      homePrivacy: "🔒 Privacy: what data this app uses",
      // Tools on home
      toolTree: ["Family Tree", "Interactive trees: gods, Perseus–Heracles, Atreids, Thebes, Crete, and monsters."],
      toolMap: ["Map", "Interactive map of mythical sites and the journeys of Odysseus, the Argonauts & Alexander."],
      toolQuiz: ["Quiz", "Questions by section across three difficulty levels, with score and explanations."],
      toolTimeline: ["Timeline", "From Chaos to the homecoming of Odysseus and classical history."],
      toolWords: ["Words from Mythology", "Modern words and expressions derived from Greek myth, with etymologies."],
      toolRoman: ["Greek & Roman Gods", "Correspondence table of Greek and Roman deities."],
      toolQuotes: ["Original Quotes", "Short passages from Homer, Hesiod, Pindar and the tragedians in Ancient Greek with translation."],
      toolRegions: ["Myths by Region", "Crete, Attica, Peloponnese, Boeotia, Thessaly and other regions."],
      toolArt: ["Mythology in Art", "Thirty famous ancient and modern artworks and the museums that hold them."],
      toolKids: ["For Kids", "Simple retellings and an easy quiz."],
      toolProgress: ["My Progress", "Entries read, quiz streaks and achievements."],
      toolFav: ["Favorites", "Entries you have saved ({0})."],
      // Search
      searchCrumb: "Search: “{0}”",
      searchTitle: "Search Results",
      searchCountOne: "1 result for “{0}”",
      searchCountMany: "{0} results for “{1}”",
      noResults: "No results found.",
      secWords: "Words from Mythology",
      secQuotes: "Quotes",
      secArt: "Artworks",
      // Entry
      lifeContext: " · historical period",
      lifePhilo: " · philosopher",
      lifeHist: " · historical figure",
      romanLabel: "Roman name: ",
      favOn: "★ Saved to favorites",
      favOff: "☆ Add to favorites",
      readCard: "Read entry aloud",
      read: "Read aloud",
      readMyth: "Read myth aloud",
    audioTitle: "Audio narration",
    audioPlay: "Listen to narration",
    audioPause: "Pause",
    audioResume: "Resume",
    audioLoading: "Loading…",
    audioStop: "Stop",
    audioSeek: "Narration progress",
    audioSpeed: "Playback speed",
    audioFallback: "Using device voice (offline fallback).",
    audioRates: [["0.85", "0.85×"], ["1", "1×"], ["1.25", "1.25×"]],
      pauseTitle: "Pause / resume",
      stopTitle: "Stop",
      speedTitle: "Speed",
      rates: [["0.75", "Slow"], ["1", "Normal"], ["1.25", "Fast"], ["1.5", "Very fast"]],
      ttsUnsupported: "Your browser does not support text-to-speech.",
      ttsNoVoice: "No English voice was found on your device; playback uses the default voice.",
      verified: "✓ verified",
      verifiedTitle: "Citation verified against the ancient text",
      verifiedMiniTitle: "verified: citation checked against the ancient text",
      famTitle: "Family",
      parents: "Parents",
      altParents: "Parents in alternate tradition",
      spouses: "Spouses & consorts",
      children: "Children",
      siblings: "Siblings (including half-siblings)",
      symbols: "Symbols",
      epithets: "Epithets",
      originDefault: "Origins & birth",
      cultDefault: "Sanctuaries & cult",
      starChartTitle: "Schematic star chart",
      starChartAria: "Star chart: {0}",
      starChartCap: "Schematic chart showing approximate positions of the main stars as seen in the sky; connecting lines are conventional.",
      histNote: "🏛️ Historical events according to ancient sources (Arrian, Plutarch, Diodorus, Curtius, Herodotus, etc.).",
      histTitle: "Historical events",
      legendNote: "📜 Legends, anecdotes, and later traditions. Not historically verified events.",
      narrativeTitle: "The narrative",
      mythsDefault: "Major myths",
      catTitles: {
        myths: ["Sources & context"],
        places: ["Place & history"],
        historical: ["Origins & sources", "Legacy & honors", "Legends & traditions (not historically verified)"],
        constellations: ["The constellation", null, "Myths of the constellation"],
        festivals: ["History & organization", "Rituals & customs", "Founding myths"],
        context: ["What happened", "Legacy", "Context & link to myth"],
        philosophers: ["Biography, teachers & students", "Influence", "Ideas & link to myth"]
      },
      fragsTitle: "Fragments (Ancient Greek & translation)",
      fragChecked: " ✓ checked in text (Perseus)",
      fragUnchecked: " · not checked in original",
      variantsTitle: "Variant traditions",
      variantsSpeech: "Variants.",
      fromAncient: "From ancient texts",
      allQuotes: "All quotes ›",
      inArt: "In art",
      regionsTitle: "Regions",
      otherRels: "Other connections",
      sourcesTitle: "Sources",
      sourcesNote: "✓ verified: citation checked against the ancient Greek text (Perseus Digital Library) and matches the entry.",
      inTree: "In the family tree",
      // Tree
      treeTabAria: "Select family tree",
      treeModeFocus: "Focus",
      treeModeGens: "By Generation",
      treeModeAria: "Family tree view mode",
      treeParents: "Parents",
      treeAltTradition: "Alternative tradition",
      treeSpouses: "Spouses / Partners",
      treeSiblings: "Siblings",
      treeChildren: "Children",
      treeOpenEntry: "Open entry ›",
      treeBack: "← Back",
      treeJumpPh: "Find a person…",
      treeJumpAria: "Jump to a person",
      treeNoParents: "No parents recorded",
      treeNoChildren: "No children recorded",
      treeNoResults: "No results",
      treeLineParent: "parent → child",
      treeLineAlt: "alternate tradition",
      treeLineSpouse: "spouses / consorts",
      zoomOut: "Zoom out",
      zoomReset: "Reset zoom",
      zoomIn: "Zoom in",
      treeFull: "🌳 View full tree",
      treeAria: "Family tree: {0}",
      treeCrumb: "Family Tree",
      genNames: ["First generation", "Second generation", "Third generation", "Fourth generation", "Fifth generation", "Sixth generation", "Seventh generation"],
      genFallback: "Generation {0}",
      kidsOf: "Children of {0} ({1})",
      spouseOf: "spouse: {0}",
      relTitle: "Relatives: {0}",
      relNote: "Immediate relatives of {0}. Tap “View full tree” to see the whole family.",
      // Settings bar
      prefsAria: "Display settings",
      darkTitle: "Dark mode",
      fontDecTitle: "Smaller text",
      fontIncTitle: "Larger text",
      kidsBtn: "🧒 Kids",
      kidsTitle: "Kids mode",
      langTitle: "Switch language (Greek / English)",
      // Daily myth
      dailyLabel: "📜 Myth of the Day",
      dailyLink: "Read the myth in “{0}” ›",
      // Map
      mapCrumb: "Map",
      mapTitle: "Map of the Mythical World",
      mapSub: "Tap a site to open its entry. Toggle routes on or off.",
      mapAlexCrumb: "Campaign of Alexander",
      mapAlexTitle: "The Campaign of Alexander the Great",
      mapAlexSub: "Historical route (334–323 BC). Tap a stop to open Alexander's entry.",
      mapRegTitle: "Map: {0}",
      mapTabMyth: "🗺️ Mythical world",
      mapTabAlex: "👑 Alexander's campaign (historical)",
      mapAlexDisc: "🏛️ Historical route, not myth. ",
      mapMythDisc: "⚠️ Identifications of mythical sites with real locations are traditional and uncertain. Even ancient authors disagreed on the routes of Odysseus and the Argonauts; the map shows the best-known approximate versions.",
      mapAria: "Map of the Mediterranean",
      mapRegionPrefix: "Region: ",
      mapHoverHint: "Hover or tap a stop to view its identification.",
      mapDashedRet: " (dashed: return)",
      mapRegionsLabel: "📍 Regions:",
      mapAll: "Full map",
      mapMythLink: "Open myth entry ›",
      mapCoastlines: "Coastlines: Natural Earth (public domain).",
      // Timeline
      tlTitle: "Timeline of the Mythical World",
      tlSub: "From Chaos to the return of Odysseus to Ithaca. Tap an event for details.",
      tlCrumb: "Timeline",
      tlDisc: "The order follows the conventional sequence of ancient mythographers (Hesiod, Apollodorus). Myth has no exact chronology; many events of the heroic age overlap.",
      all: "All",
      tlHistEra: " · 🏛️ historical figures & events",
      tlHistBadge: "HISTORICAL",
      onMap: "🗺️ On the map",
      // Favorites
      favTitle: "Favorites",
      favOne: "1 saved entry",
      favMany: "{0} saved entries",
      favEmpty: "No favorites yet. Tap “☆ Add to favorites” on any entry.",
      favHint: "Favorites are stored only in this browser (localStorage).",
      // Quiz
      quizLevels: { 1: "Easy", 2: "Medium", 3: "Hard" },
      quizTitle: "Mythology Quiz",
      quizSub: "Choose a section and difficulty level. Each round has 10 questions.",
      quizCrumb: "Quiz",
      quizSecLabel: "Section:",
      quizSecAll: "All",
      quizSecWords: "Words",
      quizLvLabel: "Level:",
      quizStart: "Start",
      quizNotEnough: "Not enough questions available for this combination.",
      quizMeta: "Question {0} of {1} · {2} · Score: {3}",
      quizOk: "✔ Correct!",
      quizNo: "✘ Incorrect. Correct answer: {0}",
      quizSeeCard: "Open entry “{0}” ›",
      quizNext: "Next ›",
      quizResult: "Results ›",
      quizScore: "Score: {0} / {1} ({2}%)",
      quizGreat: "Excellent! You know your Greek mythology well.",
      quizGood: "Good effort!",
      quizTry: "Keep exploring the entries and try again.",
      quizAgain: "Play again",
      quizShareText: "I scored {0}/{1} on the Greek Mythology quiz! Try it too:",
      quizShareBtn: "Share result",
      // Generated quiz templates
      qTag: "Who (or what) is described as “{0}”?",
      qParents: "Who are the parents of “{0}”{1}?",
      qOneParent: " (single parent)",
      qAnd: " and ",
      qSymbol: "Who is associated with the symbol “{0}”?",
      qSymbolsEx: "Symbols: {0}.",
      qEpithet: "To whom is the epithet “{0}” attributed?",
      qEpithetEx: "“{0}” — epithet of {1}.",
      qChild: "Which of the following is a child of {0}?",
      qChildrenEx: "Children: {0}.",
      qWordCard: "The word or expression “{0}” is linked to the entry…",
      qWordMean: "What does “{0}” mean today?",
      qRomanOf: "What is the Roman equivalent of {0}?",
      qGreekOf: "Which Greek deity or hero corresponds to Roman “{0}”?",
      // Words
      wordsTitle: "Words from Mythology",
      wordsSub: "{0} modern words and expressions with their mythological origins.",
      wordsFilterPh: "Filter words…",
      wordsOrigin: "Origin: ",
      wordsHint: "Where an etymology is uncertain, it is explicitly noted.",
      // Roman
      romanTitle: "Greek & Roman Gods",
      romanSub: "The Romans identified many of their own deities with Greek ones (interpretatio Romana). The correspondence is not always exact: many Roman gods had independent origins and cults.",
      romanCols: ["Greek name", "Roman name", "Latin", "Note"],
      romanPartial: "Partial identification",
      // Quotes
      quotesTitle: "Original Quotes",
      quotesSub: "Short passages from Homer, Hesiod, the Homeric Hymns, Pindar, and the tragedians. Ancient Greek original on the left, English translation on the right.",
      quotesDisc: "Ancient Greek text: Perseus Digital Library (PerseusDL, open texts). Translations were written specifically for this encyclopedia. Line numbers follow the Perseus editions.",
      quoteBadgeTitle: "Ancient Greek text verified in PerseusDL",
      // Regions
      regionsPageTitle: "Myths by Region",
      regionsPageSub: "Entries and myths connected to each region of the Greek world. Tap a region for its entries or view it on the map.",
      regionsDisc: "An entry is listed under a region when that place appears in its text. Many myths belong to multiple regions.",
      seeRegionMap: "🗺️ View region on the map",
      // Art
      artPageTitle: "Mythology in Art",
      artPageSub: "Thirty famous ancient and modern artworks, the myths they depict, and the museums that hold them.",
      artDisc: "Images come from Wikimedia Commons under free licenses (public domain, CC0, CC BY, CC BY-SA). License and photographer credits appear beneath each image.",
      artImgLabel: "Image: ",
      artAnc: "Ancient work",
      artMod: "Modern work",
      artAncPl: "Ancient works",
      artModPl: "Modern works",
      artArtist: "Artist",
      artDate: "Date",
      artMuseum: "Location",
      artVerifiedTitle: "Museum and date verified via Wikipedia",
      artMuseumSrc: " Museum & date: ",
      // Kids
      kidsBoxTitle: "🧒 In simple words",
      kidsPageTitle: "For Kids",
      kidsPageSub: "Simple stories and an easy quiz.",
      kidsTip: "Tip: tap “🧒 Kids” at the top to see simple summaries on every entry.",
      kidsQuizTitle: "🎯 Easy Quiz",
      kidsEnd: "Finished! You got {0} out of {1}",
      kidsEndGreat: " 🌟 Well done!",
      kidsEndGood: " 👍 Nice job!",
      kidsEndTry: " Try again!",
      kidsAgain: "Start over",
      kidsQCount: "Question {0} of {1}",
      kidsOk: "✔ Correct! ",
      kidsNo: "✘ Correct answer: {0}. ",
      kidsStoriesTitle: "📖 Short Stories",
      // Share & Report
      share: "Share",
      copyLink: "🔗 Copy link",
      copied: "✔ Copied",
      copyFallback: "Copy: ",
      reportBtn: "⚠️ Report an error",
      reportTitle: "Email us about an error in this entry",
      reportSubj: "Mythologia: error in entry {0}",
      reportBody: "Entry: {0} ({1})\n\nWhat is wrong:\n\nSource or correction (if known):\n",
      // Progress
      progTitle: "My Progress",
      progSub: "Stored only on this device (localStorage).",
      progStats: ["Entries read", "Quizzes", "Best score", "Current streak", "Best streak", "Correct answers", "Day streak"],
      progAch: "Achievements",
      progBySec: "By section",
      progSuggest: "Suggested reading",
      progReset: "Reset progress",
      progResetConfirm: "Delete all progress from this device?",
      badges: [
        ["First read", "Read your first entry."],
        ["Reader", "Read 10 entries."],
        ["Scholar", "Read 50 entries."],
        ["Wise as Athena", "Read all entries."],
        ["Olympian", "Read all gods and deities."],
        ["Friend of Heroes", "Read all heroes and mortals."],
        ["Monster Slayer", "Read all monsters."],
        ["Astronomer", "Read all constellations."],
        ["First Quiz", "Complete one quiz."],
        ["Perfect Score", "Answer every question right in a quiz."],
        ["Streak of 5", "5 correct answers in a row."],
        ["Streak of 15", "15 correct answers in a row."],
        ["Three Days", "Read on three consecutive days."],
        ["Explorer", "Open map, tree, timeline, quotes, art, and regions."],
        ["Young Mythologist", "Complete the kids quiz."]
      ],
      // SW
      swUpdate: "A new version of the app is available.",
      swReload: "Refresh",
      // Privacy
      privTitle: "Privacy",
      privSub: "What data this app uses, in plain language.",
      privS1H: "Visit statistics",
      privS1P: "This site uses Cloudflare Web Analytics to count visits and popular pages. According to Cloudflare, it uses no cookies and collects no personal visitor data. We only see aggregate numbers.",
      privS2H: "What stays on your device",
      privS2P: "Your progress, favorites, and preferences (dark mode, text size, kids mode, language) are stored only on your own device in browser localStorage. Nothing is sent anywhere. To work offline, your browser also caches the app's files.",
      privDelBtn: "🗑️ Delete my local data",
      privDelConfirm: "Delete all progress, favorites, and preferences from this device?",
      privDelDone: "✔ Local data has been deleted from this device.",
      privS3H: "Error reports",
      privS3P: "The “Report an error” button opens your own email app. This site sends nothing on its own. If you email us, your address is used only to reply to you.",
      privS4H: "Hosting",
      privS4P: "This site is hosted on Cloudflare Pages. Like any web server, Cloudflare processes technical connection details (such as IP address) to deliver pages.",
      privS5H: "Contact",
      privS5P: "For questions: "
    }
  };

  let cur = "el";
  let snap = null;
  let enLoading = null;

  function norm(s) {
    return String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/ς/g, "σ");
  }

  function readUrlLang() {
    if (typeof location === "undefined") return null;
    try {
      const sp = new URLSearchParams(location.search);
      const q = sp.get("lang");
      if (q === "en" || q === "el") return q;
      const hi = location.hash.indexOf("?");
      if (hi >= 0) {
        const hp = new URLSearchParams(location.hash.slice(hi + 1));
        const hq = hp.get("lang");
        if (hq === "en" || hq === "el") return hq;
      }
    } catch (e) {}
    return null;
  }

  function t(key) {
    const dict = I18N[cur] || I18N.el;
    let val = dict[key];
    if (val === undefined) val = I18N.el[key];
    if (typeof val === "string" && arguments.length > 1) {
      for (let i = 1; i < arguments.length; i++) {
        val = val.replace(new RegExp("\\{" + (i - 1) + "\\}", "g"), String(arguments[i]));
      }
    }
    return val;
  }

  function snapshotEl() {
    if (snap) return;
    snap = {
      categories: Object.assign({}, CATEGORIES),
      sections: SECTIONS.map(s => ({
        title: s.title, desc: s.desc,
        groups: s.groups.map(g => ({ title: g.title, desc: g.desc }))
      })),
      treeViews: TREE_VIEWS.filter(v => !v.hidden).map(v => ({ id: v.id, title: v.title, note: v.note || "" })),
      entries: {},
      quotes: typeof QUOTES !== "undefined" ? QUOTES.map(q => ({ id: q.id, au: q.au, w: q.w, ref: q.ref, el: q.el, note: q.note })) : [],
      artworks: typeof ARTWORKS !== "undefined" ? ARTWORKS.map(a => ({ id: a.id, t: a.t, a: a.a, d: a.d, m: a.m, n: a.n, lic: a.lic, by: a.by })) : [],
      regions: typeof REGIONS !== "undefined" ? REGIONS.map(r => ({ id: r.id, name: r.name, desc: r.desc })) : [],
      kids: typeof KIDS !== "undefined" ? Object.assign({}, KIDS) : {},
      kidsQuiz: typeof KIDS_QUIZ !== "undefined" ? KIDS_QUIZ.map(x => [x[0], x[1], x[2].slice(), x[3]]) : [],
      words: typeof WORDS !== "undefined" ? WORDS.map(w => ({ w: w.w, m: w.m, e: w.e })) : [],
      timeline: typeof TIMELINE !== "undefined" ? TIMELINE.map(era => ({ era: era.era, items: era.items.map(it => ({ t: it.t, x: it.x })) })) : [],
      quizHand: typeof QUIZ_HAND !== "undefined" ? QUIZ_HAND.map(q => ({ q: q.q, a: q.a, o: q.o.slice(), x: q.x })) : [],
      mapPoints: typeof MAP_POINTS !== "undefined" ? MAP_POINTS.map(p => ({ id: p.id, label: p.label, note: p.note })) : [],
      mapRoutes: typeof MAP_ROUTES !== "undefined" ? MAP_ROUTES.map(r => ({ id: r.id, title: r.title, note: r.note, stops: r.stops.map(s => s[0]) })) : [],
      alexRoute: typeof ALEX_ROUTE !== "undefined" ? { title: ALEX_ROUTE.title, note: ALEX_ROUTE.note, stops: ALEX_ROUTE.stops.map(s => s[0]) } : null
    };
    ENTRIES.forEach(e => {
      snap.entries[e.id] = {
        name: e.name, tag: e.tag, desc: e.desc, life: e.life, roman: e.roman,
        origin: e.origin, cult: e.cult, familyNote: e.familyNote, spouseNote: e.spouseNote, siblingsNote: e.siblingsNote,
        symbols: e.symbols ? e.symbols.slice() : undefined,
        epithets: e.epithets ? e.epithets.slice() : undefined,
        myths: e.myths ? e.myths.map(m => ({ title: m.title, text: m.text.slice() })) : undefined,
        history: e.history ? e.history.map(m => ({ title: m.title, text: m.text.slice() })) : undefined,
        frags: e.frags ? e.frags.map(f => ({ el: f.el, ref: f.ref, note: f.note })) : undefined,
        variants: e.variants ? e.variants.slice() : undefined,
        rel: e.rel ? e.rel.map(r => [r[0], r[1]]) : undefined,
        sources: e.sources ? e.sources.map(s => typeof s === "string" ? s : Object.assign({}, s)) : undefined,
        stars: e.stars ? e.stars.map(s => s[0]) : undefined
      };
    });
  }

  function rebuildHaystack() {
    ENTRIES.forEach(e => {
      const elSnap = snap && snap.entries[e.id];
      e._h = norm([
        e.name, e.tag, elSnap ? elSnap.name : "", elSnap ? elSnap.tag : "",
        e.roman || "", e.life || "",
        ...(e.history || []).flatMap(m => [m.title, ...m.text]),
        e.desc, e.origin || "", e.cult || "",
        ...(e.symbols || []), ...(e.epithets || []),
        ...(e.myths || []).flatMap(m => [m.title, ...m.text]),
        ...(e.frags || []).flatMap(f => [f.gr, f.el, f.ref])
      ].join(" "));
    });
  }

  function applyData(code) {
    snapshotEl();
    if (code === "en" && typeof EN_MISC !== "undefined" && typeof EN_ENTRIES !== "undefined") {
      Object.assign(CATEGORIES, EN_MISC.categories);
      SECTIONS.forEach(s => {
        const es = EN_MISC.sections[s.id];
        if (!es) return;
        s.title = es.title; s.desc = es.desc;
        s.groups.forEach(g => { const eg = es.groups[g.id]; if (eg) { g.title = eg.title; g.desc = eg.desc; } });
      });
      TREE_VIEWS.forEach(v => {
        const ev = EN_MISC.treeViews[v.id];
        if (ev) { v.title = ev.title; v.note = ev.note; }
      });
      ENTRIES.forEach(e => {
        const tr = EN_ENTRIES[e.id];
        if (!tr) return;
        e.name = tr.name; e.tag = tr.tag; e.desc = tr.desc;
        if (tr.life !== undefined) e.life = tr.life;
        if (tr.roman !== undefined) e.roman = tr.roman;
        if (tr.origin !== undefined) e.origin = tr.origin;
        if (tr.cult !== undefined) e.cult = tr.cult;
        if (tr.familyNote !== undefined) e.familyNote = tr.familyNote;
        if (tr.spouseNote !== undefined) e.spouseNote = tr.spouseNote;
        if (tr.siblingsNote !== undefined) e.siblingsNote = tr.siblingsNote;
        if (tr.symbols) e.symbols = tr.symbols;
        if (tr.epithets) e.epithets = tr.epithets;
        if (tr.myths) e.myths = tr.myths;
        if (tr.history) e.history = tr.history;
        if (tr.frags && e.frags) {
          e.frags.forEach((f, i) => {
            const tf = tr.frags[i];
            if (tf) { f.el = tf.en; f.ref = tf.ref; if (tf.note !== undefined) f.note = tf.note; }
          });
        }
        if (tr.variants) e.variants = tr.variants;
        if (tr.rel) e.rel = tr.rel;
        if (tr.sources && e.sources) {
          e.sources = e.sources.map((orig, i) => {
            const txt = tr.sources[i] || (typeof orig === "string" ? orig : orig.t);
            return typeof orig === "string" ? txt : Object.assign({}, orig, { t: txt });
          });
        }
        if (tr.stars && e.stars) {
          e.stars.forEach((st, i) => { if (tr.stars[i]) st[0] = tr.stars[i]; });
        }
      });
      if (typeof QUOTES !== "undefined") QUOTES.forEach(q => {
        const tq = EN_MISC.quotes[q.id];
        if (tq) { q.au = tq.au; q.w = tq.w; q.ref = tq.ref; q.el = tq.en; if (tq.note !== undefined) q.note = tq.note; }
      });
      if (typeof ARTWORKS !== "undefined") ARTWORKS.forEach(a => {
        const ta = EN_MISC.artworks[a.id];
        if (ta) { a.t = ta.t; a.a = ta.a; a.d = ta.d; a.m = ta.m; a.n = ta.n; if (ta.lic) a.lic = ta.lic; if (ta.by) a.by = ta.by; }
      });
      if (typeof REGIONS !== "undefined") REGIONS.forEach(r => {
        const tr = EN_MISC.regions[r.id];
        if (tr) { r.name = tr.name; r.desc = tr.desc; }
      });
      if (typeof KIDS !== "undefined") Object.assign(KIDS, EN_MISC.kids);
      if (typeof KIDS_QUIZ !== "undefined") EN_MISC.kidsQuiz.forEach((x, i) => { if (KIDS_QUIZ[i]) KIDS_QUIZ[i] = x; });
      if (typeof WORDS !== "undefined") EN_MISC.words.forEach((w, i) => { if (WORDS[i]) { WORDS[i].w = w.w; WORDS[i].m = w.m; WORDS[i].e = w.e; } });
      if (typeof TIMELINE !== "undefined") EN_MISC.timeline.forEach((era, ei) => {
        if (!TIMELINE[ei]) return;
        TIMELINE[ei].era = era.era;
        era.items.forEach((it, ii) => { if (TIMELINE[ei].items[ii]) { TIMELINE[ei].items[ii].t = it.t; TIMELINE[ei].items[ii].x = it.x; } });
      });
      if (typeof QUIZ_HAND !== "undefined") EN_MISC.quizHand.forEach((q, i) => {
        if (QUIZ_HAND[i]) { QUIZ_HAND[i].q = q.q; QUIZ_HAND[i].a = q.a; QUIZ_HAND[i].o = q.o; QUIZ_HAND[i].x = q.x; }
      });
      if (typeof MAP_POINTS !== "undefined") MAP_POINTS.forEach(p => {
        const tp = EN_MISC.mapPoints[p.id];
        if (tp) { if (tp.label !== undefined) p.label = tp.label; if (tp.note !== undefined) p.note = tp.note; }
      });
      if (typeof MAP_ROUTES !== "undefined") MAP_ROUTES.forEach(r => {
        const tr = EN_MISC.mapRoutes[r.id];
        if (tr) { r.title = tr.title; r.note = tr.note; r.stops.forEach((s, i) => { if (tr.stops[i]) s[0] = tr.stops[i]; }); }
      });
      if (typeof ALEX_ROUTE !== "undefined" && EN_MISC.alexRoute) {
        ALEX_ROUTE.title = EN_MISC.alexRoute.title;
        ALEX_ROUTE.note = EN_MISC.alexRoute.note;
        ALEX_ROUTE.stops.forEach((s, i) => { if (EN_MISC.alexRoute.stops[i]) s[0] = EN_MISC.alexRoute.stops[i]; });
      }
    } else {
      // Restore Greek snapshot
      Object.assign(CATEGORIES, snap.categories);
      SECTIONS.forEach((s, si) => {
        const ss = snap.sections[si];
        s.title = ss.title; s.desc = ss.desc;
        s.groups.forEach((g, gi) => { g.title = ss.groups[gi].title; g.desc = ss.groups[gi].desc; });
      });
      snap.treeViews.forEach(sv => {
        const v = TREE_VIEWS.find(x => x.id === sv.id);
        if (v) { v.title = sv.title; v.note = sv.note; }
      });
      ENTRIES.forEach(e => {
        const se = snap.entries[e.id];
        e.name = se.name; e.tag = se.tag; e.desc = se.desc;
        if (se.life !== undefined) e.life = se.life;
        if (se.roman !== undefined) e.roman = se.roman;
        if (se.origin !== undefined) e.origin = se.origin;
        if (se.cult !== undefined) e.cult = se.cult;
        if (se.familyNote !== undefined) e.familyNote = se.familyNote;
        if (se.spouseNote !== undefined) e.spouseNote = se.spouseNote;
        if (se.siblingsNote !== undefined) e.siblingsNote = se.siblingsNote;
        if (se.symbols) e.symbols = se.symbols.slice();
        if (se.epithets) e.epithets = se.epithets.slice();
        if (se.myths) e.myths = se.myths.map(m => ({ title: m.title, text: m.text.slice() }));
        if (se.history) e.history = se.history.map(m => ({ title: m.title, text: m.text.slice() }));
        if (se.frags && e.frags) {
          e.frags.forEach((f, i) => { f.el = se.frags[i].el; f.ref = se.frags[i].ref; if (se.frags[i].note !== undefined) f.note = se.frags[i].note; });
        }
        if (se.variants) e.variants = se.variants.slice();
        if (se.rel) e.rel = se.rel.map(r => [r[0], r[1]]);
        if (se.sources) e.sources = se.sources.map(s => typeof s === "string" ? s : Object.assign({}, s));
        if (se.stars && e.stars) e.stars.forEach((st, i) => { st[0] = se.stars[i]; });
      });
      if (typeof QUOTES !== "undefined") snap.quotes.forEach((sq, i) => {
        const q = QUOTES[i]; q.au = sq.au; q.w = sq.w; q.ref = sq.ref; q.el = sq.el; if (sq.note !== undefined) q.note = sq.note;
      });
      if (typeof ARTWORKS !== "undefined") snap.artworks.forEach((sa, i) => {
        const a = ARTWORKS[i]; a.t = sa.t; a.a = sa.a; a.d = sa.d; a.m = sa.m; a.n = sa.n; a.lic = sa.lic; a.by = sa.by;
      });
      if (typeof REGIONS !== "undefined") snap.regions.forEach((sr, i) => {
        REGIONS[i].name = sr.name; REGIONS[i].desc = sr.desc;
      });
      if (typeof KIDS !== "undefined") Object.assign(KIDS, snap.kids);
      if (typeof KIDS_QUIZ !== "undefined") snap.kidsQuiz.forEach((x, i) => { KIDS_QUIZ[i] = [x[0], x[1], x[2].slice(), x[3]]; });
      if (typeof WORDS !== "undefined") snap.words.forEach((w, i) => { WORDS[i].w = w.w; WORDS[i].m = w.m; WORDS[i].e = w.e; });
      if (typeof TIMELINE !== "undefined") snap.timeline.forEach((era, ei) => {
        TIMELINE[ei].era = era.era;
        era.items.forEach((it, ii) => { TIMELINE[ei].items[ii].t = it.t; TIMELINE[ei].items[ii].x = it.x; });
      });
      if (typeof QUIZ_HAND !== "undefined") snap.quizHand.forEach((q, i) => {
        QUIZ_HAND[i].q = q.q; QUIZ_HAND[i].a = q.a; QUIZ_HAND[i].o = q.o.slice(); QUIZ_HAND[i].x = q.x;
      });
      if (typeof MAP_POINTS !== "undefined") snap.mapPoints.forEach((p, i) => {
        if (p.label !== undefined) MAP_POINTS[i].label = p.label;
        if (p.note !== undefined) MAP_POINTS[i].note = p.note;
      });
      if (typeof MAP_ROUTES !== "undefined") snap.mapRoutes.forEach((r, i) => {
        MAP_ROUTES[i].title = r.title; MAP_ROUTES[i].note = r.note;
        MAP_ROUTES[i].stops.forEach((s, si) => { s[0] = r.stops[si]; });
      });
      if (typeof ALEX_ROUTE !== "undefined" && snap.alexRoute) {
        ALEX_ROUTE.title = snap.alexRoute.title; ALEX_ROUTE.note = snap.alexRoute.note;
        ALEX_ROUTE.stops.forEach((s, si) => { s[0] = snap.alexRoute.stops[si]; });
      }
    }
    rebuildHaystack();
  }

  function loadScript(src) {
    return new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = src;
      s.onload = resolve;
      s.onerror = reject;
      document.head.appendChild(s);
    });
  }

  function ensureEn() {
    if (typeof EN_MISC !== "undefined" && typeof EN_ENTRIES !== "undefined") return Promise.resolve();
    if (!enLoading) enLoading = Promise.all([loadScript("en-data.js"), loadScript("en-entries.js")]);
    return enLoading;
  }

  function applyStaticDom() {
    if (typeof document === "undefined") return;
    document.documentElement.lang = cur;
    const h1 = document.querySelector("header.top .brand h1");
    if (h1) h1.textContent = t("siteName");
    const sub = document.querySelector("header.top > p");
    if (sub) sub.textContent = t("heroSub");
    const srch = document.getElementById("search");
    if (srch) { srch.placeholder = t("searchPh"); srch.setAttribute("aria-label", t("searchAria")); }
    const cr = document.getElementById("crumbs");
    if (cr) cr.setAttribute("aria-label", t("crumbsAria"));
    const tv = document.getElementById("tree-views");
    if (tv) tv.setAttribute("aria-label", t("treeTabAria"));
    const ft = document.querySelector("footer");
    if (ft) {
      const kHref = cur === "en" ? "/mythologia/en/k/" : "/mythologia/k/";
      ft.innerHTML = "";
      ft.append(
        document.createTextNode(t("footerText") + " · "),
        (() => { const a = document.createElement("a"); a.href = "#/privacy"; a.textContent = t("privacy"); return a; })(),
        document.createTextNode(" · "),
        (() => { const a = document.createElement("a"); a.href = kHref; a.textContent = t("allEntries"); return a; })(),
        document.createTextNode(" · "),
        (() => { const a = document.createElement("a"); a.href = "https://oikoslabs.github.io/"; a.textContent = "← Oikos Labs"; return a; })(),
        document.createTextNode(" · v2.0"),
        document.createTextNode(" · "),
        (() => { const a = document.createElement("a"); a.href = "https://vibez.gr/p/elliniki-mithologhia-jpt98"; a.target = "_blank"; a.rel = "noopener"; a.style.cssText = "display:inline-block;line-height:0;vertical-align:middle"; const im = document.createElement("img"); im.src = "https://vibez.gr/p/jpt98/badge/votes.svg?lang=auto"; im.height = 20; im.loading = "lazy"; im.alt = "Vibez"; im.style.maxWidth = "100%"; a.append(im); return a; })(), " · ", (() => { const a = document.createElement("a"); a.href = "https://eftiaksa.gr/projects/elliniki-mithologhia-1da0f5feffae9d6cfd4daed6#project-support"; a.target = "_blank"; a.rel = "noopener"; a.style.cssText = "display:inline-block;line-height:0;vertical-align:middle"; const im = document.createElement("img"); im.src = "https://eftiaksa.gr/projects/elliniki-mithologhia-1da0f5feffae9d6cfd4daed6/badge.svg?action=vote&theme=dark"; im.height = 24; im.loading = "lazy"; im.alt = "Ψήφισε το Ελληνική Μυθολογία στο Έφτιαξα"; im.style.cssText = "max-width:100%;width:auto"; a.append(im); return a; })()
      );
    }
    if (ft) {
      for (const code of ["el", "en"]) {
        const a = document.createElement("a");
        a.className = "oikos-endorsement oikos-endorsement-footer";
        a.setAttribute("data-oikos-lang", code);
        a.href = code === "en" ? "../en/" : "../";
        const im = document.createElement("img");
        im.src = "../icons/icon.svg"; im.width = 22; im.height = 22; im.alt = "";
        im.setAttribute("aria-hidden", "true");
        const sp = document.createElement("span");
        sp.textContent = code === "en" ? "by Oikos Labs" : "από την Oikos Labs";
        a.append(im, sp);
        ft.append(a);
      }
    }
    const lb = document.getElementById("lang-toggle");
    if (lb) {
      lb.querySelectorAll("span").forEach(sp => sp.classList.toggle("active", sp.dataset.l === cur));
      lb.setAttribute("aria-label", t("langTitle"));
      lb.title = t("langTitle");
    }
    const bar = document.querySelector("header.top .prefs");
    if (bar) {
      bar.setAttribute("aria-label", t("prefsAria"));
      const dk = document.getElementById("dark-toggle");
      if (dk) { dk.title = t("darkTitle"); dk.setAttribute("aria-label", t("darkTitle")); }
      const kd = document.getElementById("kids-toggle");
      if (kd) { kd.textContent = t("kidsBtn"); kd.title = t("kidsTitle"); kd.setAttribute("aria-label", t("kidsTitle")); }
      const fd = document.getElementById("font-dec");
      if (fd) { fd.title = t("fontDecTitle"); fd.setAttribute("aria-label", t("fontDecTitle")); }
      const fi = document.getElementById("font-inc");
      if (fi) { fi.title = t("fontIncTitle"); fi.setAttribute("aria-label", t("fontIncTitle")); }
    }
  }

  const Lang = {
    I18N,
    t,
    get() { return cur; },
    isEn() { return cur === "en"; },
    readUrlLang,
    detectInitial() {
      const u = readUrlLang();
      if (u) {
        try { localStorage.setItem("myth-lang", u); } catch (e) {}
        return u;
      }
      try {
        const s = localStorage.getItem("myth-lang");
        if (s === "en" || s === "el") return s;
      } catch (e) {}
      return "el";
    },
    set(code, onDone) {
      code = code === "en" ? "en" : "el";
      cur = code;
      try { localStorage.setItem("myth-lang", code); } catch (e) {}
      const finish = () => {
        applyData(cur);
        applyStaticDom();
        if (typeof Tree !== "undefined" && Tree.reset) Tree.reset();
        if (onDone) onDone();
      };
      if (cur === "en") ensureEn().then(finish).catch(finish);
      else finish();
    },
    init(onReady) {
      cur = this.detectInitial();
      if (cur === "en") {
        ensureEn().then(() => { applyData("en"); applyStaticDom(); if (onReady) onReady(); }).catch(() => { cur = "el"; applyData("el"); applyStaticDom(); if (onReady) onReady(); });
      } else {
        applyData("el");
        applyStaticDom();
        if (onReady) onReady();
      }
    },
    applyData,
    applyStaticDom,
    rebuildHaystack
  };

  root.I18N = I18N;
  root.Lang = Lang;
  root.t = t;
  if (typeof module !== "undefined") module.exports = { I18N, Lang, t };
})(typeof window !== "undefined" ? window : globalThis);
