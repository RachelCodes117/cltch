/* Cltch Textbook: Year 10 Science
   Written for Cltch. Chapters cover the Year 10 topics of the Victorian Curriculum F–10 Version 2.0, Science Levels 9 and 10.
   Lessons and questions are original. */
(function () {
  const SH = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const box = (t, c) => `<div style="border:1.5px solid var(--line);border-radius:10px;padding:10px 12px;background:${c || "var(--surface-2)"}">${t}</div>`;
  const grid = (items, cols) => `<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(${cols || 150}px,1fr));gap:8px;margin:6px 0 12px">${items.join("")}</div>`;
  const flow = steps => `<div style="display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin:8px 0 12px">${steps.map((s, i) => `<span style="background:var(--accent-soft);border:1.5px solid var(--accent);border-radius:99px;padding:5px 12px;font-weight:600;font-size:13px">${s}</span>${i < steps.length - 1 ? '<span aria-hidden="true">→</span>' : ""}`).join("")}</div>`;
  const eg = t => `<div class="ex">${t}</div>`;
  const punnett = (p1, p2) => { const g1 = p1.split(""), g2 = p2.split(""); const cell = (a, b) => [a, b].sort((x, y) => (x === x.toUpperCase() ? -1 : 1) - (y === y.toUpperCase() ? -1 : 1)).join(""); return `<table class="tbtable" style="max-width:220px;margin:6px auto 12px;text-align:center"><tr><th></th><th>${g2[0]}</th><th>${g2[1]}</th></tr>${g1.map(a => `<tr><th>${a}</th><td>${cell(a, g2[0])}</td><td>${cell(a, g2[1])}</td></tr>`).join("")}</table>`; };

  const chapters = [];
  const add = c => chapters.push(c);

  /* ===================== WORKING SCIENTIFICALLY ===================== */
  add({ id: "s10w1", unit: "Working scientifically", code: "Science inquiry · Levels 9–10", icon: "📐", title: "Analysing data and evaluating investigations",
    learn: ["Writing testable hypotheses", "Mean, range and outliers in results", "Correlation versus causation", "Evaluating methods and claims"],
    html: `<h3>Hypotheses</h3><p>A good hypothesis is testable and names both variables: <i>If the temperature of water increases, then sugar will dissolve faster.</i></p>
      <h3>Processing results</h3><ul><li><b>Mean</b>: add the repeated trials and divide by how many.</li><li><b>Outlier</b>: a result far from the others. Check for a mistake and leave it out of the mean (and say so).</li><li><b>Range</b>: shows how spread out repeats are; a small range suggests precise data.</li></ul>
      ${eg("Trials: 12 s, 13 s, 25 s, 12 s → 25 s is an outlier → mean = (12 + 13 + 12) ÷ 3 ≈ 12.3 s")}
      <h3>Correlation is not causation</h3><p>Two variables can rise together without one causing the other. Only a controlled experiment can show cause.</p>
      <h3>Evaluating</h3>${grid([box("<b>Method</b><br>fair test? enough repeats? suitable equipment?"), box("<b>Data</b><br>outliers? large range? enough data points?"), box("<b>Claims</b><br>who funded it? sample size? peer reviewed?")], 160)}
      <div class="tip">💡 Suggest specific improvements: 'Use a data logger to remove reaction-time error' beats 'be more careful'.</div>`,
    bank: [
      ["Which is the best hypothesis?", "If light intensity rises, photosynthesis rate rises", ["Plants are very interesting to study in science class", "Photosynthesis happens in the leaves of most plants", "We will test plants and lights to see what happens"], "It's testable and links the independent and dependent variables."],
      ["Results were 8 s, 9 s, 21 s and 8 s. Which is an outlier?", "21 s", ["8 s", "9 s", "None of them"], "21 s is far from the others."],
      ["What should you do with a clear outlier?", "Check for an error and leave it out of the mean", ["Double it to balance out the other results", "Use it as the main result of the experiment", "Add it to the mean twice to be safe"], "Outliers distort averages."],
      ["Why repeat trials in an experiment?", "To improve reliability and spot outliers", ["To make the experiment take longer", "To change the independent variable", "To avoid writing a conclusion"], "Repeats show whether results are consistent."],
      ["Ice-cream sales and drownings both rise in summer. What does this show?", "Correlation, not necessarily causation", ["Ice-cream definitely causes drowning", "Drowning causes people to buy ice-cream", "The data must be completely wrong"], "Hot weather is a third variable linking both."],
      ["What does a small range in repeated results suggest?", "The data are precise", ["The data are inaccurate", "The experiment was unfair", "There are many outliers"], "Repeats close together = precise."],
      ["Which improvement is the most specific?", "Use a light gate to time the trolley automatically", ["Be a lot more careful next time with the timing", "Do the whole experiment better overall", "Try much harder to get good, accurate results"], "It names exactly what to change and why."],
      ["What does 'peer reviewed' mean?", "Other experts checked it before it was published", ["The research was done by school students", "The research was paid for by a company", "The research was shared widely on social media"], "Peer review is a quality check."],
      ["Which kind of study can show that one variable causes another?", "A controlled experiment", ["A survey of opinions", "An advertisement", "A single observation"], "Controlling variables isolates cause."],
      ["Why be cautious about a study funded by the company selling the product?", "There may be a conflict of interest", ["Company scientists can't do experiments", "All company research is illegal", "Funding makes the data more accurate"], "Funding sources can introduce bias."],
      ["Results: 4.1, 4.3, 4.2 cm. What is the mean?", "4.2 cm", ["4.3 cm", "12.6 cm", "4.0 cm"], "(4.1 + 4.3 + 4.2) ÷ 3 = 4.2."]
    ] });

  /* ===================== BIOLOGICAL SCIENCES ===================== */
  add({ id: "s10b1", unit: "Biological sciences", code: "Genetics · VC2S10U03", icon: "🧬", title: "DNA, genes and chromosomes",
    learn: ["The structure of DNA", "Base pairing rules", "Genes, alleles and chromosomes", "How DNA codes for proteins"],
    html: `<h3>From big to small</h3>${flow(["Cell", "Nucleus", "Chromosome", "Gene", "DNA bases"])}
      <h3>DNA structure</h3><p>DNA is a <b>double helix</b>: two strands twisted together. Each strand has a sugar–phosphate backbone, and the 'rungs' are pairs of <b>bases</b>.</p>
      <table class="tbtable"><tr><th>Adenine (A)</th><td>pairs with Thymine (T)</td></tr><tr><th>Guanine (G)</th><td>pairs with Cytosine (C)</td></tr></table>${eg("Strand: A T G C C A → partner strand: T A C G G T")}
      <h3>Genes and alleles</h3><ul><li>A <b>gene</b> is a section of DNA that codes for a protein (and so a trait).</li><li><b>Alleles</b> are different versions of the same gene, like brown-eye or blue-eye alleles.</li><li>Humans have 46 chromosomes in body cells: 23 pairs, one of each pair from each parent.</li></ul>
      <h3>Proteins</h3><p>The order of bases is read in groups of three (codons). Each codon codes for an amino acid, and amino acids join to make proteins.</p>
      <div class="tip">💡 Remember 'Apple Tree, Car Garage' for A–T and C–G.</div>`,
    bank: [
      ["Which base pairs with adenine?", "Thymine", ["Guanine", "Cytosine", "Uracil"], "A always pairs with T in DNA."],
      ["What shape is a DNA molecule?", "A double helix", ["A single straight line", "A flat circle", "A triple spiral"], "Two strands twist around each other."],
      ["What is a gene?", "A section of DNA that codes for a protein", ["A whole chromosome made of protein", "The nucleus of a cell", "A type of cell found in blood"], "Genes are instructions for proteins."],
      ["What are alleles?", "Different versions of the same gene", ["Two genes on different chromosomes", "The bases A, T, C and G", "Proteins made by a gene"], "e.g. alleles for blue or brown eyes."],
      ["How many chromosomes are in a typical human body cell?", "46", ["23", "92", "12"], "23 pairs."],
      ["What is the partner strand for A T G C?", "T A C G", ["A T G C", "G C A T", "C G T A"], "A–T and G–C pairing."],
      ["Where is DNA mainly found in a human cell?", "In the nucleus", ["In the cell membrane", "In the cytoplasm only", "In the cell wall"], "Chromosomes are in the nucleus."],
      ["How many bases make up one codon?", "Three", ["Two", "Four", "One"], "Each codon is a triplet."],
      ["What do codons code for?", "Amino acids", ["Chromosomes", "Whole cells", "Fatty acids"], "Amino acids link into proteins."],
      ["Why do you share features with both parents?", "Half your chromosomes come from each parent", ["All your genes come from your mother", "Your DNA copies whoever you live with", "Genes are chosen at random by your cells"], "One chromosome of each pair from each parent."],
      ["What makes up the 'backbone' of each DNA strand?", "Sugar and phosphate", ["Pairs of bases", "Chains of amino acids", "Proteins and fats"], "Bases form the rungs; sugar–phosphate forms the sides."]
    ] });

  add({ id: "s10b2", unit: "Biological sciences", code: "Genetics · VC2S10U03", icon: "🔀", title: "Mitosis and meiosis",
    learn: ["Why cells divide", "Mitosis: identical body cells", "Meiosis: sex cells with half the chromosomes", "How meiosis creates variation"],
    html: `<h3>Two kinds of division</h3><table class="tbtable"><tr><th></th><th>Mitosis</th><th>Meiosis</th></tr><tr><td>Purpose</td><td>growth, repair, asexual reproduction</td><td>making sex cells (gametes)</td></tr><tr><td>Divisions</td><td>1</td><td>2</td></tr><tr><td>Cells made</td><td>2</td><td>4</td></tr><tr><td>Chromosomes (humans)</td><td>46 (diploid)</td><td>23 (haploid)</td></tr><tr><td>Genetically</td><td>identical to parent cell</td><td>all different</td></tr></table>
      <h3>Before division</h3><p>DNA <b>replicates</b> (copies itself) so each new cell gets a full set.</p>
      <h3>Fertilisation</h3><p>Sperm (23) + egg (23) → zygote (46). The zygote then divides by mitosis to grow into a whole organism.</p>
      <h3>Variation</h3><p>In meiosis, chromosome pairs swap sections (<b>crossing over</b>) and are shuffled randomly into gametes, so every sex cell is unique.</p>
      <div class="tip">💡 Mi<b>T</b>osis makes <b>T</b>wo identical cells; m<b>EI</b>osis makes <b>EI</b>ggs (and sperm).</div>`,
    bank: [
      ["What is the main purpose of mitosis?", "Growth and repair", ["Making sex cells", "Fertilising an egg", "Creating genetic variation"], "Mitosis makes identical body cells."],
      ["How many cells does meiosis produce from one cell?", "Four", ["Two", "One", "Eight"], "Two divisions give four cells."],
      ["How many chromosomes are in a human sperm cell?", "23", ["46", "92", "12"], "Gametes are haploid."],
      ["How do the cells from mitosis compare with the parent cell?", "Genetically identical", ["All genetically different", "Half the chromosomes", "Twice the chromosomes"], "Mitosis makes clones."],
      ["What happens to DNA before a cell divides?", "It replicates (copies itself)", ["It breaks down completely", "It leaves the nucleus for good", "It turns into protein"], "Each new cell needs a full copy."],
      ["What is crossing over?", "Chromosome pairs swapping sections in meiosis", ["Cells moving across a cell membrane", "Two cells joining together in mitosis", "DNA changing into RNA in the nucleus"], "It mixes alleles and adds variation."],
      ["What forms when a sperm fertilises an egg?", "A zygote", ["A gamete", "A gene", "A chromosome"], "The zygote has 46 chromosomes."],
      ["Which process repairs a cut on your skin?", "Mitosis", ["Meiosis", "Fertilisation", "Crossing over"], "New identical skin cells are made."],
      ["Why are siblings (other than identical twins) genetically different?", "Meiosis makes every gamete unique", ["Mitosis makes all cells different", "Each child has only the mother's genes", "Siblings have different numbers of chromosomes"], "Crossing over and random assortment create variety."],
      ["What does 'haploid' mean?", "Having one set of chromosomes", ["Having two sets of chromosomes", "Having no chromosomes", "Having extra chromosomes"], "Gametes are haploid (23 in humans)."],
      ["How many divisions happen in meiosis?", "Two", ["One", "Three", "Four"], "Meiosis I and meiosis II."]
    ] });

  add({ id: "s10b3", unit: "Biological sciences", code: "Genetics · VC2S10U03", icon: "🟦", title: "Inheritance and Punnett squares",
    learn: ["Dominant and recessive alleles", "Genotype and phenotype", "Homozygous and heterozygous", "Predicting offspring with Punnett squares"],
    html: `<h3>Key words</h3><table class="tbtable"><tr><th>Dominant</th><td>shows up even with one copy (capital letter, B)</td></tr><tr><th>Recessive</th><td>only shows with two copies (lower case, b)</td></tr><tr><th>Genotype</th><td>the alleles: BB, Bb or bb</td></tr><tr><th>Phenotype</th><td>the trait you see: brown or blue</td></tr><tr><th>Homozygous</th><td>two of the same allele: BB or bb</td></tr><tr><th>Heterozygous</th><td>two different alleles: Bb</td></tr></table>
      <h3>Punnett squares</h3><p>Two heterozygous parents (Bb × Bb):</p>${punnett("Bb", "Bb")}
      <p>Results: 1 BB : 2 Bb : 1 bb. So ¾ (75%) show the dominant trait and ¼ (25%) show the recessive trait.</p>
      <h3>Pedigrees</h3><p>Family-tree charts track a trait through generations. Squares = males, circles = females, shaded = has the trait.</p>
      <div class="tip">💡 Each square in a Punnett square is a 25% chance for each child, not a prediction of exactly how many children.</div>`,
    bank: [
      ["What is a genotype?", "The combination of alleles an organism has", ["The physical trait that you can see", "The number of chromosomes in a cell", "The shape of the DNA molecule"], "e.g. Bb."],
      ["What is a phenotype?", "The observable trait", ["The pair of alleles", "The base sequence", "The type of cell division"], "e.g. brown eyes."],
      ["What does heterozygous mean?", "Two different alleles, like Bb", ["Two dominant alleles, like BB", "Two recessive alleles, like bb", "No alleles for that gene"], "Hetero = different."],
      ["Two Bb parents have a child. What is the chance it is bb?", "25%", ["50%", "75%", "0%"], "1 of 4 squares is bb."],
      ["Brown (B) is dominant over blue (b). What colour eyes does a Bb person have?", "Brown", ["Blue", "Green", "Half brown, half blue"], "One dominant allele is enough."],
      ["A BB parent and a bb parent have children. What genotype will all the children have?", "Bb", ["BB", "bb", "A mix of BB and bb"], "Each child gets B from one parent and b from the other."],
      ["Two Bb parents: what fraction of children are expected to show the dominant trait?", "3/4", ["1/4", "1/2", "All of them"], "BB, Bb, Bb show it; bb doesn't."],
      ["When can a recessive trait show in the phenotype?", "Only when there are two recessive alleles", ["Whenever one recessive allele is present", "Only when both parents show it", "Never; recessive traits are always hidden"], "bb is needed."],
      ["In a pedigree chart, what does a shaded circle show?", "A female with the trait", ["A male with the trait", "A female without the trait", "A child who died young"], "Circles = females; shading = trait."],
      ["A Bb parent and a bb parent have a child. What is the chance it is Bb?", "50%", ["25%", "75%", "100%"], "Bb × bb gives 2 Bb : 2 bb."],
      ["What does homozygous recessive mean?", "Two recessive alleles, like bb", ["Two dominant alleles, like BB", "One of each allele, like Bb", "An allele that keeps changing"], "Homo = same."]
    ] });

  add({ id: "s10b4", unit: "Biological sciences", code: "Genetics · Levels 9–10", icon: "⚗️", title: "Mutations and genetic technologies",
    learn: ["What mutations are and what causes them", "Effects of mutations", "Genetic testing and DNA profiling", "Genetic engineering and its ethics"],
    html: `<h3>Mutations</h3><p>A <b>mutation</b> is a change in the DNA sequence. Causes include random copying errors, UV radiation, X-rays and some chemicals (<b>mutagens</b>).</p>
      ${grid([box("<b>Harmful</b><br>e.g. mutations linked to cystic fibrosis or some cancers"), box("<b>Neutral</b><br>no effect on the organism"), box("<b>Helpful</b><br>e.g. a mutation that gives resistance to a disease")], 160)}
      <p>Mutations in sex cells can be passed to offspring; mutations in body cells are not inherited.</p>
      <h3>Genetic technologies</h3><table class="tbtable"><tr><th>Genetic testing</th><td>checks DNA for alleles linked to disease</td></tr><tr><th>DNA profiling</th><td>compares DNA patterns to identify people (forensics, paternity)</td></tr><tr><th>Genetic engineering</th><td>adds or changes genes, e.g. bacteria making human insulin</td></tr><tr><th>Gene editing (CRISPR)</th><td>cuts DNA at a precise spot to change it</td></tr></table>
      <h3>Ethics</h3><p>Questions include privacy of genetic data, safety of GM foods, fairness of access, and where to draw the line in editing human embryos.</p>
      <div class="tip">💡 Mutations create new alleles, and new alleles are the raw material for evolution.</div>`,
    bank: [
      ["What is a mutation?", "A change in the DNA sequence", ["A change in a person's diet", "A new type of cell division", "A protein that copies DNA"], "Mutations alter the base order."],
      ["Which of these can cause mutations?", "UV radiation", ["Drinking water", "Visible light from a lamp", "Sleeping"], "UV is a mutagen."],
      ["Can a mutation be helpful?", "Yes, some give an advantage like disease resistance", ["No, every mutation is always harmful to the body", "No, mutations can never affect any traits at all", "Only in plants, and never in any kind of animal"], "Most are neutral; some help, some harm."],
      ["Which mutations can be passed to offspring?", "Mutations in sex cells", ["Mutations in skin cells", "Mutations in muscle cells", "Mutations in any cell at all"], "Only gametes pass DNA on."],
      ["What is DNA profiling used for?", "Identifying people from their DNA", ["Making new medicines from plants", "Measuring how tall someone will grow", "Counting the cells in a body"], "Used in forensics and paternity tests."],
      ["How is human insulin made for people with diabetes today?", "Genetically engineered bacteria produce it", ["It is collected from human volunteers", "It is extracted from sugar cane", "It is made by mixing chemicals in a lab"], "The human insulin gene is inserted into bacteria."],
      ["What does CRISPR do?", "Cuts DNA at a precise spot so it can be edited", ["Copies an entire organism all at once", "Counts the number of chromosomes in a cell", "Turns DNA directly into proteins"], "It's a gene-editing tool."],
      ["Which is an ethical concern about genetic testing?", "Who can access a person's genetic information", ["Whether DNA has four bases", "How long the test tube is", "Which colour the results are printed in"], "Privacy and discrimination are key issues."],
      ["What is a mutagen?", "Something that causes mutations", ["A protein made by a gene", "A cell that divides by mitosis", "A type of chromosome"], "e.g. UV, X-rays, some chemicals."],
      ["Why are mutations important for evolution?", "They create new alleles for selection to act on", ["They stop living things from changing", "They make every organism identical", "They remove all variation from a species"], "Variation starts with mutation."],
      ["What is a genetically modified (GM) crop?", "A crop with genes added or changed in a lab", ["A crop grown without any water at all", "A crop that grows only during the winter", "A crop picked and packed by machines"], "e.g. pest-resistant cotton."]
    ] });

  add({ id: "s10b5", unit: "Biological sciences", code: "Evolution · Levels 9–10", icon: "🦎", title: "Evolution by natural selection",
    learn: ["Darwin and Wallace's theory", "The steps of natural selection", "Selection pressures", "Speciation and extinction"],
    html: `<h3>The theory</h3><p>Charles Darwin and Alfred Russel Wallace both proposed that species change over time through <b>natural selection</b>.</p>
      <h3>The steps (VISTA)</h3>${flow(["Variation", "Inheritance", "Selection pressure", "Time", "Adaptation"])}
      <ol><li>Individuals in a population vary.</li><li>Variations are inherited.</li><li>Some variations help survival in that environment (selection pressure).</li><li>Survivors reproduce more and pass on helpful alleles.</li><li>Over many generations, the population becomes adapted.</li></ol>
      <h3>Examples</h3><p>Antibiotic-resistant bacteria, cane toads in northern Australia evolving longer legs at the invasion front, and peppered moths darkening in polluted areas.</p>
      <h3>Speciation</h3><p>When populations are separated (by mountains, water or distance) and face different pressures, they can change so much they become separate species.</p>
      <div class="tip">💡 Individuals don't evolve; populations do. An animal can't 'try' to adapt.</div>`,
    bank: [
      ["Who, along with Darwin, proposed the theory of natural selection?", "Alfred Russel Wallace", ["Gregor Mendel", "Isaac Newton", "Marie Curie"], "Wallace reached the same idea independently."],
      ["What must exist in a population for natural selection to happen?", "Variation between individuals", ["Identical individuals", "No predators at all", "A constant food supply"], "Selection acts on differences."],
      ["What is a selection pressure?", "A factor that affects which individuals survive", ["The weight of an animal's whole body", "The force that holds atoms together", "A disease that affects only certain plants"], "e.g. predators, climate, disease."],
      ["Why are many bacteria now resistant to antibiotics?", "Resistant bacteria survived and multiplied", ["Antibiotics make bacteria grow stronger muscles", "Bacteria decided to change their DNA", "Antibiotics turn into new bacteria"], "Selection favoured resistant variants."],
      ["What evolves: individuals or populations?", "Populations", ["Individuals", "Single cells only", "Only plants"], "Allele frequencies change across generations."],
      ["How can a new species form?", "Separated populations change until they can't interbreed", ["One animal decides it wants to become a new species", "Two different species merge into a single species", "Animals change their DNA by exercising every day"], "Isolation and different pressures lead to speciation."],
      ["Cane toads at the front of their spread in Australia have longer legs. Why?", "Faster toads reached new areas and bred there", ["Toads stretched their legs while hopping", "Longer legs were caused by the hot weather", "Scientists bred them to have longer legs"], "Spatial sorting selects for speed."],
      ["What happens to helpful alleles over many generations?", "They become more common in the population", ["They disappear completely", "They stay at exactly the same frequency", "They turn into harmful alleles"], "Survivors pass them on."],
      ["What is an adaptation?", "An inherited trait that helps survival", ["A change an animal makes during its life", "A type of selection pressure", "A disease caused by a mutation"], "e.g. a cactus's spines."],
      ["What does 'extinction' mean?", "A species dying out completely", ["A species splitting in two", "A species moving to a new habitat", "A species growing larger"], "No individuals remain."],
      ["Why can't a giraffe stretch its neck and pass a longer neck to its babies?", "Changes made during life aren't in the DNA", ["Giraffes can't have babies at all", "Stretching makes necks shorter", "Babies always inherit only the father's traits"], "Only inherited variation is selected."]
    ] });

  add({ id: "s10b6", unit: "Biological sciences", code: "Evolution · Levels 9–10", icon: "🦴", title: "Evidence for evolution",
    learn: ["The fossil record", "Comparative anatomy and homologous structures", "DNA and molecular evidence", "Biogeography"],
    html: `<h3>Lines of evidence</h3><table class="tbtable"><tr><th>Fossils</th><td>show life changing over time; deeper rock layers are usually older</td></tr><tr><th>Transitional fossils</th><td>show features of two groups, e.g. <i>Archaeopteryx</i> (reptile and bird)</td></tr><tr><th>Homologous structures</th><td>same bone pattern, different uses: human arm, bat wing, whale flipper</td></tr><tr><th>Vestigial structures</th><td>reduced parts with little or no function, e.g. whale hip bones</td></tr><tr><th>DNA comparison</th><td>more similar DNA = more recent common ancestor</td></tr><tr><th>Biogeography</th><td>unique species on isolated land, e.g. Australia's marsupials</td></tr></table>
      <h3>Dating fossils</h3>${grid([box("<b>Relative dating</b><br>order of rock layers"), box("<b>Absolute (radiometric) dating</b><br>uses the half-life of radioactive isotopes")], 180)}
      <h3>Analogous structures</h3><p>Similar function but different origin (bird wings vs insect wings) are <b>not</b> evidence of close relationship.</p>
      <div class="tip">💡 Many independent lines of evidence all point the same way. That's what makes the theory so strong.</div>`,
    bank: [
      ["What are homologous structures?", "Similar bone patterns used for different jobs", ["Different structures used for the same job", "Structures that no longer have any use", "Bones that have been fossilised in rock"], "e.g. arm, wing, flipper."],
      ["What is a transitional fossil?", "A fossil with features of two different groups", ["A fossil found in the deepest rock layer", "A fossil that is still alive today", "A fossil of a single cell only"], "e.g. Archaeopteryx."],
      ["In undisturbed rock layers, which fossils are usually oldest?", "Those in the deepest layers", ["Those at the very top", "Those in the middle layer", "They are all the same age"], "Layers build up over time."],
      ["What do similar DNA sequences in two species suggest?", "They share a recent common ancestor", ["They live in the same habitat", "They eat exactly the same food", "They evolved completely separately"], "DNA similarity reflects relatedness."],
      ["What is a vestigial structure?", "A reduced body part with little or no function", ["A body part that is still growing and developing", "The strongest bone found in the body", "A body part found only in flowering plants"], "e.g. hip bones in whales."],
      ["Why are bird wings and insect wings not evidence of a close relationship?", "They are analogous: similar job, different origin", ["They are homologous, with the same bones", "Insects evolved directly from early birds", "Birds and insects have identical DNA"], "Analogous structures evolved separately."],
      ["How does radiometric dating work?", "It uses the half-life of radioactive isotopes", ["It counts the growth rings in the fossil", "It measures how heavy the fossil is", "It compares the colours of different fossils"], "Gives an absolute age."],
      ["Why does Australia have so many unique marsupials?", "It was isolated for millions of years", ["Marsupials can live only in hot places", "They were all brought by ships", "No other mammals can survive there"], "Isolation allowed separate evolution."],
      ["What does relative dating tell you?", "Which fossils are older or younger", ["The exact age of a fossil in years", "What the animal ate before it died", "How fast the animal could run or swim"], "It orders events, not exact dates."],
      ["Why is the theory of evolution considered strong?", "Many independent lines of evidence support it", ["It has never actually been tested by anyone", "It is based on just a single fossil", "Scientists simply voted to accept it"], "Fossils, DNA, anatomy and biogeography agree."],
      ["A human arm, a bat wing and a whale flipper share the same bones. What does this suggest?", "They evolved from a common ancestor", ["They all do exactly the same job", "They are vestigial structures", "They were designed separately"], "Homology implies shared ancestry."]
    ] });
  /* ===================== CHEMICAL SCIENCES ===================== */
  add({ id: "s10c1", unit: "Chemical sciences", code: "Periodic table · Levels 9–10", icon: "🧪", title: "The periodic table and electron arrangement",
    learn: ["Groups and periods", "Electron shells and configurations", "Valence electrons and reactivity", "Metals, non-metals and noble gases"],
    html: `<h3>How it's organised</h3>${grid([box("<b>Periods</b> (rows)<br>same number of electron shells"), box("<b>Groups</b> (columns)<br>same number of outer (valence) electrons, so similar properties")], 180)}
      <h3>Electron configuration</h3><p>Shells fill in order: 2, then 8, then 8 (for the first 20 elements).</p><table class="tbtable"><tr><th>Element</th><th>Atomic no.</th><th>Configuration</th></tr><tr><td>Lithium</td><td>3</td><td>2, 1</td></tr><tr><td>Oxygen</td><td>8</td><td>2, 6</td></tr><tr><td>Sodium</td><td>11</td><td>2, 8, 1</td></tr><tr><td>Chlorine</td><td>17</td><td>2, 8, 7</td></tr><tr><td>Calcium</td><td>20</td><td>2, 8, 8, 2</td></tr></table>
      <h3>Families</h3><table class="tbtable"><tr><th>Group 1: alkali metals</th><td>1 valence electron; very reactive; reactivity increases down the group</td></tr><tr><th>Group 17: halogens</th><td>7 valence electrons; reactive non-metals</td></tr><tr><th>Group 18: noble gases</th><td>full outer shell; very unreactive</td></tr></table>
      <p>Mendeleev arranged elements by properties and left gaps for elements not yet discovered, and his predictions proved correct.</p>
      <div class="tip">💡 Atoms react to get a full outer shell, like the noble gases.</div>`,
    bank: [
      ["What do elements in the same group have in common?", "The same number of valence electrons", ["The same number of neutrons", "The same atomic mass number", "The same number of electron shells"], "That gives similar chemical properties."],
      ["What is the electron configuration of sodium (atomic number 11)?", "2, 8, 1", ["2, 9", "8, 2, 1", "2, 1, 8"], "2 + 8 + 1 = 11."],
      ["Why are noble gases so unreactive?", "They have a full outer electron shell", ["They have no electrons at all", "They are always liquids", "They have the most protons"], "Full shells are stable."],
      ["What do elements in the same period share?", "The same number of electron shells", ["The same number of valence electrons", "The same chemical properties", "The same state at room temperature"], "Rows = shells."],
      ["How many valence electrons does chlorine (2, 8, 7) have?", "7", ["17", "8", "2"], "Count the outer shell."],
      ["Which group contains the alkali metals?", "Group 1", ["Group 2", "Group 17", "Group 18"], "Lithium, sodium, potassium…"],
      ["What happens to the reactivity of alkali metals going down the group?", "It increases", ["It decreases", "It stays the same", "It drops to zero"], "The outer electron is further from the nucleus and lost more easily."],
      ["Why did Mendeleev leave gaps in his table?", "For elements not yet discovered", ["Because he ran out of room on the page", "To separate metals from gases", "To mark radioactive elements"], "He predicted their properties correctly."],
      ["What is the configuration of oxygen (atomic number 8)?", "2, 6", ["2, 8", "6, 2", "8"], "2 + 6 = 8."],
      ["Which element is a halogen?", "Fluorine", ["Neon", "Sodium", "Calcium"], "Group 17: F, Cl, Br, I."],
      ["Where are metals found on the periodic table?", "Mostly on the left and in the centre", ["Only on the far right-hand side", "Only in the very top row", "Only in Group 18 with the gases"], "Non-metals are mostly top right."]
    ] });

  add({ id: "s10c2", unit: "Chemical sciences", code: "Periodic table · Levels 9–10", icon: "🔗", title: "Ionic and covalent bonding",
    learn: ["Forming ions", "Ionic bonds between metals and non-metals", "Covalent bonds between non-metals", "Properties of ionic and covalent substances"],
    html: `<h3>Ions</h3><p>Metals <b>lose</b> electrons to form positive ions (Na⁺, Mg²⁺). Non-metals <b>gain</b> electrons to form negative ions (Cl⁻, O²⁻).</p>
      <h3>Ionic bonding</h3><p>A metal transfers electrons to a non-metal, and the opposite charges attract.</p>${eg("Na (2, 8, 1) gives 1 electron to Cl (2, 8, 7) → Na⁺ and Cl⁻ → NaCl")}
      <h3>Covalent bonding</h3><p>Non-metal atoms <b>share</b> pairs of electrons to fill their outer shells.</p>${eg("H₂O: oxygen shares one pair with each hydrogen")}
      <h3>Properties</h3><table class="tbtable"><tr><th></th><th>Ionic (e.g. salt)</th><th>Covalent molecular (e.g. water, CO₂)</th></tr><tr><td>Melting point</td><td>high</td><td>usually low</td></tr><tr><td>Conducts electricity?</td><td>when melted or dissolved</td><td>no</td></tr><tr><td>State at room temp</td><td>solid crystals</td><td>often liquid or gas</td></tr></table>
      <div class="tip">💡 Metal + non-metal → ionic. Non-metal + non-metal → covalent.</div>`,
    bank: [
      ["What happens to electrons in an ionic bond?", "They are transferred from metal to non-metal", ["They are shared equally between atoms", "They are destroyed completely", "They move into the nucleus"], "Transfer creates oppositely charged ions."],
      ["What happens to electrons in a covalent bond?", "They are shared between non-metal atoms", ["They are given away by metal atoms", "They are lost into the surrounding air", "They turn into protons in the nucleus"], "Shared pairs fill outer shells."],
      ["What charge does a sodium ion have?", "+1", ["−1", "+2", "0"], "Sodium loses one electron."],
      ["What charge does an oxide ion have?", "−2", ["+2", "−1", "+6"], "Oxygen gains two electrons to fill its shell."],
      ["Which pair would form an ionic compound?", "Magnesium and oxygen", ["Carbon and oxygen", "Hydrogen and chlorine", "Nitrogen and hydrogen"], "Metal + non-metal."],
      ["Which compound is covalent?", "Carbon dioxide (CO₂)", ["Sodium chloride (NaCl)", "Magnesium oxide (MgO)", "Calcium chloride (CaCl₂)"], "Two non-metals share electrons."],
      ["When does an ionic compound conduct electricity?", "When it is melted or dissolved in water", ["Only when it is a solid crystal", "Never, under any conditions", "Only when it is frozen"], "Ions must be free to move."],
      ["Why does salt have a high melting point?", "Strong attraction between its many ions", ["Its molecules are very small and light", "It has no chemical bonds at all", "It contains a lot of water inside it"], "Ionic lattices take a lot of energy to break."],
      ["Do metals usually gain or lose electrons?", "Lose them", ["Gain them", "Share them", "Neither"], "Forming positive ions."],
      ["How many electrons does a chlorine atom need to fill its outer shell?", "1", ["7", "2", "8"], "2, 8, 7 needs one more."],
      ["What is the formula of the ionic compound formed from Mg²⁺ and Cl⁻?", "MgCl₂", ["MgCl", "Mg₂Cl", "Mg₂Cl₃"], "Two Cl⁻ balance one Mg²⁺."]
    ] });

  add({ id: "s10c3", unit: "Chemical sciences", code: "Chemical reactions · Levels 9–10", icon: "⚖️", title: "Types of reactions and balanced equations",
    learn: ["Balancing chemical equations", "Synthesis and decomposition", "Displacement and precipitation", "Predicting products"],
    html: `<h3>Balancing</h3><p>Atoms are rearranged, never created or destroyed, so each side must have the same number of each atom. Change only the numbers in front (coefficients).</p>${eg("H₂ + O₂ → H₂O &nbsp;(unbalanced) &nbsp;→&nbsp; 2H₂ + O₂ → 2H₂O")}
      <h3>Reaction types</h3><table class="tbtable"><tr><th>Synthesis</th><td>A + B → AB</td><td>2Mg + O₂ → 2MgO</td></tr><tr><th>Decomposition</th><td>AB → A + B</td><td>CaCO₃ → CaO + CO₂</td></tr><tr><th>Single displacement</th><td>A + BC → AC + B</td><td>Zn + CuSO₄ → ZnSO₄ + Cu</td></tr><tr><th>Precipitation</th><td>two solutions form an insoluble solid</td><td>AgNO₃ + NaCl → AgCl(s) + NaNO₃</td></tr><tr><th>Combustion</th><td>fuel + oxygen → CO₂ + H₂O</td><td>CH₄ + 2O₂ → CO₂ + 2H₂O</td></tr></table>
      <h3>Displacement and reactivity</h3><p>A more reactive metal pushes a less reactive metal out of its compound. Zinc displaces copper, but copper can't displace zinc.</p>
      <div class="tip">💡 State symbols: (s) solid, (l) liquid, (g) gas, (aq) dissolved in water.</div>`,
    bank: [
      ["Why must chemical equations be balanced?", "Atoms are not created or destroyed in reactions", ["To make the equation look a lot neater", "Because the products always weigh more", "So that the reactions happen much faster"], "Conservation of mass."],
      ["Which equation is balanced?", "2H₂ + O₂ → 2H₂O", ["H₂ + O₂ → H₂O", "H₂ + O₂ → 2H₂O", "2H₂ + 2O₂ → H₂O"], "4 H and 2 O on each side."],
      ["What type of reaction is CaCO₃ → CaO + CO₂?", "Decomposition", ["Synthesis", "Combustion", "Precipitation"], "One compound breaks into simpler substances."],
      ["What type of reaction is 2Mg + O₂ → 2MgO?", "Synthesis", ["Decomposition", "Displacement", "Precipitation"], "Two substances combine into one."],
      ["What is a precipitate?", "An insoluble solid formed from two solutions", ["A gas that is given off in a reaction", "A liquid that evaporates very quickly", "A metal that dissolves completely in acid"], "e.g. silver chloride."],
      ["Zinc is placed in copper sulfate solution. What happens?", "Zinc displaces copper, which comes out as a solid", ["Nothing, because copper is more reactive", "Copper displaces zinc from the solution", "The solution turns into pure zinc gas fast"], "Zinc is more reactive than copper."],
      ["What does (aq) mean in an equation?", "Dissolved in water", ["A solid", "A gas", "A pure liquid"], "Aqueous solution."],
      ["What are the products of complete combustion of a hydrocarbon?", "Carbon dioxide and water", ["Carbon and hydrogen", "Oxygen and nitrogen", "Methane and oxygen"], "Fuel + O₂ → CO₂ + H₂O."],
      ["When balancing, what are you allowed to change?", "The coefficients in front of formulas", ["The small numbers inside formulas", "The symbols of the elements", "The arrow's direction"], "Changing subscripts changes the substance."],
      ["Copper is placed in zinc sulfate solution. What happens?", "No reaction, because copper is less reactive", ["Copper displaces zinc from the solution", "The copper dissolves into the solution", "A precipitate of copper forms straight away"], "Less reactive metals can't displace more reactive ones."],
      ["How many oxygen atoms are on the right of CH₄ + 2O₂ → CO₂ + 2H₂O?", "4", ["2", "3", "6"], "2 in CO₂ + 2 in 2H₂O."]
    ] });

  add({ id: "s10c4", unit: "Chemical sciences", code: "Chemical reactions · Levels 9–10", icon: "⏱️", title: "Collision theory and reaction rates",
    learn: ["Collision theory and activation energy", "Effects of temperature and concentration", "Surface area and catalysts", "Measuring reaction rates"],
    html: `<h3>Collision theory</h3><p>Particles must <b>collide</b> with enough energy (the <b>activation energy</b>) and the right orientation to react. More successful collisions per second = faster reaction.</p>
      <h3>Factors</h3><table class="tbtable"><tr><th>Temperature ↑</th><td>particles move faster and more collisions have enough energy</td></tr><tr><th>Concentration ↑</th><td>more particles in the same space, so more frequent collisions</td></tr><tr><th>Surface area ↑</th><td>more particles exposed (powder reacts faster than lumps)</td></tr><tr><th>Catalyst</th><td>gives a lower-energy pathway; not used up</td></tr></table>
      <h3>Measuring rate</h3><p>Measure how fast a product forms or a reactant is used up: gas volume collected, mass lost, or time for a colour change.</p>
      <h3>Catalysts in life</h3><p><b>Enzymes</b> are biological catalysts. Catalytic converters in cars speed up the conversion of toxic gases into less harmful ones.</p>
      <div class="tip">💡 A catalyst speeds up a reaction but doesn't change how much product you finally get.</div>`,
    bank: [
      ["According to collision theory, what must happen for particles to react?", "They must collide with enough energy", ["They must stay perfectly still", "They must change colour first", "They must be heated to boiling"], "Successful collisions need the activation energy."],
      ["What is activation energy?", "The minimum energy needed for a reaction", ["The energy released at the end", "The energy stored in a battery", "The total energy of the products"], "It's the energy barrier."],
      ["Why does increasing temperature speed up a reaction?", "Particles move faster and collide with more energy", ["It makes each of the particles much bigger", "It removes the need for any collisions", "It adds more reactant particles to the mix"], "More collisions exceed the activation energy."],
      ["Why does powdered chalk react faster with acid than a lump?", "It has a larger surface area", ["It has a higher temperature", "It contains a catalyst", "It is a different chemical"], "More particles are exposed."],
      ["What does a catalyst do?", "Speeds up a reaction without being used up", ["Slows down a reaction permanently", "Becomes the main product of the reaction", "Increases the total amount of product"], "It lowers the activation energy."],
      ["What are enzymes?", "Biological catalysts", ["Types of fat", "Chemical elements", "Kinds of sugar"], "Proteins that speed up reactions in cells."],
      ["How does increasing concentration affect rate?", "More frequent collisions, so a faster rate", ["Fewer collisions, so a slower rate", "No change in the reaction rate", "It stops the reaction completely"], "More particles per volume."],
      ["Which is a way to measure the rate of a reaction that produces gas?", "Measure the gas volume collected over time", ["Measure the colour of the empty beaker", "Count the number of beakers that are used", "Weigh the empty test tube before you start"], "Gas syringes or upturned cylinders work."],
      ["Why do we store milk in the fridge?", "Cold slows the reactions that spoil it", ["The cold makes the milk more concentrated", "The fridge acts as a catalyst for the milk", "The cold increases the milk's surface area"], "Slower bacterial reactions."],
      ["What do catalytic converters in cars do?", "Speed up turning toxic gases into safer ones", ["Make the car's engine run much hotter", "Store extra fuel for very long trips", "Turn exhaust gases back into petrol again"], "They reduce harmful emissions."],
      ["Does a catalyst change the final amount of product?", "No, only how fast it forms", ["Yes, it always doubles it", "Yes, it halves the product", "Yes, it creates new elements"], "Same products, faster."]
    ] });

  /* ===================== EARTH AND SPACE SCIENCES ===================== */
  add({ id: "s10e1", unit: "Earth and space sciences", code: "The universe · Levels 9–10", icon: "🌌", title: "The Big Bang theory and its evidence",
    learn: ["What the Big Bang theory says", "Red shift and the expanding universe", "Cosmic microwave background radiation", "The age and scale of the universe"],
    html: `<h3>The theory</h3><p>The universe began about <b>13.8 billion years ago</b> in an extremely hot, dense state and has been expanding and cooling ever since. It wasn't an explosion <i>in</i> space; space itself expanded.</p>
      <h3>Evidence</h3><table class="tbtable"><tr><th>Red shift</th><td>light from distant galaxies is stretched to longer (redder) wavelengths, so they're moving away</td></tr><tr><th>Hubble's law</th><td>more distant galaxies are moving away faster, so the universe is expanding</td></tr><tr><th>Cosmic microwave background</th><td>faint radiation from every direction: the leftover 'afterglow' of the early universe</td></tr><tr><th>Abundance of light elements</th><td>the amounts of hydrogen and helium match predictions</td></tr></table>
      <h3>Scale</h3><p>A <b>light-year</b> is the distance light travels in a year (about 9.5 trillion km), so it measures distance, not time. Looking at distant objects means seeing them as they were long ago.</p>
      <div class="tip">💡 Red shift is like the drop in pitch of a siren moving away from you (the Doppler effect).</div>`,
    bank: [
      ["About how old is the universe?", "13.8 billion years", ["4.5 billion years", "13.8 million years", "6000 years"], "4.5 billion is Earth's age."],
      ["What is red shift?", "Light from receding galaxies stretched to longer wavelengths", ["Light from old stars turning red as they slowly cool", "The reddish colour of Mars as it's seen from Earth", "Light from distant stars bending around the Sun"], "It shows galaxies moving away."],
      ["What does Hubble's law show?", "More distant galaxies are moving away faster", ["Closer galaxies are moving away faster", "All galaxies are completely still", "Galaxies orbit around Earth"], "Evidence for expansion."],
      ["What is the cosmic microwave background?", "Leftover radiation from the early universe", ["Microwaves made by human technology", "Light reflected from the Moon", "Heat given off by the Sun"], "It fills all of space."],
      ["What is a light-year a measure of?", "Distance", ["Time", "Brightness", "Speed"], "How far light travels in a year."],
      ["Did the Big Bang happen at one point in space?", "No, space itself expanded everywhere", ["Yes, at the centre of the Milky Way", "Yes, near the Sun", "Yes, at the edge of the universe"], "It was an expansion of space, not an explosion in it."],
      ["What does red shift in almost every galaxy suggest?", "The universe is expanding", ["The universe is shrinking", "Galaxies are getting hotter", "Light is slowing down"], "Galaxies are moving apart."],
      ["Which everyday effect is similar to red shift?", "A siren's pitch dropping as it moves away", ["A torch beam getting brighter up close", "A mirror reflecting your face", "A rainbow appearing after rain"], "The Doppler effect."],
      ["Why does looking at distant galaxies mean looking into the past?", "Their light took a very long time to reach us", ["Telescopes can see into the future", "Distant galaxies are made of old rocks", "Light travels faster from far away"], "We see them as they were."],
      ["Which elements formed in the greatest amounts after the Big Bang?", "Hydrogen and helium", ["Carbon and oxygen", "Iron and gold", "Silicon and nitrogen"], "Heavier elements formed later in stars."],
      ["What makes the Big Bang a scientific theory?", "It explains observations and makes testable predictions", ["It is just a guess that has no evidence behind it", "It was agreed on by a public vote of scientists", "It can never be questioned, changed or tested"], "Theories are well-supported explanations."]
    ] });

  add({ id: "s10e2", unit: "Earth and space sciences", code: "The universe · Levels 9–10", icon: "⭐", title: "Stars, galaxies and the life cycle of stars",
    learn: ["How stars form and shine", "Life cycles of small and massive stars", "Galaxies and the Milky Way", "Where the elements come from"],
    html: `<h3>Birth of a star</h3><p>Gravity pulls a cloud of gas and dust (a <b>nebula</b>) together. As it gets hot and dense enough, <b>nuclear fusion</b> starts: hydrogen fuses into helium, releasing huge amounts of energy.</p>
      <h3>Life cycles</h3>${flow(["Nebula", "Protostar", "Main sequence star"])}
      ${grid([box("<b>Sun-sized star</b><br>red giant → planetary nebula → white dwarf"), box("<b>Massive star</b><br>red supergiant → supernova → neutron star or black hole")], 200)}
      <h3>Galaxies</h3><p>Galaxies are huge systems of billions of stars held by gravity. The Milky Way is a spiral galaxy about 100 000 light-years across. Other types are elliptical and irregular.</p>
      <h3>Star stuff</h3><p>Elements heavier than helium are made in stars by fusion, and the heaviest (like gold) in supernovae. The atoms in your body were made in stars.</p>
      <div class="tip">💡 A star's mass decides its fate. Bigger stars burn hotter, shine brighter and die younger.</div>`,
    bank: [
      ["What is a nebula?", "A cloud of gas and dust where stars form", ["A dead star made mostly of iron and nickel", "A galaxy that has long, curving spiral arms", "A planet that has no atmosphere around it"], "Stars are born in nebulae."],
      ["What process powers stars?", "Nuclear fusion of hydrogen into helium", ["Burning coal and oil", "Nuclear fission of uranium", "Chemical reactions with oxygen"], "Fusion releases enormous energy."],
      ["What will the Sun become at the end of its life?", "A white dwarf", ["A black hole", "A neutron star", "A new galaxy"], "Sun-sized stars don't go supernova."],
      ["What happens to a very massive star at the end of its life?", "It explodes as a supernova", ["It becomes a white dwarf quietly", "It turns into a planet", "It shrinks into a comet"], "Then becomes a neutron star or black hole."],
      ["What type of galaxy is the Milky Way?", "Spiral", ["Elliptical", "Irregular", "Ring"], "It has spiral arms."],
      ["Where were most elements heavier than helium made?", "Inside stars and supernovae", ["In Earth's oceans", "In the atmosphere of Mars", "In the Big Bang only"], "Stars are element factories."],
      ["What decides a star's life cycle?", "Its mass", ["Its colour at birth", "Its distance from Earth", "Its name"], "Mass controls temperature, lifetime and fate."],
      ["Which stars have the shortest lives?", "The most massive stars", ["The smallest stars", "Sun-sized stars", "White dwarfs"], "They burn fuel fastest."],
      ["What holds a galaxy together?", "Gravity", ["Magnetism", "Friction", "Electric charge"], "Gravity binds billions of stars."],
      ["What is a main sequence star?", "A stable star fusing hydrogen in its core", ["A star that has already exploded", "A star made entirely of iron", "A star that orbits around a planet"], "The Sun is a main sequence star."],
      ["What is a black hole?", "A region where gravity is so strong light can't escape", ["A star that has no mass at all, only light and heat", "A dark cloud of dust that floats between the stars", "A hole in Earth's ozone layer over the Antarctic"], "Formed from the collapse of a massive star's core."]
    ] });

  add({ id: "s10e3", unit: "Earth and space sciences", code: "Global systems · Levels 9–10", icon: "🌍", title: "The carbon cycle and climate change",
    learn: ["The carbon cycle", "Human impacts on carbon flows", "Evidence for climate change", "Models, predictions and responses"],
    html: `<h3>The carbon cycle</h3><table class="tbtable"><tr><th>Into the atmosphere</th><td>respiration, decomposition, combustion, volcanoes</td></tr><tr><th>Out of the atmosphere</th><td>photosynthesis; dissolving in oceans</td></tr><tr><th>Long-term stores</th><td>fossil fuels, limestone, ocean sediments, forests</td></tr></table>
      <h3>Human impact</h3><p>Burning fossil fuels and clearing forests move carbon from long-term stores into the atmosphere much faster than natural processes remove it. CO₂ levels have risen from about 280 ppm before industrialisation to over 420 ppm today.</p>
      <h3>Evidence</h3><ul><li>Rising global average temperatures</li><li>Shrinking glaciers and sea ice</li><li>Rising sea levels</li><li>Ocean acidification as CO₂ dissolves</li><li>Ice cores showing CO₂ and temperature linked over 800 000 years</li></ul>
      <h3>Models and responses</h3><p>Climate models use physics and data to project future scenarios. Responses include <b>mitigation</b> (cutting emissions: renewables, efficiency) and <b>adaptation</b> (sea walls, heat-tolerant crops).</p>
      <div class="tip">💡 Weather is day to day; climate is the long-term average over decades.</div>`,
    bank: [
      ["Which process removes CO₂ from the atmosphere?", "Photosynthesis", ["Respiration", "Combustion", "Decomposition"], "Plants absorb CO₂ to make glucose."],
      ["How does burning fossil fuels affect the carbon cycle?", "It quickly releases stored carbon into the air", ["It locks more carbon away deep underground", "It has no effect at all on carbon levels", "It turns CO₂ into oxygen gas in the air"], "Ancient carbon re-enters the air."],
      ["What is ocean acidification?", "Oceans becoming more acidic as they absorb CO₂", ["Oceans becoming saltier from evaporation", "Oceans freezing over in winter", "Oceans being polluted by plastic"], "CO₂ forms carbonic acid in seawater."],
      ["What is the difference between weather and climate?", "Weather is short-term; climate is the long-term average", ["Weather is long-term; climate is what happens each day", "They mean exactly the same thing in science and maths", "Climate only describes how much rain falls in a year"], "Climate spans decades."],
      ["What do ice cores show scientists?", "Past CO₂ levels and temperatures", ["How old the ocean floor is", "How many fish lived in the past", "The shape of ancient continents"], "Trapped air bubbles record past atmospheres."],
      ["Which is an example of climate change mitigation?", "Switching to solar and wind power", ["Building higher sea walls", "Planting heat-tolerant crops", "Moving homes away from coasts"], "Mitigation cuts emissions."],
      ["Which is an example of adaptation?", "Building sea walls to protect coastal towns", ["Using less electricity at home each day", "Replacing old coal power stations", "Driving electric cars instead of petrol"], "Adaptation copes with impacts."],
      ["Roughly what was atmospheric CO₂ before the Industrial Revolution?", "About 280 ppm", ["About 420 ppm", "About 28 ppm", "About 2800 ppm"], "It's now over 420 ppm."],
      ["Why does clearing forests add to climate change?", "Fewer trees absorb CO₂, and burning releases it", ["Trees produce CO₂ when they grow", "Forests make the planet cooler at night", "Cleared land absorbs more carbon"], "Forests are carbon stores."],
      ["What are climate models used for?", "Projecting possible future climates", ["Measuring today's exact weather", "Predicting earthquakes", "Counting the animals in a forest"], "They test scenarios using physics and data."],
      ["Which is a long-term carbon store?", "Limestone rock", ["Car exhaust", "Exhaled breath", "Smoke from a fire"], "Carbon can stay locked in rocks for millions of years."]
    ] });

  /* ===================== PHYSICAL SCIENCES ===================== */
  add({ id: "s10p1", unit: "Physical sciences", code: "Motion · Levels 9–10", icon: "🏎️", title: "Speed, velocity and acceleration",
    learn: ["Distance vs displacement", "Speed vs velocity", "Acceleration", "Reading motion graphs"],
    html: `<h3>Scalars and vectors</h3>${grid([box("<b>Scalar</b><br>size only: distance, speed, mass, time"), box("<b>Vector</b><br>size and direction: displacement, velocity, acceleration, force")], 180)}
      <h3>Formulas</h3><table class="tbtable"><tr><th>Speed</th><td>v = d ÷ t</td><td>m/s</td></tr><tr><th>Acceleration</th><td>a = (v − u) ÷ t</td><td>m/s²</td></tr></table>${eg("A car goes from 0 to 20 m/s in 4 s: a = (20 − 0) ÷ 4 = 5 m/s²")}
      <h3>Graphs</h3><table class="tbtable"><tr><th>Distance–time</th><td>gradient = speed; flat line = stopped</td></tr><tr><th>Velocity–time</th><td>gradient = acceleration; area under the line = distance</td></tr></table>
      <h3>Units</h3><p>To convert km/h to m/s, divide by 3.6: 90 km/h = 25 m/s.</p>
      <div class="tip">💡 Running a full lap of a 400 m track: distance = 400 m, but displacement = 0 (you end where you started).</div>`,
    bank: [
      ["A runner covers 100 m in 12.5 s. What is her average speed?", "8 m/s", ["12.5 m/s", "1250 m/s", "0.125 m/s"], "100 ÷ 12.5 = 8."],
      ["Which quantity is a vector?", "Velocity", ["Speed", "Distance", "Mass"], "Velocity has direction."],
      ["A car speeds up from 10 m/s to 30 m/s in 5 s. What is its acceleration?", "4 m/s²", ["6 m/s²", "8 m/s²", "100 m/s²"], "(30 − 10) ÷ 5 = 4."],
      ["What does a flat line on a distance–time graph show?", "The object is stopped", ["Constant acceleration", "Very high speed", "The object is falling"], "Distance isn't changing."],
      ["What does the gradient of a velocity–time graph show?", "Acceleration", ["Distance", "Speed", "Mass"], "Change in velocity ÷ time."],
      ["What is 72 km/h in m/s?", "20 m/s", ["72 m/s", "7.2 m/s", "259 m/s"], "72 ÷ 3.6 = 20."],
      ["You run one full lap of a 400 m track. What is your displacement?", "0 m", ["400 m", "800 m", "200 m"], "You end where you started."],
      ["What is the difference between speed and velocity?", "Velocity includes direction", ["Speed includes direction", "They're measured in different units", "Velocity is always slower"], "Same size, plus direction."],
      ["What does the area under a velocity–time graph give?", "Distance travelled", ["Acceleration", "Time taken", "Force applied"], "Speed × time."],
      ["A bike slows from 12 m/s to 4 m/s in 2 s. What is its acceleration?", "−4 m/s²", ["4 m/s²", "8 m/s²", "−8 m/s²"], "(4 − 12) ÷ 2 = −4 (decelerating)."],
      ["How far does a car travel at 25 m/s for 8 s?", "200 m", ["33 m", "3.1 m", "17 m"], "d = v × t = 25 × 8."]
    ] });

  add({ id: "s10p2", unit: "Physical sciences", code: "Motion · Levels 9–10", icon: "🍎", title: "Newton's laws of motion",
    learn: ["Newton's first law: inertia", "Newton's second law: F = ma", "Newton's third law: action and reaction", "Applying the laws to real situations"],
    html: `<h3>First law: inertia</h3><p>An object stays at rest, or keeps moving at a constant velocity, unless an <b>unbalanced force</b> acts on it. That's why passengers lurch forward when a bus brakes, and why seatbelts matter.</p>
      <h3>Second law: F = ma</h3>${eg("F = m × a &nbsp;·&nbsp; a 1200 kg car accelerating at 3 m/s² needs F = 1200 × 3 = 3600 N")}<p>More force means more acceleration; more mass means less acceleration for the same force.</p>
      <h3>Third law: action–reaction</h3><p>For every force there is an equal and opposite force on the <b>other</b> object. A rocket pushes gas down; the gas pushes the rocket up.</p>
      <h3>Balanced and unbalanced</h3>${grid([box("<b>Balanced forces</b><br>net force = 0: constant velocity (or at rest)"), box("<b>Unbalanced forces</b><br>net force ≠ 0: the object accelerates")], 180)}
      <div class="tip">💡 Weight is a force: W = mg, with g ≈ 9.8 N/kg on Earth.</div>`,
    bank: [
      ["Which law explains why you lurch forward when a bus brakes suddenly?", "Newton's first law (inertia)", ["Newton's second law", "Newton's third law", "The law of conservation of energy"], "Your body keeps moving."],
      ["What force is needed to accelerate a 50 kg box at 2 m/s²?", "100 N", ["25 N", "52 N", "48 N"], "F = 50 × 2."],
      ["A rocket pushes exhaust gas down. Why does it go up?", "The gas pushes back on the rocket with an equal force", ["The air below is much lighter than the rocket", "Gravity switches off during the launch", "The rocket's mass increases as it rises"], "Newton's third law."],
      ["What happens to an object when the forces on it are balanced?", "It stays at rest or keeps a constant velocity", ["It always speeds up in the direction it faces", "It always slows down until it finally stops", "It keeps changing direction in a circle"], "Net force is zero."],
      ["The same force acts on a heavy truck and a light car. Which accelerates more?", "The light car", ["The heavy truck", "They accelerate equally", "Neither accelerates"], "a = F ÷ m."],
      ["What is the weight of a 60 kg person on Earth (g = 9.8 N/kg)?", "588 N", ["60 N", "6.1 N", "69.8 N"], "W = 60 × 9.8."],
      ["A 2000 N net force acts on a 500 kg car. What is its acceleration?", "4 m/s²", ["2500 m/s²", "1500 m/s²", "0.25 m/s²"], "a = 2000 ÷ 500."],
      ["Why do seatbelts save lives?", "They supply the force to stop you moving forward", ["They make the car itself stop more quickly", "They reduce the total mass of the car", "They push the whole car backwards"], "Without them, inertia carries you forward."],
      ["When you push on a wall, what does the wall do?", "Pushes back on you with an equal force", ["Nothing, walls can't exert forces", "Pulls you towards it", "Pushes back with double the force"], "Third law pairs act on different objects."],
      ["A car moves at a steady 60 km/h on a straight road. What is the net force?", "Zero", ["Forwards", "Backwards", "Upwards"], "Constant velocity means balanced forces."],
      ["Which unit is force measured in?", "Newtons (N)", ["Kilograms (kg)", "Joules (J)", "Metres per second (m/s)"], "Named after Isaac Newton."]
    ] });

  add({ id: "s10p3", unit: "Physical sciences", code: "Energy · Levels 9–10", icon: "🔋", title: "Energy conservation, efficiency and electricity generation",
    learn: ["Kinetic and gravitational potential energy", "Conservation of energy", "Calculating efficiency", "How generators make electricity"],
    html: `<h3>Energy formulas</h3><table class="tbtable"><tr><th>Kinetic</th><td>Eₖ = ½mv²</td></tr><tr><th>Gravitational potential</th><td>Eₚ = mgh</td></tr></table>${eg("A 2 kg ball at 5 m/s: Eₖ = ½ × 2 × 5² = 25 J")}
      <h3>Conservation</h3><p>Energy can't be created or destroyed, only transformed. A falling ball converts Eₚ into Eₖ. Some energy always 'leaks' as heat and sound.</p>
      <h3>Efficiency</h3>${eg("Efficiency = useful energy out ÷ total energy in × 100%")}<p>A light globe uses 60 J and gives 6 J of light: 10% efficient. An LED doing the same job wastes far less as heat.</p>
      <h3>Generating electricity</h3><p>Most generators spin a magnet inside coils of wire (electromagnetic induction). What spins the turbine differs:</p>
      <table class="tbtable"><tr><th>Coal / gas</th><td>burning fuel → steam → turbine</td></tr><tr><th>Hydro</th><td>falling water → turbine</td></tr><tr><th>Wind</th><td>moving air → turbine</td></tr><tr><th>Solar PV</th><td>light → electricity directly (no turbine)</td></tr></table>
      <div class="tip">💡 Double the speed and kinetic energy quadruples, because v is squared.</div>`,
    bank: [
      ["What is the kinetic energy of a 4 kg object moving at 3 m/s?", "18 J", ["12 J", "36 J", "6 J"], "½ × 4 × 3² = 18 J."],
      ["What is the gravitational potential energy of a 2 kg book 1.5 m above the floor (g = 9.8)?", "29.4 J", ["3 J", "19.6 J", "14.7 J"], "2 × 9.8 × 1.5 = 29.4 J."],
      ["What does the law of conservation of energy state?", "Energy can't be created or destroyed, only transformed", ["Energy is always lost whenever it is used by people", "Energy can be created by clever, efficient machines", "Energy disappears forever as heat after it's used"], "Total energy stays constant."],
      ["A motor uses 500 J and does 400 J of useful work. What is its efficiency?", "80%", ["20%", "125%", "40%"], "400 ÷ 500 × 100%."],
      ["Where does 'lost' energy usually go?", "Into heat and sound in the surroundings", ["It is completely destroyed forever", "Back into the power point it came from", "Into making brand-new atoms"], "It's wasted, not destroyed."],
      ["What energy change happens as a ball falls?", "Gravitational potential to kinetic", ["Kinetic to chemical energy", "Electrical to light energy", "Sound to potential energy"], "It loses height, gains speed."],
      ["If a car's speed doubles, what happens to its kinetic energy?", "It quadruples", ["It doubles", "It halves", "It stays the same"], "Eₖ depends on v²."],
      ["How do most power stations generate electricity?", "A turbine spins a magnet inside coils of wire", ["Solar panels heat up a very large battery", "Fuel is turned directly into electric current", "Water is split into hydrogen and oxygen gas"], "Electromagnetic induction."],
      ["Which method of generating electricity doesn't use a turbine?", "Solar photovoltaic panels", ["Coal power stations", "Wind farms", "Hydroelectric dams"], "PV converts light directly."],
      ["Why are LED globes better than old filament globes?", "They waste far less energy as heat", ["They give off more heat for warmth", "They use more electricity to be bright", "They contain a lot more metal"], "Higher efficiency."],
      ["Can any machine be more than 100% efficient?", "No, it can't give out more energy than it takes in", ["Yes, if it's powered by the Sun's solar energy", "Yes, if it runs for a very long time without stopping", "Yes, all brand-new machines are more than 100%"], "That would break conservation of energy."]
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
  window.TB_SCI10 = { key: "sci10", year: 10, title: "Year 10 Science", short: "Science", icon: "🔬", curriculum: "Victorian Curriculum F–10 Version 2.0 · Science Levels 9 and 10 (Year 10 topics)", chapters, units };
})();
