/* Cltch Textbook: Year 12 Science
   Written for Cltch. Chapters follow VCE Biology, Chemistry and Physics Units 3 and 4 (core content).
   Lessons and questions are original. */
(function () {
  const SH = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const box = (t, c) => `<div style="border:1.5px solid var(--line);border-radius:10px;padding:10px 12px;background:${c || "var(--surface-2)"}">${t}</div>`;
  const grid = (items, cols) => `<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(${cols || 150}px,1fr));gap:8px;margin:6px 0 12px">${items.join("")}</div>`;
  const flow = steps => `<div style="display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin:8px 0 12px">${steps.map((s, i) => `<span style="background:var(--accent-soft);border:1.5px solid var(--accent);border-radius:99px;padding:5px 12px;font-weight:600;font-size:13px">${s}</span>${i < steps.length - 1 ? '<span aria-hidden="true">→</span>' : ""}`).join("")}</div>`;
  const eg = t => `<div class="ex">${t}</div>`;

  const chapters = [];
  const add = c => chapters.push(c);
  /* ===================== BIOLOGY ===================== */
  add({ id: "s12b1", unit: "Biology", code: "VCE Biology Unit 3 · How do cells maintain life?", icon: "🧬", title: "Nucleic acids and protein synthesis",
    learn: ["Structure of DNA and RNA", "Transcription and RNA processing", "Translation and the genetic code", "Protein structure and the protein secretory pathway"],
    html: `<h3>Nucleic acids</h3><table class="tbtable"><tr><th></th><th>DNA</th><th>RNA</th></tr><tr><th>Sugar</th><td>deoxyribose</td><td>ribose</td></tr><tr><th>Bases</th><td>A, T, C, G</td><td>A, U, C, G</td></tr><tr><th>Strands</th><td>double, antiparallel</td><td>single</td></tr></table>
      <h3>Gene expression</h3>${flow(["DNA", "Transcription (nucleus)", "pre-mRNA", "Splicing", "mRNA", "Translation (ribosome)", "Polypeptide"])}
      <p>RNA polymerase transcribes the template strand. Introns are removed and exons joined; a 5′ cap and poly-A tail are added. At the ribosome, tRNA anticodons pair with mRNA codons. AUG is the start codon.</p>
      <h3>Proteins</h3><p>Primary (amino acid sequence) → secondary (α-helices, β-pleated sheets) → tertiary (3D folding) → quaternary (several polypeptides).</p>
      <h3>Protein secretory pathway</h3>${flow(["Rough ER", "Transport vesicle", "Golgi apparatus", "Secretory vesicle", "Exocytosis"])}
      <div class="tip">💡 The genetic code is 'degenerate': several codons can code for the same amino acid.</div>`,
    bank: [
      ["Which base is found in RNA but not DNA?", "Uracil", ["Thymine", "Adenine", "Guanine"], "U replaces T in RNA."],
      ["What enzyme carries out transcription?", "RNA polymerase", ["DNA ligase", "Helicase only", "Restriction enzyme"], "It builds RNA from a DNA template."],
      ["What happens during RNA splicing?", "Introns are removed and exons joined", ["Exons are removed and introns joined", "Thymine is swapped for uracil", "The RNA is copied into DNA"], "Mature mRNA keeps exons."],
      ["Where does translation take place?", "At ribosomes", ["In the nucleus", "In the Golgi apparatus", "In lysosomes"], "Ribosomes read mRNA."],
      ["What pairs with an mRNA codon during translation?", "A tRNA anticodon", ["A DNA promoter", "An intron sequence", "A poly-A tail"], "tRNA brings amino acids."],
      ["What is the start codon?", "AUG", ["UAA", "TAG", "UGA"], "It codes for methionine."],
      ["What does 'degenerate' mean for the genetic code?", "Several codons code for one amino acid", ["Codons are randomly assigned", "Every codon is a stop signal", "The code changes between species"], "Redundancy reduces mutation effects."],
      ["Which level of protein structure is the amino acid sequence?", "Primary", ["Secondary", "Tertiary", "Quaternary"], "The order of amino acids."],
      ["Which organelle modifies and packages proteins for export?", "Golgi apparatus", ["Mitochondrion", "Nucleolus", "Chloroplast"], "Part of the secretory pathway."],
      ["What describes the two strands of DNA running in opposite directions?", "Antiparallel", ["Complementary only", "Parallel", "Semi-conservative"], "5′→3′ and 3′→5′."]
    ] });

  add({ id: "s12b2", unit: "Biology", code: "VCE Biology Unit 3 · How do cells maintain life?", icon: "🎚️", title: "Gene regulation and the trp operon",
    learn: ["Structural and regulatory genes", "Operons in prokaryotes", "Repression of the trp operon", "Attenuation"],
    html: `<h3>Two kinds of genes</h3><table class="tbtable"><tr><th>Structural genes</th><td>code for proteins with a job in the cell (enzymes, structural proteins)</td></tr><tr><th>Regulatory genes</th><td>code for proteins that switch other genes on or off</td></tr></table>
      <h3>The trp operon (E. coli)</h3><p>A cluster of structural genes for making the amino acid tryptophan, controlled by one promoter and an operator.</p>
      ${flow(["Low tryptophan", "Repressor inactive", "RNA polymerase transcribes", "Tryptophan made"])}${flow(["High tryptophan", "Tryptophan binds repressor", "Repressor blocks operator", "Transcription stops"])}
      <h3>Attenuation</h3><p>A second control: when tryptophan is plentiful, the ribosome moves quickly through the leader sequence, causing a terminator hairpin to form so transcription stops early.</p>
      <div class="tip">💡 Regulation saves energy: the cell only makes tryptophan when it needs to.</div>`,
    bank: [
      ["What do regulatory genes code for?", "Proteins that control other genes", ["Proteins that build cell walls", "Ribosomal RNA only", "The amino acid tryptophan"], "They switch genes on or off."],
      ["What is an operon?", "A cluster of genes sharing one promoter", ["A single gene with many introns", "A type of ribosome", "A protein that binds DNA"], "Common in prokaryotes."],
      ["When tryptophan levels are high, the trp repressor…", "Binds the operator and blocks transcription", ["Becomes inactive and leaves the DNA", "Speeds up RNA polymerase", "Is broken down by the cell"], "Tryptophan acts as a co-repressor."],
      ["What is the role of the operator?", "It's where the repressor binds", ["It codes for tryptophan synthase", "It's where translation starts", "It's the end of the gene"], "A DNA switch."],
      ["What is attenuation?", "Early stopping of transcription", ["Speeding up translation", "Removing introns from RNA", "Copying DNA before division"], "A hairpin terminates transcription."],
      ["Why regulate the trp operon?", "To avoid wasting energy making excess tryptophan", ["To make the bacterium divide much faster", "To stop all protein production in the cell", "To repair any damaged DNA in the genome"], "Efficiency."],
      ["In which organism is the trp operon studied?", "Escherichia coli", ["Homo sapiens", "Saccharomyces yeast", "Drosophila flies"], "A model bacterium."],
      ["Which binds to the promoter to start transcription?", "RNA polymerase", ["The repressor protein", "Tryptophan", "tRNA"], "The promoter is RNA polymerase's landing site."],
      ["What kind of gene codes for the enzymes that make tryptophan?", "Structural genes", ["Regulatory genes", "Promoter genes", "Operator genes"], "They code for functional proteins."],
      ["In attenuation, what forms when tryptophan is abundant?", "A terminator hairpin in the leader RNA", ["A longer poly-A tail on the mRNA", "An extra start codon in the leader", "A double-stranded DNA loop at the operator"], "This stops transcription early."]
    ] });

  add({ id: "s12b3", unit: "Biology", code: "VCE Biology Unit 3 · How do cells maintain life?", icon: "✂️", title: "DNA manipulation techniques",
    learn: ["Restriction enzymes and ligases", "Polymerase chain reaction (PCR)", "Gel electrophoresis", "CRISPR-Cas9 and recombinant plasmids"],
    html: `<h3>Molecular tools</h3><table class="tbtable"><tr><th>Restriction endonucleases</th><td>cut DNA at specific sequences, leaving sticky or blunt ends</td></tr><tr><th>DNA ligase</th><td>joins DNA fragments</td></tr><tr><th>Polymerase</th><td>builds new DNA strands</td></tr></table>
      <h3>PCR</h3>${flow(["Denaturation ~95 °C", "Annealing ~55 °C", "Extension ~72 °C", "Repeat"])}<p>Primers mark the target; Taq polymerase (heat-stable) extends them. Each cycle doubles the DNA.</p>
      <h3>Gel electrophoresis</h3><p>DNA is negatively charged, so it moves towards the positive electrode. Smaller fragments travel further. A ladder of known sizes is used for comparison.</p>
      <h3>CRISPR-Cas9</h3><p>A guide RNA leads Cas9 to a matching DNA sequence next to a PAM site, where it cuts both strands. Cells repair the cut, allowing genes to be knocked out or edited.</p>
      <h3>Recombinant plasmids</h3><p>Cut a plasmid and the gene with the same restriction enzyme, join with ligase, and transform bacteria. Antibiotic resistance genes help select successful cells.</p>
      <div class="tip">💡 A GMO has altered DNA; a transgenic organism has DNA from another species.</div>`,
    bank: [
      ["What do restriction enzymes do?", "Cut DNA at specific sequences", ["Join DNA fragments together", "Copy DNA into RNA", "Unwind the DNA helix"], "They're molecular scissors."],
      ["What is the role of DNA ligase?", "Joining DNA fragments", ["Cutting DNA at sites", "Separating DNA strands", "Adding primers to DNA"], "It seals the sugar-phosphate backbone."],
      ["What happens at about 95 °C in PCR?", "The DNA strands separate", ["Primers bind to the DNA", "New strands are extended", "DNA is cut into pieces"], "Denaturation."],
      ["Why is Taq polymerase used in PCR?", "It is stable at high temperatures", ["It cuts DNA very precisely", "It is found in human cells", "It works best at 4 °C"], "From a hot-spring bacterium."],
      ["In gel electrophoresis, DNA moves towards the…", "Positive electrode", ["Negative electrode", "Top of the gel", "Loading wells"], "DNA's phosphate groups are negative."],
      ["Which DNA fragments travel furthest in a gel?", "The smallest fragments", ["The largest fragments", "The most G–C rich ones", "The ones loaded first"], "Small pieces move easily through the gel."],
      ["What guides Cas9 to the correct DNA sequence?", "A guide RNA", ["A restriction site", "A tRNA molecule", "A DNA ladder"], "The gRNA matches the target."],
      ["Why include an antibiotic resistance gene in a plasmid?", "To select cells that took up the plasmid", ["To make the bacteria grow faster", "To cut the plasmid open", "To stop the gene being expressed"], "Only transformed cells survive."],
      ["How many DNA copies come from 1 molecule after 3 PCR cycles?", "8", ["6", "3", "9"], "2³ = 8."],
      ["What is a transgenic organism?", "One containing DNA from another species", ["Any organism with a new mutation", "A genetic clone of its single parent", "An organism that has lost its plasmids"], "e.g. Bt cotton."]
    ] });

  add({ id: "s12b4", unit: "Biology", code: "VCE Biology Unit 3 · How do cells maintain life?", icon: "🍃", title: "Enzymes, photosynthesis and cellular respiration",
    learn: ["How enzymes and coenzymes work", "Factors affecting enzyme activity", "The stages of photosynthesis", "Aerobic and anaerobic respiration"],
    html: `<h3>Enzymes</h3><p>Enzymes lower activation energy. The substrate binds the active site (induced fit model). Coenzymes like ATP, NADH and NADPH carry energy, electrons or hydrogen.</p><table class="tbtable"><tr><th>Temperature</th><td>activity rises to an optimum, then the enzyme denatures</td></tr><tr><th>pH</th><td>each enzyme has an optimum pH</td></tr><tr><th>Competitive inhibitor</th><td>blocks the active site</td></tr><tr><th>Non-competitive inhibitor</th><td>binds elsewhere and changes the active site's shape</td></tr></table>
      <h3>Photosynthesis (chloroplast)</h3><table class="tbtable"><tr><th>Light-dependent (thylakoids)</th><td>water split → O₂; ATP and NADPH made</td></tr><tr><th>Light-independent / Calvin cycle (stroma)</th><td>CO₂ fixed by Rubisco → glucose, using ATP and NADPH</td></tr></table><p>C4 and CAM plants reduce photorespiration in hot, dry conditions.</p>
      <h3>Cellular respiration</h3><table class="tbtable"><tr><th>Glycolysis (cytosol)</th><td>glucose → 2 pyruvate, net 2 ATP</td></tr><tr><th>Krebs cycle (matrix)</th><td>CO₂ released; NADH, FADH₂ made</td></tr><tr><th>Electron transport chain (inner membrane)</th><td>most ATP made; O₂ is the final electron acceptor → water</td></tr></table>
      <p>Anaerobic: animals make lactate; yeast makes ethanol and CO₂ (used in biofuels).</p>
      <div class="tip">💡 Photosynthesis and respiration are near-opposites: one stores energy in glucose, the other releases it.</div>`,
    bank: [
      ["What do enzymes do to activation energy?", "Lower it", ["Raise it", "Remove it entirely", "Have no effect on it"], "That speeds up reactions."],
      ["What happens to an enzyme well above its optimum temperature?", "It denatures", ["It works faster forever", "It becomes a substrate", "It turns into ATP"], "Its shape is permanently changed."],
      ["How does a competitive inhibitor work?", "It blocks the active site", ["It binds elsewhere on the enzyme", "It raises the temperature", "It adds extra substrate"], "It competes with the substrate."],
      ["Where do the light-dependent reactions occur?", "Thylakoid membranes", ["Stroma", "Mitochondrial matrix", "Cytosol"], "Where chlorophyll is."],
      ["Which enzyme fixes CO₂ in the Calvin cycle?", "Rubisco", ["ATP synthase", "Amylase", "Cas9"], "The most abundant enzyme on Earth."],
      ["What is the source of O₂ released in photosynthesis?", "Splitting water", ["Breaking down CO₂", "Breaking down glucose", "The Calvin cycle"], "Photolysis of water."],
      ["Where does glycolysis occur?", "Cytosol", ["Mitochondrial matrix", "Inner mitochondrial membrane", "Chloroplast stroma"], "It doesn't need mitochondria."],
      ["What is the final electron acceptor in aerobic respiration?", "Oxygen", ["Glucose", "Carbon dioxide", "Pyruvate"], "It forms water."],
      ["Which stage of respiration makes the most ATP?", "The electron transport chain", ["Glycolysis in the cytosol", "The Krebs cycle in the matrix", "Fermentation without oxygen"], "Driven by ATP synthase."],
      ["What does yeast produce in anaerobic respiration?", "Ethanol and carbon dioxide", ["Lactate only", "Oxygen and water", "Glucose and oxygen"], "Used in bread, brewing and biofuels."]
    ] });

  add({ id: "s12b5", unit: "Biology", code: "VCE Biology Unit 4 · How does life change and respond to challenges?", icon: "🛡️", title: "The immune system and vaccination",
    learn: ["Innate immune defences", "Antigen presentation and MHC markers", "Humoral and cell-mediated immunity", "Vaccination, herd immunity and monoclonal antibodies"],
    html: `<h3>Lines of defence</h3><table class="tbtable"><tr><th>First line</th><td>physical, chemical and microbiological barriers (skin, mucus, stomach acid)</td></tr><tr><th>Second line (innate)</th><td>inflammation, fever, phagocytes, complement, NK cells, interferons</td></tr><tr><th>Third line (adaptive)</th><td>specific B and T lymphocytes with memory</td></tr></table>
      <h3>Self and non-self</h3><p>MHC class I markers are on all nucleated cells; MHC class II are on antigen-presenting cells like dendritic cells and macrophages.</p>
      <h3>Adaptive immunity</h3>${flow(["Dendritic cell presents antigen", "Helper T cell activated", "Clonal selection and expansion"])}
      <table class="tbtable"><tr><th>Humoral</th><td>B cells become plasma cells that secrete antibodies (for pathogens in fluids)</td></tr><tr><th>Cell-mediated</th><td>cytotoxic T cells destroy infected or cancerous cells</td></tr></table>
      <h3>Immunity types</h3><table class="tbtable"><tr><th>Active</th><td>own memory cells (infection or vaccine)</td></tr><tr><th>Passive</th><td>borrowed antibodies (breast milk, antivenom), short-lived</td></tr></table><p>Herd immunity protects those who can't be vaccinated. Monoclonal antibodies are identical antibodies made to target one antigen, used in some cancer treatments.</p>
      <div class="tip">💡 Memory cells are why a second infection is faster and stronger: the secondary response.</div>`,
    bank: [
      ["Which is part of the first line of defence?", "Intact skin", ["Phagocytes", "Antibodies", "Cytotoxic T cells"], "A physical barrier."],
      ["Which cells secrete antibodies?", "Plasma cells", ["Helper T cells", "Red blood cells", "Mast cells"], "Activated B cells become plasma cells."],
      ["What do cytotoxic T cells do?", "Destroy infected body cells", ["Make antibodies", "Present antigens to B cells", "Produce histamine"], "Cell-mediated immunity."],
      ["Where are MHC class II markers found?", "On antigen-presenting cells", ["On all red blood cells", "On every nucleated cell only", "On bacteria"], "e.g. dendritic cells, macrophages, B cells."],
      ["What is clonal selection?", "Activating lymphocytes that match an antigen", ["Copying a whole organism from one cell", "Selecting which vaccines a country uses", "Removing faulty enzymes from the blood"], "The matching clone multiplies."],
      ["Why is the secondary immune response faster?", "Memory cells already exist", ["The pathogen is weaker", "Fever is always higher", "Antibodies never break down"], "Memory B and T cells respond quickly."],
      ["Receiving antivenom is an example of…", "Artificial passive immunity", ["Natural active immunity", "Artificial active immunity", "Innate immunity"], "Antibodies are given, not made."],
      ["What is herd immunity?", "Protection when most of a population is immune", ["Immunity found only in herds of farm animals", "Immunity passed from a mother to her baby", "A type of innate immune cell in the blood"], "It limits spread to vulnerable people."],
      ["Which immune response causes redness and swelling?", "Inflammation", ["Antibody production", "Clonal expansion", "Vaccination"], "Histamine increases blood flow."],
      ["What are monoclonal antibodies?", "Identical antibodies targeting one antigen", ["Antibodies made by viruses inside cells", "A mixture of every antibody in the blood", "Proteins that block all MHC I markers"], "Used in diagnosis and therapy."]
    ] });

  add({ id: "s12b6", unit: "Biology", code: "VCE Biology Unit 4 · How does life change and respond to challenges?", icon: "🦕", title: "Evolution and speciation",
    learn: ["Causes of changing allele frequencies", "Natural selection and resistance", "Speciation", "Evidence for evolution and phylogenetic trees"],
    html: `<h3>Changing allele frequencies</h3><table class="tbtable"><tr><th>Mutation</th><td>the source of new alleles</td></tr><tr><th>Gene flow</th><td>alleles move between populations</td></tr><tr><th>Genetic drift</th><td>random changes, strongest in small populations (bottleneck and founder effects)</td></tr><tr><th>Natural selection</th><td>alleles that improve survival and reproduction become more common</td></tr></table>
      <h3>Antibiotic resistance</h3>${flow(["Variation exists", "Antibiotic kills susceptible bacteria", "Resistant ones survive", "They reproduce", "Population becomes resistant"])}
      <h3>Allopatric speciation</h3>${flow(["Geographic barrier", "No gene flow", "Different selection pressures + drift", "Reproductive isolation"])}
      <h3>Evidence</h3><p>Fossils (relative and absolute dating), homologous structures (common ancestry), molecular homology (DNA and amino acid sequences). Fewer differences mean a more recent common ancestor.</p>
      <div class="tip">💡 Individuals don't evolve; populations do. Bacteria don't 'try' to become resistant.</div>`,
    bank: [
      ["What is the original source of new alleles?", "Mutation", ["Natural selection", "Genetic drift", "Gene flow"], "Other forces act on existing variation."],
      ["What is genetic drift?", "Random change in allele frequencies", ["Movement of alleles between groups", "Selection by farmers", "Mutation caused by radiation"], "Chance events matter most in small populations."],
      ["A small group colonises an island and its alleles differ from the mainland. This is…", "The founder effect", ["The bottleneck effect", "Gene flow", "Selective breeding"], "A new population from a few founders."],
      ["Why do bacterial populations become antibiotic resistant?", "Resistant bacteria survive and reproduce", ["Bacteria choose to change their DNA", "Antibiotics create new bacteria", "All bacteria learn resistance"], "Selection acts on existing variation."],
      ["What starts allopatric speciation?", "A geographic barrier", ["A random mutation", "Interbreeding populations", "A change in diet"], "It stops gene flow."],
      ["What defines separate species?", "Reproductive isolation", ["Different colours", "Living in different places", "Different body sizes"], "They can't produce fertile offspring together."],
      ["What are homologous structures?", "Similar structures from a common ancestor", ["Structures with the same function only", "Organs that have no use at all", "Structures found only in fossils"], "e.g. the pentadactyl limb."],
      ["Two species differ by 3 amino acids in a protein; another pair differs by 20. The first pair…", "Shares a more recent common ancestor", ["Shares a more distant common ancestor", "Must be the same species", "Cannot be related at all"], "Fewer differences, closer relationship."],
      ["Which population effect follows a sudden population crash?", "The bottleneck effect", ["The founder effect", "Gene flow", "Hybrid vigour"], "Few survivors limit diversity."],
      ["Who or what evolves?", "Populations over generations", ["Individuals during their life", "Single cells every day", "Only species in water"], "Allele frequencies change in populations."]
    ] });

  /* ===================== CHEMISTRY ===================== */
  add({ id: "s12c1", unit: "Chemistry", code: "VCE Chemistry Unit 3 · How can design and innovation help to optimise chemical processes?", icon: "⛽", title: "Fuels, combustion and calorimetry",
    learn: ["Fossil fuels and biofuels", "Thermochemical equations and ΔH", "Energy from fuels and gas calculations", "Calorimetry"],
    html: `<h3>Fuels</h3><table class="tbtable"><tr><th>Fossil fuels</th><td>coal, oil, natural gas: non-renewable</td></tr><tr><th>Biofuels</th><td>bioethanol, biogas, biodiesel: renewable, from biomass</td></tr></table>
      <h3>Thermochemical equations</h3>${eg("CH₄(g) + 2O₂(g) → CO₂(g) + 2H₂O(l) ΔH = −890 kJ mol⁻¹")}<p>A negative ΔH means the reaction is <b>exothermic</b> (releases energy). Incomplete combustion produces CO or C (soot).</p>
      <h3>Gas calculations</h3><table class="tbtable"><tr><th>Molar volume at SLC</th><td>24.8 L mol⁻¹ (25 °C, 100 kPa)</td></tr><tr><th>Ideal gas equation</th><td>PV = nRT</td></tr></table>
      <h3>Calorimetry</h3>${eg("q = mcΔT, with c(water) = 4.18 J g⁻¹ °C⁻¹. 100 g of water heated by 10 °C absorbs 4180 J")}
      <div class="tip">💡 Energy content is often given in kJ g⁻¹ for fuels: divide the energy released by the mass burned.</div>`,
    bank: [
      ["What does a negative ΔH indicate?", "An exothermic reaction", ["An endothermic reaction", "No energy change", "A reaction that can't occur"], "Energy is released."],
      ["Which is a biofuel?", "Bioethanol", ["Coal", "Diesel from crude oil", "Natural gas"], "Made from biomass."],
      ["What is the molar volume of a gas at SLC?", "24.8 L mol⁻¹", ["22.4 L mol⁻¹", "8.31 L mol⁻¹", "100 L mol⁻¹"], "At 25 °C and 100 kPa."],
      ["How much energy is needed to heat 50 g of water by 2 °C?", "418 J", ["209 J", "836 J", "100 J"], "q = 50 × 4.18 × 2."],
      ["What is a product of incomplete combustion?", "Carbon monoxide", ["Oxygen gas", "Hydrogen gas", "Methane"], "Not enough O₂ for full oxidation."],
      ["What does R represent in PV = nRT?", "The gas constant", ["The reaction rate", "The radius of molecules", "The relative mass"], "8.31 J K⁻¹ mol⁻¹."],
      ["Why are biofuels described as renewable?", "Their source can be regrown quickly", ["They release no CO₂ at all", "They never run out of energy", "They are made from fossils"], "Biomass regrows."],
      ["2.0 g of fuel releases 80 kJ. What is its energy content?", "40 kJ g⁻¹", ["160 kJ g⁻¹", "82 kJ g⁻¹", "20 kJ g⁻¹"], "80 ÷ 2.0."],
      ["Why calibrate a calorimeter?", "To find the energy needed to heat it by 1 °C", ["To make sure the fuel burns much faster", "To cool the water down before each use", "To measure the exact mass of the fuel"], "The calibration factor accounts for the whole apparatus."],
      ["Which gas is the main component of natural gas?", "Methane", ["Ethanol", "Butane", "Carbon dioxide"], "CH₄."]
    ] });

  add({ id: "s12c2", unit: "Chemistry", code: "VCE Chemistry Unit 3 · How can design and innovation help to optimise chemical processes?", icon: "🔋", title: "Galvanic cells and fuel cells",
    learn: ["Redox reactions and half-equations", "The electrochemical series", "Galvanic cells", "Fuel cells"],
    html: `<h3>Redox</h3><p><b>OIL RIG</b>: Oxidation Is Loss of electrons, Reduction Is Gain. The reductant is oxidised; the oxidant is reduced.</p>${eg("Zn(s) → Zn²⁺(aq) + 2e⁻ (oxidation) · Cu²⁺(aq) + 2e⁻ → Cu(s) (reduction)")}
      <h3>Galvanic cells</h3><table class="tbtable"><tr><th>Anode</th><td>oxidation, negative electrode</td></tr><tr><th>Cathode</th><td>reduction, positive electrode</td></tr><tr><th>Salt bridge</th><td>lets ions flow to balance charge</td></tr></table><p>Electrons flow through the wire from anode to cathode. The electrochemical series predicts reactions: a stronger oxidant (higher on the series) reacts with a stronger reductant (lower on the series).</p>
      <h3>Fuel cells</h3><p>Fuel and oxidant are supplied continuously. A hydrogen fuel cell produces only water: 2H₂ + O₂ → 2H₂O. They're more efficient than burning fuel because chemical energy converts straight to electrical energy.</p>
      <div class="tip">💡 'An Ox, Red Cat': Anode = oxidation, Reduction at the Cathode.</div>`,
    bank: [
      ["What happens at the anode of a galvanic cell?", "Oxidation", ["Reduction", "Neutralisation", "Precipitation"], "An Ox."],
      ["What is the polarity of the cathode in a galvanic cell?", "Positive", ["Negative", "Neutral", "It alternates"], "Reduction occurs there."],
      ["What does the salt bridge do?", "Allows ions to move to balance charge", ["Carries electrons between electrodes", "Stops all reactions occurring", "Adds fuel to the cell"], "It completes the circuit."],
      ["In Zn → Zn²⁺ + 2e⁻, zinc is…", "Oxidised", ["Reduced", "A catalyst", "An oxidant"], "It loses electrons."],
      ["Which way do electrons flow in the external circuit?", "Anode to cathode", ["Cathode to anode", "Through the salt bridge", "In both directions"], "From the negative electrode."],
      ["What is the only product of a hydrogen–oxygen fuel cell?", "Water", ["Carbon dioxide", "Hydrogen peroxide", "Methane"], "2H₂ + O₂ → 2H₂O."],
      ["How does a fuel cell differ from a primary battery?", "Reactants are supplied continuously", ["It contains no electrodes at all", "It only works when recharged", "It produces no electricity"], "It runs as long as fuel flows."],
      ["What is a reductant?", "A substance that donates electrons", ["A substance that gains electrons", "A substance that speeds reactions", "A substance that is never oxidised"], "It reduces something else."],
      ["Why are fuel cells more efficient than combustion?", "Chemical energy becomes electrical energy directly", ["They release far more heat than burning", "They burn fuel at much higher temperatures", "They run on fossil fuels instead of hydrogen"], "Fewer conversion losses."],
      ["What does OIL RIG stand for?", "Oxidation is loss, reduction is gain", ["Oxygen in, lithium released in gas", "Oxidants increase, reductants grow", "Oxidation is light, reduction is gas"], "Of electrons."]
    ] });

  add({ id: "s12c3", unit: "Chemistry", code: "VCE Chemistry Unit 3 · How can design and innovation help to optimise chemical processes?", icon: "⚡", title: "Electrolysis and rechargeable batteries",
    learn: ["Electrolytic cells", "Predicting products of electrolysis", "Faraday's laws", "Rechargeable (secondary) cells"],
    html: `<h3>Electrolytic cells</h3><p>An external power supply forces a non-spontaneous reaction. The anode is <b>positive</b> (oxidation) and the cathode is <b>negative</b> (reduction).</p>
      <h3>Faraday's laws</h3>${eg("Q = It · n(e⁻) = Q/F, where F = 96 500 C mol⁻¹")}${eg("2.0 A for 965 s: Q = 1930 C → n(e⁻) = 0.020 mol → 0.010 mol of Cu deposited (Cu²⁺ + 2e⁻ → Cu)")}
      <h3>Rechargeable cells</h3><table class="tbtable"><tr><th>Discharging</th><td>acts as a galvanic cell (spontaneous)</td></tr><tr><th>Recharging</th><td>acts as an electrolytic cell; products are converted back to reactants</td></tr></table><p>Lithium-ion batteries power phones and electric cars. Products must stay in contact with the electrodes so the reaction can reverse.</p>
      <div class="tip">💡 Electrode signs flip between galvanic and electrolytic cells, but 'oxidation at the anode' never changes.</div>`,
    bank: [
      ["What is the polarity of the anode in an electrolytic cell?", "Positive", ["Negative", "Neutral", "Same as galvanic"], "Connected to the positive terminal."],
      ["What drives the reaction in an electrolytic cell?", "An external power supply", ["A spontaneous redox reaction", "A salt bridge", "Heat from combustion"], "It's non-spontaneous."],
      ["What is the value of the Faraday constant?", "96 500 C mol⁻¹", ["6.02 × 10²³ C mol⁻¹", "8.31 C mol⁻¹", "1.60 C mol⁻¹"], "Charge on 1 mol of electrons."],
      ["A current of 5 A flows for 100 s. What charge passes?", "500 C", ["20 C", "105 C", "50 C"], "Q = It."],
      ["How many moles of electrons carry 9650 C?", "0.1 mol", ["1 mol", "0.01 mol", "10 mol"], "9650 ÷ 96 500."],
      ["When a rechargeable battery is recharged, it acts as…", "An electrolytic cell", ["A galvanic cell", "A fuel cell", "A calorimeter"], "Energy is put in."],
      ["Why must products stay at the electrodes in a rechargeable cell?", "So the reaction can be reversed", ["So the battery weighs less", "So no current flows", "So the electrolyte evaporates"], "They're needed to recharge."],
      ["What forms at the cathode when CuSO₄(aq) is electrolysed?", "Copper metal", ["Oxygen gas", "Sulfur", "Hydrogen ions"], "Cu²⁺ is reduced."],
      ["Which battery type powers most electric cars?", "Lithium-ion", ["Zinc–carbon", "Lead pencil", "Alkaline AA"], "High energy density and rechargeable."],
      ["What happens at the cathode in any cell?", "Reduction", ["Oxidation", "Neutralisation", "Combustion"], "Red Cat."]
    ] });

  add({ id: "s12c4", unit: "Chemistry", code: "VCE Chemistry Unit 3 · How can design and innovation help to optimise chemical processes?", icon: "⚖️", title: "Reaction rates and equilibrium",
    learn: ["Collision theory and activation energy", "Factors affecting rate and catalysts", "Equilibrium and the equilibrium constant", "Le Chatelier's principle and yield"],
    html: `<h3>Rates</h3><p>Reactions need collisions with enough energy (≥ activation energy) and the right orientation. Rate increases with temperature, concentration, pressure, surface area and catalysts.</p><p>A Maxwell–Boltzmann distribution shows more particles above the activation energy at higher temperature. Catalysts provide an alternative pathway with lower activation energy.</p>
      <h3>Equilibrium</h3>${eg("aA + bB ⇌ cC + dD → K = [C]ᶜ[D]ᵈ / [A]ᵃ[B]ᵇ")}<p>Large K → mostly products. Compare the reaction quotient Q with K to predict which way a reaction shifts.</p>
      <h3>Le Chatelier's principle</h3><table class="tbtable"><tr><th>Add reactant</th><td>shifts forward</td></tr><tr><th>Increase pressure (smaller volume)</th><td>shifts to side with fewer gas particles</td></tr><tr><th>Change temperature</th><td>changes K; heating favours the endothermic direction</td></tr><tr><th>Catalyst</th><td>no shift, just faster to equilibrium</td></tr></table>
      <div class="tip">💡 Industry often compromises: a temperature high enough for a good rate, but not so high that yield drops.</div>`,
    bank: [
      ["What do catalysts do?", "Provide a lower activation energy pathway", ["Raise the activation energy needed", "Change the value of the constant K", "Get used up as the reaction proceeds"], "They speed both directions equally."],
      ["Why does heating speed up reactions?", "More particles exceed the activation energy", ["Particles become larger when heated", "The activation energy disappears", "Fewer collisions occur between particles"], "And collisions are more frequent."],
      ["What does a very large K indicate?", "Mostly products at equilibrium", ["Mostly reactants at equilibrium", "A very fast reaction", "An exothermic reaction only"], "K says nothing about speed."],
      ["Adding a reactant to an equilibrium shifts it…", "Forward, towards products", ["Backward, towards reactants", "Nowhere at all", "To change the value of K"], "Le Chatelier."],
      ["N₂ + 3H₂ ⇌ 2NH₃. Increasing pressure shifts it…", "Forward (fewer gas particles)", ["Backward (more gas particles)", "Nowhere", "Only if a catalyst is added"], "4 gas particles → 2."],
      ["Which change alters the value of K?", "Changing temperature", ["Adding a catalyst", "Adding a reactant", "Increasing pressure"], "Only temperature changes K."],
      ["Q < K means the reaction will…", "Shift forward", ["Shift backward", "Stay the same", "Stop completely"], "Not enough products yet."],
      ["Why does powdered solid react faster than a lump?", "Larger surface area for collisions", ["It has more mass", "It has a lower melting point", "It contains a catalyst"], "More particles exposed."],
      ["Heating an exothermic equilibrium causes…", "A backward shift and smaller K", ["A forward shift and larger K", "No change in K", "The reaction to stop"], "Heat favours the endothermic direction."],
      ["Why might industry use a moderate temperature for an exothermic reaction?", "To balance rate and yield", ["To make the reaction stop", "Because catalysts need cold", "To increase K as much as possible"], "A compromise."]
    ] });

  add({ id: "s12c5", unit: "Chemistry", code: "VCE Chemistry Unit 4 · How are carbon-based compounds designed for purpose?", icon: "🔗", title: "Organic compounds and reaction pathways",
    learn: ["Functional groups and homologous series", "IUPAC naming and isomers", "Addition, substitution, oxidation and condensation", "Reaction pathways, yield and atom economy"],
    html: `<h3>Functional groups</h3><table class="tbtable"><tr><th>Alkane</th><td>C–C only, CₙH₂ₙ₊₂ (-ane)</td></tr><tr><th>Alkene</th><td>C=C, CₙH₂ₙ (-ene)</td></tr><tr><th>Alcohol</th><td>–OH (-ol)</td></tr><tr><th>Carboxylic acid</th><td>–COOH (-oic acid)</td></tr><tr><th>Ester</th><td>–COO– (-yl -oate)</td></tr><tr><th>Amine / amide</th><td>–NH₂ / –CONH–</td></tr><tr><th>Haloalkane</th><td>–Cl, –Br (chloro-, bromo-)</td></tr></table>
      <h3>Isomers</h3><p>Structural isomers have the same formula but different structures. Optical isomers are mirror images around a chiral carbon (4 different groups).</p>
      <h3>Reactions</h3><table class="tbtable"><tr><th>Addition</th><td>alkene + H₂, Cl₂, HCl or H₂O</td></tr><tr><th>Substitution</th><td>haloalkane + OH⁻ → alcohol; + NH₃ → amine</td></tr><tr><th>Oxidation</th><td>primary alcohol → carboxylic acid (acidified MnO₄⁻ or Cr₂O₇²⁻)</td></tr><tr><th>Condensation</th><td>carboxylic acid + alcohol → ester + water</td></tr></table>
      <h3>Efficiency</h3>${eg("% yield = actual ÷ theoretical × 100 · atom economy = mass of desired product ÷ mass of all reactants × 100")}
      <div class="tip">💡 Esters are named alcohol-part first: ethanol + propanoic acid → ethyl propanoate.</div>`,
    bank: [
      ["What is the general formula of the alkanes?", "CₙH₂ₙ₊₂", ["CₙH₂ₙ", "CₙH₂ₙ₋₂", "CₙHₙ"], "Saturated hydrocarbons."],
      ["What suffix is used for alcohols?", "-ol", ["-al", "-one", "-oate"], "e.g. ethanol."],
      ["Ethanol + ethanoic acid react to form…", "Ethyl ethanoate", ["Ethanoyl ethane", "Diethyl ether", "Ethene"], "A condensation reaction makes an ester."],
      ["Which reaction converts ethene to ethanol?", "Addition of water", ["Substitution with chlorine", "Oxidation with permanganate", "Esterification"], "Hydration."],
      ["What does oxidising a primary alcohol fully produce?", "A carboxylic acid", ["An alkene", "An ester", "A haloalkane"], "Using acidified dichromate or permanganate."],
      ["What makes a carbon atom chiral?", "It has four different groups attached", ["It is part of a carbon–carbon double bond", "It sits inside a ring of carbon atoms", "It is bonded directly to an oxygen atom"], "Leads to optical isomers."],
      ["What are structural isomers?", "Same molecular formula, different structure", ["Same structure, but a different formula", "Mirror images that can't be superimposed", "Molecules with the same molar mass only"], "e.g. butane and methylpropane."],
      ["Chloroethane + OH⁻ → ethanol is an example of…", "Substitution", ["Addition", "Condensation", "Combustion"], "Cl is replaced by OH."],
      ["What does atom economy measure?", "How much reactant mass ends up in the product", ["How fast the reaction proceeds overall", "How pure the final product turns out", "How much energy the reaction releases"], "Higher is greener."],
      ["Which functional group is –COOH?", "Carboxyl", ["Hydroxyl", "Amino", "Ester"], "Found in carboxylic acids."]
    ] });

  add({ id: "s12c6", unit: "Chemistry", code: "VCE Chemistry Unit 4 · How are carbon-based compounds designed for purpose?", icon: "🔬", title: "Analysing organic compounds",
    learn: ["Mass spectrometry", "Infrared spectroscopy", "¹H and ¹³C NMR spectroscopy", "Chromatography (HPLC)"],
    html: `<h3>Instrumental analysis</h3><table class="tbtable"><tr><th>Mass spectrometry</th><td>molecular ion peak (M⁺) gives the molar mass; fragments help identify structure</td></tr><tr><th>Infrared (IR)</th><td>identifies bonds: broad O–H (alcohol) ~3200–3600 cm⁻¹, very broad O–H (acid) ~2500–3000, C=O ~1700</td></tr><tr><th>¹³C NMR</th><td>number of peaks = number of carbon environments</td></tr><tr><th>¹H NMR</th><td>peaks show H environments; peak area = number of H; splitting follows the n + 1 rule</td></tr><tr><th>HPLC</th><td>separates mixtures; retention time identifies, peak area measures amount (with a calibration curve)</td></tr></table>
      ${eg("Ethanol ¹H NMR: 3 environments (CH₃, CH₂, OH). The CH₃ peak is split into a triplet by the 2 neighbouring H")}
      <div class="tip">💡 Combine techniques: MS gives the mass, IR the functional group, NMR the arrangement.</div>`,
    bank: [
      ["What does the molecular ion peak in mass spectrometry show?", "The molar mass of the compound", ["The number of carbon atoms", "The functional groups present", "The boiling point"], "M⁺ is the whole ionised molecule."],
      ["A strong IR peak near 1700 cm⁻¹ suggests a…", "C=O bond", ["C–H bond", "O–H bond in alcohols", "C≡N bond"], "Carbonyl group."],
      ["How many signals does propane give in ¹³C NMR?", "2", ["3", "1", "8"], "The two end carbons are equivalent."],
      ["In ¹H NMR, a peak next to a CH₂ group is split into a…", "Triplet", ["Doublet", "Quartet", "Singlet"], "n + 1 = 2 + 1 = 3."],
      ["What does peak area in ¹H NMR tell you?", "Relative number of H atoms", ["The mass of the molecule", "The type of bond present", "The retention time"], "Integration."],
      ["In HPLC, how is a compound identified?", "By its retention time", ["By its molecular ion", "By its IR fingerprint", "By its colour only"], "Compared with standards."],
      ["How does HPLC measure concentration?", "Peak area with a calibration curve", ["Number of peaks in the spectrum", "Splitting of the peaks", "Height of the column"], "Area ∝ amount."],
      ["Which technique best identifies functional groups?", "Infrared spectroscopy", ["Mass spectrometry", "HPLC", "Melting point"], "Bonds absorb specific IR frequencies."],
      ["A very broad IR absorption from 2500–3000 cm⁻¹ indicates…", "A carboxylic acid O–H", ["An alcohol O–H", "A C=C bond", "An amine N–H"], "Hydrogen bonding broadens it."],
      ["What is the base peak in a mass spectrum?", "The tallest peak", ["The molecular ion peak", "The peak at the lowest m/z", "The peak for carbon-13"], "The most abundant fragment."]
    ] });

  /* ===================== PHYSICS ===================== */
  add({ id: "s12p1", unit: "Physics", code: "VCE Physics Unit 3 · How do fields explain motion and electricity?", icon: "🏀", title: "Motion in two dimensions",
    learn: ["Newton's laws and momentum", "Projectile motion", "Uniform circular motion", "Work, energy and impulse"],
    html: `<h3>Newton's laws</h3><p>F = ma; every action has an equal and opposite reaction. Momentum p = mv is conserved in collisions; impulse = FΔt = Δp.</p>
      <h3>Projectiles</h3><p>Treat horizontal and vertical motion separately (ignoring air resistance).</p><table class="tbtable"><tr><th>Horizontal</th><td>constant velocity</td></tr><tr><th>Vertical</th><td>acceleration g = 9.8 m s⁻² downward</td></tr></table>${eg("A ball thrown horizontally from 20 m takes t = √(2h/g) ≈ 2.0 s to land, whatever its horizontal speed")}
      <h3>Circular motion</h3><p>Velocity is tangential; acceleration and net force point to the centre.</p>${eg("a = v²/r · F = mv²/r · v = 2πr/T")}<p>On a banked track, the normal force provides the centripetal force at the design speed.</p>
      <h3>Energy</h3><p>Work W = Fs. Kinetic energy ½mv², gravitational potential energy mgh. Elastic collisions conserve kinetic energy.</p>
      <div class="tip">💡 There's no such thing as 'centrifugal force' in an inertial frame: the net force is inward.</div>`,
    bank: [
      ["In projectile motion (no air resistance), horizontal velocity…", "Stays constant", ["Increases steadily", "Decreases to zero", "Equals the vertical velocity"], "No horizontal force."],
      ["What is the acceleration of a projectile at the top of its path?", "9.8 m s⁻² downward", ["Zero", "9.8 m s⁻² upward", "It depends on the launch speed"], "Gravity never switches off."],
      ["Which way does the net force point in uniform circular motion?", "Towards the centre", ["Away from the centre", "Along the direction of motion", "There is no net force"], "Centripetal."],
      ["A 2 kg mass moves at 3 m s⁻¹ in a circle of radius 1.5 m. What is the net force?", "12 N", ["6 N", "4 N", "9 N"], "F = mv²/r = 2 × 9 ÷ 1.5."],
      ["What is conserved in all collisions (with no external forces)?", "Momentum", ["Kinetic energy", "Speed", "Velocity of each object"], "Kinetic energy only in elastic ones."],
      ["Impulse is equal to…", "Change in momentum", ["Change in kinetic energy", "Mass × acceleration", "Force × distance"], "FΔt = Δp."],
      ["Why do airbags reduce injury?", "They increase the stopping time, lowering force", ["They reduce the change in momentum", "They increase the car's speed on impact", "They remove the impulse completely"], "Same Δp, longer Δt."],
      ["Two balls are dropped and thrown horizontally from the same height. Which lands first?", "They land at the same time", ["The dropped ball", "The thrown ball", "It depends on their masses"], "Vertical motion is identical."],
      ["What provides the centripetal force for a car on a banked track at its design speed?", "A component of the normal force", ["Friction from the tyres only", "The driving force from the engine", "Air resistance against the car"], "No friction needed at design speed."],
      ["What is the kinetic energy of a 4 kg object at 5 m s⁻¹?", "50 J", ["20 J", "100 J", "10 J"], "½ × 4 × 25."]
    ] });

  add({ id: "s12p2", unit: "Physics", code: "VCE Physics Unit 3 · How do fields explain motion and electricity?", icon: "🧲", title: "Gravitational, electric and magnetic fields",
    learn: ["Field models and field lines", "Gravitational fields and satellites", "Electric fields and charged particles", "Magnetic forces on wires and charges"],
    html: `<h3>Field models</h3><table class="tbtable"><tr><th>Gravitational</th><td>F = GMm/r², always attractive</td></tr><tr><th>Electric</th><td>F = kq₁q₂/r², like charges repel; uniform field E = V/d</td></tr><tr><th>Magnetic</th><td>F = BIL on a wire; F = qvB on a moving charge</td></tr></table>
      <p>Gravitational and point-charge fields follow an inverse square law: double the distance → ¼ the force.</p>
      <h3>Satellites</h3><p>Gravity provides the centripetal force: GMm/r² = mv²/r. Kepler's third law: r³/T² is constant for a given central body.</p>
      <h3>Charged particles in fields</h3><p>In a uniform electric field a charge accelerates (gains energy qV). In a magnetic field it moves in a circle with radius r = mv/(qB), used in particle accelerators such as synchrotrons.</p>
      <h3>DC motors</h3><p>Current in a coil within a magnetic field experiences a force (right-hand rule); a split-ring commutator reverses the current every half turn to keep it spinning.</p>
      <div class="tip">💡 Field lines never cross, and closer lines mean a stronger field.</div>`,
    bank: [
      ["If the distance between two masses doubles, the gravitational force becomes…", "One quarter", ["Half", "Double", "Four times larger"], "Inverse square law."],
      ["What provides the centripetal force for a satellite in orbit?", "Gravity", ["Its rocket engine", "Air resistance", "Magnetic fields"], "GMm/r² = mv²/r."],
      ["Two positive charges placed near each other will…", "Repel", ["Attract", "Not interact", "Cancel each other out"], "Like charges repel."],
      ["What is the force on a 0.5 m wire carrying 2 A at right angles to a 0.3 T field?", "0.3 N", ["3.0 N", "0.6 N", "1.2 N"], "F = BIL = 0.3 × 2 × 0.5."],
      ["What does the split-ring commutator do in a DC motor?", "Reverses the current every half turn", ["Increases the magnetic field", "Converts AC to heat", "Stops the coil spinning"], "Keeps rotation in one direction."],
      ["A charged particle moving perpendicular to a magnetic field follows a…", "Circular path", ["Straight line", "Parabolic path", "Zig-zag path"], "The force is always perpendicular to velocity."],
      ["What does a closer spacing of field lines indicate?", "A stronger field", ["A weaker field", "No field at all", "A changing field direction"], "Density = strength."],
      ["The uniform electric field between plates 0.02 m apart at 100 V is…", "5000 V m⁻¹", ["2 V m⁻¹", "200 V m⁻¹", "50 V m⁻¹"], "E = V/d."],
      ["What does Kepler's third law relate?", "Orbital radius and period", ["Mass and acceleration", "Charge and current", "Voltage and resistance"], "r³ ∝ T²."],
      ["How much energy does an electron gain accelerating through 500 V?", "500 eV", ["250 eV", "5 eV", "1000 eV"], "W = qV."]
    ] });

  add({ id: "s12p3", unit: "Physics", code: "VCE Physics Unit 3 · How do fields explain motion and electricity?", icon: "🔌", title: "Electricity generation and transmission",
    learn: ["Magnetic flux and induced EMF", "Faraday's and Lenz's laws", "AC generators, RMS and peak values", "Transformers and transmission losses"],
    html: `<h3>Induction</h3><p>Magnetic flux Φ = BA. A <b>changing</b> flux induces an EMF: ε = −NΔΦ/Δt (Faraday's law). Lenz's law: the induced current opposes the change that caused it.</p>
      <h3>Generators</h3><p>A coil rotating in a magnetic field produces AC (with slip rings) or DC (with a split-ring commutator). Spinning faster increases both the frequency and the peak EMF.</p>${eg("V(rms) = V(peak) ÷ √2: Australian mains is 230 V rms, about 325 V peak")}
      <h3>Transformers</h3>${eg("Vₚ/Vₛ = Nₚ/Nₛ = Iₛ/Iₚ")}<p>Transformers only work with AC, because they need a changing flux.</p>
      <h3>Transmission</h3><p>Power loss in lines: P(loss) = I²R. Stepping up the voltage lowers the current, so losses drop sharply.</p>
      <div class="tip">💡 Doubling the transmission current quadruples the power lost.</div>`,
    bank: [
      ["What is needed to induce an EMF in a coil?", "A changing magnetic flux", ["A constant magnetic field", "A large stationary magnet", "A battery in the coil"], "Faraday's law."],
      ["What does Lenz's law state?", "Induced current opposes the change causing it", ["Induced current always flows clockwise", "Flux is always constant", "EMF equals current times resistance"], "Conservation of energy."],
      ["What is the rms voltage if the peak is 100√2 V?", "100 V", ["141 V", "200 V", "70.7 V"], "V(rms) = V(peak)/√2."],
      ["A transformer has 100 primary and 1000 secondary turns. With 20 V in, the output is…", "200 V", ["2 V", "20 V", "2000 V"], "Step-up by a factor of 10."],
      ["Why don't transformers work with DC?", "DC doesn't produce a changing flux", ["DC is far too dangerous to use", "DC always has too high a voltage", "DC flows too quickly through coils"], "No change, no induction."],
      ["Why is electricity transmitted at high voltage?", "To reduce current and power loss", ["To make it travel faster", "To increase the resistance", "Because homes need high voltage"], "P(loss) = I²R."],
      ["If transmission current doubles, power loss becomes…", "Four times larger", ["Twice as large", "Half as large", "Unchanged"], "Loss depends on I²."],
      ["What do slip rings in a generator produce?", "Alternating current", ["Direct current", "No current", "Static electricity"], "They keep the connection fixed to each end."],
      ["Spinning a generator faster…", "Raises the peak EMF and frequency", ["Lowers the peak EMF", "Has no effect on the output", "Changes AC to DC"], "Faster change of flux."],
      ["What is magnetic flux?", "Field strength times area perpendicular to it", ["The speed at which the magnet moves", "The current flowing in the coil", "The voltage across a resistor in the circuit"], "Φ = BA."]
    ] });

  add({ id: "s12p4", unit: "Physics", code: "VCE Physics Unit 4 · How have creative ideas and investigation revolutionised thinking in physics?", icon: "💡", title: "Light and matter",
    learn: ["Light as a wave: diffraction and interference", "Light as a particle: the photoelectric effect", "Matter as waves: de Broglie", "Atomic emission and absorption spectra"],
    html: `<h3>Light as a wave</h3><p>Young's double-slit experiment produces bright and dark fringes: constructive interference where the path difference is nλ, destructive where it's (n − ½)λ. Fringe spacing Δx = λL/d. Diffraction is greatest when λ/w is large.</p>
      <h3>Light as a particle</h3><table class="tbtable"><tr><th>Photon energy</th><td>E = hf = hc/λ</td></tr><tr><th>Photoelectric effect</th><td>E(k, max) = hf − φ (work function)</td></tr><tr><th>Threshold frequency</th><td>below it, no electrons are emitted, however bright the light</td></tr></table>
      <p>Brighter light gives more electrons, not faster ones. The wave model can't explain this, so light behaves as particles here.</p>
      <h3>Matter as waves</h3>${eg("de Broglie wavelength λ = h/p. Electron diffraction patterns look like X-ray patterns when the wavelengths match")}
      <h3>Spectra</h3><p>Electrons in atoms have quantised energy levels. Dropping a level emits a photon of exactly ΔE = hf.</p>
      <div class="tip">💡 Wave-particle duality: light and matter both show wave and particle behaviour, depending on the experiment.</div>`,
    bank: [
      ["What did Young's double-slit experiment show about light?", "It behaves as a wave", ["It is made of electrons", "It travels instantly", "It has no energy"], "Interference is a wave property."],
      ["What causes a bright fringe in a double-slit pattern?", "Constructive interference", ["Destructive interference", "Total internal reflection", "Photoelectric emission"], "Path difference = nλ."],
      ["In the photoelectric effect, increasing light intensity above threshold…", "Increases the number of electrons emitted", ["Increases the electrons' maximum energy", "Lowers the work function", "Stops electron emission"], "More photons, not more energetic ones."],
      ["What is the work function?", "Minimum energy to release an electron", ["The energy carried by one photon", "The maximum speed of the electrons", "The wavelength of the incident light"], "φ for the metal."],
      ["What happens to light below the threshold frequency?", "No electrons are emitted", ["Electrons are emitted slowly", "Electrons are emitted after a delay", "More electrons are emitted"], "Photon energy is too small."],
      ["What is the de Broglie wavelength formula?", "λ = h/p", ["λ = hf", "λ = mc²", "λ = v/f only for sound"], "p is momentum."],
      ["Electron diffraction is evidence that…", "Matter can behave as a wave", ["Electrons have no mass", "Light is made of particles", "Atoms are indivisible"], "Wave-particle duality."],
      ["Photon energy increases when…", "Frequency increases", ["Wavelength increases", "Intensity increases", "The source is moved away"], "E = hf."],
      ["Why do atoms emit specific colours of light?", "Electron energy levels are quantised", ["Atoms reflect all colours equally", "Electrons fall into the nucleus", "Atoms only emit white light"], "ΔE = hf."],
      ["Increasing the slit separation d in Young's experiment makes the fringes…", "Closer together", ["Further apart", "Brighter only", "Disappear entirely"], "Δx = λL/d."]
    ] });

  add({ id: "s12p5", unit: "Physics", code: "VCE Physics Unit 4 · How have creative ideas and investigation revolutionised thinking in physics?", icon: "🚀", title: "Special relativity",
    learn: ["Einstein's two postulates", "Inertial frames of reference", "Time dilation and length contraction", "Mass–energy equivalence"],
    html: `<h3>Einstein's postulates</h3><ol><li>The laws of physics are the same in all inertial (non-accelerating) frames of reference.</li><li>The speed of light in a vacuum, c, is the same for all observers.</li></ol><p>The Michelson–Morley experiment found no evidence for an 'aether', supporting a constant speed of light.</p>
      <h3>Lorentz factor</h3>${eg("γ = 1/√(1 − v²/c²) (always ≥ 1)")}
      <table class="tbtable"><tr><th>Time dilation</th><td>t = γt₀: moving clocks run slow (t₀ is proper time)</td></tr><tr><th>Length contraction</th><td>L = L₀/γ: moving objects are shorter along the direction of motion (L₀ is proper length)</td></tr></table>
      ${eg("Muons created high in the atmosphere reach the ground because, from Earth's frame, their lifetime is dilated")}
      <h3>Mass and energy</h3><p>E = mc²: mass is a form of energy. Total energy E = γmc²; kinetic energy = (γ − 1)mc².</p>
      <div class="tip">💡 Proper time is measured by the observer for whom both events happen at the same place.</div>`,
    bank: [
      ["What is Einstein's second postulate?", "Light's speed is the same for all observers", ["Time passes the same for all observers", "Mass is always conserved in collisions", "Nothing in the Universe can accelerate"], "c is constant."],
      ["What is an inertial frame of reference?", "A non-accelerating frame", ["A frame moving in a circle", "Any frame near Earth", "A frame moving at light speed"], "Constant velocity."],
      ["To a stationary observer, a moving clock…", "Runs slow", ["Runs fast", "Stops completely", "Runs backwards"], "Time dilation."],
      ["What happens to the length of a fast-moving object along its motion?", "It contracts", ["It expands", "It stays the same", "It doubles"], "L = L₀/γ."],
      ["What is the minimum value of γ?", "1", ["0", "c", "Infinity"], "When v = 0."],
      ["Why do muons from the upper atmosphere reach Earth's surface?", "Time dilation extends their lifetime in our frame", ["They travel faster than the speed of light", "Earth's gravity pulls them down much faster", "They're actually created near the ground"], "Evidence for relativity."],
      ["What did the Michelson–Morley experiment find?", "No evidence for the aether", ["The speed of light varies", "Light is a particle", "Time is absolute"], "A famous null result."],
      ["Who measures the proper time between two events?", "The observer who sees both events in one place", ["Any observer standing on Earth's surface", "Whichever observer is moving the fastest", "The observer who is furthest away from them"], "e.g. the traveller's own clock."],
      ["What does E = mc² tell us?", "Mass and energy are equivalent", ["Energy can't be stored", "Mass increases with height", "Light has no energy"], "A small mass is a lot of energy."],
      ["At v = 0.6c, what is γ?", "1.25", ["0.8", "1.6", "0.6"], "1/√(1 − 0.36) = 1/0.8."]
    ] });


  chapters.forEach((c, i) => {
    c.num = i + 1; let deck = [];
    c.gen = () => {
      if (!deck.length) deck = SH(c.bank.map((_, k) => k));
      const [q, a, ws, why] = c.bank[deck.pop()]; const o = SH([a].concat(ws));
      return { q, o, a: o.indexOf(a), w: why, c: "TB:" + c.id };
    };
  });
  const units = []; chapters.forEach(c => { let u = units.find(x => x.name === c.unit); if (!u) units.push(u = { name: c.unit, chapters: [] }); u.chapters.push(c); });
  window.TB_SCI12 = { key: "sci12", year: 12, title: "Year 12 Science", short: "Science", icon: "🔬", curriculum: "VCE Biology, Chemistry and Physics Units 3 and 4 (core content)", chapters, units };
})();
