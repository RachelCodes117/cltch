/* Cltch Textbook: Year 9 Science
   Written for Cltch. Chapters cover the Year 9 topics of the Victorian Curriculum F–10 Version 2.0, Science Levels 9 and 10.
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
  add({ id: "s9w1", unit: "Working scientifically", code: "Science inquiry · Levels 9–10", icon: "🧪", title: "Valid investigations and evaluating data",
    learn: ["Independent, dependent and controlled variables", "Validity, reliability, accuracy and precision", "Sources of error", "Evaluating claims and conclusions"],
    html: `<h3>Variables</h3><table class="tbtable"><tr><th>Independent</th><td>What you change on purpose</td></tr><tr><th>Dependent</th><td>What you measure</td></tr><tr><th>Controlled</th><td>What you keep the same so the test is fair</td></tr></table>
      <h3>Quality of data</h3>${grid([box("<b>Valid</b><br>The experiment actually tests what it claims to test"), box("<b>Reliable</b><br>Repeating it gives similar results"), box("<b>Accurate</b><br>Results are close to the true value"), box("<b>Precise</b><br>Repeated results are close to each other")], 150)}
      <h3>Errors</h3><ul><li><b>Random errors</b> vary unpredictably (reaction time with a stopwatch). Reduce them by repeating and averaging.</li><li><b>Systematic errors</b> push every result the same way (a scale that reads 2 g too high). Fix by calibrating equipment.</li><li>A <b>mistake</b> (misreading a scale) isn't an 'error' in the scientific sense; just redo it.</li></ul>
      <h3>Evaluating claims</h3><p>Ask: was there a control group? How big was the sample? Was it repeated? Who funded it? Does correlation really show causation?</p>
      <div class="tip">💡 Correlation isn't causation: ice-cream sales and sunburn both rise in summer, but ice-cream doesn't cause sunburn.</div>`,
    bank: [
      ["What is the independent variable in an experiment?", "The variable you change on purpose", ["The variable you measure as the result", "A variable you keep exactly the same", "A variable that can never be measured"], "e.g. the temperature you set in each trial."],
      ["What is the dependent variable?", "The variable you measure as the result", ["The variable you change on purpose", "The variable you keep the same", "The equipment you use to measure"], "e.g. how long the reaction takes."],
      ["Why are controlled variables important?", "They keep the test fair so only one thing changes", ["They make the experiment finish much faster", "They are the results that you measure each time", "They make the results more interesting to read"], "Without them you can't tell what caused the result."],
      ["What does it mean if results are reliable?", "Repeating the experiment gives similar results", ["The results match the textbook exactly", "The experiment was done only once", "The results were written in pen"], "Reliability is about consistency when repeated."],
      ["What makes an experiment valid?", "It actually tests what it claims to test", ["It uses the most expensive equipment", "It is repeated by the same person", "It always gives the expected answer"], "Validity depends on good design and fair testing."],
      ["A scale always reads 2 g too high. What type of error is this?", "A systematic error", ["A random error", "A controlled variable", "A valid result"], "It shifts every reading the same way; calibrate to fix it."],
      ["How can you reduce random errors?", "Repeat the measurements and calculate an average", ["Use a scale that has been set to read too high", "Measure only once, as quickly as possible", "Change several variables at the same time"], "Averaging smooths out random variation."],
      ["What is the difference between accuracy and precision?", "Accurate is close to the true value; precise is results close to each other", ["Accurate means repeated many times; precise means done only once", "Accurate and precise mean exactly the same thing in science", "Precise is close to the true value; accurate is results close together"], "You can be precise but inaccurate (all wrong by the same amount)."],
      ["Ice-cream sales and sunburn cases both rise in summer. What can you conclude?", "They're correlated, but one doesn't necessarily cause the other", ["Eating ice-cream directly causes people to get sunburnt", "Getting sunburnt makes people want to buy ice-cream", "The data must be incorrect, because they can't be linked"], "Both are linked to a third factor: hot, sunny weather."],
      ["Why is a control group used in a medicine trial?", "To compare results against people who didn't get the medicine", ["To give everyone in the trial twice the normal dose", "To make the trial finish faster and cost less money", "To make sure that every single person gets better"], "The comparison shows whether the medicine had an effect."],
      ["Which question best evaluates a scientific claim?", "How large was the sample, and was it repeated?", ["What colour was the scientist's lab coat?", "How old was the scientist at the time?", "Was the report written in a nice font?"], "Sample size and repetition affect how reliable a claim is."]
    ] });

  /* ===================== BIOLOGICAL SCIENCES ===================== */
  add({ id: "s9b1", unit: "Biological sciences", code: "Body coordination · Levels 9–10", icon: "🧠", title: "The nervous system",
    learn: ["Central and peripheral nervous systems", "Neurons and how messages travel", "Stimulus–response pathways", "Reflex actions"],
    html: `<h3>Two parts</h3>${grid([box("<b>Central nervous system (CNS)</b><br>Brain and spinal cord: processes information and makes decisions"), box("<b>Peripheral nervous system (PNS)</b><br>Nerves that carry messages between the CNS and the rest of the body")], 200)}
      <h3>Neurons</h3><p>A <b>neuron</b> (nerve cell) carries electrical impulses. <b>Dendrites</b> receive messages, the <b>axon</b> carries them away, and a fatty <b>myelin sheath</b> speeds them up. The tiny gap between neurons is a <b>synapse</b>, where chemicals called neurotransmitters carry the signal across.</p>
      <table class="tbtable"><tr><th>Sensory neurons</th><td>carry messages from receptors to the CNS</td></tr><tr><th>Relay neurons (interneurons)</th><td>connect neurons inside the CNS</td></tr><tr><th>Motor neurons</th><td>carry messages from the CNS to effectors (muscles, glands)</td></tr></table>
      <h3>Stimulus to response</h3>${flow(["Stimulus", "Receptor", "Sensory neuron", "CNS", "Motor neuron", "Effector", "Response"])}
      <h3>Reflexes</h3><p>A <b>reflex</b> is a fast, automatic response that protects you, like pulling your hand off a hot pan. The signal goes through the spinal cord <b>before</b> reaching the brain, which saves time.</p>
      <div class="tip">💡 Stimulus = the change. Receptor = what detects it. Effector = what responds.</div>`,
    bank: [
      ["What makes up the central nervous system?", "The brain and the spinal cord", ["The heart and the lungs", "All the nerves in the arms and legs", "The skin and the muscles"], "The CNS processes information and makes decisions."],
      ["What does the peripheral nervous system do?", "Carries messages between the CNS and the rest of the body", ["Pumps blood and oxygen around the whole of the body", "Produces hormones and releases them into the blood", "Breaks down food and absorbs nutrients in the gut"], "The PNS is made of nerves throughout the body."],
      ["Which part of a neuron receives messages?", "The dendrites", ["The axon", "The myelin sheath", "The synapse"], "Dendrites receive impulses from other neurons."],
      ["What does the myelin sheath do?", "Speeds up the electrical impulse along the axon", ["Stores the body's spare energy as fat", "Produces hormones and sends them to the brain", "Receives messages from neighbouring neurons"], "Myelin insulates the axon, making impulses travel faster."],
      ["What is a synapse?", "The tiny gap between two neurons", ["The largest part of the brain", "A type of muscle in the arm", "A hormone made by the pancreas"], "Neurotransmitters carry the signal across the gap."],
      ["Which neurons carry messages from the CNS to muscles?", "Motor neurons", ["Sensory neurons", "Relay neurons", "Receptor cells"], "Motor neurons connect the CNS to effectors."],
      ["What is the correct order of a stimulus–response pathway?", "Receptor, sensory neuron, CNS, motor neuron, effector", ["Effector, motor neuron, CNS, sensory neuron, receptor", "CNS, receptor, effector, sensory neuron, motor neuron", "Sensory neuron, effector, receptor, CNS, motor neuron"], "The message travels from detection to response."],
      ["Why are reflexes so fast?", "The signal goes through the spinal cord before reaching the brain", ["The brain thinks about each reflex very carefully first", "Reflexes are controlled by slow hormones in the blood", "Reflexes only happen when the body is fully asleep"], "Skipping the thinking step saves time."],
      ["You touch a hot pan and pull away. What is the effector?", "The arm muscles", ["The heat of the pan", "The skin's receptors", "The spinal cord"], "The effector carries out the response."],
      ["In 'touching a hot pan', what is the stimulus?", "The heat", ["The arm muscles", "The spinal cord", "The motor neuron"], "The stimulus is the change detected."],
      ["Which is an example of a reflex?", "Blinking when something flies towards your eye", ["Deciding what you'd like to eat for lunch", "Writing a history essay for homework", "Choosing which song to play next"], "Reflexes are automatic and protective."]
    ] });

  add({ id: "s9b2", unit: "Biological sciences", code: "Body coordination · Levels 9–10", icon: "🧪", title: "The endocrine system and homeostasis",
    learn: ["Glands and hormones", "Comparing nervous and hormonal control", "Homeostasis", "Controlling body temperature and blood glucose"],
    html: `<h3>Hormones</h3><p>The <b>endocrine system</b> uses <b>glands</b> that release chemical messengers called <b>hormones</b> into the blood.</p>
      <table class="tbtable"><tr><th>Gland</th><th>Hormone</th><th>Job</th></tr><tr><td>Pituitary</td><td>several</td><td>'master gland' that controls other glands</td></tr><tr><td>Pancreas</td><td>insulin</td><td>lowers blood glucose</td></tr><tr><td>Adrenal glands</td><td>adrenaline</td><td>'fight or flight' response</td></tr><tr><td>Thyroid</td><td>thyroxine</td><td>controls metabolism</td></tr></table>
      <h3>Nerves vs hormones</h3>${grid([box("<b>Nervous</b><br>Electrical, very fast, short-lasting, targeted"), box("<b>Hormonal</b><br>Chemical, slower, longer-lasting, travels in the blood")], 200)}
      <h3>Homeostasis</h3><p><b>Homeostasis</b> is keeping the body's internal conditions stable, like a temperature of about <b>37 °C</b>.</p>
      <ul><li>Too hot: sweating, and blood vessels near the skin widen (vasodilation)</li><li>Too cold: shivering, and blood vessels near the skin narrow (vasoconstriction)</li></ul>
      <p>In <b>type 1 diabetes</b>, the pancreas makes little or no insulin, so blood glucose must be managed with medical help.</p>
      <div class="tip">💡 Homeostasis works by negative feedback: a change triggers a response that reverses it.</div>`,
    bank: [
      ["What are hormones?", "Chemical messengers carried in the blood", ["Electrical signals carried by neurons", "Cells that fight infection in the body", "Muscles that move the skeleton"], "Glands release hormones into the bloodstream."],
      ["Which hormone lowers blood glucose?", "Insulin", ["Adrenaline", "Thyroxine", "Oestrogen"], "Insulin is made by the pancreas."],
      ["Which gland is called the 'master gland'?", "The pituitary gland", ["The pancreas", "The adrenal gland", "The thyroid gland"], "It controls many other glands."],
      ["Which hormone triggers the 'fight or flight' response?", "Adrenaline", ["Insulin", "Thyroxine", "Melatonin"], "Adrenaline raises heart rate and prepares the body for action."],
      ["How does hormonal control compare with nervous control?", "Hormones are slower but their effects last longer", ["Hormones are faster and last a shorter time", "Hormones travel along neurons as electricity", "They are exactly the same in every way"], "Nerves are fast and short; hormones are slow and long-lasting."],
      ["What is homeostasis?", "Keeping the body's internal conditions stable", ["Growing taller during puberty", "Breaking down food in the stomach", "Sending signals along the spinal cord"], "e.g. keeping body temperature near 37 °C."],
      ["What is normal human body temperature?", "About 37 °C", ["About 25 °C", "About 42 °C", "About 30 °C"], "Homeostasis keeps it close to this."],
      ["Which response helps cool the body down?", "Sweating", ["Shivering", "Narrowing blood vessels in the skin", "Hair standing on end"], "Evaporating sweat carries heat away."],
      ["Which response helps warm the body up?", "Shivering", ["Sweating", "Widening blood vessels in the skin", "Drinking cold water"], "Muscle contractions in shivering release heat."],
      ["In type 1 diabetes, what is the problem?", "The pancreas makes little or no insulin", ["The heart pumps too much blood", "The lungs can't take in oxygen", "The brain makes too much adrenaline"], "Without insulin, blood glucose stays too high."],
      ["What is negative feedback?", "A change triggers a response that reverses it", ["A change triggers a response that makes it bigger", "A message sent along a motor neuron", "A hormone that is never released"], "It's how homeostasis keeps conditions stable."]
    ] });

  add({ id: "s9b3", unit: "Biological sciences", code: "Disease and immunity · Levels 9–10", icon: "🛡️", title: "The immune system and disease",
    learn: ["Types of pathogens", "The body's three lines of defence", "How vaccines work", "Antibiotics and herd immunity"],
    html: `<h3>Pathogens</h3><p>A <b>pathogen</b> is something that causes disease: <b>bacteria</b>, <b>viruses</b>, <b>fungi</b>, <b>protists</b> and <b>parasites</b>. Infectious diseases spread through air, water, food, touch or animal carriers like mosquitoes.</p>
      <h3>Three lines of defence</h3><table class="tbtable"><tr><th>1st line</th><td>Barriers: skin, mucus, tears, stomach acid</td></tr><tr><th>2nd line</th><td>Non-specific: inflammation, fever, white blood cells (phagocytes) that engulf invaders</td></tr><tr><th>3rd line</th><td>Specific: lymphocytes make <b>antibodies</b> to match one pathogen, and <b>memory cells</b> remember it</td></tr></table>
      <h3>Vaccines</h3><p>A <b>vaccine</b> exposes the immune system to a harmless form of a pathogen (weakened, inactivated, a piece of it, or instructions to make a piece). The body makes memory cells, so if the real pathogen arrives, it responds fast.</p>
      <h3>Antibiotics</h3><p>Antibiotics kill <b>bacteria</b>. They do <b>not</b> work on viruses like colds and flu. Overusing them can lead to <b>antibiotic resistance</b>.</p>
      <h3>Herd immunity</h3><p>When enough people are immune, a disease can't spread easily, which protects people who can't be vaccinated.</p>
      <div class="tip">💡 Antibodies are specific: each one matches a particular pathogen, like a key fits a lock.</div>`,
    bank: [
      ["What is a pathogen?", "Something that causes disease", ["A cell that fights infection", "A chemical that cures disease", "A type of healthy food"], "Bacteria, viruses, fungi, protists and parasites are pathogens."],
      ["Which is part of the first line of defence?", "Skin", ["Antibodies", "Memory cells", "Lymphocytes"], "The first line is physical and chemical barriers."],
      ["What do phagocytes do?", "Engulf and destroy invading pathogens", ["Make insulin to lower blood glucose", "Carry oxygen around the body", "Send electrical signals to the brain"], "They're white blood cells in the second line of defence."],
      ["What are antibodies?", "Proteins that match and target a specific pathogen", ["Medicines that kill every kind of bacteria", "Cells that carry oxygen around the blood", "Hormones that are released by the pancreas"], "Lymphocytes make antibodies in the third line of defence."],
      ["How do vaccines protect you?", "They train the immune system to make memory cells", ["They kill every bacterium in the body", "They replace the body's white blood cells", "They stop you ever catching any illness"], "Memory cells allow a fast response to the real pathogen."],
      ["Why don't antibiotics work on the flu?", "The flu is caused by a virus, and antibiotics only kill bacteria", ["The flu is caused by bacteria that are too big for antibiotics", "Antibiotics only work on fungi, and the flu isn't a fungus", "The flu isn't caused by any pathogen, so nothing can treat it"], "Antibiotics don't affect viruses."],
      ["What can overusing antibiotics lead to?", "Antibiotic-resistant bacteria", ["Immunity to all viruses", "Stronger bones and muscles", "Higher body temperature forever"], "Bacteria that survive can multiply and spread resistance."],
      ["What is herd immunity?", "When enough people are immune that a disease can't spread easily", ["When animals pass diseases to the humans who look after them", "When one person becomes immune to every disease at once", "When a whole herd of farm animals has been vaccinated"], "It protects people who can't be vaccinated."],
      ["Which line of defence is specific to one pathogen?", "The third line", ["The first line", "The second line", "None of them"], "Lymphocytes and antibodies target specific pathogens."],
      ["Which disease is spread by mosquitoes?", "Malaria", ["Tetanus", "Chickenpox", "The common cold"], "Malaria is caused by a protist carried by mosquitoes."],
      ["Why does a fever help fight infection?", "Higher temperature can slow pathogens and speed up immune responses", ["Higher temperature helps pathogens grow and spread faster", "Higher temperature removes all the bacteria from the skin", "Higher temperature replaces the need for white blood cells"], "Fever is part of the second line of defence."]
    ] });

  add({ id: "s9b4", unit: "Biological sciences", code: "Ecosystems · Levels 9–10", icon: "🌿", title: "Energy flow and matter cycles in ecosystems",
    learn: ["Photosynthesis and respiration", "Energy flow through food chains", "The carbon cycle", "Human impacts on ecosystems"],
    html: `<h3>Photosynthesis</h3>${eg("carbon dioxide + water → glucose + oxygen &nbsp;(needs light energy and chlorophyll)")}<p>Plants capture light energy and store it as chemical energy in glucose.</p>
      <h3>Respiration</h3>${eg("glucose + oxygen → carbon dioxide + water + energy")}<p>All living things respire to release energy. It's the reverse of photosynthesis.</p>
      <h3>Energy flow</h3>${flow(["Sun", "Producers", "Primary consumers", "Secondary consumers", "Tertiary consumers"])}<p>Only about <b>10%</b> of the energy passes to the next level. The rest is lost mostly as heat, movement and waste. That's why food chains rarely have more than 4–5 levels.</p>
      <h3>The carbon cycle</h3>${grid([box("<b>Removes CO₂ from the air</b><br>Photosynthesis; dissolving into oceans"), box("<b>Adds CO₂ to the air</b><br>Respiration, decomposition, burning fuels, volcanoes")], 200)}
      <h3>Human impacts</h3><p>Burning fossil fuels and clearing forests add CO₂ faster than it is removed, which contributes to climate change.</p>
      <div class="tip">💡 Energy flows through an ecosystem (one way). Matter, like carbon, cycles around.</div>`,
    bank: [
      ["What are the products of photosynthesis?", "Glucose and oxygen", ["Carbon dioxide and water", "Glucose and carbon dioxide", "Oxygen and water"], "carbon dioxide + water → glucose + oxygen."],
      ["What are the reactants of respiration?", "Glucose and oxygen", ["Carbon dioxide and water", "Light and chlorophyll", "Oxygen and water"], "glucose + oxygen → carbon dioxide + water + energy."],
      ["What does photosynthesis need besides carbon dioxide and water?", "Light energy and chlorophyll", ["Oxygen gas and glucose", "Darkness and extra heat", "Salt and dry, sandy soil"], "Chlorophyll in chloroplasts absorbs light."],
      ["About what percentage of energy passes from one trophic level to the next?", "About 10%", ["About 90%", "About 50%", "About 100%"], "Most energy is lost as heat, movement and waste."],
      ["Why do food chains rarely have more than 4 or 5 levels?", "Too little energy is left at the top to support more levels", ["Animals at the top of a food chain don't need any energy", "Plants stop growing once a food chain reaches five levels", "There are only five different types of animals on Earth"], "Energy decreases at every level."],
      ["Which process removes carbon dioxide from the atmosphere?", "Photosynthesis", ["Respiration", "Burning fossil fuels", "Decomposition"], "Plants take in CO₂ to make glucose."],
      ["Which process adds carbon dioxide to the atmosphere?", "Burning fossil fuels", ["Photosynthesis", "Plants growing", "Oceans absorbing gas"], "Combustion releases stored carbon."],
      ["What is the difference between energy flow and the carbon cycle?", "Energy flows one way; carbon cycles round and is reused", ["Energy cycles round and is reused; carbon flows one way", "Energy flow and the carbon cycle are exactly the same", "Neither energy nor carbon moves through an ecosystem"], "Energy is lost as heat; matter is recycled."],
      ["Which organisms are producers?", "Plants and algae", ["Lions and eagles", "Mushrooms and fungi", "Humans and dogs"], "Producers make their own food by photosynthesis."],
      ["How does clearing forests affect the carbon cycle?", "Fewer trees remove CO₂, and burning them releases more", ["It removes all of the carbon from the atmosphere", "It has no effect at all on carbon dioxide levels", "It makes the oceans absorb more water each year"], "Deforestation increases atmospheric CO₂."],
      ["Which living things carry out respiration?", "All living things", ["Only animals", "Only plants", "Only bacteria"], "Every living cell needs energy from respiration."]
    ] });

  add({ id: "s9b5", unit: "Biological sciences", code: "Reproduction · Levels 9–10", icon: "🌱", title: "Sexual and asexual reproduction",
    learn: ["Asexual reproduction and examples", "Sexual reproduction, gametes and fertilisation", "Variation", "Advantages and disadvantages of each"],
    html: `<h3>Asexual reproduction</h3><p><b>One parent</b>. Offspring are genetically <b>identical</b> (clones).</p>${grid([box("<b>Binary fission</b><br>Bacteria split in two"), box("<b>Budding</b><br>Yeast and hydra grow a bud that breaks off"), box("<b>Runners</b><br>Strawberry plants send out stems that root"), box("<b>Fragmentation</b><br>A piece of a sea star can grow into a new one")], 150)}
      <h3>Sexual reproduction</h3><p><b>Two parents</b> each produce sex cells called <b>gametes</b> (sperm and egg in animals; pollen and ovules in flowering plants). When they join in <b>fertilisation</b>, the offspring gets a mix of genes from both, so there is <b>variation</b>.</p>
      <h3>Pros and cons</h3><table class="tbtable"><tr><th></th><th>Asexual</th><th>Sexual</th></tr><tr><td>Speed</td><td>Fast, lots of offspring</td><td>Slower</td></tr><tr><td>Partner needed?</td><td>No</td><td>Yes</td></tr><tr><td>Variation</td><td>None (clones)</td><td>Lots</td></tr><tr><td>If the environment changes</td><td>All may be wiped out by the same threat</td><td>Some may survive</td></tr></table>
      <div class="tip">💡 Variation is the key to survival when conditions change, like a new disease.</div>`,
    bank: [
      ["How many parents are involved in asexual reproduction?", "One", ["Two", "Three", "None"], "Offspring come from a single parent."],
      ["What are the offspring of asexual reproduction like?", "Genetically identical to the parent", ["A mix of two parents' genes", "Always larger than the parent", "Always a different species"], "They're clones."],
      ["What are gametes?", "Sex cells, like sperm and egg cells", ["Cells that fight off infections", "Cells that carry oxygen in blood", "Clones made from the parent cell"], "Gametes join in fertilisation."],
      ["What is fertilisation?", "When male and female gametes join together", ["When a single bacterium splits into two", "When a strawberry plant grows a runner", "When a cell makes a copy of its DNA"], "Fertilisation starts a new, genetically unique organism."],
      ["Which is an example of asexual reproduction?", "A bacterium splitting in two", ["A bird laying a fertilised egg", "A flower being pollinated by a bee", "Two frogs producing tadpoles"], "Binary fission is asexual."],
      ["How do strawberry plants reproduce asexually?", "By sending out runners that grow into new plants", ["By releasing sperm cells into the soil", "By splitting each of their leaves in half", "By laying small seeds deep underground"], "Runners create clones of the parent plant."],
      ["What is the main advantage of sexual reproduction?", "It creates variation, which helps a species survive change", ["It is much faster than asexual reproduction", "It only ever needs a single parent organism", "It produces offspring identical to the parent"], "Variation means some may survive new threats."],
      ["What is a main advantage of asexual reproduction?", "It's fast and doesn't need a partner", ["It creates lots of variation", "It always needs two parents", "It protects against all diseases"], "One organism can quickly produce many offspring."],
      ["Why might a population of clones be wiped out by a single disease?", "They're all identical, so if one can't resist it, none can", ["Clones never get sick, so a disease can't affect them", "Clones are always stronger than plants from seeds", "Diseases only ever affect organisms that reproduce sexually"], "No variation means no natural resistance in some individuals."],
      ["In flowering plants, what are the male gametes found in?", "Pollen", ["Petals", "Roots", "Leaves"], "Pollen carries the male gametes."],
      ["How does yeast reproduce asexually?", "By budding", ["By fertilisation", "By runners", "By pollination"], "A small bud grows and breaks off."]
    ] });

  /* ===================== CHEMICAL SCIENCES ===================== */
  add({ id: "s9c1", unit: "Chemical sciences", code: "Atomic structure · Levels 9–10", icon: "⚛️", title: "Atomic structure and isotopes",
    learn: ["Protons, neutrons and electrons", "Atomic number and mass number", "Isotopes", "Electron shells"],
    html: `<h3>Inside the atom</h3><table class="tbtable"><tr><th>Particle</th><th>Charge</th><th>Where</th><th>Relative mass</th></tr><tr><td>Proton</td><td>+1</td><td>nucleus</td><td>1</td></tr><tr><td>Neutron</td><td>0</td><td>nucleus</td><td>1</td></tr><tr><td>Electron</td><td>−1</td><td>shells around the nucleus</td><td>about 1/1840</td></tr></table>
      <h3>Two key numbers</h3><ul><li><b>Atomic number</b> = number of protons (this decides which element it is)</li><li><b>Mass number</b> = protons + neutrons</li><li>So neutrons = mass number − atomic number</li><li>In a neutral atom, electrons = protons</li></ul>
      ${eg("Sodium: atomic number 11, mass number 23 → 11 protons, 12 neutrons, 11 electrons")}
      <h3>Isotopes</h3><p><b>Isotopes</b> are atoms of the same element with different numbers of neutrons. Carbon-12 has 6 neutrons; carbon-14 has 8. Both have 6 protons.</p>
      <h3>Electron shells</h3><p>Electrons fill shells from the inside out: up to <b>2</b> in the first, then <b>8</b>, then <b>8</b> (for the first 20 elements).</p>${eg("Sodium (11 electrons): 2, 8, 1")}
      <div class="tip">💡 The atom is mostly empty space: the nucleus is tiny but holds almost all the mass.</div>`,
    bank: [
      ["Which particle has a positive charge?", "The proton", ["The neutron", "The electron", "The nucleus"], "Protons are +1, electrons −1, neutrons 0."],
      ["Where are neutrons found?", "In the nucleus", ["In the outer electron shells", "Orbiting outside the atom", "Only in metals"], "Protons and neutrons are in the nucleus."],
      ["What does the atomic number tell you?", "The number of protons", ["The number of neutrons", "The protons plus neutrons", "The number of electron shells"], "The atomic number identifies the element."],
      ["What is the mass number?", "The number of protons plus neutrons", ["The number of electrons only", "The number of protons only", "The weight of the atom in grams"], "Electrons are too light to count."],
      ["An atom has atomic number 17 and mass number 35. How many neutrons does it have?", "18", ["17", "35", "52"], "35 − 17 = 18."],
      ["A neutral atom has 8 protons. How many electrons does it have?", "8", ["16", "4", "0"], "In a neutral atom, electrons = protons."],
      ["What are isotopes?", "Atoms of the same element with different numbers of neutrons", ["Atoms of different elements that have the same mass number", "Atoms of an element that have lost all of their electrons", "Atoms of the same element with different numbers of protons"], "e.g. carbon-12 and carbon-14."],
      ["Carbon-14 has 6 protons. How many neutrons does it have?", "8", ["6", "14", "20"], "14 − 6 = 8."],
      ["What is the electron arrangement of an atom with 11 electrons?", "2, 8, 1", ["8, 2, 1", "2, 9", "11"], "Fill shells: 2, then 8, then the last 1."],
      ["Which particle has almost no mass?", "The electron", ["The proton", "The neutron", "The nucleus"], "An electron is about 1/1840 the mass of a proton."],
      ["Most of an atom's volume is...", "empty space", ["solid protons", "packed neutrons", "liquid electrons"], "The nucleus is tiny compared to the whole atom."]
    ] });

  add({ id: "s9c2", unit: "Chemical sciences", code: "Atomic structure · Levels 9–10", icon: "☢️", title: "Radioactivity and nuclear energy",
    learn: ["Why some atoms are radioactive", "Alpha, beta and gamma radiation", "Half-life", "Uses and risks of radiation"],
    html: `<h3>Radioactive decay</h3><p>Some isotopes have <b>unstable nuclei</b>. They release radiation to become more stable. This is <b>radioactive decay</b>, and it happens randomly.</p>
      <table class="tbtable"><tr><th>Type</th><th>What it is</th><th>Stopped by</th></tr><tr><td><b>Alpha (α)</b></td><td>2 protons + 2 neutrons (a helium nucleus)</td><td>a sheet of paper or skin</td></tr><tr><td><b>Beta (β)</b></td><td>a fast-moving electron</td><td>a few mm of aluminium</td></tr><tr><td><b>Gamma (γ)</b></td><td>a high-energy electromagnetic wave</td><td>reduced by thick lead or concrete</td></tr></table>
      <h3>Half-life</h3><p>The <b>half-life</b> is the time it takes for half of the radioactive atoms in a sample to decay.</p>${eg("Half-life 5 days: 80 g → 40 g (5 days) → 20 g (10 days) → 10 g (15 days)")}
      <h3>Uses</h3><ul><li><b>Carbon dating</b>: carbon-14 (half-life about 5700 years) dates once-living things</li><li><b>Medicine</b>: tracers and radiotherapy for cancer</li><li><b>Smoke detectors</b> use a small alpha source</li><li><b>Nuclear power</b>: splitting large nuclei (<b>fission</b>) releases huge energy</li></ul>
      <h3>Risks</h3><p>Radiation can damage cells and DNA, so exposure is limited using shielding, distance and time.</p>
      <div class="tip">💡 Penetrating power: alpha &lt; beta &lt; gamma.</div>`,
    bank: [
      ["Why are some atoms radioactive?", "Their nuclei are unstable", ["They have no electrons at all", "They are made only of neutrons", "They are always very hot"], "Unstable nuclei release radiation to become stable."],
      ["What is an alpha particle?", "Two protons and two neutrons", ["A fast-moving electron", "A high-energy light wave", "A single neutron"], "It's the same as a helium nucleus."],
      ["What is a beta particle?", "A fast-moving electron", ["Two protons and two neutrons", "A high-energy electromagnetic wave", "A whole atom of helium"], "Beta particles come from the nucleus."],
      ["Which radiation is stopped by a sheet of paper?", "Alpha", ["Beta", "Gamma", "All of them"], "Alpha particles are large and don't travel far."],
      ["Which radiation is the most penetrating?", "Gamma", ["Alpha", "Beta", "They are all equal"], "Gamma needs thick lead or concrete to reduce it."],
      ["What is half-life?", "The time for half of the radioactive atoms to decay", ["Half of the time needed to build a nuclear reactor", "The time it takes for all of the atoms to decay", "The total age of a radioactive atom in years"], "Each half-life halves the amount left."],
      ["A sample of 80 g has a half-life of 3 days. How much is left after 9 days?", "10 g", ["20 g", "40 g", "0 g"], "9 days = 3 half-lives: 80 → 40 → 20 → 10."],
      ["What is carbon dating used for?", "Finding the age of things that were once alive", ["Measuring the temperature of the sun", "Finding the age of rocks from volcanoes", "Testing the strength of metals"], "Carbon-14 decays at a known rate."],
      ["What is nuclear fission?", "Splitting a large nucleus to release energy", ["Joining two electrons together in a reactor", "Burning coal in a furnace to release heat", "Freezing water to cool a nuclear reactor"], "Fission powers nuclear power stations."],
      ["Why is radiation dangerous to living things?", "It can damage cells and DNA", ["It makes plants grow too fast", "It removes all oxygen from the air", "It turns water into metal"], "Exposure is limited with shielding, distance and time."],
      ["Which is a medical use of radiation?", "Radiotherapy to treat cancer", ["Setting broken bones with plaster", "Measuring blood pressure", "Taking body temperature"], "Targeted radiation can destroy cancer cells."]
    ] });

  add({ id: "s9c3", unit: "Chemical sciences", code: "Chemical reactions · Levels 9–10", icon: "⚗️", title: "Chemical reactions and conservation of mass",
    learn: ["Signs of a chemical reaction", "Reactants and products", "Word and balanced equations", "The law of conservation of mass"],
    html: `<h3>Signs of a chemical reaction</h3>${grid([box("Gas bubbles"), box("Colour change"), box("Temperature change"), box("A precipitate (solid) forms"), box("Light or sound")], 120)}
      <h3>Equations</h3><p><b>Reactants</b> → <b>products</b></p>${eg("hydrogen + oxygen → water")}${eg("2H₂ + O₂ → 2H₂O")}
      <h3>Balancing</h3><p>Atoms are rearranged, never created or destroyed, so each side must have the same number of each atom. Change only the <b>big numbers in front</b> (coefficients), never the small subscripts.</p>
      <table class="tbtable"><tr><th></th><th>Left</th><th>Right</th></tr><tr><td>H atoms</td><td>2 × 2 = 4</td><td>2 × 2 = 4</td></tr><tr><td>O atoms</td><td>2</td><td>2 × 1 = 2</td></tr></table>
      <h3>Conservation of mass</h3><p>In a <b>closed system</b>, the total mass of the reactants equals the total mass of the products. If a gas escapes from an open container, the mass seems to drop, but it's just gone into the air.</p>
      <div class="tip">💡 If 12 g of magnesium reacts with 8 g of oxygen, exactly 20 g of magnesium oxide forms.</div>`,
    bank: [
      ["Which is a sign that a chemical reaction has happened?", "A gas is produced", ["The substance is cut in half", "Ice melts into water", "Sugar dissolves in tea"], "Gas bubbles show new substances forming."],
      ["In a chemical equation, what are the substances on the left called?", "Reactants", ["Products", "Catalysts", "Solutions"], "Reactants → products."],
      ["What does the law of conservation of mass say?", "Mass is not created or destroyed in a chemical reaction", ["Mass always increases during a chemical reaction", "Mass always decreases during a chemical reaction", "Mass doubles whenever a substance is heated up"], "Atoms are just rearranged."],
      ["12 g of magnesium reacts with 8 g of oxygen. What mass of magnesium oxide forms?", "20 g", ["4 g", "12 g", "96 g"], "12 + 8 = 20 g."],
      ["How many oxygen atoms are on the right side of 2H₂ + O₂ → 2H₂O?", "2", ["1", "4", "3"], "2 molecules of H₂O, each with 1 O atom."],
      ["When balancing an equation, what can you change?", "The coefficients (numbers in front)", ["The small subscript numbers", "The chemical symbols", "The arrow direction"], "Changing subscripts would make a different substance."],
      ["Why might the mass seem to drop when a reaction happens in an open beaker?", "A gas escapes into the air", ["Atoms are destroyed in the reaction", "The beaker absorbs some mass", "Mass always disappears when heated"], "In a closed system, the mass stays the same."],
      ["What is a precipitate?", "A solid that forms when two solutions react", ["A gas that is given off during burning", "A liquid that evaporates very quickly", "The heat that is released by a reaction"], "e.g. a cloudy solid appearing in a test tube."],
      ["Which is a physical change, not a chemical reaction?", "Water boiling into steam", ["Wood burning in a fire", "Iron rusting in the rain", "Bread baking in an oven"], "Boiling doesn't make a new substance."],
      ["Which equation is balanced?", "2Mg + O₂ → 2MgO", ["Mg + O₂ → MgO", "2Mg + O₂ → MgO", "Mg + 2O₂ → MgO"], "2 Mg and 2 O atoms on each side."],
      ["In 'hydrogen + oxygen → water', what is the product?", "Water", ["Hydrogen", "Oxygen", "Hydrogen and oxygen"], "Products are on the right of the arrow."]
    ] });

  add({ id: "s9c4", unit: "Chemical sciences", code: "Chemical reactions · Levels 9–10", icon: "🍋", title: "Acids, bases and their reactions",
    learn: ["The pH scale", "Indicators", "Neutralisation", "Reactions of acids with metals and carbonates"],
    html: `<h3>The pH scale</h3><table class="tbtable"><tr><th>pH</th><th>Meaning</th><th>Examples</th></tr><tr><td>0–6</td><td>Acidic</td><td>lemon juice (about 2), vinegar (about 3)</td></tr><tr><td>7</td><td>Neutral</td><td>pure water</td></tr><tr><td>8–14</td><td>Basic (alkaline)</td><td>baking soda (about 9), bleach (about 12–13)</td></tr></table>
      <p>An <b>alkali</b> is a base that dissolves in water.</p>
      <h3>Indicators</h3><ul><li><b>Litmus</b>: turns red in acid, blue in base</li><li><b>Universal indicator</b>: shows a range of colours for the whole pH scale</li></ul>
      <h3>Key reactions</h3>${eg("acid + base → salt + water &nbsp;(neutralisation)")}${eg("acid + metal → salt + hydrogen")}${eg("acid + carbonate → salt + water + carbon dioxide")}
      <h3>Testing gases</h3><ul><li><b>Hydrogen</b>: a lit splint makes a squeaky 'pop'</li><li><b>Carbon dioxide</b>: turns limewater milky</li></ul>
      <h3>Everyday neutralisation</h3><p>Antacid tablets neutralise excess stomach acid. Farmers add lime (a base) to acidic soil.</p>
      <div class="tip">💡 The further from 7, the stronger the acid or base.</div>`,
    bank: [
      ["What is the pH of a neutral substance?", "7", ["0", "14", "1"], "Pure water is neutral with pH 7."],
      ["A substance has pH 2. What is it?", "A strong acid", ["A strong base", "Neutral", "A weak base"], "pH values well below 7 are strongly acidic."],
      ["What colour does litmus turn in an acid?", "Red", ["Blue", "Green", "Purple"], "Litmus: red in acid, blue in base."],
      ["What are the products of neutralisation?", "A salt and water", ["Hydrogen and oxygen", "Carbon dioxide only", "An acid and a base"], "acid + base → salt + water."],
      ["What gas is produced when an acid reacts with a metal?", "Hydrogen", ["Oxygen", "Carbon dioxide", "Nitrogen"], "acid + metal → salt + hydrogen."],
      ["How do you test for hydrogen gas?", "A lit splint makes a squeaky pop", ["It turns limewater milky", "It relights a glowing splint", "It turns litmus blue"], "Hydrogen burns with a pop."],
      ["What gas turns limewater milky?", "Carbon dioxide", ["Hydrogen", "Oxygen", "Helium"], "Acids react with carbonates to make CO₂."],
      ["What are the products when an acid reacts with a carbonate?", "Salt, water and carbon dioxide", ["Salt and hydrogen only", "Water and oxygen only", "Hydrogen and carbon dioxide"], "acid + carbonate → salt + water + carbon dioxide."],
      ["Why do people take antacid tablets for indigestion?", "The base in them neutralises excess stomach acid", ["They add more acid to help the stomach digest", "They kill all of the bacteria in the stomach", "They turn the food in the stomach into glucose"], "Neutralisation reduces the burning feeling."],
      ["Which substance is most likely to be basic?", "Baking soda solution", ["Lemon juice", "Vinegar", "Orange juice"], "Baking soda has a pH of about 9."],
      ["What is an alkali?", "A base that dissolves in water", ["An acid with pH 1", "A neutral metal", "A type of salt crystal"], "All alkalis are bases, but not all bases dissolve."]
    ] });

  add({ id: "s9c5", unit: "Chemical sciences", code: "Chemical reactions · Levels 9–10", icon: "🔥", title: "Combustion, corrosion and reaction rates",
    learn: ["Combustion reactions", "Exothermic and endothermic reactions", "Corrosion and rusting", "Factors that change reaction rate"],
    html: `<h3>Combustion</h3><p><b>Combustion</b> is burning: a fuel reacts with oxygen and releases energy.</p>${eg("methane + oxygen → carbon dioxide + water")}<p>With too little oxygen, <b>incomplete combustion</b> makes poisonous <b>carbon monoxide</b> and soot.</p>
      <h3>Energy changes</h3>${grid([box("<b>Exothermic</b><br>Releases heat: burning, respiration, hand warmers"), box("<b>Endothermic</b><br>Absorbs heat: instant cold packs, photosynthesis, cooking an egg")], 200)}
      <h3>Corrosion</h3><p><b>Rusting</b> is iron reacting with <b>oxygen and water</b> to form iron oxide. Prevent it with paint, oil, plastic coating or galvanising (zinc coating).</p>
      <h3>Reaction rate</h3><table class="tbtable"><tr><th>Factor</th><th>Faster when...</th></tr><tr><td>Temperature</td><td>hotter: particles move faster and collide more</td></tr><tr><td>Concentration</td><td>more concentrated: more particles to collide</td></tr><tr><td>Surface area</td><td>smaller pieces / powder: more exposed surface</td></tr><tr><td>Catalyst</td><td>a catalyst is added: speeds up without being used up</td></tr></table>
      <div class="tip">💡 Collision theory: reactions happen when particles collide with enough energy.</div>`,
    bank: [
      ["What does a fuel react with during combustion?", "Oxygen", ["Nitrogen", "Hydrogen", "Helium"], "Burning needs oxygen."],
      ["What are the products of the complete combustion of methane?", "Carbon dioxide and water", ["Carbon monoxide and soot", "Oxygen and hydrogen", "Methane and oxygen"], "methane + oxygen → carbon dioxide + water."],
      ["Which poisonous gas can incomplete combustion produce?", "Carbon monoxide", ["Oxygen", "Water vapour", "Nitrogen"], "Too little oxygen gives carbon monoxide."],
      ["What is an exothermic reaction?", "A reaction that releases heat", ["A reaction that absorbs heat", "A reaction that needs no particles", "A reaction that only happens in ice"], "e.g. burning and hand warmers."],
      ["Which is an endothermic process?", "An instant cold pack getting cold", ["Wood burning in a campfire", "A hand warmer heating up", "Petrol burning in an engine"], "It absorbs heat from the surroundings."],
      ["What does iron need in order to rust?", "Oxygen and water", ["Only heat", "Only salt", "Nitrogen and light"], "Rust is iron oxide formed with oxygen and water."],
      ["Which method helps prevent rusting?", "Painting the iron", ["Leaving it in salty water", "Scratching the surface", "Keeping it wet"], "Paint keeps out oxygen and water."],
      ["Why does powdered sugar dissolve and react faster than a sugar cube?", "It has a larger surface area", ["It has a lower temperature", "It contains less sugar", "It is a different chemical"], "More exposed surface means more collisions."],
      ["What does a catalyst do?", "Speeds up a reaction without being used up", ["Slows a reaction down permanently", "Is completely used up in the reaction", "Stops all collisions between particles"], "Enzymes are biological catalysts."],
      ["Why do reactions go faster at higher temperatures?", "Particles move faster and collide more often and with more energy", ["Particles grow larger and heavier, so they hit each other harder", "Particles stop moving completely, so they stick together", "The extra heat removes all of the reactants from the mixture"], "That's collision theory."],
      ["Which change would slow down a reaction?", "Lowering the temperature", ["Adding a catalyst", "Grinding the solid into powder", "Using a more concentrated acid"], "Cooler particles collide less often."]
    ] });

  /* ===================== EARTH AND SPACE SCIENCES ===================== */
  add({ id: "s9e1", unit: "Earth and space sciences", code: "Earth systems · Levels 9–10", icon: "🌍", title: "The theory of plate tectonics",
    learn: ["Wegener's continental drift", "Evidence for moving plates", "Convection in the mantle", "Types of plate boundaries"],
    html: `<h3>Continental drift</h3><p>In 1912, <b>Alfred Wegener</b> proposed that the continents were once joined in a supercontinent, <b>Pangaea</b>, and have drifted apart. Many scientists rejected it at first because he couldn't explain <i>how</i> they moved.</p>
      <h3>Evidence</h3>${grid([box("<b>Fitting coastlines</b><br>South America and Africa fit like puzzle pieces"), box("<b>Matching fossils</b><br>The same fossil plants and reptiles on separate continents"), box("<b>Matching rocks</b><br>Similar rock layers and mountain belts across oceans"), box("<b>Seafloor spreading</b><br>1960s: new crust forms at mid-ocean ridges, with magnetic 'stripes'")], 150)}
      <h3>What moves the plates?</h3><p><b>Convection currents</b> in the hot mantle slowly drag the plates. Australia moves north by about <b>7 cm a year</b>.</p>
      <h3>Plate boundaries</h3><table class="tbtable"><tr><th>Type</th><th>Movement</th><th>Result</th></tr><tr><td><b>Divergent</b></td><td>move apart</td><td>mid-ocean ridges, rift valleys</td></tr><tr><td><b>Convergent</b></td><td>move together</td><td>mountains (Himalayas), subduction, volcanoes</td></tr><tr><td><b>Transform</b></td><td>slide past</td><td>earthquakes (San Andreas Fault)</td></tr></table>
      <div class="tip">💡 Plate tectonics shows how science changes: new evidence (the seafloor) turned a rejected idea into an accepted theory.</div>`,
    bank: [
      ["Who first proposed the idea of continental drift?", "Alfred Wegener", ["Isaac Newton", "Charles Darwin", "Marie Curie"], "He proposed it in 1912."],
      ["What was Pangaea?", "A supercontinent made of all today's continents joined together", ["An ancient ocean that once covered almost all of the Earth", "A type of volcanic rock found on many different continents", "A long mountain range that runs down South America"], "It later broke apart into today's continents."],
      ["Why did many scientists reject Wegener's idea at first?", "He couldn't explain what made the continents move", ["He had no evidence at all to support his idea", "The continents' coastlines didn't fit together", "No fossils had ever been found on two continents"], "The mechanism (convection) was explained later."],
      ["Which is evidence for continental drift?", "Matching fossils on continents now separated by oceans", ["The Moon's phases changing over each month", "Earthquakes that only ever happen at night", "The colour of the sky changing at sunset"], "e.g. the same reptile fossils in Africa and South America."],
      ["What causes the plates to move?", "Convection currents in the mantle", ["The Moon's gravity alone", "Wind blowing across the surface", "Ocean waves hitting the coast"], "Hot mantle rock rises, cools and sinks."],
      ["What happens at a divergent boundary?", "Plates move apart and new crust forms", ["Plates collide and form mountains", "Plates slide past each other", "Plates stop moving completely"], "e.g. mid-ocean ridges."],
      ["What happens at a convergent boundary?", "Plates move towards each other", ["Plates move apart", "Plates slide past each other sideways", "Plates melt completely"], "This forms mountains or subduction zones."],
      ["How did the Himalayas form?", "Two continental plates collided", ["Two plates moved apart", "A volcano erupted in the ocean", "Glaciers carved the land"], "India's plate is pushing into Asia."],
      ["What kind of boundary is the San Andreas Fault?", "A transform boundary", ["A divergent boundary", "A convergent boundary", "Not a boundary"], "The plates slide past each other."],
      ["About how fast is Australia moving north?", "About 7 cm a year", ["About 7 km a year", "About 7 m a day", "It doesn't move at all"], "That's about as fast as fingernails grow."],
      ["What discovery in the 1960s strongly supported plate tectonics?", "Seafloor spreading at mid-ocean ridges", ["The first photo of the Moon", "The discovery of the atom", "The invention of the telescope"], "New crust forms at ridges and spreads outward."]
    ] });

  add({ id: "s9e2", unit: "Earth and space sciences", code: "Earth systems · Levels 9–10", icon: "🌡️", title: "Earth's spheres, the greenhouse effect and climate",
    learn: ["The four spheres of Earth", "How the spheres interact", "The natural greenhouse effect", "The enhanced greenhouse effect and climate change"],
    html: `<h3>Four spheres</h3>${grid([box("<b>Geosphere</b><br>rocks, soil, the solid Earth"), box("<b>Hydrosphere</b><br>all water: oceans, rivers, ice, water vapour"), box("<b>Atmosphere</b><br>the layer of gases around Earth"), box("<b>Biosphere</b><br>all living things")], 150)}
      <p>The spheres constantly interact. A volcano (geosphere) releases gases into the atmosphere; plants (biosphere) take up water from the soil.</p>
      <h3>The greenhouse effect</h3><p>Sunlight warms the Earth. The Earth gives off heat (infrared radiation). <b>Greenhouse gases</b> like carbon dioxide, methane and water vapour trap some of that heat. Without this natural effect, Earth would be far too cold for life.</p>
      <h3>The enhanced greenhouse effect</h3><p>Burning fossil fuels, clearing forests and some farming add extra greenhouse gases. This traps more heat, causing <b>global warming</b> and <b>climate change</b>: more heatwaves, rising sea levels, and changes to rainfall and ecosystems.</p>
      <h3>Responses</h3><ul><li>Renewable energy (solar, wind)</li><li>Protecting and replanting forests</li><li>Using energy more efficiently</li></ul>
      <div class="tip">💡 The greenhouse effect itself is natural and essential; the problem is the extra warming from human activity.</div>`,
    bank: [
      ["Which sphere includes all of Earth's water?", "The hydrosphere", ["The geosphere", "The biosphere", "The atmosphere"], "Oceans, rivers, ice and water vapour."],
      ["Which sphere includes all living things?", "The biosphere", ["The geosphere", "The hydrosphere", "The atmosphere"], "Bio means life."],
      ["Which sphere includes rocks and soil?", "The geosphere", ["The biosphere", "The hydrosphere", "The atmosphere"], "Geo means earth."],
      ["Which is an example of spheres interacting?", "A volcano releasing gases into the air", ["A rock sitting still in one place", "A cloud that stays in the same spot", "An empty room with no air in it"], "The geosphere affects the atmosphere."],
      ["What do greenhouse gases do?", "Trap some of the heat given off by the Earth", ["Block all sunlight from reaching Earth", "Create the oxygen we breathe", "Make the ocean salty"], "They absorb infrared radiation."],
      ["Which is a greenhouse gas?", "Carbon dioxide", ["Nitrogen", "Oxygen", "Argon"], "CO₂, methane and water vapour are greenhouse gases."],
      ["What would Earth be like without the natural greenhouse effect?", "Far too cold for most life", ["Much hotter than it is now", "Exactly the same as today", "Covered in deserts everywhere"], "The natural effect keeps Earth warm enough for life."],
      ["What is the enhanced greenhouse effect?", "Extra warming caused by human greenhouse gas emissions", ["Extra cooling caused by planting millions of trees", "The natural warming that comes from the sun each day", "A type of thick cloud that forms only at night"], "Burning fossil fuels adds extra gases."],
      ["Which human activity adds the most carbon dioxide to the atmosphere?", "Burning fossil fuels", ["Planting new forests", "Using solar panels", "Riding a bicycle"], "Coal, oil and gas release stored carbon."],
      ["Which is a likely effect of climate change?", "Rising sea levels", ["The sun shrinking", "Earth's gravity weakening", "The days getting longer"], "Melting ice and warming water raise sea levels."],
      ["Which action helps reduce greenhouse gas emissions?", "Switching to renewable energy like solar and wind", ["Clearing more forests to make farmland", "Burning more coal to make electricity", "Leaving all the lights on all day long"], "Renewables produce little CO₂."]
    ] });

  /* ===================== PHYSICAL SCIENCES ===================== */
  add({ id: "s9p1", unit: "Physical sciences", code: "Energy transfer · Levels 9–10", icon: "♨️", title: "Heat transfer",
    learn: ["Conduction", "Convection", "Radiation", "Insulators and everyday examples"],
    html: `<h3>Three ways heat moves</h3><table class="tbtable"><tr><th>Method</th><th>How</th><th>Where</th></tr><tr><td><b>Conduction</b></td><td>vibrating particles pass energy to their neighbours</td><td>mainly solids, especially metals</td></tr><tr><td><b>Convection</b></td><td>warm fluid rises, cool fluid sinks, making a current</td><td>liquids and gases</td></tr><tr><td><b>Radiation</b></td><td>infrared waves carry energy</td><td>anywhere, even through a vacuum</td></tr></table>
      <h3>Conductors and insulators</h3><p><b>Conductors</b> (metals) let heat move easily. <b>Insulators</b> (air, wool, plastic, wood) slow heat transfer. Trapped air is a great insulator, which is why puffer jackets and double glazing work.</p>
      <h3>Surfaces and radiation</h3><p><b>Dark, matt</b> surfaces absorb and emit radiation best. <b>Light, shiny</b> surfaces reflect it. That's why emergency blankets are shiny.</p>
      <h3>Everyday examples</h3><ul><li>A metal spoon getting hot in soup: conduction</li><li>Warm air rising from a heater: convection</li><li>Feeling the sun's warmth: radiation</li></ul>
      <div class="tip">💡 Heat always flows from hotter to colder.</div>`,
    bank: [
      ["How does heat travel by conduction?", "Vibrating particles pass energy to neighbouring particles", ["Warm fluid rises and cool fluid sinks in a current", "Infrared waves carry energy through empty space", "Heat jumps directly from one place to another"], "Conduction mainly happens in solids."],
      ["How does convection transfer heat?", "Warm fluid rises and cool fluid sinks, making a current", ["Particles in a solid vibrate and pass energy on", "Infrared waves carry heat through a vacuum", "Heat moves along a metal rod from hot to cold"], "Convection happens in liquids and gases."],
      ["Which type of heat transfer can travel through a vacuum?", "Radiation", ["Conduction", "Convection", "None of them"], "Sunlight's heat crosses empty space to reach Earth."],
      ["Which material is the best conductor of heat?", "Copper", ["Wool", "Air", "Plastic"], "Metals are good conductors."],
      ["Why are puffer jackets warm?", "They trap air, which is a good insulator", ["They conduct heat away from the body", "They are made of metal fibres", "They reflect all cold away"], "Trapped air slows heat loss."],
      ["Which surface absorbs heat radiation best?", "Dark and matt", ["Light and shiny", "White and glossy", "Silver and smooth"], "Dark, matt surfaces absorb and emit best."],
      ["Why are emergency blankets shiny?", "Shiny surfaces reflect heat radiation back to the body", ["Shiny surfaces absorb heat radiation from the air", "Shiny materials conduct heat away from the body", "Shiny blankets are only easier to see at night"], "Reflection reduces heat loss."],
      ["A metal spoon in hot soup gets hot. What type of heat transfer is this?", "Conduction", ["Convection", "Radiation", "Evaporation"], "Heat moves through the solid spoon."],
      ["Warm air rises from a heater and circulates around a room. What is this?", "Convection", ["Conduction", "Radiation", "Insulation"], "It's a convection current."],
      ["Which way does heat always flow?", "From hotter objects to colder objects", ["From colder objects to hotter objects", "Only upwards", "Only from metals to plastics"], "Heat moves until temperatures are equal."],
      ["Why is a saucepan handle often made of plastic?", "Plastic is an insulator, so the handle stays cool", ["Plastic conducts heat from the pan into the food", "Plastic is heavier than metal, so it's more stable", "Plastic reflects heat radiation back into the pan"], "Insulators slow heat transfer."]
    ] });

  add({ id: "s9p2", unit: "Physical sciences", code: "Energy transfer · Levels 9–10", icon: "🌊", title: "Waves: sound and light",
    learn: ["Transverse and longitudinal waves", "Frequency, wavelength and amplitude", "Sound waves", "Light, reflection, refraction and the electromagnetic spectrum"],
    html: `<h3>Two kinds of waves</h3>${grid([box("<b>Transverse</b><br>Vibrations are at right angles to the direction of travel: light, water waves"), box("<b>Longitudinal</b><br>Vibrations are parallel to the direction of travel: sound (compressions and rarefactions)")], 200)}
      <h3>Describing waves</h3><table class="tbtable"><tr><th>Wavelength</th><td>distance from one peak to the next</td></tr><tr><th>Frequency</th><td>waves per second, in hertz (Hz)</td></tr><tr><th>Amplitude</th><td>height of the wave: how much energy it carries</td></tr></table>
      <h3>Sound</h3><ul><li>Needs a <b>medium</b> (solid, liquid or gas): it can't travel through a vacuum</li><li>Higher frequency = higher <b>pitch</b>; bigger amplitude = <b>louder</b></li><li>Travels at about 340 m/s in air, faster in water and solids</li></ul>
      <h3>Light</h3><ul><li>Travels at about 300 000 km per second, and can travel through a vacuum</li><li><b>Reflection</b>: the angle of incidence equals the angle of reflection</li><li><b>Refraction</b>: light bends when it changes speed going into a new material</li></ul>
      <h3>The electromagnetic spectrum</h3>${flow(["Radio", "Microwaves", "Infrared", "Visible", "Ultraviolet", "X-rays", "Gamma"])}<p>From left to right, frequency and energy <b>increase</b> and wavelength <b>decreases</b>.</p>
      <div class="tip">💡 You see lightning before you hear thunder because light is much faster than sound.</div>`,
    bank: [
      ["Which is a longitudinal wave?", "Sound", ["Light", "A water wave", "A radio wave"], "Sound vibrations are parallel to the direction of travel."],
      ["Which is a transverse wave?", "Light", ["Sound", "An ultrasound wave", "A compression wave in a spring"], "Light vibrates at right angles to its direction of travel."],
      ["What is frequency?", "The number of waves passing each second", ["The height of a wave from its middle", "The distance from one peak to the next", "The speed of a wave in metres per second"], "Measured in hertz (Hz)."],
      ["What does a higher frequency sound wave sound like?", "A higher pitch", ["A lower pitch", "A louder sound only", "A quieter sound only"], "Pitch depends on frequency."],
      ["What does a larger amplitude sound wave sound like?", "Louder", ["Higher pitched", "Lower pitched", "Faster"], "Amplitude relates to loudness."],
      ["Why can't sound travel through space?", "It needs a medium, and space is a vacuum", ["It travels too slowly to ever reach Earth", "Space is far too cold for sound to work", "The sun blocks all sound from reaching us"], "Sound needs particles to vibrate."],
      ["Why do you see lightning before you hear thunder?", "Light travels much faster than sound", ["Sound travels faster than light", "Thunder happens after lightning", "Your eyes work faster than your ears"], "Light: about 300 000 km/s. Sound: about 340 m/s."],
      ["What is refraction?", "Light bending as it changes speed entering a new material", ["Light bouncing straight back off a smooth mirror", "Light being absorbed by a dark, matt surface", "Light splitting into different colours of sound"], "e.g. a straw looking bent in a glass of water."],
      ["What is the law of reflection?", "The angle of incidence equals the angle of reflection", ["Light always bends towards the normal line", "Light slows down when it hits a mirror", "Reflected light changes to a different colour"], "Angles are measured from the normal line."],
      ["Which part of the electromagnetic spectrum has the highest frequency?", "Gamma rays", ["Radio waves", "Microwaves", "Visible light"], "Frequency increases towards gamma."],
      ["Which electromagnetic waves are used to cook food?", "Microwaves", ["Gamma rays", "X-rays", "Ultraviolet"], "Microwaves make water molecules in food vibrate."]
    ] });

  add({ id: "s9p3", unit: "Physical sciences", code: "Energy transfer · Levels 9–10", icon: "🔌", title: "Electric circuits and Ohm's law",
    learn: ["Current, voltage and resistance", "Series and parallel circuits", "Ohm's law: V = I × R", "Electrical safety"],
    html: `<h3>Key quantities</h3><table class="tbtable"><tr><th>Quantity</th><th>Unit</th><th>Measured with</th></tr><tr><td><b>Current (I)</b>: flow of charge</td><td>amps (A)</td><td>ammeter, connected in series</td></tr><tr><td><b>Voltage (V)</b>: energy 'push' per charge</td><td>volts (V)</td><td>voltmeter, connected in parallel</td></tr><tr><td><b>Resistance (R)</b>: opposition to current</td><td>ohms (Ω)</td><td>calculated from V and I</td></tr></table>
      <h3>Ohm's law</h3>${eg("V = I × R &nbsp;·&nbsp; I = V ÷ R &nbsp;·&nbsp; R = V ÷ I")}${eg("12 V across a 4 Ω resistor: I = 12 ÷ 4 = 3 A")}
      <h3>Series vs parallel</h3>${grid([box("<b>Series</b><br>One loop. Same current everywhere. If one bulb breaks, they all go out."), box("<b>Parallel</b><br>Several branches. Each branch gets the full voltage. If one bulb breaks, the others stay on.")], 200)}
      <p>Houses are wired in parallel so each appliance works independently.</p>
      <h3>Safety</h3><ul><li><b>Fuses</b> and <b>circuit breakers</b> cut the power if the current gets too high</li><li><b>Earth wires</b> carry stray current safely to the ground</li><li>Never mix water and electricity</li></ul>
      <div class="tip">💡 Triangle trick: cover the one you want. V on top, I and R on the bottom.</div>`,
    bank: [
      ["What is the unit of current?", "Amps (A)", ["Volts (V)", "Ohms (Ω)", "Watts (W)"], "Current is measured in amperes."],
      ["What is the unit of resistance?", "Ohms (Ω)", ["Amps (A)", "Volts (V)", "Joules (J)"], "Resistance opposes current."],
      ["How is an ammeter connected in a circuit?", "In series", ["In parallel", "Outside the circuit", "Across the battery only"], "It measures the current flowing through."],
      ["How is a voltmeter connected?", "In parallel across a component", ["In series with every bulb", "Directly to the earth wire", "It doesn't need to be connected"], "It measures the voltage across something."],
      ["A 12 V battery is connected to a 4 Ω resistor. What is the current?", "3 A", ["48 A", "16 A", "8 A"], "I = V ÷ R = 12 ÷ 4 = 3 A."],
      ["A current of 2 A flows through a 6 Ω resistor. What is the voltage?", "12 V", ["3 V", "8 V", "4 V"], "V = I × R = 2 × 6 = 12 V."],
      ["A 9 V battery pushes a current of 3 A. What is the resistance?", "3 Ω", ["27 Ω", "6 Ω", "12 Ω"], "R = V ÷ I = 9 ÷ 3 = 3 Ω."],
      ["In a series circuit, what happens if one bulb breaks?", "All the bulbs go out", ["Only that bulb goes out", "The other bulbs get brighter", "Nothing changes at all"], "There's only one path for the current."],
      ["Why are houses wired in parallel?", "So each appliance works independently", ["So all appliances turn off together", "Because it uses less wire", "Because parallel circuits have no voltage"], "Each branch gets the full voltage."],
      ["What does a fuse do?", "Breaks the circuit if the current gets too high", ["Increases the voltage across the circuit", "Stores electrical energy to use later", "Measures how much current is flowing"], "It protects against overheating and fires."],
      ["Which material is a good electrical conductor?", "Copper", ["Rubber", "Glass", "Plastic"], "Copper is used in most wires."]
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
  window.TB_SCI9 = { key: "sci9", year: 9, title: "Year 9 Science", short: "Science", icon: "🔬", curriculum: "Victorian Curriculum F–10 Version 2.0 · Science Levels 9 and 10 (Year 9 topics)", chapters, units };
})();
