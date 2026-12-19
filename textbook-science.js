/* Cltch Textbook: Year 7 Science
   Written for Cltch. Chapters follow the Victorian Curriculum F–10 Version 2.0, Science Levels 7 and 8.
   Lessons and questions are original. */
(function () {
  const SH = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const box = (t, c) => `<div style="border:1.5px solid var(--line);border-radius:10px;padding:10px 12px;background:${c || "var(--surface-2)"}">${t}</div>`;
  const grid = (items, cols) => `<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(${cols || 150}px,1fr));gap:8px;margin:6px 0 12px">${items.join("")}</div>`;
  const flow = steps => `<div style="display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin:8px 0 12px">${steps.map((s, i) => `<span style="background:var(--accent-soft);border:1.5px solid var(--accent);border-radius:99px;padding:5px 12px;font-weight:600;font-size:13px">${s}</span>${i < steps.length - 1 ? '<span aria-hidden="true">→</span>' : ""}`).join("")}</div>`;
  const eg = t => `<div class="ex">${t}</div>`;
  const sub = s => s.replace(/(\d)/g, "<sub>$1</sub>");

  const chapters = [];
  const add = c => chapters.push(c);

  /* ===================== WORKING SCIENTIFICALLY ===================== */
  add({ id: "sw1", unit: "Working scientifically", code: "Inquiry skills · VC2S8H01", icon: "🥽", title: "Investigating like a scientist",
    learn: ["Staying safe in the lab", "Using a Bunsen burner", "Variables and fair tests", "Hypotheses, observations, inferences and graphs"],
    html: `<h3>Lab safety</h3><ul><li>Wear <b>safety glasses</b> and tie long hair back</li><li>Never eat, drink or taste anything in the lab</li><li>Report spills and breakages to your teacher straight away</li><li>Point test tubes away from people when heating</li></ul>
      <h3>The Bunsen burner</h3>${grid([box("<b>Safety flame 🟡</b><br>Air hole <b>closed</b>. Yellow, easy to see, cooler. Use it when the burner is on but not being used."), box("<b>Heating flame 🔵</b><br>Air hole <b>open</b>. Blue, roaring, much hotter. Use it for heating.")])}
      <h3>Variables</h3><table class="tbtable"><tr><th>Independent variable</th><td>What you <b>change</b> on purpose</td></tr><tr><th>Dependent variable</th><td>What you <b>measure</b></td></tr><tr><th>Controlled variables</th><td>Everything you keep <b>the same</b></td></tr></table>
      ${eg("Does the height of a ramp affect how far a toy car rolls?<br>Independent: ramp height. Dependent: distance rolled. Controlled: same car, same surface, same starting point.")}
      <p>A <b>fair test</b> changes only one variable at a time. Do <b>repeat trials</b> and average the results to make them more <b>reliable</b>.</p>
      <h3>Hypotheses</h3><p>A <b>hypothesis</b> is a testable prediction: <i>If the ramp is higher, then the car will roll further.</i></p>
      <h3>Observation vs inference</h3>${grid([box("<b>Observation</b><br>What you notice with your senses: <i>The liquid turned blue.</i>"), box("<b>Inference</b><br>An explanation of it: <i>A chemical reaction happened.</i>")])}
      <h3>Graphs</h3><p>Use a <b>bar graph</b> for categories (like eye colour) and a <b>line graph</b> for continuous data that changes (like temperature over time). The independent variable goes on the <b>x-axis</b> and the dependent variable on the <b>y-axis</b>.</p>
      <h3>Science changes</h3><p>Scientific ideas can change when new evidence appears. That's a strength of science, not a weakness.</p>
      <div class="tip">💡 Independent = I change it. Dependent = it depends on what I changed.</div>`,
    bank: [
      ["Which flame should a Bunsen burner show when it's not being used?", "The yellow safety flame", ["The blue heating flame", "No flame, with the gas still on", "A purple flame"], "The yellow flame is easy to see, so it's safest when not heating."],
      ["Which Bunsen burner flame is hottest?", "The blue flame with the air hole open", ["The yellow flame", "The flame with the air hole closed", "They're all the same temperature"], "Opening the air hole gives a hot blue flame."],
      ["What is the independent variable?", "The variable you change on purpose", ["The variable you measure", "The variables you keep the same", "The result of the experiment"], "You choose and change the independent variable."],
      ["What is the dependent variable?", "The variable you measure", ["The variable you change", "Something you keep the same", "Your hypothesis"], "It depends on the independent variable."],
      ["You test how water temperature affects how fast sugar dissolves. What is the independent variable?", "Water temperature", ["Time to dissolve", "Amount of sugar", "Size of the cup"], "Temperature is what you change."],
      ["In the same sugar test, which is a controlled variable?", "The amount of sugar", ["Water temperature", "Time to dissolve", "None: you change everything"], "The amount of sugar is kept the same for a fair test."],
      ["What makes a test fair?", "Changing only one variable at a time", ["Changing everything at once", "Doing it only once", "Using different equipment each time"], "Only the independent variable should change."],
      ["Why do scientists repeat trials?", "To make results more reliable", ["To use up equipment", "To get a different answer each time", "Because the first one is always wrong"], "Averaging repeats reduces the effect of random errors."],
      ["Which is a hypothesis?", "If plants get more light, then they will grow taller.", ["Plants are green.", "I like plants.", "Plants grew 5 cm."], "A hypothesis is a testable prediction."],
      ["Which is an observation?", "The mixture fizzed and got warm.", ["A chemical reaction happened.", "The acid reacted with the metal.", "Gas was probably made."], "Observations are what you directly see, hear, feel or smell."],
      ["Which graph suits temperature measured every minute?", "A line graph", ["A bar graph", "A pie chart", "No graph is needed"], "Line graphs show continuous data changing over time."],
      ["What should you do if you break a beaker?", "Tell your teacher straight away", ["Pick up the glass with your hands", "Hide it in the bin", "Keep working"], "Teachers clean up broken glass safely."]
    ] });

  /* ===================== BIOLOGICAL SCIENCES ===================== */
  add({ id: "sb1", unit: "Biological sciences", code: "VC2S8U01", icon: "🦘", title: "Classification and dichotomous keys",
    learn: ["Why we classify living things", "Vertebrates and invertebrates", "Using dichotomous keys", "Scientific names"],
    html: `<h3>Why classify?</h3><p>There are millions of species on Earth. <b>Classification</b> groups living things by shared features, which makes them easier to study, identify and compare.</p>
      <h3>Kingdoms</h3><p>Living things are sorted into large groups called <b>kingdoms</b>, such as <b>animals, plants, fungi</b> and single-celled groups like <b>bacteria</b>.</p>
      <h3>Vertebrates (have a backbone)</h3><table class="tbtable"><tr><th>Mammals</th><td>Hair or fur, feed young milk</td><td>kangaroo, human, platypus</td></tr><tr><th>Birds</th><td>Feathers, beaks, lay hard-shelled eggs</td><td>emu, kookaburra</td></tr><tr><th>Reptiles</th><td>Dry scaly skin, most lay eggs on land</td><td>snake, goanna</td></tr><tr><th>Amphibians</th><td>Moist skin, live in water then on land</td><td>frog, salamander</td></tr><tr><th>Fish</th><td>Gills, fins, scales</td><td>shark, barramundi</td></tr></table>
      <p>Australian mammals include <b>marsupials</b> (young grow in a pouch, like kangaroos and koalas) and <b>monotremes</b> (egg-laying mammals: the platypus and echidna).</p>
      <h3>Invertebrates (no backbone)</h3><p>Over 95% of animals are invertebrates. <b>Arthropods</b> have jointed legs and an exoskeleton: <b>insects</b> have 6 legs and 3 body parts, and <b>arachnids</b> (spiders, scorpions) have 8 legs.</p>
      <h3>Dichotomous keys</h3><p>A <b>dichotomous key</b> identifies an organism by answering a series of questions with <b>two choices</b> each.</p>
      ${eg("1. Does it have a backbone? Yes → go to 2. No → invertebrate<br>2. Does it have feathers? Yes → bird. No → go to 3<br>3. Does it have fur? Yes → mammal. No → go to 4 …")}
      <h3>Scientific names</h3><p><b>Carl Linnaeus</b> created the two-part naming system: <i>Genus species</i>. Humans are <i>Homo sapiens</i>. The genus has a capital letter, and the name is written in italics.</p>
      <div class="tip">💡 Dichotomous means "cut in two". Every step has exactly two options.</div>`,
    bank: [
      ["Why do scientists classify living things?", "To organise them so they're easier to study and identify", ["To decide which ones are the best", "To give them nicknames", "Because the law requires it"], "Grouping by shared features helps us understand diversity."],
      ["What do all vertebrates have?", "A backbone", ["Fur", "Six legs", "Gills"], "Vertebrates are animals with a backbone."],
      ["Which feature is unique to birds?", "Feathers", ["Laying eggs", "A backbone", "Breathing air"], "Many animals lay eggs, but only birds have feathers."],
      ["Which group has moist skin and usually lives in water when young, then on land?", "Amphibians", ["Reptiles", "Mammals", "Fish"], "Frogs start as tadpoles in water."],
      ["What is a marsupial?", "A mammal whose young grow in a pouch", ["An egg-laying reptile", "A type of fish", "An insect with wings"], "Kangaroos, koalas and wombats are marsupials."],
      ["Which animals are monotremes?", "Platypus and echidna", ["Kangaroo and koala", "Emu and cassowary", "Snake and goanna"], "Monotremes are mammals that lay eggs."],
      ["How many legs does an insect have?", "6", ["8", "4", "10"], "Insects have 6 legs and 3 body parts."],
      ["How many legs does a spider have?", "8", ["6", "4", "100"], "Spiders are arachnids, with 8 legs."],
      ["What is a dichotomous key?", "A set of two-choice questions that identifies an organism", ["A key that opens two doors", "A list of all animals in alphabetical order", "A type of microscope"], "Each step splits into exactly two options."],
      ["Who developed the two-part scientific naming system?", "Carl Linnaeus", ["Charles Darwin", "Isaac Newton", "Albert Einstein"], "Linnaeus created binomial names like Homo sapiens."],
      ["What is the scientific name for humans?", "Homo sapiens", ["Homo erectus", "Canis familiaris", "Felis catus"], "Homo is the genus and sapiens is the species."],
      ["About what percentage of animal species are invertebrates?", "Over 95%", ["About 10%", "About 50%", "Exactly 25%"], "Invertebrates like insects make up the vast majority of animals."]
    ] });

  add({ id: "sb2", unit: "Biological sciences", code: "VC2S8U02", icon: "🔬", title: "Cells: the building blocks of life",
    learn: ["Cell theory", "Using a microscope", "Organelles and their jobs", "Plant cells vs animal cells"],
    html: `<h3>Cell theory</h3><ul><li>All living things are made of one or more <b>cells</b></li><li>Cells are the basic unit of life</li><li>All cells come from other cells</li></ul>
      <p>Organisms can be <b>unicellular</b> (one cell, like bacteria) or <b>multicellular</b> (many cells, like you: trillions of them!). <b>Robert Hooke</b> first described "cells" in 1665 after looking at cork through a microscope.</p>
      <h3>Organelles</h3><table class="tbtable"><tr><th>Nucleus</th><td>Control centre; contains DNA</td></tr><tr><th>Cell membrane</th><td>Controls what enters and leaves</td></tr><tr><th>Cytoplasm</th><td>Jelly-like fluid where reactions happen</td></tr><tr><th>Mitochondria</th><td>Release energy from food (respiration)</td></tr><tr><th>Ribosomes</th><td>Make proteins</td></tr><tr><th>Chloroplasts</th><td>Capture sunlight for photosynthesis (plants only)</td></tr><tr><th>Cell wall</th><td>Rigid outer layer for support (plants, not animals)</td></tr><tr><th>Vacuole</th><td>Stores water. Plant cells have one large one.</td></tr></table>
      <h3>Plant vs animal cells</h3>${grid([box("<b>Both have</b><br>Nucleus, cell membrane, cytoplasm, mitochondria, ribosomes"), box("<b>Only plant cells have</b><br>Cell wall, chloroplasts, a large central vacuole")])}
      <h3>Microscopes</h3><p><b>Magnification</b> = eyepiece lens × objective lens. A 10× eyepiece with a 40× objective magnifies <b>400 times</b>. Always start with the lowest power lens.</p>
      <div class="tip">💡 Plants are green because chloroplasts contain the green pigment chlorophyll.</div>`,
    bank: [
      ["According to cell theory, what are all living things made of?", "One or more cells", ["Atoms only, with no cells", "Water only", "Organs only"], "Cells are the basic unit of all life."],
      ["What is a unicellular organism?", "An organism made of just one cell", ["An organism with one organ", "A plant with one leaf", "An animal with one leg"], "Bacteria are unicellular."],
      ["Who first described cells after looking at cork?", "Robert Hooke", ["Carl Linnaeus", "Marie Curie", "Isaac Newton"], "Hooke named 'cells' in 1665."],
      ["Which organelle contains DNA and controls the cell?", "The nucleus", ["The cell wall", "The vacuole", "The cytoplasm"], "The nucleus is the cell's control centre."],
      ["What does the cell membrane do?", "Controls what enters and leaves the cell", ["Makes food from sunlight", "Stores DNA", "Gives the plant its green colour"], "It's a selective barrier around the cell."],
      ["What do mitochondria do?", "Release energy from food", ["Make the cell green", "Store water", "Give the cell a rigid shape"], "Mitochondria carry out respiration to release energy."],
      ["Which organelle carries out photosynthesis?", "Chloroplasts", ["Mitochondria", "Ribosomes", "The nucleus"], "Chloroplasts capture light energy to make sugar."],
      ["Which of these do plant cells have but animal cells don't?", "A cell wall", ["A nucleus", "A cell membrane", "Mitochondria"], "The rigid cell wall supports plant cells."],
      ["What do ribosomes make?", "Proteins", ["Sugar", "DNA", "Cell walls"], "Ribosomes build proteins."],
      ["A microscope has a 10× eyepiece and a 40× objective lens. What is the total magnification?", "400×", ["50×", "4×", "4000×"], "Multiply them: 10 × 40 = 400."],
      ["Which lens should you start with when focusing a microscope?", "The lowest power lens", ["The highest power lens", "Any lens", "No lens"], "Low power makes it easier to find the specimen."],
      ["Why are plant leaves green?", "Chloroplasts contain green chlorophyll", ["Cell walls are painted green", "Water is green", "Mitochondria are green"], "Chlorophyll absorbs light and looks green."]
    ] });

  add({ id: "sb3", unit: "Biological sciences", code: "VC2S8U03", icon: "🫀", title: "Body systems in animals and plants",
    learn: ["Cells, tissues, organs and systems", "Specialised cells", "Human digestive, respiratory and circulatory systems", "Plant systems: roots, stems and leaves"],
    html: `<h3>Levels of organisation</h3>${flow(["Cell", "Tissue", "Organ", "Organ system", "Organism"])}
      ${eg("Muscle cell → muscle tissue → heart → circulatory system → you")}
      <h3>Specialised cells</h3><p>Cells have special shapes for their jobs: <b>red blood cells</b> carry oxygen, <b>nerve cells</b> are long to send messages, <b>root hair cells</b> are long and thin to absorb water.</p>
      <h3>Human systems</h3><table class="tbtable"><tr><th>Digestive</th><td>Breaks down food into nutrients. Mouth → oesophagus → stomach → small intestine (absorbs nutrients) → large intestine (absorbs water)</td></tr><tr><th>Respiratory</th><td>Takes in oxygen and removes carbon dioxide. Gas exchange happens in tiny air sacs called <b>alveoli</b> in the lungs.</td></tr><tr><th>Circulatory</th><td>The <b>heart</b> pumps blood through <b>arteries</b> (away from the heart), <b>veins</b> (back to the heart) and tiny <b>capillaries</b>.</td></tr></table>
      <p>Systems work together: the respiratory system gets oxygen into the blood, and the circulatory system delivers it to every cell.</p>
      <h3>Plant systems</h3><ul><li><b>Roots:</b> anchor the plant and absorb water and minerals</li><li><b>Xylem:</b> tubes that carry water <b>up</b> from the roots</li><li><b>Phloem:</b> tubes that carry sugars around the plant</li><li><b>Leaves:</b> make food by <b>photosynthesis</b>. Tiny pores called <b>stomata</b> let gases in and out.</li></ul>
      ${eg("Photosynthesis: carbon dioxide + water → (light) → glucose + oxygen")}
      <div class="tip">💡 Arteries go Away from the heart. A for Away, A for Artery.</div>`,
    bank: [
      ["What is the correct order of organisation?", "Cell → tissue → organ → organ system → organism", ["Organ → cell → tissue → organism", "Tissue → cell → organ → system", "Organism → organ → cell → tissue"], "Cells form tissues, tissues form organs, and so on."],
      ["What is a tissue?", "A group of similar cells working together", ["A single cell", "A whole organism", "A type of organelle"], "Muscle tissue is made of many muscle cells."],
      ["Why are root hair cells long and thin?", "To absorb more water from the soil", ["To make food", "To carry oxygen", "To send messages"], "A larger surface area absorbs more water."],
      ["Where are most nutrients absorbed into the blood?", "The small intestine", ["The stomach", "The large intestine", "The mouth"], "The small intestine has a huge surface area for absorption."],
      ["What does the large intestine mainly absorb?", "Water", ["Protein", "Oxygen", "Sugar only"], "The large intestine absorbs water from leftover food."],
      ["Where does gas exchange happen in the lungs?", "In the alveoli", ["In the stomach", "In the heart", "In the windpipe only"], "Oxygen enters the blood through tiny air sacs called alveoli."],
      ["Which blood vessels carry blood away from the heart?", "Arteries", ["Veins", "Capillaries", "Xylem"], "A for Away, A for Artery."],
      ["What does the circulatory system do?", "Carries blood, oxygen and nutrients around the body", ["Breaks down food", "Takes in air", "Holds the skeleton together"], "The heart pumps blood through vessels to every cell."],
      ["What does xylem carry in a plant?", "Water, upwards from the roots", ["Sugars to the roots", "Oxygen to the leaves", "Seeds"], "Xylem tubes carry water and minerals up the plant."],
      ["What are stomata?", "Tiny pores in leaves that let gases in and out", ["The roots of a plant", "A plant's flowers", "Plant cell walls"], "Carbon dioxide enters and oxygen leaves through stomata."],
      ["What are the products of photosynthesis?", "Glucose and oxygen", ["Carbon dioxide and water", "Oxygen and nitrogen", "Water and salt"], "Plants use CO₂, water and light to make glucose and oxygen."],
      ["How do the respiratory and circulatory systems work together?", "Lungs get oxygen into the blood, and the heart pumps it to cells", ["They don't interact", "The heart breathes for the lungs", "The lungs digest food"], "Body systems depend on each other."]
    ] });

  add({ id: "sb4", unit: "Biological sciences", code: "VC2S8U04", icon: "🕸️", title: "Ecosystems and food webs",
    learn: ["Producers, consumers and decomposers", "Food chains and food webs", "Energy pyramids", "Biotic and abiotic factors, and changes to populations"],
    html: `<h3>Who's who in an ecosystem</h3><table class="tbtable"><tr><th>Producers</th><td>Make their own food by photosynthesis</td><td>plants, algae</td></tr><tr><th>Herbivores</th><td>Eat plants</td><td>koala, wombat</td></tr><tr><th>Carnivores</th><td>Eat animals</td><td>dingo, eagle</td></tr><tr><th>Omnivores</th><td>Eat plants and animals</td><td>humans, possums</td></tr><tr><th>Decomposers</th><td>Break down dead things, returning nutrients to the soil</td><td>fungi, bacteria, worms</td></tr></table>
      <h3>Food chains and webs</h3>${flow(["Grass", "Grasshopper", "Frog", "Snake", "Eagle"])}
      <p>The arrows show the <b>direction energy flows</b>: from the thing eaten to the thing that eats it. A <b>food web</b> links many food chains together.</p>
      <h3>Energy pyramids</h3><p>Only about <b>10%</b> of the energy at one level passes to the next. The rest is used for living or lost as heat. That's why there are fewer top predators than plants.</p>
      <h3>Biotic and abiotic</h3>${grid([box("<b>Biotic</b><br>Living parts: plants, animals, fungi, bacteria"), box("<b>Abiotic</b><br>Non-living parts: sunlight, water, temperature, soil, air")])}
      <h3>Changes to populations</h3><ul><li><b>Habitat loss</b> from land clearing reduces populations</li><li><b>Introduced species</b> like <b>cane toads</b> (brought to Queensland in 1935), rabbits and foxes can upset food webs</li><li><b>Climate change</b> and <b>seasonal migration</b> shift where animals live</li><li>If one species disappears, others in the web are affected</li></ul>
      <div class="tip">💡 Arrows point to the eater: grass → grasshopper means the grasshopper eats the grass.</div>`,
    bank: [
      ["What is a producer?", "An organism that makes its own food by photosynthesis", ["An animal that eats plants", "An animal that eats meat", "A fungus that breaks things down"], "Plants and algae are producers."],
      ["What does a herbivore eat?", "Plants", ["Meat", "Both plants and meat", "Dead things only"], "Koalas and wombats are herbivores."],
      ["What is an omnivore?", "An animal that eats both plants and animals", ["An animal that only eats insects", "A plant that eats animals", "An animal that doesn't eat"], "Humans are omnivores."],
      ["What do decomposers do?", "Break down dead things and return nutrients to the soil", ["Make food from sunlight", "Hunt other animals", "Pollinate flowers"], "Fungi, bacteria and worms are decomposers."],
      ["In a food chain, what do the arrows show?", "The direction energy flows", ["Which animal is biggest", "Which way animals walk", "Where animals live"], "Arrows point from the food to the eater."],
      ["In 'grass → rabbit → fox', what does the fox eat?", "The rabbit", ["The grass", "Nothing", "Both, directly"], "The arrow points from rabbit to fox."],
      ["About how much energy passes from one level of a food pyramid to the next?", "About 10%", ["About 90%", "100%", "About 50%"], "Most energy is used for living or lost as heat."],
      ["Why are there fewer top predators than plants?", "Less energy is available at higher levels", ["Predators don't need energy", "Plants eat predators", "Predators live longer"], "Only about 10% of energy passes up each level."],
      ["Which is an abiotic factor?", "Temperature", ["A gum tree", "A kangaroo", "Fungi"], "Abiotic factors are non-living."],
      ["Which is a biotic factor?", "Bacteria in the soil", ["Sunlight", "Rainfall", "Rocks"], "Biotic factors are living."],
      ["Why were cane toads a problem after being introduced to Australia?", "They are toxic and spread, harming native predators that eat them", ["They planted too many sugar canes", "They made the soil richer", "They only ate cane beetles, as planned"], "Native animals that eat toads can be poisoned."],
      ["What is the effect of habitat loss on populations?", "Populations usually decrease", ["Populations always increase", "There is no effect", "Animals grow bigger"], "Less habitat means less food and shelter."]
    ] });

  /* ===================== CHEMICAL SCIENCES ===================== */
  add({ id: "sc1", unit: "Chemical sciences", code: "VC2S8U05", icon: "🧊", title: "Particles and states of matter",
    learn: ["The particle model of matter", "Solids, liquids and gases", "Changes of state", "Diffusion, density and gas pressure"],
    html: `<h3>The particle model</h3><p>All matter is made of tiny <b>particles</b> that are always moving. Heating gives particles more <b>kinetic energy</b>, so they move faster.</p>
      <table class="tbtable"><tr><th></th><th>Solid</th><th>Liquid</th><th>Gas</th></tr><tr><th>Particles</th><td>Tightly packed in a pattern</td><td>Close but can slide past each other</td><td>Far apart</td></tr><tr><th>Movement</th><td>Vibrate in place</td><td>Move around</td><td>Move fast in all directions</td></tr><tr><th>Shape</th><td>Fixed</td><td>Takes the shape of its container</td><td>Fills its container</td></tr><tr><th>Squash?</th><td>No</td><td>Hardly</td><td>Yes, easily</td></tr></table>
      <h3>Changes of state</h3>${grid([box("<b>Melting</b>: solid → liquid"), box("<b>Freezing</b>: liquid → solid"), box("<b>Evaporation / boiling</b>: liquid → gas"), box("<b>Condensation</b>: gas → liquid"), box("<b>Sublimation</b>: solid → gas directly (like dry ice)")], 140)}
      <p>Water melts at <b>0 °C</b> and boils at <b>100 °C</b> (at sea level). Particles don't change during a state change; only how they move and how far apart they are.</p>
      <h3>Diffusion</h3><p><b>Diffusion</b> is particles spreading from where there are lots of them to where there are fewer, like perfume spreading across a room. It's faster in gases and when it's hotter.</p>
      <h3>Density</h3>${eg("density = mass ÷ volume<br>Water has a density of 1 g/cm³. Things less dense than water float; denser things sink.")}
      <h3>Gas pressure</h3><p>Gas particles hit the walls of their container, creating <b>pressure</b>. Heating a gas makes particles move faster and hit harder, so pressure rises.</p>
      <div class="tip">💡 Particles in ice and in steam are the same water particles, just moving very differently.</div>`,
    bank: [
      ["What happens to particles when they are heated?", "They gain energy and move faster", ["They get bigger", "They stop moving", "They disappear"], "Heat increases kinetic energy, so particles move faster."],
      ["In which state are particles tightly packed and only vibrate?", "Solid", ["Liquid", "Gas", "Plasma"], "Solid particles vibrate in fixed positions."],
      ["Which state takes the shape of its container but keeps the same volume?", "Liquid", ["Solid", "Gas", "None"], "Liquids flow to fit their container."],
      ["Why can gases be squashed easily?", "Their particles are far apart", ["Their particles are very small", "Gases have no particles", "Gases are always cold"], "There's lots of space between gas particles."],
      ["What is condensation?", "A gas turning into a liquid", ["A liquid turning into a gas", "A solid turning into a liquid", "A liquid turning into a solid"], "Water vapour condensing on a cold window is an example."],
      ["What is sublimation?", "A solid turning straight into a gas", ["A gas turning into a liquid", "A liquid freezing", "A solid melting"], "Dry ice (solid carbon dioxide) sublimes."],
      ["At what temperature does pure water boil at sea level?", "100 °C", ["0 °C", "50 °C", "212 °C"], "Water boils at 100 °C at sea level."],
      ["What is diffusion?", "Particles spreading from high to low concentration", ["Particles getting bigger", "A solid melting", "Gas being squashed"], "Smells spread through a room by diffusion."],
      ["How do you calculate density?", "Mass ÷ volume", ["Volume ÷ mass", "Mass × volume", "Mass + volume"], "Density = mass divided by volume."],
      ["An object has a density of 0.8 g/cm³. Will it float in water?", "Yes, because it's less dense than water", ["No, it will sink", "It will dissolve", "It depends on its colour"], "Water's density is 1 g/cm³, and less dense objects float."],
      ["Why does a sealed gas container's pressure increase when heated?", "Particles move faster and hit the walls harder", ["The particles get bigger", "More particles appear", "The container shrinks"], "Faster particles collide with the walls more often and with more force."],
      ["During melting, what happens to the particles themselves?", "They stay the same, but move more freely", ["They turn into new particles", "They get destroyed", "They shrink"], "A change of state doesn't change the particles, only their arrangement and movement."]
    ] });

  add({ id: "sc2", unit: "Chemical sciences", code: "VC2S8U06", icon: "🧪", title: "Mixtures and separation",
    learn: ["Pure substances and mixtures", "Solutions, solutes and solvents", "Separation techniques", "Separating mixtures in the real world"],
    html: `<h3>Pure substances and mixtures</h3>${grid([box("<b>Pure substance</b><br>Only one type of particle: distilled water, pure gold, oxygen"), box("<b>Mixture</b><br>Two or more substances mixed but not chemically joined: salt water, air, trail mix")])}
      <h3>Solutions</h3><p>A <b>solution</b> forms when a <b>solute</b> dissolves in a <b>solvent</b>. In salt water, salt is the solute and water is the solvent. A substance that dissolves is <b>soluble</b>; one that doesn't (like sand) is <b>insoluble</b>. A <b>suspension</b> has particles that don't dissolve and eventually settle, like muddy water.</p>
      <h3>Separation techniques</h3><table class="tbtable"><tr><th>Filtration</th><td>Separates an insoluble solid from a liquid using filter paper</td><td>sand from water</td></tr><tr><th>Evaporation / crystallisation</th><td>Heat the solution so the solvent evaporates and leaves the solid</td><td>salt from salt water</td></tr><tr><th>Distillation</th><td>Boil the liquid and condense the vapour to collect the pure liquid</td><td>pure water from sea water</td></tr><tr><th>Chromatography</th><td>Separates dissolved colours as they travel up paper at different speeds</td><td>inks in a marker</td></tr><tr><th>Magnetism</th><td>Pulls out magnetic metals</td><td>iron filings from sand</td></tr><tr><th>Sieving</th><td>Separates solids of different sizes</td><td>gravel from sand</td></tr><tr><th>Decanting</th><td>Pour off liquid, leaving the solid behind</td><td>water from settled mud</td></tr></table>
      <h3>In the real world</h3><p>Water treatment uses <b>filtration</b> and settling. Desalination plants make drinking water from sea water. Blood tests separate blood parts using a centrifuge, which spins very fast.</p>
      <div class="tip">💡 Want the solid? Evaporate. Want the liquid? Distil.</div>`,
    bank: [
      ["Which is a pure substance?", "Distilled water", ["Salt water", "Air", "Fruit salad"], "Distilled water contains only water particles."],
      ["Which is a mixture?", "Air", ["Pure gold", "Oxygen gas", "Distilled water"], "Air is a mixture of gases like nitrogen and oxygen."],
      ["In salt water, what is the solute?", "Salt", ["Water", "The container", "Air"], "The solute is what dissolves."],
      ["In salt water, what is the solvent?", "Water", ["Salt", "Sand", "Oil"], "The solvent does the dissolving."],
      ["What does 'insoluble' mean?", "It does not dissolve", ["It dissolves easily", "It's a liquid", "It's poisonous"], "Sand is insoluble in water."],
      ["Which technique separates sand from water?", "Filtration", ["Distillation", "Chromatography", "Magnetism"], "Filter paper traps the sand and lets water through."],
      ["How can you get salt back from salt water?", "Evaporation", ["Filtration", "Magnetism", "Sieving"], "Evaporating the water leaves the salt crystals behind."],
      ["Which technique collects pure water from sea water?", "Distillation", ["Filtration", "Sieving", "Chromatography"], "Boil the water, then condense the vapour to collect pure water."],
      ["Which technique separates the different colours in a marker's ink?", "Chromatography", ["Filtration", "Evaporation", "Decanting"], "Colours travel up the paper at different speeds."],
      ["How would you separate iron filings from sand?", "Use a magnet", ["Filter them", "Evaporate them", "Use chromatography"], "Iron is magnetic, but sand isn't."],
      ["What is a suspension?", "A mixture where undissolved particles eventually settle", ["A clear solution", "A pure substance", "A type of gas"], "Muddy water is a suspension."],
      ["Which technique is used to separate gravel from sand?", "Sieving", ["Distillation", "Chromatography", "Evaporation"], "A sieve lets small sand grains through but keeps gravel."]
    ] });

  add({ id: "sc3", unit: "Chemical sciences", code: "VC2S8U07", icon: "⚛️", title: "Atoms, elements and compounds",
    learn: ["What atoms are", "Elements and the periodic table", "Compounds and chemical formulas", "Molecules vs mixtures"],
    html: `<h3>Atoms</h3><p>Everything is made of <b>atoms</b>, so small that millions would fit across a full stop. Our ideas about atoms have changed over time as scientists found new evidence.</p>
      <h3>Elements</h3><p>An <b>element</b> is made of only one type of atom. There are 118 known elements, arranged in the <b>periodic table</b>. Each has a <b>symbol</b>:</p>
      <table class="tbtable"><tr><td>H hydrogen</td><td>O oxygen</td><td>C carbon</td><td>N nitrogen</td></tr><tr><td>Na sodium</td><td>Fe iron</td><td>Au gold</td><td>Ag silver</td></tr><tr><td>Cu copper</td><td>K potassium</td><td>Cl chlorine</td><td>He helium</td></tr></table>
      <p>Some symbols come from Latin names: <b>Fe</b> from <i>ferrum</i> (iron), <b>Au</b> from <i>aurum</i> (gold).</p>
      <h3>Compounds</h3><p>A <b>compound</b> is two or more different elements <b>chemically joined</b>. A compound's properties can be very different from its elements: sodium (an explosive metal) + chlorine (a toxic gas) = sodium chloride (table salt)!</p>
      <h3>Chemical formulas</h3><table class="tbtable"><tr><th>${sub("H2O")}</th><td>water: 2 hydrogen atoms + 1 oxygen atom</td></tr><tr><th>${sub("CO2")}</th><td>carbon dioxide: 1 carbon + 2 oxygen</td></tr><tr><th>NaCl</th><td>sodium chloride (salt): 1 sodium + 1 chlorine</td></tr><tr><th>${sub("O2")}</th><td>oxygen gas: 2 oxygen atoms joined (an element, not a compound)</td></tr></table>
      <h3>Molecules and mixtures</h3><p>A <b>molecule</b> is two or more atoms joined together, like ${sub("O2")} or ${sub("H2O")}. In a <b>mixture</b>, substances are mixed but <b>not</b> chemically joined, so they can be separated physically.</p>
      <div class="tip">💡 The small number after a symbol tells you how many of that atom there are: ${sub("CO2")} has 2 oxygen atoms.</div>`,
    bank: [
      ["What is an element?", "A substance made of only one type of atom", ["A mixture of two metals", "Any liquid", "Two atoms chemically joined"], "Gold contains only gold atoms."],
      ["What is the chemical symbol for oxygen?", "O", ["Ox", "Og", "Oy"], "Oxygen's symbol is O."],
      ["What is the chemical symbol for iron?", "Fe", ["Ir", "I", "In"], "Fe comes from the Latin word ferrum."],
      ["What is the chemical symbol for gold?", "Au", ["Go", "Gd", "Ag"], "Au comes from the Latin aurum. (Ag is silver.)"],
      ["What is a compound?", "Two or more different elements chemically joined", ["A single type of atom", "A mixture that can be filtered", "A type of metal"], "Water is a compound of hydrogen and oxygen."],
      ["What does the formula H₂O tell you?", "Each water molecule has 2 hydrogen atoms and 1 oxygen atom", ["Water has 2 oxygen atoms", "Water is an element", "Water has 20 atoms"], "The small 2 belongs to the H."],
      ["How many oxygen atoms are in one CO₂ molecule?", "2", ["1", "3", "0"], "CO₂ has 1 carbon and 2 oxygen atoms."],
      ["What is the chemical name for table salt?", "Sodium chloride", ["Sodium oxide", "Calcium carbonate", "Hydrogen chloride"], "NaCl is sodium chloride."],
      ["Where are all the elements organised?", "The periodic table", ["The food pyramid", "A dichotomous key", "The rock cycle"], "The periodic table arranges all known elements."],
      ["Is O₂ (oxygen gas) an element or a compound?", "An element, because it has only oxygen atoms", ["A compound, because it has two atoms", "A mixture", "Neither"], "It's a molecule, but it contains only one type of atom."],
      ["How is a compound different from a mixture?", "A compound's elements are chemically joined; a mixture's are not", ["They are exactly the same", "Mixtures always contain metals", "Compounds can be separated with a filter"], "Mixtures can be separated physically; compounds need chemical reactions."],
      ["Why is salt safe to eat when sodium and chlorine are dangerous?", "A compound can have very different properties from its elements", ["Salt has no sodium in it", "Cooking removes the chlorine", "It isn't safe to eat"], "Chemically joining elements creates a new substance."]
    ] });

  add({ id: "sc4", unit: "Chemical sciences", code: "VC2S8U08", icon: "🔥", title: "Physical and chemical changes",
    learn: ["Physical changes", "Chemical changes and their signs", "Reversible and irreversible changes", "Testing for oxygen, hydrogen and carbon dioxide"],
    html: `<h3>Two kinds of change</h3>${grid([box("<b>Physical change</b><br>No new substance is made. Often reversible.<br><i>Melting ice, dissolving sugar, cutting paper</i>"), box("<b>Chemical change</b><br>A <b>new substance</b> is made. Usually hard to reverse.<br><i>Burning wood, rusting iron, baking a cake</i>")])}
      <h3>Signs of a chemical change</h3><ul><li><b>Gas</b> is produced (bubbles or fizzing)</li><li><b>Colour change</b></li><li><b>Temperature change</b> (gets hot or cold)</li><li>A <b>precipitate</b> forms (a solid appears in a liquid)</li><li><b>Light</b> or a new smell is produced</li></ul>
      <h3>Writing reactions</h3>${eg("reactants → products<br>iron + oxygen → iron oxide (rust)<br>baking soda + vinegar → carbon dioxide + water + sodium acetate")}
      <h3>Gas tests</h3><table class="tbtable"><tr><th>Oxygen</th><td>A glowing splint <b>relights</b></td></tr><tr><th>Hydrogen</th><td>A lit splint makes a <b>squeaky pop</b></td></tr><tr><th>Carbon dioxide</th><td>Turns <b>limewater milky</b> (cloudy)</td></tr></table>
      <div class="tip">💡 Ask yourself: "Is there a NEW substance?" Yes = chemical change. No = physical change.</div>`,
    bank: [
      ["Which is a physical change?", "Ice melting", ["Wood burning", "Iron rusting", "Baking a cake"], "Melted ice is still water. No new substance is made."],
      ["Which is a chemical change?", "Toast burning", ["Butter melting", "Cutting paper", "Dissolving salt"], "Burning makes new substances like carbon and smoke."],
      ["What is the key sign of a chemical change?", "A new substance is made", ["The object changes shape", "The object gets wet", "The object is cut"], "Chemical changes always produce new substances."],
      ["Dissolving sugar in tea is a…", "physical change", ["chemical change", "nuclear change", "change of element"], "The sugar is still sugar. You could get it back by evaporation."],
      ["Which observation suggests a chemical reaction?", "Bubbles of gas appear when two liquids mix", ["Water freezes into ice", "A pencil is snapped in half", "Clay is shaped into a bowl"], "Gas production is a sign of a chemical change."],
      ["What is a precipitate?", "A solid that forms when two liquids react", ["A type of rain", "A gas", "A pure liquid"], "A cloudy solid appearing in a liquid is a precipitate."],
      ["What is rust?", "Iron oxide, made when iron reacts with oxygen and water", ["Dirt on metal", "Melted iron", "A type of paint"], "Rusting is a chemical change."],
      ["What happens with the test for oxygen?", "A glowing splint relights", ["A squeaky pop", "Limewater turns milky", "Nothing happens"], "Oxygen helps things burn, so the splint relights."],
      ["Which gas makes a squeaky pop with a lit splint?", "Hydrogen", ["Oxygen", "Carbon dioxide", "Nitrogen"], "Hydrogen burns with a squeaky pop."],
      ["Which gas turns limewater milky?", "Carbon dioxide", ["Oxygen", "Hydrogen", "Helium"], "This is the classic CO₂ test."],
      ["In 'iron + oxygen → iron oxide', what are the reactants?", "Iron and oxygen", ["Iron oxide", "Only oxygen", "Water"], "Reactants are on the left side of the arrow."],
      ["Why is baking a cake a chemical change?", "New substances form and it can't be turned back into the ingredients", ["The cake gets bigger", "The ingredients are mixed", "It's put in a tin"], "Heating changes the ingredients into new substances."]
    ] });

  /* ===================== EARTH AND SPACE ===================== */
  add({ id: "se1", unit: "Earth and space sciences", code: "VC2S8U12", icon: "🌗", title: "Earth, Sun and Moon",
    learn: ["Day and night", "Why we have seasons", "Phases of the Moon", "Eclipses and tides"],
    html: `<h3>Day and night</h3><p>Earth <b>rotates</b> (spins) on its axis once about every <b>24 hours</b>. The side facing the Sun has day; the other side has night. The Sun only seems to move across the sky because Earth is spinning.</p>
      <h3>A year</h3><p>Earth <b>revolves</b> (orbits) around the Sun once about every <b>365¼ days</b>. The extra quarter-day is why we have a leap year every 4 years.</p>
      <h3>Seasons</h3><p>Seasons happen because Earth's axis is <b>tilted</b> (about 23.5°), <b>not</b> because Earth gets closer to the Sun. When the Southern Hemisphere is tilted towards the Sun (around December), the Sun's rays hit it more directly and days are longer, so it's summer in Australia. At the same time, it's winter in the Northern Hemisphere.</p>
      <h3>Phases of the Moon</h3><p>The Moon doesn't make its own light; it <b>reflects sunlight</b>. As it orbits Earth (about every <b>29.5 days</b>), we see different amounts of its lit side:</p>${flow(["New moon", "Waxing crescent", "First quarter", "Full moon", "Last quarter", "Waning crescent"])}
      <h3>Eclipses</h3>${grid([box("<b>Solar eclipse ☀️</b><br>The <b>Moon</b> passes between the Sun and Earth, blocking the Sun."), box("<b>Lunar eclipse 🌕</b><br>The <b>Earth</b> passes between the Sun and Moon, and its shadow falls on the Moon.")])}
      <h3>Tides</h3><p>Tides are mainly caused by the <b>Moon's gravity</b> pulling on Earth's oceans. Most coasts get <b>two high tides and two low tides</b> roughly every day.</p>
      <div class="tip">💡 Never look directly at the Sun, even during a solar eclipse. Use special eclipse glasses.</div>`,
    bank: [
      ["What causes day and night?", "Earth rotating on its axis", ["Earth orbiting the Sun", "The Moon blocking the Sun", "The Sun turning off"], "Earth spins once about every 24 hours."],
      ["How long does Earth take to orbit the Sun?", "About 365¼ days", ["24 hours", "About 29.5 days", "About 12 hours"], "One orbit is one year."],
      ["Why do we have a leap year every 4 years?", "Earth's orbit takes about 365¼ days", ["The Moon slows down", "To give people a holiday", "The Sun moves closer"], "Four quarter-days add up to one extra day."],
      ["What causes the seasons?", "The tilt of Earth's axis", ["Earth's distance from the Sun", "The Moon's phases", "Clouds"], "Tilt changes how directly sunlight hits each hemisphere."],
      ["When it's summer in Australia, what season is it in Japan?", "Winter", ["Summer", "Spring", "There are no seasons in Japan"], "The hemispheres have opposite seasons."],
      ["Where does moonlight come from?", "Sunlight reflected off the Moon", ["The Moon makes its own light", "Earth's city lights", "Stars behind the Moon"], "The Moon reflects light from the Sun."],
      ["About how long is one full cycle of Moon phases?", "About 29.5 days", ["24 hours", "7 days", "365 days"], "That's roughly one month."],
      ["What happens during a solar eclipse?", "The Moon passes between the Sun and Earth", ["Earth passes between the Sun and Moon", "The Sun goes out", "The Moon disappears forever"], "The Moon blocks the Sun's light."],
      ["What happens during a lunar eclipse?", "Earth's shadow falls on the Moon", ["The Moon blocks the Sun", "The Sun blocks the Moon", "Clouds cover the Moon"], "Earth is between the Sun and Moon."],
      ["What mainly causes ocean tides?", "The Moon's gravity", ["Wind", "Earthquakes", "Whales"], "The Moon's gravity pulls on Earth's oceans."],
      ["Which phase comes right after a new moon?", "Waxing crescent", ["Full moon", "Waning crescent", "Last quarter"], "Waxing means the lit part is growing."],
      ["Why is the Sun's apparent movement across the sky an illusion?", "Earth is the one spinning", ["The Sun moves around Earth", "The Moon pushes the Sun", "Clouds carry the Sun"], "Earth's rotation makes the Sun appear to move."]
    ] });

  add({ id: "se2", unit: "Earth and space sciences", code: "VC2S8U11", icon: "🪨", title: "Rocks and the rock cycle",
    learn: ["Igneous, sedimentary and metamorphic rocks", "How rocks form and change", "Weathering and erosion", "How rock properties affect mining"],
    html: `<h3>Three types of rock</h3><table class="tbtable"><tr><th>Igneous</th><td>Formed when molten rock (magma or lava) cools and hardens</td><td>granite, basalt, pumice</td></tr><tr><th>Sedimentary</th><td>Formed from layers of sediment pressed and cemented together. Often contain fossils.</td><td>sandstone, limestone, shale</td></tr><tr><th>Metamorphic</th><td>Formed when rocks are changed by heat and pressure (without melting)</td><td>marble, slate, quartzite</td></tr></table>
      <h3>Crystal size in igneous rocks</h3>${grid([box("<b>Intrusive</b> (cooled slowly underground)<br>Large crystals, like <b>granite</b>"), box("<b>Extrusive</b> (cooled quickly at the surface)<br>Small crystals, like <b>basalt</b>")])}
      <h3>Metamorphic changes</h3><p>limestone → <b>marble</b>, shale → <b>slate</b>, sandstone → <b>quartzite</b></p>
      <h3>The rock cycle</h3>${flow(["Magma cools → igneous", "Weathering and erosion → sediment", "Compaction → sedimentary", "Heat and pressure → metamorphic", "Melting → magma"])}
      <p>The rock cycle is driven by <b>heat</b> from inside Earth and by <b>energy from the Sun</b>, which powers wind and rain that weather and erode rock. It takes millions of years.</p>
      <h3>Mining</h3><p>The properties of rocks and where minerals are found decide how they're mined. <b>Open-cut mining</b> digs a big pit for minerals near the surface. <b>Underground mining</b> uses tunnels for deep deposits.</p>
      <div class="tip">💡 Fossils are almost always found in sedimentary rock. The heat that forms igneous and metamorphic rock would destroy them.</div>`,
    bank: [
      ["How does igneous rock form?", "When molten rock cools and hardens", ["From layers of sediment", "From heat and pressure without melting", "From dead plants"], "Igneous rock forms from magma or lava."],
      ["Which rock type often contains fossils?", "Sedimentary", ["Igneous", "Metamorphic", "None of them"], "Fossils are preserved in sediment layers."],
      ["How does metamorphic rock form?", "Existing rock is changed by heat and pressure", ["Lava cools quickly", "Sand is washed away", "Molten rock freezes"], "Heat and pressure change rock without melting it."],
      ["Why does granite have large crystals?", "It cooled slowly underground", ["It cooled quickly in the air", "It was squashed", "It contains fossils"], "Slow cooling gives crystals time to grow."],
      ["Which is an extrusive igneous rock with small crystals?", "Basalt", ["Granite", "Marble", "Sandstone"], "Basalt cools quickly at the surface."],
      ["What does limestone turn into under heat and pressure?", "Marble", ["Slate", "Granite", "Basalt"], "Limestone metamorphoses into marble."],
      ["What does shale turn into under heat and pressure?", "Slate", ["Marble", "Pumice", "Sandstone"], "Shale becomes slate."],
      ["Which is a sedimentary rock?", "Sandstone", ["Granite", "Marble", "Basalt"], "Sandstone forms from compacted sand grains."],
      ["What breaks rocks down into sediment?", "Weathering", ["Melting", "Cooling", "Compaction"], "Weathering, then erosion, turns rock into sediment."],
      ["What powers the rock cycle?", "Earth's internal heat and energy from the Sun", ["Only the Moon", "Human mining", "Ocean tides only"], "Internal heat melts and changes rock; the Sun drives weathering."],
      ["What is open-cut mining?", "Digging a large pit for minerals near the surface", ["Mining in deep tunnels", "Mining on the Moon", "Collecting rocks from beaches"], "It's used when deposits are close to the surface."],
      ["Why don't igneous rocks contain fossils?", "The heat of molten rock would destroy them", ["Igneous rock is too young", "Animals avoid igneous rock", "They're too soft"], "Molten rock is far too hot for remains to survive."]
    ] });

  add({ id: "se3", unit: "Earth and space sciences", code: "VC2S8U10", icon: "🌋", title: "Plate tectonics",
    learn: ["Earth's layers", "Continental drift and the evidence for it", "Types of plate boundaries", "Earthquakes, volcanoes and mountains"],
    html: `<h3>Earth's layers</h3>${flow(["Crust (thin, rocky)", "Mantle (hot, slowly flowing rock)", "Outer core (liquid metal)", "Inner core (solid metal)"])}
      <p>The crust and top of the mantle are broken into huge pieces called <b>tectonic plates</b>. <b>Convection currents</b> in the mantle slowly move them a few centimetres a year. Australia moves north about <b>7 cm a year</b>!</p>
      <h3>Continental drift</h3><p>In 1912, <b>Alfred Wegener</b> suggested the continents were once joined in a supercontinent called <b>Pangaea</b>. His evidence:</p><ul><li>Continents fit together like a jigsaw (South America and Africa)</li><li>Matching fossils on continents now oceans apart</li><li>Matching rock layers and mountain ranges</li></ul>
      <p>Many scientists rejected his idea at first. Later evidence from the sea floor showed he was mostly right, which is a great example of science changing with new evidence.</p>
      <h3>Plate boundaries</h3><table class="tbtable"><tr><th>Divergent</th><td>Plates move <b>apart</b>; new crust forms</td><td>Mid-Atlantic Ridge</td></tr><tr><th>Convergent</th><td>Plates move <b>together</b>; mountains, volcanoes, deep trenches</td><td>Himalayas</td></tr><tr><th>Transform</th><td>Plates <b>slide past</b> each other; earthquakes</td><td>San Andreas Fault</td></tr></table>
      <h3>Earthquakes and volcanoes</h3><p>Most happen along plate boundaries, like the <b>Pacific Ring of Fire</b>. Australia sits in the middle of a plate, so it has fewer big earthquakes and no active volcanoes on the mainland.</p>
      <div class="tip">💡 Divergent = Divide. Convergent = Collide. Transform = slide sideways.</div>`,
    bank: [
      ["What is the outermost layer of Earth?", "The crust", ["The mantle", "The outer core", "The inner core"], "The crust is Earth's thin rocky outer layer."],
      ["Which layer of Earth is liquid metal?", "The outer core", ["The inner core", "The crust", "The mantle"], "The inner core is solid; the outer core is liquid."],
      ["What moves tectonic plates?", "Convection currents in the mantle", ["The Moon's gravity", "Ocean waves", "Wind"], "Heat in the mantle creates slow currents that move plates."],
      ["What was Pangaea?", "A supercontinent made of all the continents joined together", ["An ancient volcano", "A type of rock", "A Greek god"], "Wegener proposed the continents were once joined."],
      ["Who proposed the theory of continental drift?", "Alfred Wegener", ["Isaac Newton", "Charles Darwin", "Robert Hooke"], "Wegener proposed it in 1912."],
      ["Which is evidence for continental drift?", "Matching fossils on continents oceans apart", ["The Moon has craters", "Rain falls from clouds", "Earth is round"], "The same fossils on different continents suggest they were once joined."],
      ["What happens at a divergent boundary?", "Plates move apart and new crust forms", ["Plates collide and form mountains", "Plates slide past each other", "Nothing happens"], "Divergent = divide."],
      ["How were the Himalayas formed?", "Two plates colliding at a convergent boundary", ["Plates moving apart", "Erosion by rivers", "A meteorite"], "India pushing into Asia formed the Himalayas."],
      ["What happens at a transform boundary?", "Plates slide past each other", ["Plates move apart", "Plates melt", "Plates stop moving"], "The San Andreas Fault is a transform boundary."],
      ["Where do most earthquakes and volcanoes happen?", "Along plate boundaries", ["In the middle of plates", "Only in Australia", "Only at the North Pole"], "Plate movement at boundaries causes them."],
      ["About how fast does Australia move north?", "About 7 cm a year", ["About 7 km a year", "About 7 m a day", "It doesn't move"], "Australia is carried north by its plate, slowly but steadily."],
      ["Why didn't many scientists accept Wegener's idea at first?", "He couldn't explain what moved the continents", ["He had no evidence at all", "He was an artist", "The continents weren't discovered yet"], "Later evidence about the sea floor and mantle convection supported him."]
    ] });

  add({ id: "se4", unit: "Earth and space sciences", code: "VC2S8U09", icon: "♻️", title: "Earth's resources and sustainability",
    learn: ["Renewable and non-renewable resources", "Fossil fuels and renewable energy", "Risks and benefits of mining and energy production", "Using resources sustainably"],
    html: `<h3>Earth's resources</h3><p>We use Earth's resources for food, water, energy, building and technology.</p>${grid([box("<b>Renewable</b><br>Replaced naturally on a human timescale: sunlight, wind, water, timber (if replanted)"), box("<b>Non-renewable</b><br>Take millions of years to form, so they'll run out: coal, oil, natural gas, minerals")])}
      <p>Whether something counts as renewable depends on the <b>timescale</b>. Soil and groundwater can take so long to replace that they're treated as non-renewable if overused.</p>
      <h3>Fossil fuels</h3><p><b>Coal, oil and gas</b> formed from ancient plants and animals over millions of years. Burning them releases energy but also <b>carbon dioxide</b>, a greenhouse gas that contributes to climate change.</p>
      <h3>Renewable energy</h3><table class="tbtable"><tr><th>Solar</th><td>Panels turn sunlight into electricity</td></tr><tr><th>Wind</th><td>Turbines turn moving air into electricity</td></tr><tr><th>Hydro</th><td>Flowing water spins turbines (like the Snowy Hydro scheme)</td></tr><tr><th>Geothermal</th><td>Heat from inside Earth</td></tr></table>
      <h3>Risks and benefits</h3><p>Mining and energy projects bring jobs, money and products, but can cause pollution, habitat loss and harm to culturally important sites. Decisions should weigh <b>environmental, social, economic and cultural</b> factors.</p>
      <h3>Sustainability</h3><p>Using resources in a way that meets our needs <b>without</b> ruining things for future generations: <b>reduce, reuse, recycle</b>, save water and energy, and switch to renewables.</p>
      <div class="tip">💡 Australia has some of the best sunshine in the world for solar power, and lots of homes now have rooftop panels.</div>`,
    bank: [
      ["Which is a renewable resource?", "Wind", ["Coal", "Oil", "Natural gas"], "Wind is constantly replaced."],
      ["Which is a non-renewable resource?", "Coal", ["Sunlight", "Wind", "Rainwater"], "Coal takes millions of years to form."],
      ["How did fossil fuels form?", "From ancient plants and animals over millions of years", ["From volcanoes last century", "From sea salt", "In factories"], "Buried remains were changed by heat and pressure."],
      ["Which gas released by burning fossil fuels contributes to climate change?", "Carbon dioxide", ["Oxygen", "Helium", "Nitrogen"], "CO₂ is a greenhouse gas."],
      ["How do solar panels make electricity?", "They turn sunlight into electricity", ["They burn coal", "They use wind", "They use ocean tides"], "Solar cells convert light energy into electrical energy."],
      ["What is hydro-electricity?", "Electricity from flowing water spinning turbines", ["Electricity from burning hydrogen", "Electricity from the Sun", "Electricity from coal"], "Dams and rivers power hydro schemes like Snowy Hydro."],
      ["What does 'sustainable' mean?", "Meeting our needs without harming future generations", ["Using as much as possible now", "Only using fossil fuels", "Never using any resources"], "Sustainability looks after the future."],
      ["Which is a benefit of mining?", "It creates jobs and materials we use", ["It always improves habitats", "It never causes pollution", "It creates new fossil fuels"], "Mining has economic benefits, but also environmental costs."],
      ["Which is a risk of mining?", "Habitat loss and pollution", ["Making more sunlight", "Creating more rain", "Making rocks renewable"], "Clearing land and waste can harm environments."],
      ["Why might groundwater be treated as non-renewable?", "It can take a very long time to refill if overused", ["It can never be used", "It isn't real water", "It turns into oil"], "Whether a resource is renewable depends on the timescale."],
      ["Which action is most sustainable?", "Recycling and reducing waste", ["Leaving lights on all day", "Throwing recyclables in general waste", "Using more plastic bags"], "Reduce, reuse and recycle all help."]
    ] });

  /* ===================== PHYSICAL SCIENCES ===================== */
  add({ id: "sp1", unit: "Physical sciences", code: "VC2S8U14", icon: "🏋️", title: "Forces and motion",
    learn: ["What forces are", "Contact and non-contact forces", "Balanced and unbalanced forces", "Gravity, mass and weight"],
    html: `<h3>What is a force?</h3><p>A <b>force</b> is a push or a pull. Forces can make things <b>start moving, stop, speed up, slow down, change direction</b> or <b>change shape</b>. Forces are measured in <b>newtons (N)</b>.</p>
      <h3>Types of forces</h3>${grid([box("<b>Contact forces</b><br>Need to touch: <b>friction</b>, <b>air resistance</b>, pushing, kicking"), box("<b>Non-contact forces</b><br>Act at a distance: <b>gravity</b>, <b>magnetism</b>, <b>static electricity</b>")])}
      <p><b>Friction</b> acts against motion when surfaces rub. It's useful for grip (soccer boot studs!) but wastes energy as heat.</p>
      <h3>Balanced and unbalanced</h3>${grid([box("<b>Balanced forces</b><br>Equal and opposite. No change in motion: the object stays still or keeps moving at the same speed."), box("<b>Unbalanced forces</b><br>One force is bigger. The object speeds up, slows down or changes direction.")])}
      ${eg("Tug of war: both teams pull with 500 N → balanced → no movement.<br>One team pulls with 600 N → unbalanced → the rope moves towards them.")}
      <p><b>Force diagrams</b> use arrows: the direction shows which way the force acts, and the length shows how strong it is.</p>
      <h3>Gravity, mass and weight</h3>${grid([box("<b>Mass</b><br>How much matter is in an object. Measured in <b>kilograms (kg)</b>. Doesn't change on the Moon."), box("<b>Weight</b><br>The force of gravity on an object. Measured in <b>newtons (N)</b>. On Earth, weight ≈ mass × 9.8.")])}
      <p>The Moon's gravity is about <b>1/6</b> of Earth's, so you'd weigh about one-sixth as much there, but your mass would be the same.</p>
      <div class="tip">💡 If something is moving at a steady speed in a straight line, the forces on it are balanced.</div>`,
    bank: [
      ["What is a force?", "A push or a pull", ["A type of energy", "A kind of matter", "A unit of mass"], "Forces are pushes or pulls."],
      ["What unit are forces measured in?", "Newtons (N)", ["Kilograms (kg)", "Metres (m)", "Joules (J)"], "Forces are measured in newtons."],
      ["Which is a non-contact force?", "Gravity", ["Friction", "Air resistance", "A kick"], "Gravity acts at a distance."],
      ["Which is a contact force?", "Friction", ["Magnetism", "Gravity", "Static electricity"], "Friction happens when surfaces touch and rub."],
      ["Why do soccer boots have studs?", "To increase friction and grip", ["To reduce friction", "To make you heavier", "To increase gravity"], "More friction stops you slipping."],
      ["What happens when forces on an object are balanced?", "Its motion doesn't change", ["It always speeds up", "It always changes direction", "It disappears"], "It stays still or keeps moving at the same speed."],
      ["In tug of war, one team pulls with 600 N and the other with 500 N. What happens?", "The rope moves towards the 600 N team", ["Nothing moves", "The rope moves towards the 500 N team", "The rope breaks"], "Unbalanced forces cause movement towards the bigger force."],
      ["In a force diagram, what does the length of an arrow show?", "How strong the force is", ["The object's colour", "How heavy the object is", "Nothing"], "Longer arrows mean bigger forces."],
      ["What is mass?", "The amount of matter in an object", ["The force of gravity on an object", "How fast something moves", "How tall something is"], "Mass is measured in kilograms."],
      ["What is weight?", "The force of gravity acting on an object", ["The amount of matter in an object", "How big something is", "The same as speed"], "Weight is a force, measured in newtons."],
      ["An astronaut goes to the Moon. What happens to her mass?", "It stays the same", ["It becomes one-sixth", "It doubles", "It becomes zero"], "Mass doesn't change. Her weight would be about one-sixth."],
      ["Which force slows down a falling parachute?", "Air resistance", ["Magnetism", "Static electricity", "More gravity"], "The large parachute creates lots of air resistance."]
    ] });

  add({ id: "sp2", unit: "Physical sciences", code: "VC2S8U13", icon: "⚙️", title: "Simple machines",
    learn: ["The six simple machines", "Levers and their three classes", "How machines make work easier", "Simple machines in everyday life"],
    html: `<h3>Simple machines</h3><p>A <b>simple machine</b> changes the size or direction of a force to make a job easier. There are six:</p>
      <table class="tbtable"><tr><th>Lever</th><td>A bar that turns on a pivot (the <b>fulcrum</b>)</td><td>seesaw, crowbar</td></tr><tr><th>Inclined plane</th><td>A ramp</td><td>wheelchair ramp</td></tr><tr><th>Wedge</th><td>Two inclined planes back to back; splits things</td><td>axe, knife</td></tr><tr><th>Screw</th><td>An inclined plane wrapped around a rod</td><td>screw, jar lid</td></tr><tr><th>Pulley</th><td>A wheel with a rope; changes the direction of a force</td><td>flagpole, crane</td></tr><tr><th>Wheel and axle</th><td>A wheel fixed to a rod that turn together</td><td>doorknob, steering wheel</td></tr></table>
      <h3>Three classes of lever</h3><table class="tbtable"><tr><th>1st class</th><td>Fulcrum in the <b>middle</b></td><td>seesaw, scissors</td></tr><tr><th>2nd class</th><td>Load in the <b>middle</b></td><td>wheelbarrow, bottle opener</td></tr><tr><th>3rd class</th><td>Effort in the <b>middle</b></td><td>tweezers, fishing rod, your forearm</td></tr></table>
      <h3>The trade-off</h3><p>Machines don't create energy. They let you use a <b>smaller force over a longer distance</b>. Pushing a box up a long ramp takes less force than lifting it straight up, but you move it further.</p>
      <p><b>Mechanical advantage</b> = load ÷ effort. A mechanical advantage of 4 means the machine multiplies your force by 4.</p>
      <div class="tip">💡 Remember the middle: 1-2-3 = F-L-E (Fulcrum, Load, Effort in the middle).</div>`,
    bank: [
      ["What does a simple machine do?", "Changes the size or direction of a force to make work easier", ["Creates energy from nothing", "Uses electricity", "Removes friction completely"], "Machines make forces easier to apply."],
      ["What is the pivot point of a lever called?", "The fulcrum", ["The load", "The effort", "The axle"], "A lever turns around its fulcrum."],
      ["Which simple machine is a ramp?", "Inclined plane", ["Pulley", "Lever", "Wheel and axle"], "A ramp is an inclined plane."],
      ["An axe blade is an example of which simple machine?", "Wedge", ["Pulley", "Screw", "Wheel and axle"], "A wedge splits things apart."],
      ["What is a screw?", "An inclined plane wrapped around a rod", ["A lever with two fulcrums", "A wheel with a rope", "A flat ramp"], "The thread of a screw is a spiral ramp."],
      ["Which simple machine is used to raise a flag up a flagpole?", "Pulley", ["Wedge", "Screw", "Inclined plane"], "A pulley changes the direction of the force: you pull down and the flag goes up."],
      ["A seesaw is which class of lever?", "1st class (fulcrum in the middle)", ["2nd class", "3rd class", "It isn't a lever"], "The fulcrum sits between the two riders."],
      ["A wheelbarrow is which class of lever?", "2nd class (load in the middle)", ["1st class", "3rd class", "A pulley"], "The wheel is the fulcrum, the load is in the middle, and you lift the handles."],
      ["Tweezers are which class of lever?", "3rd class (effort in the middle)", ["1st class", "2nd class", "A wedge"], "You squeeze in the middle, between the fulcrum and the load."],
      ["Why is it easier to push a box up a ramp than to lift it straight up?", "You use a smaller force over a longer distance", ["The ramp removes gravity", "The box gets lighter", "Ramps create energy"], "That's the trade-off machines make."],
      ["A doorknob is an example of which simple machine?", "Wheel and axle", ["Wedge", "Screw", "Inclined plane"], "Turning the large knob turns the small axle with more force."],
      ["A machine lifts a 400 N load with a 100 N effort. What is its mechanical advantage?", "4", ["40 000", "300", "0.25"], "Mechanical advantage = load ÷ effort = 400 ÷ 100 = 4."]
    ] });

  add({ id: "sp3", unit: "Physical sciences", code: "VC2S8U15 · VC2S8U16", icon: "⚡", title: "Energy and energy transfer",
    learn: ["Forms of energy", "Energy can't be created or destroyed", "Conduction, convection and radiation", "Efficiency and household energy use"],
    html: `<h3>Forms of energy</h3>${grid([box("<b>Kinetic</b><br>Energy of movement"), box("<b>Gravitational potential</b><br>Stored because of height"), box("<b>Elastic potential</b><br>Stored in stretched or squashed things"), box("<b>Chemical</b><br>Stored in food, fuel and batteries"), box("<b>Thermal (heat)</b><br>From particles moving"), box("<b>Electrical, light, sound</b><br>Energy being transferred")], 130)}
      <h3>Conservation of energy</h3><p>Energy <b>can't be created or destroyed</b>; it only changes form. A roller coaster at the top has gravitational potential energy, which turns into kinetic energy as it falls.</p>
      ${eg("Torch: chemical (battery) → electrical → light + thermal")}
      <h3>Heat transfer</h3><table class="tbtable"><tr><th>Conduction</th><td>Through solids by particles bumping into each other</td><td>a metal spoon getting hot in soup</td></tr><tr><th>Convection</th><td>In liquids and gases: hot fluid rises, cool fluid sinks, making a current</td><td>boiling water swirling, a heater warming a room</td></tr><tr><th>Radiation</th><td>Travels as waves; needs no particles, so it works through space</td><td>feeling the Sun's warmth</td></tr></table>
      <p><b>Conductors</b> (like metals) transfer heat well. <b>Insulators</b> (like wool, plastic and air) slow heat transfer.</p>
      <h3>Efficiency</h3><p>Devices never turn all their energy into the useful form. Some is "wasted" as heat or sound. <b>Efficiency</b> = useful energy out ÷ total energy in × 100%. LED globes are much more efficient than old incandescent globes, which waste most energy as heat.</p>
      <h3>Energy at home</h3><p>Electricity bills measure energy in <b>kilowatt-hours (kWh)</b>. Heating, cooling and hot water use the most. Save energy by turning things off at the wall, using LEDs, and closing doors when the heater's on.</p>
      <div class="tip">💡 "Wasted" energy hasn't disappeared. It's just turned into a form we didn't want, usually heat.</div>`,
    bank: [
      ["What type of energy does a moving car have?", "Kinetic energy", ["Elastic energy", "Chemical energy only", "No energy"], "Kinetic energy is energy of movement."],
      ["A book on a high shelf has which type of stored energy?", "Gravitational potential energy", ["Kinetic energy", "Sound energy", "Elastic energy"], "It's stored because of its height."],
      ["What type of energy is stored in a stretched rubber band?", "Elastic potential energy", ["Gravitational energy", "Light energy", "Sound energy"], "Stretching stores elastic energy."],
      ["What type of energy is stored in food?", "Chemical energy", ["Kinetic energy", "Light energy", "Elastic energy"], "Food, fuel and batteries store chemical energy."],
      ["What does the law of conservation of energy say?", "Energy can't be created or destroyed, only changed", ["Energy always runs out", "Energy is created by machines", "Only some energy is real"], "Energy changes form but the total stays the same."],
      ["What are the main energy changes in a torch?", "Chemical → electrical → light and heat", ["Light → chemical → sound", "Kinetic → elastic", "Sound → light"], "The battery's chemical energy becomes electricity, then light and heat."],
      ["How does heat travel through a metal spoon?", "Conduction", ["Convection", "Radiation", "Evaporation"], "Particles pass heat along by bumping into each other."],
      ["How does heat move through air or water in currents?", "Convection", ["Conduction", "Radiation", "Reflection"], "Hot fluid rises and cool fluid sinks."],
      ["How does the Sun's heat reach Earth?", "Radiation", ["Conduction", "Convection", "Friction"], "Radiation needs no particles, so it travels through space."],
      ["Which material is the best insulator?", "Wool", ["Copper", "Aluminium", "Iron"], "Wool traps air and slows heat transfer."],
      ["Why are LED globes better than old incandescent globes?", "They're more efficient and waste less energy as heat", ["They're brighter because they're hotter", "They use more electricity", "They make more sound"], "LEDs turn more energy into useful light."],
      ["What unit do electricity bills use for energy?", "Kilowatt-hours (kWh)", ["Newtons", "Kilograms", "Degrees Celsius"], "kWh measures household energy use."]
    ] });

  add({ id: "sp4", unit: "Physical sciences", code: "VC2S8U17", icon: "🔌", title: "Electric circuits",
    learn: ["What makes a complete circuit", "Current and voltage", "Series and parallel circuits", "Conductors, insulators and circuit symbols"],
    html: `<h3>Complete circuits</h3><p>Electricity only flows if there's a <b>complete loop</b> from the power source, through the components and back again. A <b>switch</b> opens (breaks) or closes (completes) the circuit.</p>
      <h3>Current and voltage</h3><table class="tbtable"><tr><th>Current</th><td>The flow of electric charge. Measured in <b>amperes (A)</b> with an <b>ammeter</b>, connected in series.</td></tr><tr><th>Voltage</th><td>The "push" that drives the current. Measured in <b>volts (V)</b> with a <b>voltmeter</b>, connected in parallel.</td></tr><tr><th>Resistance</th><td>How much a component resists current. Measured in <b>ohms (Ω)</b>.</td></tr></table>
      <h3>Series vs parallel</h3>${grid([box("<b>Series circuit</b><br>One path. If one globe breaks, they <b>all</b> go out. Adding more globes makes each one dimmer."), box("<b>Parallel circuit</b><br>Several paths. If one globe breaks, the others <b>stay on</b>. Houses are wired in parallel.")])}
      <h3>Conductors and insulators</h3>${grid([box("<b>Conductors</b><br>Let electricity flow: copper, aluminium, most metals, graphite"), box("<b>Insulators</b><br>Stop electricity flowing: plastic, rubber, glass, wood")])}
      <p>Wires are made of copper (a conductor) covered in plastic (an insulator) to keep you safe.</p>
      <h3>Circuit symbols</h3><p>Scientists draw circuits with standard symbols for the <b>cell</b> or <b>battery</b>, <b>wires</b>, <b>switch</b>, <b>globe (lamp)</b>, <b>resistor</b>, ammeter and voltmeter, so anyone can read the diagram.</p>
      <div class="tip">⚠️ Never play with mains electricity or power points. School circuits use small, safe batteries.</div>`,
    bank: [
      ["What does a circuit need for electricity to flow?", "A complete loop", ["A broken loop", "Only a globe", "Only a switch"], "Charge must be able to flow all the way around."],
      ["What does a switch do?", "Opens or closes the circuit", ["Makes the battery stronger", "Changes electricity into light", "Measures voltage"], "An open switch breaks the circuit."],
      ["What is electric current?", "The flow of electric charge", ["The push from a battery", "How bright a globe is", "A type of magnet"], "Current is measured in amperes."],
      ["What unit is current measured in?", "Amperes (A)", ["Volts (V)", "Newtons (N)", "Ohms (Ω)"], "Current is measured in amps with an ammeter."],
      ["What does voltage measure?", "The push that drives current around a circuit", ["How much charge flows", "How long the wire is", "The colour of light"], "Voltage is measured in volts."],
      ["In a series circuit, what happens if one globe breaks?", "All the globes go out", ["Only that globe goes out", "The others get brighter", "Nothing changes"], "There's only one path, so breaking it stops all current."],
      ["In a parallel circuit, what happens if one globe breaks?", "The other globes stay on", ["All globes go out", "The battery explodes", "The other globes get dimmer"], "There are other paths for the current."],
      ["Why are houses wired in parallel?", "So each appliance works independently", ["To make all lights go out together", "Because it uses less wire", "Parallel circuits don't need power"], "Turning off one light doesn't turn off the fridge."],
      ["Which is a good electrical conductor?", "Copper", ["Plastic", "Rubber", "Glass"], "Metals like copper conduct electricity well."],
      ["Which is an electrical insulator?", "Rubber", ["Copper", "Aluminium", "Iron"], "Rubber stops electricity flowing."],
      ["Why are wires covered in plastic?", "Plastic is an insulator that keeps people safe", ["Plastic conducts electricity better", "To make wires heavier", "To change the colour of the current"], "The insulation stops electricity reaching you."],
      ["What happens to the brightness of globes as you add more in series?", "Each globe gets dimmer", ["They get brighter", "Nothing changes", "They turn off"], "The same push is shared between more globes."]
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
  window.TB_SCI = { key: "sci", title: "Year 7 Science", short: "Science", icon: "🔬", curriculum: "Victorian Curriculum F–10 Version 2.0 · Science Levels 7 and 8", chapters, units };
})();
