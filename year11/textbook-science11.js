/* Cltch Textbook: Year 11 Science
   Written for Cltch. Chapters follow VCE Biology, Chemistry and Physics Units 1 and 2 (core key knowledge).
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
  add({ id: "s11b1", unit: "Biology", code: "VCE Biology Unit 1 · How do organisms regulate their functions?", icon: "🦠", title: "Cells and organelles",
    learn: ["Prokaryotic vs eukaryotic cells", "Organelles and their functions", "Plant vs animal cells", "Surface area to volume ratio"],
    html: `<h3>Two kinds of cell</h3>${grid([box("<b>Prokaryotic</b><br>no nucleus or membrane-bound organelles; circular DNA; small (e.g. bacteria)"), box("<b>Eukaryotic</b><br>nucleus and membrane-bound organelles; larger (plants, animals, fungi)")], 200)}
      <h3>Organelles</h3><table class="tbtable"><tr><th>Nucleus</th><td>holds DNA, controls the cell</td></tr><tr><th>Mitochondria</th><td>aerobic cellular respiration → ATP</td></tr><tr><th>Chloroplasts</th><td>photosynthesis (plants)</td></tr><tr><th>Ribosomes</th><td>make proteins</td></tr><tr><th>Rough ER / Golgi</th><td>modify, package and transport proteins</td></tr><tr><th>Vacuole</th><td>storage; large central vacuole in plants</td></tr><tr><th>Cell wall</th><td>support (plants: cellulose)</td></tr></table>
      <h3>SA:V ratio</h3><p>As a cell grows, volume grows faster than surface area, so SA:V falls and exchange with the surroundings becomes too slow. That's why cells stay small.</p>${eg("Cube 1 cm: SA = 6, V = 1 → 6:1 · Cube 2 cm: SA = 24, V = 8 → 3:1")}
      <div class="tip">💡 Both prokaryotes and eukaryotes have ribosomes, a plasma membrane, cytoplasm and DNA.</div>`,
    bank: [
      ["Which feature do prokaryotic cells lack?", "A membrane-bound nucleus", ["Ribosomes", "A plasma membrane", "DNA"], "Prokaryotes have no nucleus."],
      ["Which organelle produces most of a cell's ATP?", "Mitochondrion", ["Ribosome", "Golgi apparatus", "Vacuole"], "Site of aerobic cellular respiration."],
      ["What do ribosomes make?", "Proteins", ["Lipids", "Glucose", "DNA"], "They assemble amino acids."],
      ["Which structure is found in plant cells but not animal cells?", "Chloroplasts", ["Mitochondria", "Ribosomes", "Nucleus"], "Also cell walls and large central vacuoles."],
      ["What happens to SA:V as a cell gets bigger?", "It decreases", ["It increases", "It stays the same", "It doubles"], "Volume grows faster than surface area."],
      ["What is the SA:V ratio of a cube with sides of 3 cm?", "2:1", ["3:1", "6:1", "1:2"], "SA = 54, V = 27."],
      ["What does the Golgi apparatus do?", "Modifies and packages proteins", ["Carries out photosynthesis", "Stores the cell's DNA", "Breaks down glucose for ATP"], "It prepares proteins for export."],
      ["What shape is the DNA of most prokaryotes?", "Circular", ["Linear", "Triangular", "Absent"], "A single circular chromosome."],
      ["Why are most cells small?", "A high SA:V allows efficient exchange", ["Large cells can't contain DNA", "Small cells don't need energy", "Cell walls stop them growing"], "Diffusion would be too slow in big cells."],
      ["What is the plant cell wall mainly made of?", "Cellulose", ["Protein", "Chitin", "Glucose"], "Fungal walls contain chitin."]
    ] });

  add({ id: "s11b2", unit: "Biology", code: "VCE Biology Unit 1 · How do organisms regulate their functions?", icon: "🚪", title: "The plasma membrane and transport",
    learn: ["The fluid mosaic model", "Diffusion and facilitated diffusion", "Osmosis", "Active transport and bulk transport"],
    html: `<h3>Fluid mosaic model</h3><p>A phospholipid bilayer (hydrophilic heads out, hydrophobic tails in) with proteins, cholesterol and carbohydrate chains. It's <b>selectively permeable</b>.</p>
      <h3>Passive transport (no energy)</h3><table class="tbtable"><tr><th>Simple diffusion</th><td>small, non-polar molecules (O₂, CO₂) move down a gradient through the bilayer</td></tr><tr><th>Facilitated diffusion</th><td>through channel or carrier proteins (e.g. glucose, ions)</td></tr><tr><th>Osmosis</th><td>water moves from low to high solute concentration</td></tr></table>
      <h3>Active transport (uses ATP)</h3><p>Moves substances <b>against</b> their gradient using protein pumps, e.g. the sodium–potassium pump.</p>
      <h3>Bulk transport</h3><p>Endocytosis brings large particles in; exocytosis releases them, using vesicles.</p>
      <div class="tip">💡 Red blood cells in pure water swell and can burst; in very salty water they shrink.</div>`,
    bank: [
      ["What does 'selectively permeable' mean?", "Only some substances can pass through", ["Nothing can pass through at all", "Everything passes through freely", "Only water can pass through"], "The membrane controls what enters and leaves."],
      ["Which form of transport requires ATP?", "Active transport", ["Simple diffusion", "Osmosis", "Facilitated diffusion"], "It moves substances against their gradient."],
      ["What is osmosis?", "Water moving across a membrane to higher solute", ["Glucose moving through a protein channel", "Proteins packed into vesicles for export", "Ions pumped against their concentration gradient"], "Water moves from low to high solute concentration."],
      ["How do O₂ and CO₂ cross the membrane?", "Simple diffusion through the bilayer", ["Active transport using pumps", "Endocytosis in vesicles", "Exocytosis out of the cell"], "Small, non-polar molecules pass easily."],
      ["A red blood cell is placed in pure water. What happens?", "It swells and may burst", ["It shrinks and shrivels", "Nothing changes at all", "It divides into two"], "Water rushes in by osmosis."],
      ["Which part of a phospholipid is hydrophobic?", "The fatty acid tails", ["The phosphate head", "The whole molecule", "The protein channels"], "Tails face inward, away from water."],
      ["What is facilitated diffusion?", "Passive movement through membrane proteins", ["Movement that uses ATP-powered pumps", "Water moving across a membrane by osmosis", "Taking in large particles in vesicles"], "Down the gradient, no energy."],
      ["What is endocytosis?", "Taking material into a cell in vesicles", ["Releasing proteins from a cell", "Diffusion of oxygen into a cell", "Pumping sodium out of a cell"], "Bulk transport in."],
      ["Which example is active transport?", "The sodium–potassium pump", ["Oxygen entering a cell", "Water entering a root hair", "Carbon dioxide leaving a cell"], "It uses ATP to move ions."],
      ["Why is the membrane called a 'fluid mosaic'?", "Components move and form a patchwork", ["It is made entirely of water", "It is rigid like a stone mosaic", "It contains only one molecule type"], "Lipids and proteins drift within the layer."]
    ] });

  add({ id: "s11b3", unit: "Biology", code: "VCE Biology Unit 1 · How do organisms regulate their functions?", icon: "🔁", title: "The cell cycle, stem cells and apoptosis",
    learn: ["Binary fission in prokaryotes", "The eukaryotic cell cycle", "Apoptosis", "Stem cells"],
    html: `<h3>Prokaryotes</h3><p><b>Binary fission</b>: the DNA is copied, the cell elongates and splits into two identical cells. Some bacteria divide every 20 minutes.</p>
      <h3>Eukaryotic cell cycle</h3>${flow(["G1: growth", "S: DNA replication", "G2: prepare", "M: mitosis", "Cytokinesis"])}<p>Mitosis stages: prophase, metaphase, anaphase, telophase (PMAT).</p>
      <h3>Apoptosis</h3><p>Programmed cell death that removes damaged or unneeded cells. Too little can lead to cancer; too much can cause degenerative disease.</p>
      <h3>Stem cells</h3><table class="tbtable"><tr><th>Totipotent</th><td>can become any cell, including placenta</td></tr><tr><th>Pluripotent</th><td>any body cell (embryonic stem cells)</td></tr><tr><th>Multipotent</th><td>a limited range (adult stem cells, e.g. bone marrow)</td></tr></table>
      <div class="tip">💡 Cancer is uncontrolled cell division when the cell cycle's checkpoints fail.</div>`,
    bank: [
      ["How do prokaryotes reproduce?", "Binary fission", ["Mitosis", "Meiosis", "Fertilisation"], "They copy DNA and split in two."],
      ["In which phase of the cell cycle is DNA replicated?", "S phase", ["G1 phase", "G2 phase", "M phase"], "S = synthesis."],
      ["What is the correct order of mitosis?", "Prophase, metaphase, anaphase, telophase", ["Metaphase, prophase, telophase, anaphase", "Anaphase, telophase, prophase, metaphase", "Telophase, anaphase, metaphase, prophase"], "PMAT."],
      ["What happens in metaphase?", "Chromosomes line up at the middle", ["Chromatids are pulled apart", "New nuclear membranes form", "The DNA is first replicated"], "They align on the metaphase plate."],
      ["What is apoptosis?", "Programmed cell death", ["Uncontrolled cell division", "Copying of DNA", "Division of cytoplasm"], "It removes unwanted cells."],
      ["Which stem cells can become any type of body cell?", "Pluripotent", ["Multipotent", "Unipotent", "Differentiated"], "Embryonic stem cells are pluripotent."],
      ["What is cytokinesis?", "Division of the cytoplasm", ["Division of the nucleus", "Replication of DNA", "Programmed cell death"], "It follows mitosis."],
      ["What can result when cell cycle checkpoints fail?", "Cancer", ["Osmosis", "Photosynthesis", "Apoptosis"], "Cells divide uncontrollably."],
      ["Where are multipotent adult stem cells found?", "Bone marrow", ["Fingernails", "Red blood cells", "Hair strands"], "They make blood cell types."],
      ["What happens in anaphase?", "Sister chromatids move to opposite poles", ["Chromosomes condense and appear", "The cell membrane pinches in two", "Chromosomes line up in the middle"], "Spindle fibres pull them apart."]
    ] });

  add({ id: "s11b4", unit: "Biology", code: "VCE Biology Unit 1 · How do organisms regulate their functions?", icon: "🌡️", title: "Homeostasis and feedback",
    learn: ["The stimulus–response model", "Negative feedback", "Regulating body temperature", "Regulating blood glucose"],
    html: `<h3>Stimulus–response model</h3>${flow(["Stimulus", "Receptor", "Control centre", "Effector", "Response"])}
      <h3>Negative feedback</h3><p>The response <b>reverses</b> the change, keeping conditions within a narrow range (homeostasis).</p>
      <h3>Temperature</h3><table class="tbtable"><tr><th>Too hot</th><td>sweating, vasodilation (blood vessels near skin widen)</td></tr><tr><th>Too cold</th><td>shivering, vasoconstriction, hairs raised</td></tr></table><p>The hypothalamus is the control centre.</p>
      <h3>Blood glucose</h3><table class="tbtable"><tr><th>High glucose</th><td>pancreas (beta cells) releases <b>insulin</b> → cells take up glucose; liver stores it as glycogen</td></tr><tr><th>Low glucose</th><td>pancreas (alpha cells) releases <b>glucagon</b> → liver breaks down glycogen</td></tr></table>
      <div class="tip">💡 Type 1 diabetes: the body doesn't make insulin. Type 2: cells respond poorly to insulin.</div>`,
    bank: [
      ["What does negative feedback do?", "Reverses a change to restore balance", ["Increases a change even further", "Stops all body processes", "Creates a brand-new stimulus"], "It maintains homeostasis."],
      ["Which hormone lowers blood glucose?", "Insulin", ["Glucagon", "Adrenaline", "Thyroxine"], "Released by beta cells of the pancreas."],
      ["Which hormone raises blood glucose?", "Glucagon", ["Insulin", "Oestrogen", "Testosterone"], "It triggers glycogen breakdown."],
      ["What is vasodilation?", "Widening of blood vessels near the skin", ["Narrowing of blood vessels near the skin", "Rapid muscle contractions", "Release of glucose from the liver"], "It increases heat loss."],
      ["What is the control centre for body temperature?", "The hypothalamus", ["The pancreas", "The kidney", "The skin"], "It's in the brain."],
      ["Which is a response to being too cold?", "Shivering", ["Sweating", "Vasodilation", "Panting"], "Muscle contractions generate heat."],
      ["In the stimulus–response model, what is an effector?", "A muscle or gland that carries out the response", ["The change in the environment that starts it", "The cell that first detects the stimulus", "The brain region that compares the data"], "Effectors act."],
      ["What does insulin cause liver cells to do?", "Store glucose as glycogen", ["Break down glycogen to glucose", "Release glucagon into blood", "Produce more red blood cells"], "Glucose is stored."],
      ["What causes type 1 diabetes?", "The body doesn't produce insulin", ["The body makes too much insulin", "Cells respond too well to insulin", "The liver stores too little fat"], "Insulin-producing cells are destroyed."],
      ["What is homeostasis?", "Keeping internal conditions stable", ["Growing to an adult size", "Reproducing to make offspring", "Breaking down food for energy"], "e.g. temperature, glucose, water."]
    ] });

  add({ id: "s11b5", unit: "Biology", code: "VCE Biology Unit 2 · How does inheritance impact on diversity?", icon: "🧬", title: "Inheritance, reproduction and adaptations",
    learn: ["Patterns of inheritance and pedigrees", "Sex-linked traits", "Asexual vs sexual reproduction", "Structural, physiological and behavioural adaptations"],
    html: `<h3>Inheritance patterns</h3><table class="tbtable"><tr><th>Autosomal dominant</th><td>appears every generation; affected child has an affected parent</td></tr><tr><th>Autosomal recessive</th><td>can skip generations; unaffected parents can have an affected child</td></tr><tr><th>X-linked recessive</th><td>more males affected; passed from carrier mothers (e.g. red-green colour blindness)</td></tr></table>
      <h3>Reproduction</h3>${grid([box("<b>Asexual</b><br>one parent, clones, fast; low diversity (binary fission, budding, runners)"), box("<b>Sexual</b><br>two parents, meiosis and fertilisation; high genetic diversity")], 200)}
      <h3>Adaptations (Australian examples)</h3><table class="tbtable"><tr><th>Structural</th><td>eucalyptus leaves hang vertically to reduce water loss</td></tr><tr><th>Physiological</th><td>the spinifex hopping mouse produces very concentrated urine</td></tr><tr><th>Behavioural</th><td>kangaroos lick their forearms to cool down</td></tr></table>
      <div class="tip">💡 Genetic diversity helps a population survive change, such as a new disease.</div>`,
    bank: [
      ["Why are X-linked recessive conditions more common in males?", "Males have only one X chromosome", ["Males have two X chromosomes", "Females lack an X chromosome", "The Y chromosome causes them"], "One faulty allele is enough in males."],
      ["Two unaffected parents have an affected child. What pattern is likely?", "Autosomal recessive", ["Autosomal dominant", "Y-linked", "No genetic pattern"], "Both parents are carriers."],
      ["What is the main advantage of sexual reproduction?", "Genetic diversity in offspring", ["Very fast population growth", "Only one parent is needed", "Offspring are identical clones"], "Diversity helps survival in change."],
      ["What is the main advantage of asexual reproduction?", "Rapid reproduction with one parent", ["High genetic diversity", "Protection from all diseases", "Larger offspring"], "Good in stable environments."],
      ["Kangaroos licking their forearms to cool down is what type of adaptation?", "Behavioural", ["Structural", "Physiological", "Genetic"], "It's something they do."],
      ["Eucalyptus leaves hanging vertically is what type of adaptation?", "Structural", ["Behavioural", "Physiological", "Learned"], "It's a physical feature."],
      ["Producing very concentrated urine to save water is what type of adaptation?", "Physiological", ["Structural", "Behavioural", "Social"], "It's an internal body process."],
      ["Which is a form of asexual reproduction?", "Budding", ["Fertilisation", "Meiosis", "Cross-pollination"], "e.g. yeast and hydra."],
      ["In a pedigree, a trait appears in every generation and every affected child has an affected parent. What's the likely pattern?", "Autosomal dominant", ["Autosomal recessive", "X-linked recessive", "Not inherited"], "Dominant traits don't skip generations."],
      ["Why does genetic diversity help a population?", "Some individuals may survive a new threat", ["All individuals become genetically identical", "It stops any mutations from happening", "It means no one in it ever gets sick"], "Variation provides resilience."]
    ] });

  /* ===================== CHEMISTRY ===================== */
  add({ id: "s11c1", unit: "Chemistry", code: "VCE Chemistry Unit 1 · How can the diversity of materials be explained?", icon: "⚛️", title: "Atomic structure and the periodic table",
    learn: ["Subatomic particles and isotopes", "Electron configurations with subshells", "Periodic trends", "Metallic bonding and properties"],
    html: `<h3>Atoms</h3><p>Atomic number = protons. Mass number = protons + neutrons. <b>Isotopes</b> have the same protons but different neutrons (e.g. carbon-12 and carbon-14).</p>
      <h3>Subshell configurations</h3><p>Fill order: 1s 2s 2p 3s 3p 4s 3d…</p>${eg("Na (11): 1s² 2s² 2p⁶ 3s¹ &nbsp;·&nbsp; Cl (17): 1s² 2s² 2p⁶ 3s² 3p⁵")}
      <h3>Trends</h3><table class="tbtable"><tr><th></th><th>Across a period →</th><th>Down a group ↓</th></tr><tr><td>Atomic radius</td><td>decreases</td><td>increases</td></tr><tr><td>Electronegativity</td><td>increases</td><td>decreases</td></tr><tr><td>First ionisation energy</td><td>increases</td><td>decreases</td></tr></table><p>Across a period the core charge increases, pulling electrons closer.</p>
      <h3>Metals</h3><p>Metallic bonding: a lattice of positive ions in a 'sea' of delocalised electrons. This explains conductivity, malleability and lustre.</p>
      <div class="tip">💡 Fluorine is the most electronegative element.</div>`,
    bank: [
      ["What do isotopes of an element have in common?", "The same number of protons", ["The same number of neutrons", "The same mass number", "The same number of nucleons"], "Neutrons differ."],
      ["What is the configuration of sodium (11)?", "1s² 2s² 2p⁶ 3s¹", ["1s² 2s² 2p⁷", "1s² 2s² 2p⁶ 3p¹", "1s² 2s⁸ 3s¹"], "2 + 2 + 6 + 1 = 11."],
      ["What happens to atomic radius across a period?", "It decreases", ["It increases", "It stays the same", "It doubles"], "Higher core charge pulls electrons in."],
      ["Which element is the most electronegative?", "Fluorine", ["Francium", "Oxygen", "Chlorine"], "Top right of the table (excluding noble gases)."],
      ["Why do metals conduct electricity?", "They have delocalised electrons", ["They have no electrons at all", "Their ions can't move at all", "They contain covalent bonds"], "Free electrons carry charge."],
      ["What does the mass number count?", "Protons plus neutrons", ["Protons only", "Electrons only", "Protons plus electrons"], "Nucleons."],
      ["Carbon-14 has how many neutrons?", "8", ["6", "14", "20"], "14 − 6 protons = 8."],
      ["What happens to first ionisation energy down a group?", "It decreases", ["It increases", "It stays exactly the same", "It becomes zero"], "Outer electrons are further from the nucleus."],
      ["Why are metals malleable?", "Layers of ions can slide in the electron sea", ["Their atoms are held by strong covalent bonds", "They have no fixed structure at all", "Their electrons stay with each atom"], "Delocalised electrons keep the bonding as layers slide."],
      ["How many electrons does the 2p subshell hold when full?", "6", ["2", "8", "10"], "p subshells hold 6."]
    ] });

  add({ id: "s11c2", unit: "Chemistry", code: "VCE Chemistry Unit 1 · How can the diversity of materials be explained?", icon: "🔗", title: "Bonding and intermolecular forces",
    learn: ["Ionic and covalent bonding", "Molecule shape and polarity", "Dispersion, dipole–dipole and hydrogen bonds", "Linking forces to properties"],
    html: `<h3>Bonds within substances</h3><table class="tbtable"><tr><th>Ionic</th><td>metal + non-metal; electron transfer; lattice of ions; high melting point</td></tr><tr><th>Covalent</th><td>non-metals share electrons; molecules or networks (diamond)</td></tr><tr><th>Metallic</th><td>positive ions in a sea of electrons</td></tr></table>
      <h3>Polarity</h3><p>A bond is polar if the atoms differ in electronegativity. A molecule is polar if its shape doesn't cancel the bond dipoles (H₂O is polar; CO₂ is non-polar because it's linear and symmetrical).</p>
      <h3>Intermolecular forces (weakest → strongest)</h3>${flow(["Dispersion forces", "Dipole–dipole", "Hydrogen bonding"])}<p>Hydrogen bonding occurs when H is bonded to N, O or F. Stronger intermolecular forces mean higher boiling points.</p>
      <div class="tip">💡 Boiling water breaks hydrogen bonds between molecules, not the O–H bonds inside them.</div>`,
    bank: [
      ["Why is CO₂ non-polar even though its bonds are polar?", "Its linear shape cancels the dipoles", ["Carbon and oxygen have equal electronegativity", "It contains no electrons at all", "It forms hydrogen bonds"], "Symmetry cancels the dipoles."],
      ["Hydrogen bonding occurs when H is bonded to…", "N, O or F", ["C, H or S", "Na, K or Li", "Any metal at all"], "Highly electronegative atoms."],
      ["Which intermolecular force is present in all molecules?", "Dispersion forces", ["Hydrogen bonds", "Dipole–dipole forces", "Ionic bonds"], "Temporary dipoles occur in every molecule."],
      ["When water boils, what is broken?", "Hydrogen bonds between molecules", ["O–H bonds within molecules", "Ionic bonds in the water", "Nuclei of the oxygen atoms"], "Molecules separate; they don't break apart."],
      ["Why does water have a high boiling point for its size?", "Strong hydrogen bonding between molecules", ["Only weak dispersion forces between molecules", "It is an ionic compound with a lattice", "It has metallic bonding with free electrons"], "H-bonds take a lot of energy to break."],
      ["Which substance is a covalent network?", "Diamond", ["Sodium chloride", "Copper", "Water"], "Each carbon bonds to four others."],
      ["What type of bonding is in sodium chloride?", "Ionic", ["Covalent", "Metallic", "Hydrogen"], "Metal + non-metal."],
      ["Which molecule is polar?", "H₂O", ["CO₂", "CH₄", "O₂"], "Its bent shape doesn't cancel dipoles."],
      ["What generally happens to boiling point as intermolecular forces get stronger?", "It increases", ["It decreases", "It stays the same", "It drops to zero"], "More energy is needed to separate molecules."],
      ["When is a covalent bond polar?", "When the atoms differ in electronegativity", ["When both atoms are the same element", "When it is between two metals", "When no electrons are shared"], "Electrons are shared unequally."]
    ] });

  add({ id: "s11c3", unit: "Chemistry", code: "VCE Chemistry Unit 1 · How can the diversity of materials be explained?", icon: "⚖️", title: "The mole and quantifying atoms",
    learn: ["Relative atomic mass", "The mole and Avogadro's number", "n = m/M", "Percentage composition and empirical formulas"],
    html: `<h3>The mole</h3><p>One mole contains <b>6.02 × 10²³</b> particles (Avogadro's number, Nₐ).</p>
      <h3>Key formulas</h3><table class="tbtable"><tr><th>Moles from mass</th><td>n = m / M</td></tr><tr><th>Particles</th><td>N = n × Nₐ</td></tr></table>${eg("36 g of water: M(H₂O) = 18 g/mol → n = 36/18 = 2 mol")}
      <h3>Molar mass</h3><p>Add relative atomic masses: CO₂ = 12 + 2 × 16 = 44 g/mol.</p>
      <h3>Percentage composition</h3>${eg("% C in CO₂ = 12/44 × 100 ≈ 27.3%")}
      <h3>Empirical formula</h3><p>The simplest whole-number ratio of atoms. Convert masses to moles, then divide by the smallest.</p>${eg("Glucose C₆H₁₂O₆ → empirical formula CH₂O")}
      <div class="tip">💡 Always write units: m in grams, M in g/mol, n in mol.</div>`,
    bank: [
      ["How many particles are in one mole?", "6.02 × 10²³", ["6.02 × 10²³ grams", "1000", "12"], "Avogadro's number."],
      ["How many moles are in 36 g of water (M = 18 g/mol)?", "2 mol", ["0.5 mol", "18 mol", "648 mol"], "n = 36/18."],
      ["What is the molar mass of CO₂ (C = 12, O = 16)?", "44 g/mol", ["28 g/mol", "32 g/mol", "40 g/mol"], "12 + 32."],
      ["What is the empirical formula of glucose, C₆H₁₂O₆?", "CH₂O", ["C₆H₁₂O₆", "C₂H₄O₂", "CHO"], "Divide by 6."],
      ["What mass is 0.5 mol of NaCl (M = 58.5 g/mol)?", "29.25 g", ["58.5 g", "117 g", "0.5 g"], "m = n × M."],
      ["How many molecules are in 2 mol of O₂?", "1.204 × 10²⁴", ["6.02 × 10²³", "2", "3.01 × 10²³"], "2 × 6.02 × 10²³."],
      ["What does n stand for in n = m/M?", "Amount in moles", ["Mass in grams", "Molar mass", "Number of atoms"], "n = amount of substance."],
      ["What is the percentage of oxygen in water (H = 1, O = 16)?", "About 88.9%", ["About 11.1%", "About 50%", "About 66.7%"], "16/18 × 100."],
      ["What is the molar mass of H₂SO₄ (H = 1, S = 32, O = 16)?", "98 g/mol", ["49 g/mol", "96 g/mol", "100 g/mol"], "2 + 32 + 64."],
      ["What is an empirical formula?", "The simplest whole-number ratio of atoms", ["The actual number of each atom present", "The mass of one mole of the substance", "The 3D shape of a single molecule"], "e.g. CH₂O."]
    ] });

  add({ id: "s11c4", unit: "Chemistry", code: "VCE Chemistry Unit 2 · How do chemical reactions shape the natural world?", icon: "💧", title: "Water, acids and bases",
    learn: ["Unique properties of water", "Specific and latent heat", "Acids, bases and pH", "Neutralisation"],
    html: `<h3>Why water is unusual</h3><ul><li>High specific heat capacity (4.18 J g⁻¹ °C⁻¹): it heats and cools slowly, moderating climate</li><li>High latent heat of vaporisation: sweating cools us</li><li>Ice is less dense than liquid water, so lakes freeze from the top</li></ul><p>All due to hydrogen bonding.</p>
      <h3>Acids and bases (Brønsted–Lowry)</h3>${grid([box("<b>Acid</b><br>proton (H⁺) donor"), box("<b>Base</b><br>proton (H⁺) acceptor")], 180)}
      <h3>pH</h3><p>pH = −log₁₀[H₃O⁺]. Each 1 unit lower is 10 times more acidic. At 25 °C, neutral pH = 7.</p>
      <h3>Strong vs concentrated</h3><p><b>Strong</b> acids ionise completely (HCl); weak acids partly (ethanoic acid). <b>Concentrated</b> means lots of acid per litre. They're different ideas.</p>
      <h3>Neutralisation</h3>${eg("acid + base → salt + water: HCl + NaOH → NaCl + H₂O")}
      <div class="tip">💡 Amphiprotic substances (like water) can act as acid or base.</div>`,
    bank: [
      ["Why does water have a high specific heat capacity?", "Hydrogen bonds absorb a lot of energy", ["It contains strong ionic bonds", "Its molecules are very heavy ones", "It has metallic bonding throughout"], "Energy goes into breaking H-bonds."],
      ["Why does ice float on water?", "Ice is less dense than liquid water", ["Ice is denser than liquid water", "Ice contains trapped air only", "Water has no hydrogen bonds"], "H-bonds hold ice in an open lattice."],
      ["What is a Brønsted–Lowry acid?", "A proton donor", ["A proton acceptor", "An electron donor", "A neutron donor"], "It gives H⁺."],
      ["How much more acidic is pH 3 than pH 5?", "100 times", ["2 times", "10 times", "1000 times"], "Two units = 10²."],
      ["What does 'strong acid' mean?", "It ionises completely in water", ["It is very concentrated", "It has a pH of exactly 0", "It reacts with all metals"], "Strength ≠ concentration."],
      ["What are the products of neutralisation?", "A salt and water", ["A base and hydrogen", "An acid and oxygen", "Carbon dioxide only"], "acid + base → salt + water."],
      ["Which substance is amphiprotic?", "Water", ["Hydrochloric acid", "Sodium hydroxide", "Sodium chloride"], "It can donate or accept H⁺."],
      ["What is the pH of a neutral solution at 25 °C?", "7", ["0", "1", "14"], "[H₃O⁺] = 10⁻⁷ M."],
      ["Why does sweating cool the body?", "Evaporation absorbs latent heat", ["Sweat is colder than blood", "Sweat contains ice crystals", "It blocks sunlight from skin"], "High latent heat of vaporisation."],
      ["Which is a weak acid?", "Ethanoic acid", ["Hydrochloric acid", "Nitric acid", "Sulfuric acid"], "It only partly ionises."]
    ] });

  add({ id: "s11c5", unit: "Chemistry", code: "VCE Chemistry Unit 2 · How do chemical reactions shape the natural world?", icon: "🔋", title: "Concentration and redox",
    learn: ["Concentration c = n/V", "Solubility and precipitation", "Oxidation and reduction", "The reactivity series of metals"],
    html: `<h3>Concentration</h3>${eg("c = n / V (mol/L, V in litres) &nbsp;·&nbsp; 0.5 mol in 250 mL → c = 0.5/0.250 = 2.0 M")}<p>Dilution: c₁V₁ = c₂V₂.</p>
      <h3>Solubility</h3><p>Some ionic compounds are insoluble and form precipitates: Ag⁺ + Cl⁻ → AgCl(s).</p>
      <h3>Redox</h3><table class="tbtable"><tr><th>Oxidation</th><td>loss of electrons</td></tr><tr><th>Reduction</th><td>gain of electrons</td></tr></table><p>Remember <b>OIL RIG</b>.</p>${eg("Zn + Cu²⁺ → Zn²⁺ + Cu: zinc is oxidised, copper ions are reduced")}
      <h3>Agents</h3><p>The <b>reductant</b> is oxidised (it gives electrons). The <b>oxidant</b> is reduced (it takes electrons).</p>
      <div class="tip">💡 Corrosion (rusting) is a redox reaction: iron is oxidised by oxygen and water.</div>`,
    bank: [
      ["What is the concentration of 0.5 mol of solute in 250 mL?", "2.0 M", ["0.125 M", "0.5 M", "125 M"], "0.5 ÷ 0.250."],
      ["What does OIL RIG stand for?", "Oxidation Is Loss, Reduction Is Gain", ["Oxygen Is Lost, Reactants In Gas", "Oxidation Is Light, Reduction Is Gas", "Oil Is Lighter, Rust Is Gold"], "Of electrons."],
      ["In Zn + Cu²⁺ → Zn²⁺ + Cu, what is oxidised?", "Zinc", ["Copper ions", "Copper metal", "Nothing"], "Zinc loses electrons."],
      ["What is a reductant?", "A substance that donates electrons", ["A substance that gains electrons", "A substance that is reduced", "A catalyst in a reaction"], "It is oxidised itself."],
      ["How many moles are in 2 L of 0.3 M solution?", "0.6 mol", ["0.15 mol", "6.67 mol", "2.3 mol"], "n = cV."],
      ["What is a precipitate?", "An insoluble solid formed in a solution", ["A gas that is formed in a reaction", "A salt that is dissolved in water", "A strong acid dissolved in water"], "e.g. AgCl."],
      ["100 mL of 2 M solution is diluted to 400 mL. What is the new concentration?", "0.5 M", ["8 M", "2 M", "0.2 M"], "c₂ = (2 × 0.1)/0.4."],
      ["Which process is reduction?", "Cu²⁺ + 2e⁻ → Cu", ["Zn → Zn²⁺ + 2e⁻", "Fe → Fe³⁺ + 3e⁻", "Na → Na⁺ + e⁻"], "Electrons are gained."],
      ["Why can zinc displace copper from copper sulfate?", "Zinc is a stronger reductant than copper", ["Copper is more reactive than zinc", "Zinc is heavier than copper", "Copper sulfate is a strong acid"], "More reactive metals donate electrons more easily."],
      ["Rusting of iron is an example of…", "A redox reaction", ["A neutralisation reaction", "A precipitation reaction", "A physical change only"], "Iron is oxidised."]
    ] });

  /* ===================== PHYSICS ===================== */
  add({ id: "s11p1", unit: "Physics", code: "VCE Physics Unit 1 · How is energy useful to society?", icon: "🔥", title: "Thermodynamics and heat",
    learn: ["Temperature and internal energy", "Specific heat capacity Q = mcΔT", "Latent heat", "Conduction, convection and radiation"],
    html: `<h3>Temperature</h3><p>Temperature measures the average kinetic energy of particles. Kelvin: K = °C + 273. Heat flows from hot to cold until thermal equilibrium.</p>
      <h3>Specific heat capacity</h3>${eg("Q = mcΔT &nbsp;·&nbsp; heating 2 kg of water by 10 °C: Q = 2 × 4200 × 10 = 84 000 J")}
      <h3>Latent heat</h3><p>During a change of state, energy changes the particles' arrangement, not their temperature: Q = mL.</p>
      <h3>Heat transfer</h3><table class="tbtable"><tr><th>Conduction</th><td>particle collisions, mainly in solids</td></tr><tr><th>Convection</th><td>movement of fluids (hot fluid rises)</td></tr><tr><th>Radiation</th><td>electromagnetic waves; no medium needed</td></tr></table>
      <h3>First law</h3><p>Energy is conserved: ΔU = Q − W (heat added minus work done by the system).</p>
      <div class="tip">💡 A temperature–time graph goes flat during melting and boiling.</div>`,
    bank: [
      ["What is 27 °C in kelvin?", "300 K", ["246 K", "27 K", "273 K"], "27 + 273."],
      ["How much energy heats 2 kg of water by 10 °C (c = 4200 J kg⁻¹ °C⁻¹)?", "84 000 J", ["8400 J", "840 J", "21 000 J"], "Q = 2 × 4200 × 10."],
      ["Why does the temperature stay constant while ice melts?", "Energy goes into breaking bonds", ["No energy is being added", "Ice has no specific heat", "The thermometer stops working"], "Latent heat changes the state."],
      ["How does heat reach Earth from the Sun?", "Radiation", ["Conduction", "Convection", "Evaporation"], "Space has no medium."],
      ["What does temperature measure?", "Average kinetic energy of particles", ["Total energy of an object", "Number of particles present", "Mass of an object"], "Hotter = faster particles."],
      ["Which transfer mainly occurs in fluids?", "Convection", ["Conduction", "Radiation", "Insulation"], "Hot fluid rises, cool fluid sinks."],
      ["Why do coastal areas have milder climates?", "Water's high specific heat evens out temperature", ["Sea air contains much less oxygen than inland air", "The ocean reflects all the sunlight back to space", "Waves create extra wind that blows heat away"], "Water heats and cools slowly."],
      ["What is thermal equilibrium?", "Objects in contact at the same temperature", ["An object that has cooled down to 0 K", "An object that has no mass at all", "Two objects that have an equal mass"], "No net heat flow."],
      ["What does a flat section on a heating curve show?", "A change of state", ["The heater was switched off", "The substance is cooling", "An error in measurement"], "Latent heat is being absorbed."],
      ["Which material is the best conductor of heat?", "Copper", ["Wood", "Air", "Wool"], "Metals have free electrons."]
    ] });

  add({ id: "s11p2", unit: "Physics", code: "VCE Physics Unit 1 · How is energy useful to society?", icon: "⚡", title: "Electric circuits",
    learn: ["Charge, current and voltage", "Ohm's law V = IR", "Series and parallel circuits", "Power and energy"],
    html: `<h3>Key quantities</h3><table class="tbtable"><tr><th>Current I</th><td>rate of flow of charge (A)</td></tr><tr><th>Voltage V</th><td>energy per coulomb (V)</td></tr><tr><th>Resistance R</th><td>opposition to current (Ω)</td></tr></table>${eg("V = IR &nbsp;·&nbsp; 12 V across 4 Ω → I = 3 A")}
      <h3>Series vs parallel</h3><table class="tbtable"><tr><th></th><th>Series</th><th>Parallel</th></tr><tr><td>Current</td><td>same everywhere</td><td>splits between branches</td></tr><tr><td>Voltage</td><td>shared</td><td>same across each branch</td></tr><tr><td>Total R</td><td>R₁ + R₂</td><td>1/R = 1/R₁ + 1/R₂</td></tr></table>
      <h3>Power and energy</h3>${eg("P = VI = I²R &nbsp;·&nbsp; E = Pt &nbsp;·&nbsp; a 2000 W heater for 3 h uses 6 kWh")}
      <h3>Safety</h3><p>Fuses and circuit breakers cut excessive current; RCDs cut power when current leaks to earth.</p>
      <div class="tip">💡 Adding resistors in parallel lowers the total resistance.</div>`,
    bank: [
      ["A 6 Ω resistor has 3 A through it. What is the voltage across it?", "18 V", ["2 V", "0.5 V", "9 V"], "V = IR."],
      ["What is the total resistance of 4 Ω and 6 Ω in series?", "10 Ω", ["2.4 Ω", "24 Ω", "2 Ω"], "Add them."],
      ["What is the total resistance of two 6 Ω resistors in parallel?", "3 Ω", ["12 Ω", "6 Ω", "36 Ω"], "1/R = 1/6 + 1/6."],
      ["What is the power of a 240 V device drawing 5 A?", "1200 W", ["48 W", "245 W", "0.02 W"], "P = VI."],
      ["How much energy does a 2 kW heater use in 3 hours?", "6 kWh", ["0.67 kWh", "5 kWh", "2 kWh"], "E = Pt."],
      ["In a series circuit, what is the same through every component?", "Current", ["Voltage", "Resistance", "Power"], "One path for charge."],
      ["In a parallel circuit, what is the same across each branch?", "Voltage", ["Current", "Resistance", "Charge"], "Each branch connects to the supply."],
      ["What does an RCD (safety switch) detect?", "Current leaking to earth", ["Too little voltage", "The time of day", "Room temperature"], "It cuts power fast to prevent electrocution."],
      ["What is voltage?", "Energy per unit of charge", ["Charge per unit time", "Opposition to current", "Power per second"], "Measured in volts (J/C)."],
      ["What happens to total resistance when you add another resistor in parallel?", "It decreases", ["It increases", "It stays the same", "It doubles"], "More paths for current."]
    ] });

  add({ id: "s11p3", unit: "Physics", code: "VCE Physics Unit 1 · How is energy useful to society?", icon: "☢️", title: "Nuclear physics and radiation",
    learn: ["Alpha, beta and gamma radiation", "Half-life", "Fission and fusion", "E = mc² and binding energy"],
    html: `<h3>Radiation types</h3><table class="tbtable"><tr><th>Alpha (α)</th><td>helium nucleus; most ionising; stopped by paper</td></tr><tr><th>Beta (β⁻)</th><td>fast electron; stopped by a few mm of aluminium</td></tr><tr><th>Gamma (γ)</th><td>EM wave; least ionising; reduced by thick lead or concrete</td></tr></table>
      <h3>Half-life</h3><p>The time for half the radioactive nuclei to decay.</p>${eg("80 g with half-life 5 days: 15 days = 3 half-lives → 80 → 40 → 20 → 10 g")}
      <h3>Fission and fusion</h3>${grid([box("<b>Fission</b><br>a heavy nucleus (U-235) splits after absorbing a neutron, releasing energy and more neutrons: a chain reaction"), box("<b>Fusion</b><br>light nuclei (hydrogen) join to form helium, powering the Sun")], 200)}
      <h3>Mass–energy</h3><p>In both, the products have slightly less mass. The missing mass becomes energy: E = mc².</p>
      <div class="tip">💡 Ionising radiation can damage DNA, so exposure is limited by time, distance and shielding.</div>`,
    bank: [
      ["What is an alpha particle?", "A helium nucleus", ["A fast electron", "An electromagnetic wave", "A single neutron"], "2 protons + 2 neutrons."],
      ["Which radiation is stopped by a sheet of paper?", "Alpha", ["Beta", "Gamma", "X-rays"], "It is large and highly ionising."],
      ["A 64 g sample has a half-life of 2 hours. How much remains after 6 hours?", "8 g", ["16 g", "32 g", "4 g"], "Three half-lives."],
      ["What powers the Sun?", "Nuclear fusion", ["Nuclear fission", "Burning of coal", "Chemical batteries"], "Hydrogen fuses into helium."],
      ["What is nuclear fission?", "A heavy nucleus splitting into smaller ones", ["Light nuclei joining together into one", "An electron leaving an atom's shell", "A chemical burning reaction with oxygen"], "e.g. uranium-235."],
      ["Which radiation is the most penetrating?", "Gamma", ["Alpha", "Beta", "Visible light"], "Needs thick lead or concrete."],
      ["What does E = mc² tell us?", "Mass can be converted into energy", ["Energy always equals mass", "Light has a large mass", "Mass is created in reactions"], "A tiny mass gives huge energy."],
      ["What keeps a fission chain reaction going?", "Released neutrons split more nuclei", ["Electrons heating the fuel", "Gamma rays splitting atoms", "Oxygen feeding the reaction"], "Each fission releases more neutrons."],
      ["What is a beta-minus particle?", "A fast-moving electron", ["A helium nucleus", "A gamma photon", "A proton"], "Emitted when a neutron becomes a proton."],
      ["What three factors reduce radiation exposure?", "Time, distance and shielding", ["Speed, colour and size", "Heat, light and sound", "Mass, volume and density"], "Less time, more distance, more shielding."]
    ] });

  add({ id: "s11p4", unit: "Physics", code: "VCE Physics Unit 2 · How does physics help us to understand the world?", icon: "🏃", title: "Describing motion",
    learn: ["Scalars and vectors", "Constant acceleration equations", "Motion graphs", "Falling objects"],
    html: `<h3>Equations of motion (constant acceleration)</h3><table class="tbtable"><tr><td>v = u + at</td></tr><tr><td>s = ut + ½at²</td></tr><tr><td>v² = u² + 2as</td></tr><tr><td>s = ½(u + v)t</td></tr></table>
      ${eg("A car from rest at 3 m/s² for 4 s: v = 12 m/s, s = ½ × 3 × 16 = 24 m")}
      <h3>Graphs</h3><table class="tbtable"><tr><th>Displacement–time</th><td>gradient = velocity</td></tr><tr><th>Velocity–time</th><td>gradient = acceleration; area = displacement</td></tr></table>
      <h3>Falling</h3><p>Near Earth's surface, ignoring air resistance, a = g ≈ 9.8 m/s² downward for all objects.</p>
      <div class="tip">💡 List s, u, v, a and t, tick the three you know, and pick the equation that links them to your unknown.</div>`,
    bank: [
      ["A car accelerates from rest at 3 m/s² for 4 s. What is its final velocity?", "12 m/s", ["7 m/s", "0.75 m/s", "24 m/s"], "v = u + at."],
      ["How far does that car travel in those 4 s?", "24 m", ["12 m", "48 m", "6 m"], "s = ½ × 3 × 4²."],
      ["What does the area under a velocity–time graph give?", "Displacement", ["Acceleration", "Force", "Time"], "Velocity × time."],
      ["A ball is dropped. What is its acceleration (ignoring air resistance)?", "9.8 m/s² downward", ["0 m/s²", "9.8 m/s² upward", "It increases constantly"], "Gravity gives constant acceleration."],
      ["A cyclist slows from 10 m/s to 4 m/s in 3 s. What is the acceleration?", "−2 m/s²", ["2 m/s²", "−6 m/s²", "4.7 m/s²"], "(4 − 10)/3."],
      ["Which quantity is a vector?", "Displacement", ["Distance", "Speed", "Time"], "It has direction."],
      ["Which equation has no time in it?", "v² = u² + 2as", ["v = u + at", "s = ut + ½at²", "s = ½(u + v)t"], "Useful when t is unknown."],
      ["A car at 20 m/s brakes at −5 m/s². How far does it travel before stopping?", "40 m", ["4 m", "100 m", "20 m"], "0 = 400 − 10s."],
      ["What does the gradient of a displacement–time graph give?", "Velocity", ["Acceleration", "Distance", "Force"], "Rise over run."],
      ["Ignoring air resistance, a feather and a hammer dropped together on the Moon…", "Land at the same time", ["The hammer lands first", "The feather lands first", "Neither falls at all"], "Same acceleration with no air."]
    ] });

  add({ id: "s11p5", unit: "Physics", code: "VCE Physics Unit 2 · How does physics help us to understand the world?", icon: "🚀", title: "Forces, momentum and energy",
    learn: ["Newton's three laws", "Momentum and impulse", "Work, kinetic and potential energy", "Conservation laws"],
    html: `<h3>Newton's laws</h3><ol><li>An object keeps its velocity unless a net force acts (inertia).</li><li>F<sub>net</sub> = ma.</li><li>Forces come in equal and opposite pairs acting on different objects.</li></ol>
      <h3>Momentum and impulse</h3>${eg("p = mv &nbsp;·&nbsp; impulse = FΔt = Δp")}<p>Airbags and crumple zones increase collision time, which reduces force for the same change in momentum. Momentum is conserved in collisions.</p>
      <h3>Energy</h3><table class="tbtable"><tr><th>Work</th><td>W = Fs</td></tr><tr><th>Kinetic</th><td>Eₖ = ½mv²</td></tr><tr><th>Gravitational potential</th><td>Eₚ = mgh</td></tr><tr><th>Power</th><td>P = W/t</td></tr></table>
      <div class="tip">💡 Momentum is always conserved in collisions; kinetic energy is only conserved in elastic collisions.</div>`,
    bank: [
      ["What net force accelerates a 1200 kg car at 2 m/s²?", "2400 N", ["600 N", "1202 N", "24 000 N"], "F = ma."],
      ["What is the momentum of a 1200 kg car moving at 15 m/s?", "18 000 kg m/s", ["80 kg m/s", "1215 kg m/s", "135 000 kg m/s"], "p = mv."],
      ["Why do airbags reduce injury?", "They increase the time of the collision", ["They reduce the car's momentum before impact", "They make the car lighter", "They increase the force on the person"], "Same Δp over longer time means less force."],
      ["How much work is done pushing a box 4 m with a 50 N force?", "200 J", ["12.5 J", "54 J", "46 J"], "W = Fs."],
      ["What is the kinetic energy of a 2 kg ball at 3 m/s?", "9 J", ["6 J", "18 J", "3 J"], "½ × 2 × 9."],
      ["What is always conserved in a collision?", "Momentum", ["Kinetic energy", "Velocity", "Speed"], "Kinetic energy only in elastic collisions."],
      ["When you push on a wall, what does the wall do?", "Pushes back with an equal force", ["Nothing at all", "Pulls you towards it", "Pushes back twice as hard"], "Newton's third law."],
      ["What is impulse equal to?", "Change in momentum", ["Mass times acceleration", "Force times distance", "Energy per second"], "FΔt = Δp."],
      ["A 60 kg climber rises 10 m. What is the gain in Eₚ (g = 9.8)?", "5880 J", ["600 J", "70 J", "588 J"], "mgh."],
      ["A machine does 600 J of work in 4 s. What is its power?", "150 W", ["2400 W", "604 W", "596 W"], "P = W/t."]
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
  window.TB_SCI11 = { key: "sci11", year: 11, title: "Year 11 Science", short: "Science", icon: "🔬", curriculum: "VCE Biology, Chemistry and Physics Units 1 and 2 (core key knowledge)", chapters, units };
})();
