// Biology Quiz Application JavaScript
class BiologyQuiz {
    constructor() {
        this.questionBank = [
            {"id": 1, "question": "The nose of the redesigned Shinkanzen bullet train is inspired by", "options": ["Kingfisher beak", "Crane peak", "Owl Peak", "Herons peak"], "correct": 0},
            {"id": 2, "question": "Passive cooling in sky scrapers is inspired by", "options": ["Termite Mounds", "Earthwork Mounds", "Ant Mounts", "Spiro Mounds"], "correct": 0},
            {"id": 3, "question": "Belt movement of military tanks was inspired by", "options": ["Caterpillar Movement", "Termite Movement", "Ant Movement", "Butterfly Movement"], "correct": 0},
            {"id": 4, "question": "Retinal prosthetic developed by scientists is approved by", "options": ["USFDA", "USEPA", "CPCB", "SPCB"], "correct": 0},
            {"id": 5, "question": "The gene from ____________ was used to develop genetically modified corn", "options": ["Bacillus thuringiensis", "Bacillus cereus", "Bacillus subtilis", "Bacillus Anthrasis"], "correct": 0},
            {"id": 6, "question": "Protein produced by Bacillus thuringiensis which has insecticide property is", "options": ["Cry Protein", "Res Protein", "Try Protein", "Taf Protein"], "correct": 0},
            {"id": 7, "question": "Biofertilizers have the potential to", "options": ["Replace chemical nitrogen and phosphorus", "Reduce crop yield", "Destimulate plant growth", "Reduce soil fertility"], "correct": 0},
            {"id": 8, "question": "In the case of self healing concrete the microstucture analysis can be done by", "options": ["SEM", "XRD", "FTIR", "XPS"], "correct": 0},
            {"id": 9, "question": "_______is a pollution control technique using a bioreactor containing living material to capture and biologically degrade pollutants.", "options": ["Biofiltration", "Bioaugmentation", "Bioleaching", "Biomimetics"], "correct": 0},
            {"id": 10, "question": "A nanoparticle is a small particle that ranges between ____________", "options": ["1 to 100 nm", "1 to 100 mm", "1-1000 nm", "1- 10 µm"], "correct": 0},
            {"id": 11, "question": "The tensile strength of carbon nanotubes is approximately ___________ times greater than that of steel of the same diameter.", "options": ["100", "10", "25", "50"], "correct": 0},
            {"id": 12, "question": "Who first used the term nanotechnology and when", "options": ["Nario Taniguchi, 1974", "Richard Feyman, 1959", "Erix Dexler, 1986", "Alexander Flemming, 1940"], "correct": 0},
            {"id": 13, "question": "The width of carbon nanotube _____________ ", "options": ["0.5-2.5nm", "0.1-0.5nm", "2.5-4.5nm", "4.5-6.5 nm"], "correct": 0},
            {"id": 14, "question": "If 10 hydrogen atoms are laid side by side the length of this chain would be", "options": ["7 nm", "10nm", "2nm", "20nm"], "correct": 0},
            {"id": 15, "question": "Human hair is ________ nm in size", "options": ["50000- 100000", "500- 1000", "500000- 1000000", "50-100"], "correct": 0},
            {"id": 16, "question": "The prefix nano comes from ______ word nanaos which means dwarf", "options": ["Greek", "French", "Spanish", "Latin"], "correct": 0},
            {"id": 17, "question": "Why is there a need to switch to organic farming?", "options": ["Increasing environmental pollution", "Increasing poverty", "Increasing road accidents", "Increasing population"], "correct": 0},
            {"id": 18, "question": "Early detection of cancer can be achieved by", "options": ["AI", "CCD", "BBD", "MRIS"], "correct": 0},
            {"id": 19, "question": "Prokaryotic cell size ranges from ____________ in diameter", "options": ["0.1 to 5.0 μm", "0.1 to 50 μm", "10 to 50 μm", "2 to 10μm"], "correct": 0},
            {"id": 20, "question": "_____________do not have a true nucleus and membrane-bound organelles", "options": ["Prokaryotic cells", "Eukaryotic cells", "Plant cells", "Animal cells"], "correct": 0},
            {"id": 21, "question": "Mitochondria, Golgi bodies, chloroplast, and lysosomes are absent in", "options": ["Prokaryotic cells", "Eukaryotic cells", "Plant cells", "Animal cells"], "correct": 0},
            {"id": 22, "question": "____________ protein is the important constituents of eukaryotic chromosomes", "options": ["Histone", "Heme", "Cistone", "Diastone"], "correct": 0},
            {"id": 23, "question": "The asexually mode of division in prokaryotes is by", "options": ["Binary fission", "Conjugation", "Ligation", "Mitosis"], "correct": 0},
            {"id": 24, "question": "The sexual mode of reproduction in prokaryotes is by", "options": ["Conjugation", "Binary fission", "Ligation", "Mitosis"], "correct": 0},
            {"id": 25, "question": "The outer protective covering found in the bacterial cells which helps in attachment is _______________", "options": ["Capsule", "Cell wall", "Cell membrane", "Cytoplasm"], "correct": 0},
            {"id": 26, "question": "__________ are involved in protein synthesis", "options": ["Ribosomes", "Lysosomes", "Mitochondria", "Vacuoles"], "correct": 0},
            {"id": 27, "question": "______ are hair-like outgrowths that attach to the surface of other bacterial cells.", "options": ["Pili", "Capsule", "Flagella", "Cilia"], "correct": 0},
            {"id": 28, "question": "__________ can be used to observe virus", "options": ["Electron Microscope", "Light Microscope", "Naked eye", "Fluorescent microscope"], "correct": 0},
            {"id": 29, "question": "__________ possess extrachromosomal DNA known as plasmids", "options": ["Bacteria", "Fungi", "Yeast", "Plant cell"], "correct": 0},
            {"id": 30, "question": "Cell wall of bacterial cell is composed of", "options": ["Peptidoglycan", "Protein", "Cellulose", "Chitin"], "correct": 0},
            {"id": 31, "question": "Chitin is the structural component present in ________ cell wall", "options": ["Fungal", "Bacterial", "Cynobacterial", "Virus"], "correct": 0},
            {"id": 32, "question": "Gram Positive bacteria have thick layer of ___________", "options": ["Peptidoglycan", "Chitin", "Mannose", "Teichoic Acid"], "correct": 0},
            {"id": 33, "question": "Gram negative organisms are very _____________ to antibiotics", "options": ["Resistant", "Susceptible", "Receptive", "Vulnerable"], "correct": 0},
            {"id": 34, "question": "_________ content is very low in gram positive bacteria", "options": ["Lipid", "Carbohydrate", "Protein", "Fat"], "correct": 0},
            {"id": 35, "question": "Cell wall thickness of gram positive organism is", "options": ["20- 80 nm", "2- 8 nm", "200- 800 nm", "150- 300nm"], "correct": 0},
            {"id": 36, "question": "When gram positive bacteria is stained by gram staining technique and visualized under the microscope it looks _____________", "options": ["Purple", "Pink", "Red", "Brown"], "correct": 0},
            {"id": 37, "question": "__________ needs to enter a living thing to perform its only function, which is to replicate", "options": ["Virus", "Bacteria", "Fungi", "Yeast"], "correct": 0},
            {"id": 38, "question": "___________ hijacks a person's cellular machinery to produce clones of itself", "options": ["Virus", "Bacteria", "Fungi", "Yeast"], "correct": 0},
            {"id": 39, "question": "Which of the following is not a typical shape of virus", "options": ["Trapezoid", "Polyhedral", "Spherical", "Helical"], "correct": 0},
            {"id": 40, "question": "________is commonly known as black bread mold", "options": ["Rhizopus stolonifer", "Rhizopus mucoraceae", "Aspergillus niger", "Candida albicans"], "correct": 0},
            {"id": 41, "question": "Which of the following is not a edible mushroom", "options": ["Amanita Mushrooms", "Oyster Mushrooms", "Morel Mushrooms", "Portobello Mushrooms"], "correct": 0},
            {"id": 42, "question": "The Greek word \"Eu\" means", "options": ["well", "large", "round", "embryo"], "correct": 0},
            {"id": 43, "question": "Which of the following is a eukaryotic cell?", "options": ["protozoan", "virus", "bacteria", "None of these"], "correct": 0},
            {"id": 44, "question": "Which of the following is not a eukaryotic cell?", "options": ["bacteria", "protozoan", "fungi", "animal"], "correct": 0},
            {"id": 45, "question": "Which of the following is not a characteristic of eukaryotic cell?", "options": ["circular DNA", "membrane enclosed nucleus", "membrane bound organelles", "cytoskeleton"], "correct": 0},
            {"id": 46, "question": "The cell wall is present in", "options": ["only plant cells", "only animal cells", "plant and animal cells", "protozoans"], "correct": 0},
            {"id": 47, "question": "The following is not a function of the cell wall", "options": ["helps in water transport", "provides shape to cell", "cell to cell interaction", "protection against injury"], "correct": 0},
            {"id": 48, "question": "Cell membrane is also called as", "options": ["Plasma membrane", "Plasmalemma", "Cell wall", "nuclear membrane"], "correct": 0},
            {"id": 49, "question": "Cell membrane is made up of", "options": ["phospholipid bilayer", "phospholipid trilayer", "glycolipid layer", "phospholipid layer"], "correct": 0},
            {"id": 50, "question": "___________ positions the organelles in a cell", "options": ["Cytoskeleton", "Cytoplasm", "Cell membrane", "Cell wall"], "correct": 0},
            {"id": 51, "question": "___________ is the center of nucleus", "options": ["Nucleolus", "Nucleoplasm", "Nuclear Membrane", "Chromatin"], "correct": 0},
            {"id": 52, "question": "The function of ribosomes is _____", "options": ["protein synthesis", "chromatin synthesis", "endoplasmic reticulum synthesis", "enzyme synthesis"], "correct": 0},
            {"id": 53, "question": "Ribosome is attached to _____", "options": ["Endoplasmic reticulum", "golgi complex", "mitochondria", "lysozome"], "correct": 0},
            {"id": 54, "question": "The consistency of cytoplasm is _______", "options": ["semisolid", "solid", "liquid", "gaseous"], "correct": 0},
            {"id": 55, "question": "Which of the following is not a function of cytoskeleton?", "options": ["Transport of ions", "cell shape", "cell movement", "positions organelles"], "correct": 0},
            {"id": 56, "question": "In eukaryotic cells DNA is ________", "options": ["linear", "circular", "irregular", "flat"], "correct": 0},
            {"id": 57, "question": "The function of the nucleolus is to produce", "options": ["ribosomes", "proteins", "enzymes", "energy"], "correct": 0},
            {"id": 58, "question": "Ribosome in found attached to __________ and ________", "options": ["nucleus, ER", "ER, mitochondria", "nucleus, mitochondria", "nucleolus, mitochondria"], "correct": 0},
            {"id": 59, "question": "The function of ribosomes is _____", "options": ["protein synthesis", "enzyme synthesis", "energy synthesis", "DNA synthesis"], "correct": 0},
            {"id": 60, "question": "The synthesis of cholesterol is done by _______", "options": ["smooth ER", "Rough ER", "Golgi complex", "centromere"], "correct": 0},
            {"id": 61, "question": "The molecule that functions as energy for cells is ________", "options": ["Adenosine Tri Phosphate", "Adenosine Di Phosphate", "Adenosine Mono Phosphate", "Adenosine Phosphate"], "correct": 0},
            {"id": 62, "question": "The matrix of the mitochondria in animal cells contains DNA and ________", "options": ["ribosomes", "vacuoles", "centrioles", "Endoplasmic Reticulum"], "correct": 0},
            {"id": 63, "question": "The Golgi complex releases ________ for package and transport of proteins", "options": ["vesicles", "ribosomes", "vacuoles", "centrioles"], "correct": 0},
            {"id": 64, "question": "____________ are called as suicide bags of the cells", "options": ["lysozomes", "centrioles", "vacuoles", "centromeres"], "correct": 0},
            {"id": 65, "question": "The cytoskeletal components are synthesized by _________ in the animal cell", "options": ["centromere", "ribosomes", "vacuoles", "vesicles"], "correct": 0},
            {"id": 66, "question": "The membrane around the vacuole is called as", "options": ["tonoplast", "chloroplast", "leucoplast", "centroplast"], "correct": 0},
            {"id": 67, "question": "The shape of plant cells is __________", "options": ["rectangular", "circular", "irregular", "flat"], "correct": 0},
            {"id": 68, "question": "Which of the following is not a biomolecule?", "options": ["Calcium sulphate", "Carbohydrates", "Lipids", "Nucliec Acids"], "correct": 0},
            {"id": 69, "question": "Lipid is comprised on fatty acids and _____", "options": ["Glycerol", "Alcohol", "Hydrocarbon", "Butanol"], "correct": 0},
            {"id": 70, "question": "Palmatic acid is designated as ____", "options": ["C16", "C14", "C18", "C20"], "correct": 0},
            {"id": 71, "question": "Fatty acids with no double bonds are ________", "options": ["Saturated", "Unsaturated", "Transaturated", "Cisaturated"], "correct": 0},
            {"id": 72, "question": "Which of the following is not a type of lipids?", "options": ["Saturated lipids", "Simple lipids", "Complex lipids", "Derived lipids"], "correct": 0},
            {"id": 73, "question": "Which is a type of Derived lipids?", "options": ["Steroids", "Phospholipids", "Glycolipids", "Waxes"], "correct": 0},
            {"id": 74, "question": "Phospholipids contain fatty acids, glycerol and a ___", "options": ["phosphate group", "phosphorous atom", "phosphoric acid", "none of these"], "correct": 0},
            {"id": 75, "question": "Glycolipids contain fatty acids, glycerol and ______", "options": ["carbohydrates", "glucose", "sucrose", "fructose"], "correct": 0},
            {"id": 76, "question": "Terpenes are components of essential oils secreted by ______", "options": ["plamt cells", "insects", "animal cells", "fungi"], "correct": 0},
            {"id": 77, "question": "The component of cell membrane is ________", "options": ["phospholipid", "glycolipid", "sphingolipid", "lipoproteins"], "correct": 0},
            {"id": 78, "question": "_______ is present in the myelin sheath of nerve fibres", "options": ["sphingolipid", "phospholipid", "glycolipid", "lipoproteins"], "correct": 0},
            {"id": 79, "question": "The general formula for carbohydrates is ___", "options": ["Cn(H2O)n", "Cn+1(H2O)n", "Cn(H2nO)n", "Cn+1(H2nO)n2"], "correct": 0},
            {"id": 80, "question": "Which of the following is not a type of complex carbohydrate?", "options": ["monosaccharide", "disaccharide", "oligosaccharide", "polysaccharide"], "correct": 0},
            {"id": 81, "question": "Based on _________, carbohydrates are classified into aldoses and ketoses", "options": ["functional group", "no of carbon atoms", "double bonds", "number of saccharides"], "correct": 0},
            {"id": 82, "question": "Ribose is an example for ______", "options": ["pentose", "hexose", "triose", "heptose"], "correct": 0},
            {"id": 83, "question": "Starch is a _________", "options": ["polysaccharide", "oligosaccharide", "monosaccharide", "disaccharide"], "correct": 0},
            {"id": 84, "question": "_____ sugar present in legumes etc causes flatulence", "options": ["raffinose", "starch", "glycogen", "cellulose"], "correct": 0},
            {"id": 85, "question": "There are ____ amino acids divided into ___ groups", "options": ["20, 7", "25, 7", "20, 8", "25, 8"], "correct": 0},
            {"id": 86, "question": "Amino acids are joined by _______ bonds", "options": ["peptide bond", "phosphodiester bond", "hydroxyl bond", "amine bond"], "correct": 0},
            {"id": 87, "question": "Which of the following is an acidic amino acid?", "options": ["glutamine", "glycine", "alanine", "leucine"], "correct": 0},
            {"id": 88, "question": "Pleated sheet and alpha helix are types of ________ structures of proteins", "options": ["secondary", "primary", "tertiary", "quaternary"], "correct": 0},
            {"id": 89, "question": "In an alpha helix there exists ___ amino acids per turn", "options": ["3.6", "4", "3.8", "3"], "correct": 0},
            {"id": 90, "question": "Beta pleated sheets are joined on their sides by ________ bonds", "options": ["hydrogen", "hydroxyl", "amine", "peptide"], "correct": 0},
            {"id": 91, "question": "__________ strengthens bones and skin", "options": ["Collagen", "Raffinose", "actin", "myosin"], "correct": 0},
            {"id": 92, "question": "Actin and myosin are the proteins involved in", "options": ["muscle contraction", "bone strengthening", "blood circulation", "immune development"], "correct": 0},
            {"id": 93, "question": "Antibodies are _______", "options": ["proteins", "fats", "carbohydrates", "lipids"], "correct": 0},
            {"id": 94, "question": "The process of synthesis of proteins from RNA is _______", "options": ["translation", "transcription", "replication", "transfusion"], "correct": 0},
            {"id": 95, "question": "In RNA, the nitrogenous base __________ is replaced by uracil", "options": ["thymine", "adenine", "guanine", "cytosine"], "correct": 0},
            {"id": 96, "question": "________ attached to the phosphate group is called nucleotide in case of nucleic acids", "options": ["Nucleoside", "Base", "Sugar", "Phosphodiester bond"], "correct": 0},
            {"id": 97, "question": "Adenine: Guanine:: Cytosine:________ in DNA", "options": ["Thymine", "Uracil", "Purine", "Pyrimidine"], "correct": 0},
            {"id": 98, "question": "The strands of DNA run _______ to each other", "options": ["Anti-parellel", "parellel", "obtuse", "horizontal"], "correct": 0},
            {"id": 99, "question": "The nitrogenous bases in DNA pair by _________", "options": ["hydrogen bonds", "phosphodiester bonds", "peptide bonds", "phosphotriester bonds"], "correct": 0},
            {"id": 100, "question": "________ carries the genetic information of DNA to be used for protein synthesis", "options": ["messenger RNA", "transfer RNA", "ribosomal RNA", "information RNA"], "correct": 0},
            {"id": 101, "question": "What is not produced during photosynthesis?", "options": ["Carbon dioxide", "Oxygen", "Organic compounds", "Glucose"], "correct": 0},
            {"id": 102, "question": "What is the source of energy for photosynthesis to take place?", "options": ["Light", "ATP", "Water", "Oxygen"], "correct": 0},
            {"id": 103, "question": "Calvin's cycle takes place in the _______", "options": ["Stroma", "Thylakoids", "Grana", "Chlorophyll"], "correct": 0},
            {"id": 104, "question": "Photosynthesis doesn't depend on _______", "options": ["Chlorophyll content", "Temperature", "Light intensity", "Carbon dioxide"], "correct": 0},
            {"id": 105, "question": "ATP is a ________ derivative", "options": ["Nucleotide", "Nucleoside", "Protein", "Lipid"], "correct": 0},
            {"id": 106, "question": "_________ of the ATP contains large amount of energy in the form of high energy electrons", "options": ["Phosphate bonds", "Sugar", "Nitrogenous base", "Nucleotide"], "correct": 0},
            {"id": 107, "question": "The process by which cell breaks down glucose to give ATP is _______", "options": ["Respiration", "Photosynthesis", "Mitosis", "Meiosis"], "correct": 0},
            {"id": 108, "question": "Electron transport occurs in ______ of mitochondria", "options": ["Cristae", "Matrix", "Cytoplasm", "Grana"], "correct": 0},
            {"id": 109, "question": "In aerobic respiration, one glucose molecule releases _____ molecules of ATP", "options": ["38", "2", "22", "18"], "correct": 0},
            {"id": 110, "question": "In anaerobic respiration, one glucose releases _ molecules of ATP", "options": ["2", "38", "22", "18"], "correct": 0},
            {"id": 111, "question": "The function of DNA polymerase is ______", "options": ["To join nucleotides to form new DNA strand", "Break hydrogen bonds", "Unwind DNA strand", "Replicate DNA"], "correct": 0},
            {"id": 112, "question": "Glucose breaks down to form two pyruvate molecules in _", "options": ["Glycolysis", "Krebs cycle", "Electron transport chain", "Photosynthesis"], "correct": 0},
            {"id": 113, "question": "In krebs cycle pyruvate is broken down to give hydrogen and ________", "options": ["Carbon dioxide", "Oxygen", "ATP", "Energy"], "correct": 0},
            {"id": 114, "question": "DNA replication is forming multiple copies of _______", "options": ["Chromosomes", "RNA", "Genetic material", "Heredity"], "correct": 0},
            {"id": 115, "question": "Which of the following is not a step in mitosis?", "options": ["Interphase", "Prophase", "Metaphase", "Anaphase"], "correct": 0},
            {"id": 116, "question": "Cell grows and prepares for mitosis in ________ step", "options": ["Interphase", "Prophase", "Metaphase", "Anaphase"], "correct": 0},
            {"id": 117, "question": "After cell division the divided cells are referred to as _______ cells", "options": ["Daughter", "Son", "Offspring", "Product"], "correct": 0},
            {"id": 118, "question": "Chromatids are joined by ______ in prophase", "options": ["Centromeres", "Lysosomes", "Microtubules", "Cytoskeleton"], "correct": 0},
            {"id": 119, "question": "In cytokinesis ________", "options": ["Two daughter cells are formed", "Two chromosomes are formed", "Chromatids divide", "Spindle fibres are formed"], "correct": 0},
            {"id": 120, "question": "In photosynthesis raw materials are _______", "options": ["Carbon dioxide and water", "Oxygen and water", "Hydrogen and water", "Carbon dioxide and Oxygen"], "correct": 0}
        ];

        this.currentQuestions = [];
        this.currentQuestionIndex = 0;
        this.answers = {};
        this.timeRemaining = 20 * 60; // 20 minutes in seconds
        this.timer = null;
        this.contestant = null;

        this.initializeElements();
        this.bindEvents();
    }

    initializeElements() {
        // Screens
        this.welcomeScreen = document.getElementById('welcomeScreen');
        this.quizScreen = document.getElementById('quizScreen');
        this.resultsScreen = document.getElementById('resultsScreen');

        // Welcome screen elements
        this.contestantNameInput = document.getElementById('contestantName');
        this.startQuizBtn = document.getElementById('startQuiz');

        // Quiz screen elements
        this.timerDisplay = document.getElementById('timer');
        this.timerWarning = document.getElementById('timerWarning');
        this.progressFill = document.getElementById('progressFill');
        this.questionCounter = document.getElementById('questionCounter');
        this.questionNumber = document.getElementById('questionNumber');
        this.questionText = document.getElementById('questionText');
        this.optionsContainer = document.getElementById('optionsContainer');
        this.prevButton = document.getElementById('prevButton');
        this.nextButton = document.getElementById('nextButton');

        // Results screen elements
        this.finalScore = document.getElementById('finalScore');
        this.scorePercentage = document.getElementById('scorePercentage');
        this.correctCount = document.getElementById('correctCount');
        this.incorrectCount = document.getElementById('incorrectCount');
        this.unansweredCount = document.getElementById('unansweredCount');
        this.restartQuizBtn = document.getElementById('restartQuiz');
    }

    bindEvents() {
        this.startQuizBtn.addEventListener('click', () => this.startQuiz());
        this.prevButton.addEventListener('click', () => this.previousQuestion());
        this.nextButton.addEventListener('click', () => this.nextQuestion());
        this.restartQuizBtn.addEventListener('click', () => this.restartQuiz());

        // Enable start button when name is entered
        this.contestantNameInput.addEventListener('input', (e) => {
            this.startQuizBtn.disabled = e.target.value.trim().length === 0;
        });

        // Allow Enter key to start quiz
        this.contestantNameInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' && e.target.value.trim().length > 0) {
                this.startQuiz();
            }
        });
    }

    // Simple hash function to create reproducible randomization
    simpleHash(str) {
        let hash = 0;
        for (let i = 0; i < str.length; i++) {
            const char = str.charCodeAt(i);
            hash = ((hash << 5) - hash) + char;
            hash = hash & hash; // Convert to 32-bit integer
        }
        return Math.abs(hash);
    }

    // Seeded random number generator
    seededRandom(seed) {
        const x = Math.sin(seed) * 10000;
        return x - Math.floor(x);
    }

    // Fisher-Yates shuffle with seed
    shuffleArray(array, seed) {
        const shuffled = [...array];
        let currentSeed = seed;
        
        for (let i = shuffled.length - 1; i > 0; i--) {
            currentSeed = (currentSeed * 1103515245 + 12345) & 0x7fffffff;
            const j = Math.floor(this.seededRandom(currentSeed) * (i + 1));
            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }
        
        return shuffled;
    }

    generateContestantId(name) {
        const timestamp = Date.now();
        const combined = name.toLowerCase().trim() + timestamp.toString();
        const hash = this.simpleHash(combined);
        return `BIO${hash.toString().slice(-6)}`;
    }

    selectRandomQuestions(contestantId) {
        const seed = this.simpleHash(contestantId);
        const shuffledBank = this.shuffleArray(this.questionBank, seed);
        return shuffledBank.slice(0, 40);
    }

    shuffleOptions(question, seed) {
        const questionWithShuffledOptions = { ...question };
        const optionsWithIndex = question.options.map((option, index) => ({
            text: option,
            originalIndex: index
        }));
        
        const shuffledOptions = this.shuffleArray(optionsWithIndex, seed);
        
        questionWithShuffledOptions.options = shuffledOptions.map(item => item.text);
        questionWithShuffledOptions.correct = shuffledOptions.findIndex(
            item => item.originalIndex === question.correct
        );
        
        return questionWithShuffledOptions;
    }

    startQuiz() {
        const name = this.contestantNameInput.value.trim();
        if (!name) return;

        // Generate contestant info
        const contestantId = this.generateContestantId(name);
        this.contestant = { name, id: contestantId };

        // Select and prepare questions
        const selectedQuestions = this.selectRandomQuestions(contestantId);
        this.currentQuestions = selectedQuestions.map((question, index) => {
            const seed = this.simpleHash(contestantId + index.toString());
            return this.shuffleOptions(question, seed);
        });

        // Initialize quiz state
        this.currentQuestionIndex = 0;
        this.answers = {};
        this.timeRemaining = 20 * 60;

        // Update UI
        this.updateContestantInfo();
        this.showScreen('quiz');
        this.displayQuestion();
        this.startTimer();
    }

    updateContestantInfo() {
        const nameElements = document.querySelectorAll('.contestant-name, .contestant-name-result');
        const idElements = document.querySelectorAll('.contestant-id, .contestant-id-result');
        
        nameElements.forEach(el => el.textContent = this.contestant.name);
        idElements.forEach(el => el.textContent = `ID: ${this.contestant.id}`);
    }

    showScreen(screenName) {
        // Hide all screens
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active');
        });

        // Show target screen
        const targetScreen = {
            'welcome': this.welcomeScreen,
            'quiz': this.quizScreen,
            'results': this.resultsScreen
        }[screenName];

        if (targetScreen) {
            targetScreen.classList.add('active');
        }
    }

    displayQuestion() {
        const question = this.currentQuestions[this.currentQuestionIndex];
        
        // Update question display
        this.questionNumber.textContent = this.currentQuestionIndex + 1;
        this.questionText.textContent = question.question;
        this.questionCounter.textContent = `Question ${this.currentQuestionIndex + 1} of 40`;

        // Update progress
        const progress = ((this.currentQuestionIndex + 1) / 40) * 100;
        this.progressFill.style.width = `${progress}%`;

        // Display options
        this.optionsContainer.innerHTML = '';
        question.options.forEach((option, index) => {
            const button = document.createElement('button');
            button.className = 'option';
            button.textContent = option;
            button.addEventListener('click', () => this.selectOption(index));
            
            // Check if this option was previously selected
            if (this.answers[this.currentQuestionIndex] === index) {
                button.classList.add('selected');
            }
            
            this.optionsContainer.appendChild(button);
        });

        // Update navigation buttons
        this.prevButton.disabled = this.currentQuestionIndex === 0;
        this.nextButton.textContent = this.currentQuestionIndex === 39 ? 'Finish Quiz' : 'Next →';
    }

    selectOption(optionIndex) {
        // Remove previous selection
        document.querySelectorAll('.option').forEach(btn => {
            btn.classList.remove('selected');
        });

        // Add selection to clicked option
        event.target.classList.add('selected');

        // Save answer
        this.answers[this.currentQuestionIndex] = optionIndex;
    }

    previousQuestion() {
        if (this.currentQuestionIndex > 0) {
            this.currentQuestionIndex--;
            this.displayQuestion();
        }
    }

    nextQuestion() {
        if (this.currentQuestionIndex < 39) {
            this.currentQuestionIndex++;
            this.displayQuestion();
        } else {
            this.finishQuiz();
        }
    }

    startTimer() {
        this.updateTimerDisplay();
        
        this.timer = setInterval(() => {
            this.timeRemaining--;
            this.updateTimerDisplay();

            // Show warning at 5 minutes
            if (this.timeRemaining === 5 * 60) {
                this.timerWarning.classList.remove('hidden');
            }

            // Auto-submit when time expires
            if (this.timeRemaining <= 0) {
                this.finishQuiz();
            }
        }, 1000);
    }

    updateTimerDisplay() {
        const minutes = Math.floor(this.timeRemaining / 60);
        const seconds = this.timeRemaining % 60;
        this.timerDisplay.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;

        // Update timer styling based on remaining time
        this.timerDisplay.classList.remove('warning', 'danger');
        if (this.timeRemaining <= 60) {
            this.timerDisplay.classList.add('danger');
        } else if (this.timeRemaining <= 5 * 60) {
            this.timerDisplay.classList.add('warning');
        }
    }

    finishQuiz() {
        // Stop timer
        if (this.timer) {
            clearInterval(this.timer);
            this.timer = null;
        }

        // Calculate results
        const results = this.calculateResults();
        this.displayResults(results);
        this.showScreen('results');
    }

    calculateResults() {
        let correct = 0;
        let incorrect = 0;
        let unanswered = 0;

        for (let i = 0; i < 40; i++) {
            if (this.answers.hasOwnProperty(i)) {
                if (this.answers[i] === this.currentQuestions[i].correct) {
                    correct++;
                } else {
                    incorrect++;
                }
            } else {
                unanswered++;
            }
        }

        const percentage = Math.round((correct / 40) * 100);

        return { correct, incorrect, unanswered, percentage };
    }

    displayResults(results) {
        this.finalScore.textContent = `${results.correct}/40`;
        this.scorePercentage.textContent = `${results.percentage}%`;
        this.correctCount.textContent = results.correct;
        this.incorrectCount.textContent = results.incorrect;
        this.unansweredCount.textContent = results.unanswered;
    }

    restartQuiz() {
        // Reset state
        this.currentQuestions = [];
        this.currentQuestionIndex = 0;
        this.answers = {};
        this.timeRemaining = 20 * 60;
        this.contestant = null;

        // Clear timer
        if (this.timer) {
            clearInterval(this.timer);
            this.timer = null;
        }

        // Hide warnings
        this.timerWarning.classList.add('hidden');

        // Reset form
        this.contestantNameInput.value = '';
        this.startQuizBtn.disabled = true;

        // Show welcome screen
        this.showScreen('welcome');
    }
}

// Initialize the quiz when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new BiologyQuiz();
});