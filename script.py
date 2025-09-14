import random
import json

# Extract all questions from the PDF content provided
questions_data = [
    {
        "id": 1,
        "question": "The nose of the redesigned Shinkanzen bullet train is inspired by",
        "options": ["Kingfisher beak", "Crane peak", "Owl Peak", "Herons peak"],
        "correct": 0
    },
    {
        "id": 2,
        "question": "Passive cooling in sky scrapers is inspired by",
        "options": ["Termite Mounds", "Earthwork Mounds", "Ant Mounts", "Spiro Mounds"],
        "correct": 0
    },
    {
        "id": 3,
        "question": "Belt movement of military tanks was inspired by",
        "options": ["Caterpillar Movement", "Termite Movement", "Ant Movement", "Butterfly Movement"],
        "correct": 0
    },
    {
        "id": 4,
        "question": "Retinal prosthetic developed by scientists is approved by",
        "options": ["USFDA", "USEPA", "CPCB", "SPCB"],
        "correct": 0
    },
    {
        "id": 5,
        "question": "The gene from ____________ was used to develop genetically modified corn",
        "options": ["Bacillus thuringiensis", "Bacillus cereus", "Bacillus subtilis", "Bacillus Anthrasis"],
        "correct": 0
    },
    {
        "id": 6,
        "question": "Protein produced by Bacillus thuringiensis which has insecticide property is",
        "options": ["Cry Protein", "Res Protein", "Try Protein", "Taf Protein"],
        "correct": 0
    },
    {
        "id": 7,
        "question": "Biofertilizers have the potential to",
        "options": ["Replace chemical nitrogen and phosphorus", "Reduce crop yield", "Destimulate plant growth", "Reduce soil fertility"],
        "correct": 0
    },
    {
        "id": 8,
        "question": "In the case of self healing concrete the microstucture analysis can be done by",
        "options": ["SEM", "XRD", "FTIR", "XPS"],
        "correct": 0
    },
    {
        "id": 9,
        "question": "_______is a pollution control technique using a bioreactor containing living material to capture and biologically degrade pollutants.",
        "options": ["Biofiltration", "Bioaugmentation", "Bioleaching", "Biomimetics"],
        "correct": 0
    },
    {
        "id": 10,
        "question": "A nanoparticle is a small particle that ranges between ____________",
        "options": ["1 to 100 nm", "1 to 100 mm", "1-1000 nm", "1- 10 µm"],
        "correct": 0
    },
    {
        "id": 11,
        "question": "The tensile strength of carbon nanotubes is approximately ___________ times greater than that of steel of the same diameter.",
        "options": ["100", "10", "25", "50"],
        "correct": 0
    },
    {
        "id": 12,
        "question": "Who first used the term nanotechnology and when",
        "options": ["Nario Taniguchi, 1974", "Richard Feyman, 1959", "Erix Dexler, 1986", "Alexander Flemming, 1940"],
        "correct": 0
    },
    {
        "id": 13,
        "question": "The width of carbon nanotube _____________ ",
        "options": ["0.5-2.5nm", "0.1-0.5nm", "2.5-4.5nm", "4.5-6.5 nm"],
        "correct": 0
    },
    {
        "id": 14,
        "question": "If 10 hydrogen atoms are laid side by side the length of this chain would be",
        "options": ["7 nm", "10nm", "2nm", "20nm"],
        "correct": 0
    },
    {
        "id": 15,
        "question": "Human hair is ________ nm in size",
        "options": ["50000- 100000", "500- 1000", "500000- 1000000", "50-100"],
        "correct": 0
    },
    {
        "id": 16,
        "question": "The prefix nano comes from ______ word nanaos which means dwarf",
        "options": ["Greek", "French", "Spanish", "Latin"],
        "correct": 0
    },
    {
        "id": 17,
        "question": "Why is there a need to switch to organic farming?",
        "options": ["Increasing environmental pollution", "Increasing poverty", "Increasing road accidents", "Increasing population"],
        "correct": 0
    },
    {
        "id": 18,
        "question": "Early detection of cancer can be achieved by",
        "options": ["AI", "CCD", "BBD", "MRIS"],
        "correct": 0
    },
    {
        "id": 19,
        "question": "Prokaryotic cell size ranges from ____________ in diameter",
        "options": ["0.1 to 5.0 μm", "0.1 to 50 μm", "10 to 50 μm", "2 to 10μm"],
        "correct": 0
    },
    {
        "id": 20,
        "question": "_____________do not have a true nucleus and membrane-bound organelles",
        "options": ["Prokaryotic cells", "Eukaryotic cells", "Plant cells", "Animal cells"],
        "correct": 0
    },
    {
        "id": 21,
        "question": "Mitochondria, Golgi bodies, chloroplast, and lysosomes are absent in",
        "options": ["Prokaryotic cells", "Eukaryotic cells", "Plant cells", "Animal cells"],
        "correct": 0
    },
    {
        "id": 22,
        "question": "____________ protein is the important constituents of eukaryotic chromosomes",
        "options": ["Histone", "Heme", "Cistone", "Diastone"],
        "correct": 0
    },
    {
        "id": 23,
        "question": "The asexually mode of division in prokaryotes is by",
        "options": ["Binary fission", "Conjugation", "Ligation", "Mitosis"],
        "correct": 0
    },
    {
        "id": 24,
        "question": "The sexual mode of reproduction in prokaryotes is by",
        "options": ["Conjugation", "Binary fission", "Ligation", "Mitosis"],
        "correct": 0
    },
    {
        "id": 25,
        "question": "The outer protective covering found in the bacterial cells which helps in attachment is _______________",
        "options": ["Capsule", "Cell wall", "Cell membrane", "Cytoplasm"],
        "correct": 0
    },
    {
        "id": 26,
        "question": "__________ are involved in protein synthesis",
        "options": ["Ribosomes", "Lysosomes", "Mitochondria", "Vacuoles"],
        "correct": 0
    },
    {
        "id": 27,
        "question": "______ are hair-like outgrowths that attach to the surface of other bacterial cells.",
        "options": ["Pili", "Capsule", "Flagella", "Cilia"],
        "correct": 0
    },
    {
        "id": 28,
        "question": "__________ can be used to observe virus",
        "options": ["Electron Microscope", "Light Microscope", "Naked eye", "Fluorescent microscope"],
        "correct": 0
    },
    {
        "id": 29,
        "question": "__________ possess extrachromosomal DNA known as plasmids",
        "options": ["Bacteria", "Fungi", "Yeast", "Plant cell"],
        "correct": 0
    },
    {
        "id": 30,
        "question": "Cell wall of bacterial cell is composed of",
        "options": ["Peptidoglycan", "Protein", "Cellulose", "Chitin"],
        "correct": 0
    },
    {
        "id": 31,
        "question": "Chitin is the structural component present in ________ cell wall",
        "options": ["Fungal", "Bacterial", "Cynobacterial", "Virus"],
        "correct": 0
    },
    {
        "id": 32,
        "question": "Gram Positive bacteria have thick layer of ___________",
        "options": ["Peptidoglycan", "Chitin", "Mannose", "Teichoic Acid"],
        "correct": 0
    },
    {
        "id": 33,
        "question": "Gram negative organisms are very _____________ to antibiotics",
        "options": ["Resistant", "Susceptible", "Receptive", "Vulnerable"],
        "correct": 0
    },
    {
        "id": 34,
        "question": "_________ content is very low in gram positive bacteria",
        "options": ["Lipid", "Carbohydrate", "Protein", "Fat"],
        "correct": 0
    },
    {
        "id": 35,
        "question": "Cell wall thickness of gram positive organism is",
        "options": ["20- 80 nm", "2- 8 nm", "200- 800 nm", "150- 300nm"],
        "correct": 0
    },
    {
        "id": 36,
        "question": "When gram positive bacteria is stained by gram staining technique and visualized under the microscope it looks _____________",
        "options": ["Purple", "Pink", "Red", "Brown"],
        "correct": 0
    },
    {
        "id": 37,
        "question": "__________ needs to enter a living thing to perform its only function, which is to replicate",
        "options": ["Virus", "Bacteria", "Fungi", "Yeast"],
        "correct": 0
    },
    {
        "id": 38,
        "question": "___________ hijacks a person's cellular machinery to produce clones of itself",
        "options": ["Virus", "Bacteria", "Fungi", "Yeast"],
        "correct": 0
    },
    {
        "id": 39,
        "question": "Which of the following is not a typical shape of virus",
        "options": ["Trapezoid", "Polyhedral", "Spherical", "Helical"],
        "correct": 0
    },
    {
        "id": 40,
        "question": "________is commonly known as black bread mold",
        "options": ["Rhizopus stolonifer", "Rhizopus mucoraceae", "Aspergillus niger", "Candida albicans"],
        "correct": 0
    },
    {
        "id": 41,
        "question": "Which of the following is not a edible mushroom",
        "options": ["Amanita Mushrooms", "Oyster Mushrooms", "Morel Mushrooms", "Portobello Mushrooms"],
        "correct": 0
    },
    {
        "id": 42,
        "question": "The Greek word \"Eu\" means",
        "options": ["well", "large", "round", "embryo"],
        "correct": 0
    },
    {
        "id": 43,
        "question": "Which of the following is a eukaryotic cell?",
        "options": ["protozoan", "virus", "bacteria", "None of these"],
        "correct": 0
    },
    {
        "id": 44,
        "question": "Which of the following is not a eukaryotic cell?",
        "options": ["bacteria", "protozoan", "fungi", "animal"],
        "correct": 0
    },
    {
        "id": 45,
        "question": "Which of the following is not a characteristic of eukaryotic cell?",
        "options": ["circular DNA", "membrane enclosed nucleus", "membrane bound organelles", "cytoskeleton"],
        "correct": 0
    },
    {
        "id": 46,
        "question": "The cell wall is present in",
        "options": ["only plant cells", "only animal cells", "plant and animal cells", "protozoans"],
        "correct": 0
    },
    {
        "id": 47,
        "question": "The following is not a function of the cell wall",
        "options": ["helps in water transport", "provides shape to cell", "cell to cell interaction", "protection against injury"],
        "correct": 0
    },
    {
        "id": 48,
        "question": "Cell membrane is also called as",
        "options": ["Plasma membrane", "Plasmalemma", "Cell wall", "nuclear membrane"],
        "correct": 0
    },
    {
        "id": 49,
        "question": "Cell membrane is made up of",
        "options": ["phospholipid bilayer", "phospholipid trilayer", "glycolipid layer", "phospholipid layer"],
        "correct": 0
    },
    {
        "id": 50,
        "question": "___________ positions the organelles in a cell",
        "options": ["Cytoskeleton", "Cytoplasm", "Cell membrane", "Cell wall"],
        "correct": 0
    }
]

# Add more questions continuing from the PDF...
more_questions = [
    {
        "id": 51,
        "question": "___________ is the center of nucleus",
        "options": ["Nucleolus", "Nucleoplasm", "Nuclear Membrane", "Chromatin"],
        "correct": 0
    },
    {
        "id": 52,
        "question": "The function of ribosomes is _____",
        "options": ["protein synthesis", "chromatin synthesis", "endoplasmic reticulum synthesis", "enzyme synthesis"],
        "correct": 0
    },
    {
        "id": 53,
        "question": "Ribosome is attached to _____",
        "options": ["Endoplasmic reticulum", "golgi complex", "mitochondria", "lysozome"],
        "correct": 0
    },
    {
        "id": 54,
        "question": "The consistency of cytoplasm is _______",
        "options": ["semisolid", "solid", "liquid", "gaseous"],
        "correct": 0
    },
    {
        "id": 55,
        "question": "Which of the following is not a function of cytoskeleton?",
        "options": ["Transport of ions", "cell shape", "cell movement", "positions organelles"],
        "correct": 0
    },
    {
        "id": 56,
        "question": "In eukaryotic cells DNA is ________",
        "options": ["linear", "circular", "irregular", "flat"],
        "correct": 0
    },
    {
        "id": 57,
        "question": "The function of the nucleolus is to produce",
        "options": ["ribosomes", "proteins", "enzymes", "energy"],
        "correct": 0
    },
    {
        "id": 58,
        "question": "Ribosome in found attached to __________ and ________",
        "options": ["nucleus, ER", "ER, mitochondria", "nucleus, mitochondria", "nucleolus, mitochondria"],
        "correct": 0
    },
    {
        "id": 59,
        "question": "The synthesis of cholesterol is done by _______",
        "options": ["smooth ER", "Rough ER", "Golgi complex", "centromere"],
        "correct": 0
    },
    {
        "id": 60,
        "question": "The molecule that functions as energy for cells is ________",
        "options": ["Adenosine Tri Phosphate", "Adenosine Di Phosphate", "Adenosine Mono Phosphate", "Adenosine Phosphate"],
        "correct": 0
    },
    {
        "id": 61,
        "question": "The matrix of the mitochondria in animal cells contains DNA and ________",
        "options": ["ribosomes", "vacuoles", "centrioles", "Endoplasmic Reticulum"],
        "correct": 0
    },
    {
        "id": 62,
        "question": "The Golgi complex releases ________ for package and transport of proteins",
        "options": ["vesicles", "ribosomes", "vacuoles", "centrioles"],
        "correct": 0
    },
    {
        "id": 63,
        "question": "____________ are called as suicide bags of the cells",
        "options": ["lysozomes", "centrioles", "vacuoles", "centromeres"],
        "correct": 0
    },
    {
        "id": 64,
        "question": "The cytoskeletal components are synthesized by _________ in the animal cell",
        "options": ["centromere", "ribosomes", "vacuoles", "vesicles"],
        "correct": 0
    },
    {
        "id": 65,
        "question": "The membrane around the vacuole is called as",
        "options": ["tonoplast", "chloroplast", "leucoplast", "centroplast"],
        "correct": 0
    },
    {
        "id": 66,
        "question": "The shape of plant cells is __________",
        "options": ["rectangular", "circular", "irregular", "flat"],
        "correct": 0
    },
    {
        "id": 67,
        "question": "Which of the following is not a biomolecule?",
        "options": ["Calcium sulphate", "Carbohydrates", "Lipids", "Nucliec Acids"],
        "correct": 0
    },
    {
        "id": 68,
        "question": "Lipid is comprised on fatty acids and _____",
        "options": ["Glycerol", "Alcohol", "Hydrocarbon", "Butanol"],
        "correct": 0
    },
    {
        "id": 69,
        "question": "Palmatic acid is designated as ____",
        "options": ["C16", "C14", "C18", "C20"],
        "correct": 0
    },
    {
        "id": 70,
        "question": "Fatty acids with no double bonds are ________",
        "options": ["Saturated", "Unsaturated", "Transaturated", "Cisaturated"],
        "correct": 0
    },
    {
        "id": 71,
        "question": "Which of the following is not a type of lipids?",
        "options": ["Saturated lipids", "Simple lipids", "Complex lipids", "Derived lipids"],
        "correct": 0
    },
    {
        "id": 72,
        "question": "Which is a type of Derived lipids?",
        "options": ["Steroids", "Phospholipids", "Glycolipids", "Waxes"],
        "correct": 0
    },
    {
        "id": 73,
        "question": "Phospholipids contain fatty acids, glycerol and a ___",
        "options": ["phosphate group", "phosphorous atom", "phosphoric acid", "none of these"],
        "correct": 0
    },
    {
        "id": 74,
        "question": "Glycolipids contain fatty acids, glycerol and ______",
        "options": ["carbohydrates", "glucose", "sucrose", "fructose"],
        "correct": 0
    },
    {
        "id": 75,
        "question": "Terpenes are components of essential oils secreted by ______",
        "options": ["plamt cells", "insects", "animal cells", "fungi"],
        "correct": 0
    },
    {
        "id": 76,
        "question": "The component of cell membrane is ________",
        "options": ["phospholipid", "glycolipid", "sphingolipid", "lipoproteins"],
        "correct": 0
    },
    {
        "id": 77,
        "question": "_______ is present in the myelin sheath of nerve fibres",
        "options": ["sphingolipid", "phospholipid", "glycolipid", "lipoproteins"],
        "correct": 0
    },
    {
        "id": 78,
        "question": "The general formula for carbohydrates is ___",
        "options": ["Cn(H2O)n", "Cn+1(H2O)n", "Cn(H2nO)n", "Cn+1(H2nO)n2"],
        "correct": 0
    },
    {
        "id": 79,
        "question": "Which of the following is not a type of complex carbohydrate?",
        "options": ["monosaccharide", "disaccharide", "oligosaccharide", "polysaccharide"],
        "correct": 0
    },
    {
        "id": 80,
        "question": "Based on _________, carbohydrates are classified into aldoses and ketoses",
        "options": ["functional group", "no of carbon atoms", "double bonds", "number of saccharides"],
        "correct": 0
    },
    {
        "id": 81,
        "question": "Ribose is an example for ______",
        "options": ["pentose", "hexose", "triose", "heptose"],
        "correct": 0
    },
    {
        "id": 82,
        "question": "Starch is a _________",
        "options": ["polysaccharide", "oligosaccharide", "monosaccharide", "disaccharide"],
        "correct": 0
    },
    {
        "id": 83,
        "question": "_____ sugar present in legumes etc causes flatulence",
        "options": ["raffinose", "starch", "glycogen", "cellulose"],
        "correct": 0
    },
    {
        "id": 84,
        "question": "There are ____ amino acids divided into ___ groups",
        "options": ["20, 7", "25, 7", "20, 8", "25, 8"],
        "correct": 0
    },
    {
        "id": 85,
        "question": "Amino acids are joined by _______ bonds",
        "options": ["peptide bond", "phosphodiester bond", "hydroxyl bond", "amine bond"],
        "correct": 0
    },
    {
        "id": 86,
        "question": "Which of the following is an acidic amino acid?",
        "options": ["glutamine", "glycine", "alanine", "leucine"],
        "correct": 0
    },
    {
        "id": 87,
        "question": "Pleated sheet and alpha helix are types of ________ structures of proteins",
        "options": ["secondary", "primary", "tertiary", "quaternary"],
        "correct": 0
    },
    {
        "id": 88,
        "question": "In an alpha helix there exists ___ amino acids per turn",
        "options": ["3.6", "4", "3.8", "3"],
        "correct": 0
    },
    {
        "id": 89,
        "question": "Beta pleated sheets are joined on their sides by ________ bonds",
        "options": ["hydrogen", "hydroxyl", "amine", "peptide"],
        "correct": 0
    },
    {
        "id": 90,
        "question": "__________ strengthens bones and skin",
        "options": ["Collagen", "Raffinose", "actin", "myosin"],
        "correct": 0
    }
]

# Combine all questions
all_questions = questions_data + more_questions

# Randomly select 40 questions
selected_questions = random.sample(all_questions, 40)

# Shuffle options for each question and track correct answer
shuffled_questions = []
for i, q in enumerate(selected_questions):
    options = q["options"].copy()
    correct_answer = options[q["correct"]]
    
    # Shuffle the options
    random.shuffle(options)
    
    # Find new correct index
    new_correct_index = options.index(correct_answer)
    
    shuffled_question = {
        "id": i + 1,
        "question": q["question"],
        "options": options,
        "correct": new_correct_index
    }
    shuffled_questions.append(shuffled_question)

# Create JSON data for the web app
quiz_data = {
    "title": "Biology Quiz Challenge",
    "timeLimit": 20,  # 20 minutes in minutes
    "totalQuestions": 40,
    "questions": shuffled_questions
}

print("Created quiz with 40 randomized questions")
print(f"Sample question: {shuffled_questions[0]['question']}")
print(f"Sample options: {shuffled_questions[0]['options']}")

# Save to JSON for the web app
quiz_json = json.dumps(quiz_data, indent=2)
print("Quiz data prepared for web application")