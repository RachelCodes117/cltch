/* Cltch Textbook: Year 7 Humanities
   Written for Cltch. Chapters follow the Victorian Curriculum F–10 Version 2.0, Humanities Levels 7 and 8
   (History, Geography, Civics and Citizenship, Economics and Business). Lessons and questions are original. */
(function () {
  const SH = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const box = (t, c) => `<div style="border:1.5px solid var(--line);border-radius:10px;padding:10px 12px;background:${c || "var(--surface-2)"}">${t}</div>`;
  const grid = (items, cols) => `<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(${cols || 150}px,1fr));gap:8px;margin:6px 0 12px">${items.join("")}</div>`;
  function pyramid(rows) {
    return `<div style="display:flex;flex-direction:column;align-items:center;gap:4px;margin:8px 0 14px">${rows.map((r, i) => `<div style="width:${30 + i * (70 / (rows.length - 1 || 1))}%;background:${["#14532D", "#166534", "#15803D", "#16A34A", "#22C55E", "#86EFAC"][i] || "#BBF7D0"};color:${i < 4 ? "#fff" : "#10301C"};text-align:center;padding:6px 8px;border-radius:6px;font-size:13px;font-weight:600">${r}</div>`).join("")}</div>`;
  }
  const flow = steps => `<div style="display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin:8px 0 12px">${steps.map((s, i) => `<span style="background:var(--accent-soft);border:1.5px solid var(--accent);border-radius:99px;padding:5px 12px;font-weight:600;font-size:13px">${s}</span>${i < steps.length - 1 ? '<span aria-hidden="true">→</span>' : ""}`).join("")}</div>`;

  const chapters = [];
  const add = c => chapters.push(c);

  /* ===================== HISTORY ===================== */
  add({ id: "hh1", unit: "History", code: "VC2HH8K03", icon: "🔎", title: "How we know about the past",
    learn: ["Primary and secondary sources", "How archaeologists investigate the past", "Dating methods like stratigraphy and radiocarbon dating", "Measuring time: BCE, CE, centuries and millennia"],
    html: `<h3>Sources</h3><p>Historians use <b>sources</b> as evidence.</p>
      ${grid([box("<b>Primary source</b><br>Made at the time being studied: a mummy, a coin, a letter, a cave painting, a diary"), box("<b>Secondary source</b><br>Made later by someone looking back: a textbook, a documentary, a museum website")])}
      <p>Ask questions of every source: <b>Who made it? When? Why? Is it reliable? What's missing?</b></p>
      <h3>Archaeology</h3><p>Archaeologists find and study <b>artefacts</b> (objects made by people) and remains. They <b>excavate</b> sites carefully, layer by layer, recording exactly where everything was found.</p>
      <h3>Dating the past</h3><ul><li><b>Stratigraphy:</b> layers of soil build up over time, so deeper layers are usually older</li><li><b>Radiocarbon dating:</b> measures carbon in things that were once alive (bone, wood, charcoal) to work out their age, up to about 50 000 years</li><li>Scientists also use DNA testing, CT scans of mummies and satellite images</li></ul>
      <h3>Measuring time</h3><ul><li><b>BCE</b> (Before Common Era) = BC. <b>CE</b> (Common Era) = AD</li><li>BCE years count <b>down</b> towards year 1: 500 BCE is older than 200 BCE</li><li>A <b>decade</b> is 10 years, a <b>century</b> is 100 years, a <b>millennium</b> is 1000 years</li><li>The 21st century is the years 2001–2100, so centuries are "one ahead" of their first digits</li></ul>
      <div class="tip">💡 There's no year 0. The calendar goes from 1 BCE straight to 1 CE.</div>`,
    bank: [
      ["Which of these is a primary source about ancient Egypt?", "A painted jar found in a tomb", ["A documentary about the pharaohs", "A Year 7 history textbook", "A museum website summary"], "The jar was made in ancient Egypt, at the time being studied, so it's a primary source."],
      ["Which of these is a secondary source?", "A book written in 2020 about ancient Rome", ["A Roman coin", "A letter written by a Roman soldier", "The ruins of the Colosseum"], "The book was written long afterwards by someone looking back, so it's secondary."],
      ["What does an archaeologist mainly do?", "Finds and studies objects and remains left by people in the past", ["Studies dinosaurs only", "Writes laws for ancient sites", "Predicts future events"], "Archaeologists excavate and study artefacts and human remains."],
      ["In stratigraphy, which layers are usually the oldest?", "The deepest layers", ["The top layers", "The middle layers", "All layers are the same age"], "Layers build up over time, so the ones at the bottom were laid down first."],
      ["Radiocarbon dating can be used on…", "Things that were once alive, like bone or wood", ["Stone tools only", "Gold jewellery", "Metal coins"], "It measures carbon in once-living material, like bone, wood or charcoal."],
      ["Which year is the oldest?", "500 BCE", ["200 BCE", "100 CE", "1 CE"], "BCE years count down towards year 1, so 500 BCE is the furthest back."],
      ["What does CE stand for?", "Common Era", ["Century Era", "Christian Empire", "Current Events"], "CE means Common Era. It's the same as AD."],
      ["How many years are in a millennium?", "1000", ["100", "10", "10 000"], "A millennium is 1000 years. A century is 100 and a decade is 10."],
      ["Which century is the year 1850 in?", "The 19th century", ["The 18th century", "The 20th century", "The 85th century"], "The 19th century is 1801–1900, so 1850 is in it."],
      ["What is an artefact?", "An object made or used by people in the past", ["A type of rock", "A written law", "A fossil of a plant"], "Artefacts are human-made objects like tools, pots and jewellery."],
      ["Why should historians ask who made a source and why?", "To check whether it might be biased or unreliable", ["To find out how much it's worth", "Because it's the law", "To make the source older"], "Knowing the creator and purpose helps you judge if a source is reliable."]
    ] });

  add({ id: "hh2", unit: "History", code: "VC2HH8K02", icon: "🌾", title: "Early societies",
    learn: ["How people lived as hunter-gatherers", "Why the move to farming changed everything", "Features of early societies: technology, trade, social groups, religion and laws", "Why early civilisations grew near rivers"],
    html: `<h3>Hunter-gatherers</h3><p>For most of human history, people <b>hunted</b> animals and <b>gathered</b> plants. Many groups moved with the seasons and had a deep knowledge of their environment.</p>
      <h3>The move to farming</h3><p>From about <b>12 000 years ago</b>, people in some regions, like the <b>Fertile Crescent</b> in the Middle East, began farming crops and keeping animals. This is called the <b>Neolithic (New Stone Age) Revolution</b>.</p>
      ${flow(["Farming", "Food surplus", "Bigger, settled towns", "Specialised jobs", "Trade, rulers and laws"])}
      <p>A <b>surplus</b> (extra food) meant not everyone had to farm. Some people became potters, priests, soldiers or rulers.</p>
      <h3>Features of early societies</h3><ul><li><b>Technology:</b> tools, pottery, the plough, bronze and later iron</li><li><b>Trade:</b> swapping goods with other groups</li><li><b>Social groups:</b> rulers, priests, workers and slaves</li><li><b>Religion and laws:</b> shared beliefs and rules, like the <b>Code of Hammurabi</b> from ancient Babylon</li><li><b>Writing:</b> to keep records, like cuneiform in Mesopotamia</li></ul>
      <h3>River valleys</h3><p>Early civilisations grew along rivers: the <b>Tigris and Euphrates</b> (Mesopotamia), the <b>Nile</b> (Egypt), the <b>Indus</b> (modern-day Pakistan and north-west India) and the <b>Yellow River</b> (China). Rivers gave water, fertile soil and transport.</p>
      <div class="tip">💡 Food surplus is the key idea: once people had extra food, everything else could develop.</div>`,
    bank: [
      ["What is a hunter-gatherer?", "Someone who gets food by hunting animals and gathering plants", ["Someone who only farms wheat", "A king who collects taxes", "A trader on the Silk Road"], "Hunter-gatherers find their food in the environment rather than farming it."],
      ["About when did farming begin in places like the Fertile Crescent?", "About 12 000 years ago", ["About 500 years ago", "About 2000 years ago", "About 1 million years ago"], "Farming began around 12 000 years ago, in the Neolithic Revolution."],
      ["Why was a food surplus so important?", "It meant some people could do other jobs instead of farming", ["It meant people stopped eating meat", "It made everyone move around more", "It stopped trade between groups"], "Extra food let people specialise as potters, priests, soldiers and rulers."],
      ["What does 'Neolithic' mean?", "New Stone Age", ["Old Iron Age", "Bronze Empire", "River Kingdom"], "Neolithic means New Stone Age, the time when farming began."],
      ["Why did early civilisations often grow near rivers?", "Rivers provided water, fertile soil and transport", ["Rivers kept all enemies away", "There was no wildlife near rivers", "Rivers were too cold for disease"], "Rivers gave water for crops, rich soil after floods, and an easy way to travel and trade."],
      ["Which river was ancient Egypt built around?", "The Nile", ["The Yellow River", "The Indus", "The Thames"], "Ancient Egypt depended on the Nile."],
      ["Mesopotamia was between which two rivers?", "The Tigris and Euphrates", ["The Nile and Indus", "The Yellow and Yangtze", "The Murray and Darling"], "Mesopotamia means 'land between rivers': the Tigris and Euphrates."],
      ["What was the Code of Hammurabi?", "An early set of written laws from ancient Babylon", ["A Chinese writing system", "An Egyptian burial ritual", "A Greek sports competition"], "It's one of the oldest known written law codes."],
      ["Which is the best example of a specialised job in an early society?", "A potter who makes pots full-time", ["Everyone farming their own food", "Moving camp every season", "Gathering berries for one family"], "Specialised jobs appeared when not everyone needed to produce food."],
      ["Why did early societies develop writing?", "To keep records, like trade, taxes and laws", ["To make art only", "Because they had no spoken language", "To send emails"], "Writing helped track goods, taxes, laws and history."]
    ] });

  add({ id: "hh3", unit: "History", code: "VC2HH8K06–K10", icon: "🪃", title: "Deep time history of Australia",
    learn: ["How long Aboriginal and Torres Strait Islander Peoples have lived in Australia", "Sahul and how people first arrived", "Key sites like Lake Mungo and Budj Bim", "Country, kinship and caring for land and culture"],
    html: `<h3>The world's oldest continuing cultures</h3><p>Aboriginal and Torres Strait Islander Peoples have lived in Australia for <b>at least 65 000 years</b>. Their cultures are the <b>oldest continuing cultures</b> in the world. This long span is called <b>Deep Time</b>.</p>
      <h3>Sahul</h3><p>During the last Ice Age, sea levels were much lower. Australia, New Guinea and Tasmania were joined as one landmass called <b>Sahul</b>. The first people still had to cross open sea by boat or raft to reach it, which makes them some of the world's earliest sea voyagers.</p>
      <h3>Key places</h3><ul><li><b>Madjedbebe</b> (Northern Territory): a rock shelter with evidence of people about 65 000 years ago</li><li><b>Lake Mungo</b> (NSW): home of the remains of <b>Mungo Lady</b> and <b>Mungo Man</b>, about 40 000 years old. Mungo Lady shows one of the world's oldest known cremations, and Mungo Man was buried with red ochre.</li><li><b>Budj Bim</b> (Victoria): the Gunditjmara people built stone channels and <b>eel traps</b> over 6000 years ago. It's on the UNESCO World Heritage List.</li></ul>
      <h3>Country, kinship and culture</h3><ul><li><b>Country</b> means the land, waters, sky and everything connected to them, and people's responsibility to care for them</li><li><b>Kinship systems</b> decide family relationships, responsibilities and who can marry whom</li><li>Knowledge is passed on through <b>oral stories, songlines, art, song and dance</b>. Creation stories are often called the Dreaming in English.</li><li>At the time of British colonisation in 1788 there were more than <b>250</b> different language groups</li><li><b>Cultural burning</b> (fire-stick farming) was used to manage land for thousands of years</li><li><b>Torres Strait Islanders</b> are a separate group of peoples from the islands between Queensland and Papua New Guinea</li></ul>
      <h3>Responding to change</h3><p>Over Deep Time, people adapted to huge changes: Ice Ages, rising seas that flooded coastlines (around 10 000 years ago) and changing climates.</p>
      <div class="tip">💡 Show respect: cultural protocols guide how ancestral remains, sacred sites and artworks are cared for. Mungo Man was returned to Country in 2017.</div>`,
    bank: [
      ["For how long have Aboriginal and Torres Strait Islander Peoples lived in Australia?", "At least 65 000 years", ["About 5000 years", "About 1000 years", "About 200 years"], "Evidence from sites like Madjedbebe shows people living in Australia at least 65 000 years ago."],
      ["What was Sahul?", "The landmass formed when Australia, New Guinea and Tasmania were joined", ["An ancient Egyptian god", "A type of boomerang", "A river in Victoria"], "Lower sea levels in the Ice Age joined them into one continent called Sahul."],
      ["Why were sea levels lower when people first arrived in Australia?", "Lots of water was frozen in ice during the Ice Age", ["The moon was further away", "There was more rain", "People drank the water"], "During Ice Ages, huge amounts of water were locked up in ice sheets."],
      ["What is Lake Mungo famous for?", "Ancient human remains about 40 000 years old", ["The first Olympic Games", "Gold rush towns", "The oldest pyramid"], "Mungo Lady and Mungo Man are about 40 000 years old."],
      ["What did the Gunditjmara people build at Budj Bim?", "Stone eel traps and water channels", ["Pyramids", "A Great Wall", "Roman roads"], "Budj Bim's aquaculture system is over 6000 years old and World Heritage listed."],
      ["In Aboriginal cultures, what does 'Country' mean?", "Land, waters, sky and the connections and responsibilities to them", ["Only the nation of Australia", "A farm owned by one person", "A rural town"], "Country is much more than land: it includes waters, sky, culture and responsibility."],
      ["What does a kinship system do?", "Sets out family relationships, roles and responsibilities", ["Elects a prime minister", "Counts the population", "Decides the price of goods"], "Kinship guides how people relate to each other and their responsibilities."],
      ["How has knowledge been passed down for thousands of years?", "Through oral stories, songlines, art, song and dance", ["Through printed books only", "Through emails", "It wasn't passed down"], "Oral tradition, art, song and dance carry knowledge across generations."],
      ["About how many language groups were there in 1788?", "More than 250", ["About 5", "Just 1", "Over 10 000"], "There were more than 250 language groups across the continent."],
      ["What is cultural burning (fire-stick farming)?", "Carefully using fire to manage land and encourage new growth", ["Burning cities in wars", "Cooking food in ovens", "A modern way to make electricity"], "Cool, controlled burns were used for thousands of years to care for Country."],
      ["Who are Torres Strait Islander Peoples?", "Peoples of the islands between Queensland and Papua New Guinea", ["People from Tasmania only", "Settlers who arrived in 1788", "Ancient Egyptians"], "Torres Strait Islanders have their own distinct cultures from the Torres Strait islands."],
      ["Why did the first people to reach Australia need boats?", "Even with low sea levels, there was still open sea to cross", ["Australia was joined to Africa", "They were fishing for whales", "Walking was against the law"], "Sahul was never joined to Asia, so people had to cross water to arrive."]
    ] });

  add({ id: "hh4", unit: "History", code: "Ancient world: Egypt", icon: "🏺", title: "Ancient Egypt",
    learn: ["Why the Nile was so important", "Pharaohs and the social pyramid", "Beliefs about the afterlife and mummification", "Pyramids, hieroglyphs and famous rulers"],
    html: `<h3>Gift of the Nile</h3><p>Egypt is mostly desert, but every year the <b>Nile flooded</b> (the inundation), leaving rich black soil. Egyptians called their land <b>Kemet</b>, "the black land". The Nile gave water, food, transport and trade.</p>
      <h3>The social pyramid</h3>${pyramid(["Pharaoh", "Nobles and priests", "Scribes and officials", "Soldiers", "Craftspeople and merchants", "Farmers, servants and slaves"])}
      <p>The <b>pharaoh</b> was seen as a god-king. <b>Scribes</b> were highly respected because few people could read or write.</p>
      <h3>The afterlife</h3><p>Egyptians believed in life after death. To get there, the body had to be preserved by <b>mummification</b>, which took about <b>70 days</b>: organs were removed and stored in <b>canopic jars</b> (the heart stayed in), and the body was dried with <b>natron</b> salt and wrapped in linen.</p>
      <p>In the <b>Weighing of the Heart</b>, the heart was weighed against the feather of <b>Ma'at</b> (truth). The <b>Book of the Dead</b> was a collection of spells to help the journey.</p>
      <h3>Pyramids and writing</h3><ul><li>The <b>Great Pyramid of Giza</b> was built for the pharaoh <b>Khufu</b> around 2560 BCE</li><li><b>Hieroglyphs</b> were picture symbols. The <b>Rosetta Stone</b>, found in 1799, had the same text in three scripts, which helped Jean-François Champollion decode hieroglyphs in 1822</li><li>Howard Carter found <b>Tutankhamun's</b> tomb in 1922, almost untouched</li></ul>
      <h3>Famous rulers</h3><ul><li><b>Hatshepsut:</b> a female pharaoh known for trade expeditions and building projects</li><li><b>Ramesses II:</b> fought the Hittites at the Battle of Kadesh, then signed one of the earliest known peace treaties</li><li><b>Cleopatra VII:</b> the last active ruler before Egypt became part of the Roman Empire</li></ul>
      <div class="tip">💡 Remember the order: Nile floods → farming surplus → a powerful pharaoh → pyramids and temples.</div>`,
    bank: [
      ["Why was the Nile's yearly flood important?", "It left rich, fertile soil for farming", ["It washed away the pyramids", "It froze the river for winter", "It stopped all trade"], "The inundation left black, fertile soil, which made farming possible in the desert."],
      ["Who was at the top of Egypt's social pyramid?", "The pharaoh", ["Scribes", "Farmers", "Soldiers"], "The pharaoh was the god-king at the very top."],
      ["Why were scribes respected?", "Few people could read and write", ["They were the strongest soldiers", "They owned all the land", "They were the pharaoh's children"], "Writing was a rare skill, so scribes held important jobs."],
      ["About how long did mummification take?", "About 70 days", ["About 1 day", "About 7 years", "About 2 hours"], "The full process took about 70 days."],
      ["Which organ was usually left inside a mummy?", "The heart", ["The brain", "The stomach", "The lungs"], "The heart was thought to hold a person's thoughts, so it stayed for the Weighing of the Heart."],
      ["What were canopic jars used for?", "Storing a mummy's organs", ["Holding drinking water", "Measuring the flood", "Cooking bread"], "Organs like the liver and lungs were stored in canopic jars."],
      ["In the Weighing of the Heart, what was the heart weighed against?", "The feather of Ma'at", ["A gold coin", "A pyramid stone", "The pharaoh's crown"], "If the heart balanced the feather of truth, the person could enter the afterlife."],
      ["Who was the Great Pyramid of Giza built for?", "The pharaoh Khufu", ["Cleopatra", "Julius Caesar", "Tutankhamun"], "It was built for Khufu around 2560 BCE."],
      ["How did the Rosetta Stone help historians?", "It had the same text in three scripts, which helped decode hieroglyphs", ["It showed a map of the Nile", "It was the pharaoh's tombstone", "It listed every pharaoh's birthday"], "Comparing the scripts let Champollion decode hieroglyphs in 1822."],
      ["Who discovered Tutankhamun's tomb in 1922?", "Howard Carter", ["Jean-François Champollion", "Alexander the Great", "Ramesses II"], "Howard Carter found the nearly untouched tomb in 1922."],
      ["Who was Hatshepsut?", "A female pharaoh", ["A Greek philosopher", "A Roman emperor", "An Egyptian god of the sun"], "Hatshepsut was one of Egypt's few female pharaohs."],
      ["What is Ramesses II known for after the Battle of Kadesh?", "Signing one of the earliest known peace treaties", ["Building the Great Wall", "Inventing paper", "Starting the Olympic Games"], "He made a peace treaty with the Hittites."]
    ] });

  add({ id: "hh5", unit: "History", code: "Ancient world: Greece", icon: "🏛️", title: "Ancient Greece",
    learn: ["Greek city-states", "Democracy in Athens vs life in Sparta", "The Olympics, gods and the Persian Wars", "Alexander the Great and the legacy of Greece"],
    html: `<h3>City-states</h3><p>Mountains and sea split Greece into separate <b>city-states</b> (each called a <b>polis</b>). Each had its own government, army and laws. The two most famous were <b>Athens</b> and <b>Sparta</b>.</p>
      ${grid([box("<b>Athens 🦉</b><br>Birthplace of <b>democracy</b> (from about 508 BCE). Citizens voted in the Assembly. But only free adult men were citizens: women, slaves and foreigners couldn't vote."), box("<b>Sparta 🛡️</b><br>A military society. Boys began army training at 7. Spartan women had more freedom than Athenian women. Enslaved people called <b>helots</b> did the farming.")])}
      <h3>Religion and the Olympics</h3><p>Greeks worshipped many gods who lived on Mount Olympus, like <b>Zeus</b> (king of the gods) and <b>Athena</b> (wisdom). The <b>Parthenon</b> in Athens was a temple to Athena. The first recorded <b>Olympic Games</b> were held at Olympia in <b>776 BCE</b> to honour Zeus.</p>
      <h3>The Persian Wars</h3><ul><li><b>Marathon (490 BCE):</b> Athens defeated a Persian invasion</li><li><b>Thermopylae (480 BCE):</b> King <b>Leonidas</b> and his 300 Spartans (with other Greeks) held off a huge Persian army before being defeated</li><li><b>Salamis (480 BCE):</b> the Greek navy won a major sea battle</li></ul>
      <h3>Alexander the Great</h3><p>Alexander of Macedon (356–323 BCE) built an empire from Greece to Egypt and India, spreading Greek culture across it.</p>
      <h3>Legacy</h3><p>Democracy, theatre, the Olympics, philosophy (<b>Socrates, Plato, Aristotle</b>), geometry and columns on buildings all come from ancient Greece.</p>
      <div class="tip">💡 "Democracy" comes from Greek: demos (people) + kratos (power) = "power of the people".</div>`,
    bank: [
      ["Why was ancient Greece split into separate city-states?", "Mountains and sea separated communities", ["A king ordered it", "They spoke completely different languages", "Rivers flooded every year"], "Geography (mountains and sea) kept communities apart, so each became its own polis."],
      ["Which city-state is known as the birthplace of democracy?", "Athens", ["Sparta", "Rome", "Memphis"], "Athens developed democracy from about 508 BCE."],
      ["Who could vote in Athenian democracy?", "Free adult male citizens", ["Everyone, including slaves", "Only women", "Only the king"], "Women, slaves and foreigners were excluded."],
      ["What was Sparta best known for?", "Its powerful, highly trained army", ["Inventing democracy", "Building pyramids", "Its huge navy of traders"], "Sparta was a military society. Boys started training at 7."],
      ["Who were the helots?", "Enslaved people who farmed for the Spartans", ["Greek gods", "Athenian voters", "Persian soldiers"], "Helots worked the land so Spartan citizens could train for war."],
      ["Where were the first recorded Olympic Games held?", "Olympia", ["Athens", "Rome", "Sparta"], "They were held at Olympia in 776 BCE to honour Zeus."],
      ["Who was the king of the Greek gods?", "Zeus", ["Athena", "Ra", "Jupiter"], "Zeus ruled the gods on Mount Olympus. (Jupiter is the Roman version.)"],
      ["What was the Parthenon?", "A temple to the goddess Athena", ["A Spartan army camp", "A Persian palace", "An Olympic stadium"], "The Parthenon stands on the Acropolis in Athens."],
      ["Which battle is famous for Leonidas and his 300 Spartans?", "Thermopylae", ["Marathon", "Salamis", "Kadesh"], "At Thermopylae in 480 BCE, they held off the Persians before being defeated."],
      ["Who built an empire stretching from Greece to India?", "Alexander the Great", ["Julius Caesar", "Pericles", "Socrates"], "Alexander of Macedon spread Greek culture across a huge empire."],
      ["What does 'democracy' mean?", "Power of the people", ["Rule by one king", "Rule by the army", "Power of the gods"], "It comes from the Greek words demos (people) and kratos (power)."],
      ["Which of these is a famous Greek philosopher?", "Aristotle", ["Augustus", "Khufu", "Confucius"], "Socrates, Plato and Aristotle were famous Greek philosophers. (Confucius was Chinese.)"]
    ] });

  add({ id: "hh6", unit: "History", code: "Ancient world: Rome", icon: "🏟️", title: "Ancient Rome",
    learn: ["From kingdom to republic to empire", "Julius Caesar and Augustus", "Everyday life, social classes and entertainment", "Roman engineering, Pompeii and Rome's legacy"],
    html: `<h3>Kingdom, republic, empire</h3>${flow(["753 BCE: Rome founded (legend)", "509 BCE: Republic begins", "27 BCE: Empire begins", "476 CE: Western Empire falls"])}
      <p>Legend says twins <b>Romulus and Remus</b> founded Rome. In the <b>Republic</b>, Romans elected leaders (two <b>consuls</b>) and the <b>Senate</b> advised them.</p>
      <h3>Julius Caesar and Augustus</h3><p><b>Julius Caesar</b> was a powerful general who became dictator. Senators who feared he wanted to be king killed him on the <b>Ides of March (15 March) 44 BCE</b>. His adopted son <b>Octavian</b> became <b>Augustus</b>, the first Roman emperor, in 27 BCE.</p>
      <h3>Society</h3><ul><li><b>Patricians:</b> wealthy, powerful families</li><li><b>Plebeians:</b> ordinary citizens like farmers and shopkeepers</li><li><b>Slaves:</b> had no rights and were often prisoners of war</li></ul>
      <p>Romans enjoyed chariot races at the <b>Circus Maximus</b> and gladiator fights at the <b>Colosseum</b>.</p>
      <h3>Engineering</h3><p>Romans built thousands of kilometres of <b>roads</b>, <b>aqueducts</b> to carry water to cities, public baths, and buildings using <b>concrete</b>.</p>
      <h3>Pompeii</h3><p>In <b>79 CE</b>, Mount <b>Vesuvius</b> erupted and buried the town of Pompeii in ash. It preserved buildings, art and even the shapes of people, which gives historians an amazing snapshot of Roman life.</p>
      <h3>Legacy</h3><p>Latin (the root of many English words), our calendar months, law ideas, arches, roads and the spread of <b>Christianity</b>, which became the empire's official religion in the late 300s CE.</p>
      <div class="tip">💡 Republic = elected leaders. Empire = ruled by an emperor. Rome was both, at different times.</div>`,
    bank: [
      ["According to legend, who founded Rome?", "Romulus and Remus", ["Julius Caesar", "Alexander the Great", "Augustus"], "Legend says the twins Romulus and Remus founded Rome in 753 BCE."],
      ["In the Roman Republic, who advised the elected consuls?", "The Senate", ["The pharaoh", "The Olympic council", "The helots"], "The Senate was a powerful council of leading Romans."],
      ["When was Julius Caesar assassinated?", "The Ides of March, 44 BCE", ["776 BCE", "79 CE", "476 CE"], "He was killed on 15 March 44 BCE."],
      ["Why did senators kill Julius Caesar?", "They feared he wanted to rule like a king", ["He lost the Olympic Games", "He refused to build roads", "He wanted to give up power"], "His growing power threatened the Republic."],
      ["Who was the first Roman emperor?", "Augustus", ["Julius Caesar", "Romulus", "Nero"], "Octavian became Augustus, the first emperor, in 27 BCE."],
      ["Who were the plebeians?", "Ordinary Roman citizens", ["Wealthy noble families", "Roman gods", "Enslaved gladiators only"], "Plebeians were everyday citizens like farmers, builders and shopkeepers."],
      ["What was an aqueduct used for?", "Carrying water into cities", ["Racing chariots", "Storing grain", "Defending against floods"], "Aqueducts carried fresh water long distances using gentle slopes."],
      ["What happened to Pompeii in 79 CE?", "It was buried by the eruption of Mount Vesuvius", ["It was conquered by Egypt", "It became the capital", "It was flooded by the Nile"], "Ash from Vesuvius buried and preserved the town."],
      ["Where did Romans watch gladiators fight?", "The Colosseum", ["The Parthenon", "The Great Pyramid", "The Senate house"], "The Colosseum in Rome held gladiator contests."],
      ["Which language did the Romans speak?", "Latin", ["Greek only", "Egyptian", "Mandarin"], "Latin is the root of many English, Italian, French and Spanish words."],
      ["When did the Western Roman Empire fall?", "476 CE", ["753 BCE", "44 BCE", "1066 CE"], "The last western emperor was removed in 476 CE."],
      ["What's the difference between a republic and an empire?", "A republic has elected leaders; an empire is ruled by an emperor", ["There is no difference", "A republic has no laws", "An empire has no army"], "Rome began as a republic, then became an empire under Augustus."]
    ] });

  add({ id: "hh7", unit: "History", code: "Ancient world: China", icon: "🏯", title: "Ancient China",
    learn: ["The Yellow River and early dynasties", "The Mandate of Heaven and Confucius", "Qin Shi Huang, the Great Wall and the Terracotta Army", "The Han dynasty, the Silk Road and Chinese inventions"],
    html: `<h3>The Yellow River</h3><p>Chinese civilisation grew along the <b>Yellow River</b> (Huang He). Its yellow silt made farmland fertile, but its terrible floods earned it the name "China's Sorrow".</p>
      <h3>Dynasties</h3><p>China was ruled by <b>dynasties</b>: families who passed power down. Early ones included the <b>Shang</b>, whose <b>oracle bones</b> carry the earliest known Chinese writing, and the <b>Zhou</b>.</p>
      <p>The Zhou introduced the <b>Mandate of Heaven</b>: the idea that heaven gave a ruler the right to rule, but could take it away if they ruled badly (shown by floods, famine or rebellion).</p>
      <h3>Confucius</h3><p><b>Confucius</b> (551–479 BCE) taught respect for family and elders, good behaviour, education and loyalty. His ideas shaped Chinese society for over 2000 years.</p>
      <h3>The first emperor</h3><p>In <b>221 BCE</b>, <b>Qin Shi Huang</b> united China and became its first emperor. He:</p><ul><li>standardised writing, coins, weights and measures</li><li>joined earlier walls into an early <b>Great Wall</b> to keep out northern invaders (most of today's wall was built much later, by the Ming dynasty)</li><li>was buried with the <b>Terracotta Army</b>, thousands of life-size clay soldiers that farmers discovered in 1974 near Xi'an</li></ul>
      <h3>The Han dynasty and the Silk Road</h3><p>The <b>Han dynasty</b> (206 BCE – 220 CE) opened the <b>Silk Road</b>, trade routes linking China to Central Asia and Europe. Silk, spices, ideas and religions travelled along it.</p>
      <p>Chinese inventions include <b>paper</b> (improved around 105 CE), silk making, the compass, and later printing and gunpowder.</p>
      <div class="tip">💡 Bad harvests or floods could be seen as signs a ruler had lost the Mandate of Heaven, which helped justify rebellions.</div>`,
    bank: [
      ["Why was the Yellow River called 'China's Sorrow'?", "Its floods often caused terrible damage", ["It was always dry", "It was full of crocodiles", "It flowed into the desert"], "Its floods brought fertile silt but also destroyed villages."],
      ["What is a dynasty?", "A family that rules for generations", ["A type of rice", "A Chinese temple", "A trade route"], "Power passed down within the ruling family."],
      ["What are oracle bones?", "Bones with the earliest known Chinese writing", ["Bones from the Terracotta Army", "Tools used to build the Great Wall", "Musical instruments"], "Shang dynasty priests wrote questions on bones for fortune-telling."],
      ["What was the Mandate of Heaven?", "The idea that heaven gave a ruler the right to rule, and could take it away", ["A law about farming rice", "A map of the stars", "A temple in Beijing"], "Disasters could be seen as signs a ruler had lost heaven's support."],
      ["What did Confucius mainly teach?", "Respect for family, good behaviour and education", ["How to build pyramids", "Democracy and voting", "Gladiator fighting"], "His teachings shaped Chinese values for over 2000 years."],
      ["Who became the first emperor of a united China in 221 BCE?", "Qin Shi Huang", ["Confucius", "Augustus", "Hatshepsut"], "Qin Shi Huang unified China in 221 BCE."],
      ["Which of these did Qin Shi Huang standardise?", "Writing, coins, weights and measures", ["The Olympic Games", "The Latin language", "Pyramid sizes"], "Standardising these helped unite the country."],
      ["What is the Terracotta Army?", "Thousands of life-size clay soldiers buried with the first emperor", ["China's modern army", "A wall of clay bricks", "A group of Han traders"], "Farmers discovered it in 1974 near Xi'an."],
      ["Why was the Great Wall built?", "To keep out invaders from the north", ["To stop the Yellow River flooding", "As a road for the Silk Road", "To mark the edge of the desert"], "It defended against northern groups. Most of today's wall dates from the Ming dynasty."],
      ["What was the Silk Road?", "Trade routes linking China to Central Asia and Europe", ["A road made of silk", "A river in China", "The first emperor's palace"], "Goods like silk and spices, and ideas, travelled along it."],
      ["Which dynasty opened the Silk Road?", "The Han dynasty", ["The Shang dynasty", "The Ming dynasty", "The Roman Republic"], "The Han dynasty (206 BCE – 220 CE) expanded trade to the west."],
      ["Which invention is linked with ancient China?", "Paper", ["The aqueduct", "Hieroglyphs", "Democracy"], "Papermaking was improved in China around 105 CE."]
    ] });

  /* ===================== GEOGRAPHY ===================== */
  add({ id: "hg1", unit: "Geography", code: "VC2HG8K01", icon: "💧", title: "Water: a renewable resource",
    learn: ["Renewable and non-renewable resources", "The water cycle", "Where Earth's water is found", "How flows of water connect places"],
    html: `<h3>Resources</h3>${grid([box("<b>Renewable</b><br>Replaced naturally over time, like water, sunlight and wind"), box("<b>Non-renewable</b><br>Will run out because it takes millions of years to form, like coal, oil and gas")])}
      <p>Water is <b>renewable</b> because the water cycle keeps recycling it. But it can still run short in a place if people use it faster than it's replaced.</p>
      <h3>The water cycle</h3>${flow(["Evaporation ☀️", "Condensation ☁️", "Precipitation 🌧️", "Collection and runoff 🌊", "Infiltration into the ground"])}
      <ul><li><b>Evaporation:</b> the sun heats water, which turns into water vapour</li><li><b>Transpiration:</b> plants release water vapour from their leaves</li><li><b>Condensation:</b> vapour cools and forms clouds</li><li><b>Precipitation:</b> rain, hail or snow falls</li><li><b>Runoff and infiltration:</b> water flows into rivers and the sea, or soaks into the ground to become <b>groundwater</b></li></ul>
      <h3>Where is Earth's water?</h3><p>About <b>97%</b> of Earth's water is salty ocean water. Only about <b>3%</b> is fresh water, and most of that is frozen in ice caps and glaciers or stored underground. Very little is in rivers and lakes.</p>
      <p>Water that is easy to use (rivers, lakes, dams, groundwater) is an <b>available resource</b>. Salt water, ice and wastewater are <b>potential resources</b>: usable only after treatment, like <b>desalination</b>.</p>
      <h3>Water connects places</h3><p>Rivers carry water, soil and nutrients from mountains to the sea. What happens upstream (like pollution or dams) affects people and environments downstream.</p>
      <div class="tip">💡 Renewable doesn't mean unlimited: a dry region can still run out of water.</div>`,
    bank: [
      ["Why is water called a renewable resource?", "The water cycle keeps replacing it", ["It never gets used up anywhere", "It is made in factories", "It takes millions of years to form"], "Water is constantly recycled by evaporation, condensation and precipitation."],
      ["Which of these is a non-renewable resource?", "Coal", ["Water", "Sunlight", "Wind"], "Coal takes millions of years to form, so it will run out."],
      ["What happens during evaporation?", "Water is heated and turns into water vapour", ["Water vapour cools into clouds", "Rain falls from clouds", "Water soaks into the ground"], "The sun heats water and it rises as vapour."],
      ["What happens during condensation?", "Water vapour cools and forms clouds", ["Rain falls to the ground", "Plants release water", "Rivers flow to the sea"], "Cooling vapour condenses into tiny droplets that form clouds."],
      ["What is precipitation?", "Water falling as rain, hail or snow", ["Water rising from the sea", "Water stored underground", "Water used by factories"], "Precipitation is any water falling from clouds."],
      ["What is transpiration?", "Plants releasing water vapour from their leaves", ["Water flowing down a river", "Ice melting in spring", "Clouds moving with the wind"], "Plants give off water vapour, which is part of the water cycle."],
      ["About how much of Earth's water is fresh water?", "About 3%", ["About 50%", "About 97%", "About 75%"], "Around 97% is salt water. Only about 3% is fresh."],
      ["Where is most of Earth's fresh water?", "Frozen in ice caps and glaciers", ["In rivers", "In lakes", "In clouds"], "Most fresh water is locked up in ice, with much of the rest underground."],
      ["What is groundwater?", "Water stored underground in soil and rock", ["Water in the ocean", "Rain that hasn't fallen yet", "Water in a swimming pool"], "Water that infiltrates the ground can be stored in aquifers."],
      ["What does a desalination plant do?", "Removes salt from seawater to make drinking water", ["Adds salt to rivers", "Freezes water into ice", "Makes it rain"], "Desalination turns a potential resource (seawater) into an available one."],
      ["How do rivers connect places?", "What happens upstream affects people downstream", ["They stop people travelling", "Each part of a river is separate", "They only flow uphill"], "Pollution, dams and water use upstream affect everyone downstream."]
    ] });

  add({ id: "hg2", unit: "Geography", code: "VC2HG8K02 · VC2HG8K03", icon: "🏞️", title: "Water in Australia",
    learn: ["The many ways people value water", "Why Australia's water is so variable", "Where Melbourne's water comes from", "How climate change affects water supply"],
    html: `<h3>Why water is valuable</h3>${grid([box("<b>Environmental</b><br>Habitats for fish, birds and plants"), box("<b>Economic</b><br>Farming, industry, electricity"), box("<b>Cultural and spiritual</b><br>Sacred places and stories, including for Aboriginal and Torres Strait Islander Peoples"), box("<b>Aesthetic</b><br>Beauty and recreation: beaches, waterfalls, rivers")], 140)}
      <h3>Australia: a dry continent</h3><p>Australia is the <b>driest inhabited continent</b>. Rainfall is very <b>variable</b>: it changes a lot from place to place and year to year. The tropical north has a wet season, while much of the centre is desert.</p>
      <ul><li><b>El Niño</b> often brings drier conditions and drought to eastern Australia</li><li><b>La Niña</b> often brings wetter conditions and floods</li></ul>
      <h3>The Murray–Darling Basin</h3><p>Australia's largest river system, often called the nation's <b>food bowl</b> because so much farming relies on it. Sharing its water between farms, towns and the environment is a big challenge.</p>
      <h3>Melbourne's water</h3><p>Most of Melbourne's water comes from <b>protected catchments</b> in forested mountains, stored in reservoirs. The biggest is the <b>Thomson Reservoir</b>. There's also a <b>desalination plant</b> at Wonthaggi for dry years.</p>
      <h3>Climate change</h3><p>Scientists forecast that southern Australia will become <b>drier</b>, with more droughts and more intense storms. That means managing water <b>sustainably</b>: saving water, recycling it and protecting rivers.</p>
      <div class="tip">💡 Variable rainfall is why Australia builds big dams: to store water from wet years for dry years.</div>`,
    bank: [
      ["Which is an example of the economic value of water?", "Irrigating farms to grow food", ["A beautiful waterfall view", "A sacred waterhole", "A habitat for frogs"], "Using water to produce goods and income is an economic value."],
      ["Which is an example of the aesthetic value of water?", "Enjoying a beautiful beach or river view", ["Using water in a factory", "Producing hydro-electricity", "Irrigating cotton"], "Aesthetic value is about beauty and enjoyment."],
      ["Australia is the driest…", "inhabited continent", ["planet in the solar system", "country in Asia", "ocean on Earth"], "Australia is the driest continent that people live on (Antarctica is drier but uninhabited)."],
      ["What does it mean that Australia's rainfall is 'variable'?", "It changes a lot between places and from year to year", ["It rains the same amount everywhere", "It only rains in winter", "It never rains in cities"], "Some years bring drought, others bring floods."],
      ["What does El Niño often bring to eastern Australia?", "Drier conditions and drought", ["Heavy flooding", "Snow in Darwin", "No change at all"], "El Niño is usually linked to drier weather in eastern Australia."],
      ["What is the Murray–Darling Basin often called?", "Australia's food bowl", ["Australia's ice box", "The Red Centre", "The Top End"], "A huge amount of Australia's farming depends on it."],
      ["Where does most of Melbourne's water come from?", "Protected forest catchments and reservoirs", ["The Yarra River in the city", "Icebergs", "Port Phillip Bay"], "Rain falls on protected forested catchments and is stored in reservoirs."],
      ["What is Melbourne's largest reservoir?", "The Thomson Reservoir", ["Lake Mungo", "Sydney Harbour", "Lake Eyre"], "The Thomson Reservoir stores the most water for Melbourne."],
      ["Why does Melbourne have a desalination plant?", "To provide extra water in dry years", ["To make the sea less salty", "To produce electricity", "To grow rice"], "It turns seawater into drinking water when storages are low."],
      ["What do scientists forecast for southern Australia's rainfall with climate change?", "It is likely to become drier", ["It will rain every day", "It will stop changing", "It will turn into snow"], "Forecasts show drier conditions and more droughts in the south."],
      ["Why does Australia build large dams?", "To store water from wet years for dry years", ["To stop all rivers flowing", "To make the ocean bigger", "To increase evaporation"], "Variable rainfall means storage is needed to get through droughts."]
    ] });

  add({ id: "hg3", unit: "Geography", code: "VC2HG8K06–K11", icon: "🏘️", title: "Place and liveability",
    learn: ["What liveability means and how it's measured", "How access to services affects liveability", "Why community and connection matter", "Ways to make places more liveable"],
    html: `<h3>What is liveability?</h3><p><b>Liveability</b> is how good a place is to live in. It's partly <b>objective</b> (things you can measure) and partly <b>subjective</b> (how people feel about it).</p>
      ${grid([box("<b>Measurable factors</b><br>Safety and crime rates, health care, education, transport, housing costs, pollution, green space"), box("<b>Personal factors</b><br>Feeling connected, friends and family nearby, culture, sense of belonging")])}
      <p>The <b>Economist Intelligence Unit</b> ranks world cities. <b>Melbourne</b> was ranked the world's most liveable city seven years in a row (2011–2017).</p>
      <h3>Access to services</h3><p>People in big cities usually have easy access to hospitals, schools, shops and public transport. People in <b>remote</b> areas may travel hours to see a doctor, but they might enjoy space, quiet and close communities.</p>
      <h3>Connection and identity</h3><p>Liveability isn't only about services. <b>Social connectedness</b> (friends, clubs, community events) and identity matter too. For Aboriginal and Torres Strait Islander Peoples, <b>connection to Country</b> is central to how they see a place.</p>
      <h3>Improving liveability</h3><ul><li>More parks, bike paths and public transport</li><li>Community centres and libraries</li><li>Melbourne's planning idea of <b>20-minute neighbourhoods</b>: being able to reach most daily needs within a 20-minute walk, ride or local public transport trip</li></ul>
      <div class="tip">💡 A place can be very liveable for one person and not for another. That's the subjective part!</div>`,
    bank: [
      ["What does 'liveability' mean?", "How good a place is to live in", ["How many people live in a place", "How old a city is", "How tall the buildings are"], "Liveability describes the quality of life a place offers."],
      ["Which is a measurable (objective) liveability factor?", "Crime rates", ["Feeling happy in your street", "Liking the local footy team", "Your favourite view"], "Crime rates can be counted and compared."],
      ["Which is a subjective liveability factor?", "Feeling a sense of belonging", ["Number of hospitals", "Average house price", "Kilometres of train line"], "Feelings and personal views are subjective."],
      ["Which city was ranked the world's most liveable seven years in a row (2011–2017)?", "Melbourne", ["Sydney", "London", "Tokyo"], "The Economist Intelligence Unit ranked Melbourne first from 2011 to 2017."],
      ["What is a common challenge of living in a remote area?", "Long distances to services like hospitals", ["Too much traffic", "Too many shopping centres", "Not enough quiet"], "Remote communities often travel far for health care, education and shops."],
      ["What is 'social connectedness'?", "Having strong links with friends, family and community", ["Having fast internet", "Living near a highway", "Owning a big house"], "Connection with other people is an important part of liveability."],
      ["What is a '20-minute neighbourhood'?", "Being able to reach most daily needs within about 20 minutes, without a car", ["A suburb that's 20 minutes from the beach", "A street with 20 houses", "A rule that shops close after 20 minutes"], "It's a Melbourne planning idea to make local areas more liveable."],
      ["Which change would most likely improve a suburb's liveability?", "Adding a new park and bike paths", ["Closing the local library", "Removing bus routes", "Building a rubbish tip next to the school"], "Green space and transport options improve liveability."],
      ["Why might two people rate the same place differently?", "Liveability is partly based on personal views and needs", ["One of them must be wrong", "Places change every day", "Only experts can decide"], "Different people value different things: that's the subjective side."],
      ["For Aboriginal and Torres Strait Islander Peoples, what is central to how they see a place?", "Connection to Country", ["How many shops there are", "The speed limit", "The height of buildings"], "Connection to Country shapes identity and wellbeing."]
    ] });

  add({ id: "hg4", unit: "Geography", code: "VC2HG8K12–K15", icon: "⛰️", title: "Landforms and landscapes",
    learn: ["The difference between a landform and a landscape", "Weathering and erosion", "Famous Australian landforms", "How people change landforms, and why landscapes are valued"],
    html: `<h3>Landforms and landscapes</h3><p>A <b>landform</b> is a single natural feature, like a mountain, valley, cliff or beach. A <b>landscape</b> is a whole area made up of many landforms, like a coastal, mountain or desert landscape.</p>
      <h3>How landforms change</h3>${grid([box("<b>Weathering</b><br>Rock breaks down <b>where it is</b>: by rain, ice, heat, plant roots"), box("<b>Erosion</b><br>Broken material is <b>moved away</b> by water, wind or ice"), box("<b>Deposition</b><br>That material is <b>dropped</b> somewhere new, like sand forming a beach")], 140)}
      <h3>Australian landforms</h3><ul><li><b>Uluru</b> (NT): a giant sandstone rock that is sacred to the <b>Anangu</b> people. Climbing it has been banned since 2019 out of respect.</li><li><b>The Twelve Apostles</b> (Vic): limestone stacks along the Great Ocean Road, shaped by wave erosion</li><li><b>The Great Dividing Range</b>: Australia's longest mountain range, running down the east coast</li></ul>
      <h3>Why landscapes matter</h3><p>Landscapes have <b>spiritual, cultural and aesthetic</b> value. Many are sacred sites for Aboriginal and Torres Strait Islander Peoples, connected to creation stories.</p>
      <h3>Human impacts</h3><p>People change landforms through <b>mining, clearing land, building dams and coastal development</b>. These can cause erosion and habitat loss, so they need careful management, like replanting vegetation and building sea walls.</p>
      <div class="tip">💡 Weathering = breaking down. Erosion = carrying away. Deposition = dropping off.</div>`,
    bank: [
      ["What's the difference between a landform and a landscape?", "A landform is one feature; a landscape is a whole area of many landforms", ["They mean the same thing", "Landforms are man-made", "Landscapes are only found underwater"], "A mountain is a landform; a mountain range region is a landscape."],
      ["What is weathering?", "Rock breaking down where it is", ["Rock being carried away by rivers", "Sand being dropped on a beach", "Measuring the weather"], "Weathering breaks rock down in place, before erosion moves it."],
      ["What is erosion?", "Material being moved away by water, wind or ice", ["Rock forming deep underground", "Rock breaking down without moving", "Plants growing on cliffs"], "Erosion is the moving of broken-down material."],
      ["What is deposition?", "Material being dropped in a new place", ["Material being broken up", "A volcano erupting", "Rain falling on mountains"], "When water or wind slows down, it drops the sediment it carries."],
      ["Which group of Aboriginal people is Uluru sacred to?", "The Anangu", ["The Gunditjmara", "The Wurundjeri", "The Torres Strait Islanders"], "Uluru is sacred to the Anangu people."],
      ["Since when has climbing Uluru been banned?", "2019", ["1901", "1788", "It has never been banned"], "The climb closed in 2019 out of respect for the Anangu."],
      ["What shaped the Twelve Apostles?", "Wave erosion of limestone cliffs", ["A volcano", "Glaciers", "People carving them"], "Waves eroded the cliffs into separate stacks."],
      ["What is Australia's longest mountain range?", "The Great Dividing Range", ["The Andes", "The Himalayas", "The Flinders Ranges"], "It runs down the east coast of Australia."],
      ["Which is a human activity that changes landforms?", "Mining", ["Rain", "Wind", "Waves"], "Mining, clearing land and building all change landforms."],
      ["Which is a way to reduce erosion caused by people?", "Replanting vegetation", ["Clearing more trees", "Driving on sand dunes", "Removing sea walls"], "Plant roots hold soil together and slow erosion."]
    ] });

  /* ===================== CIVICS AND CITIZENSHIP ===================== */
  add({ id: "hc1", unit: "Civics and Citizenship", code: "VC2HC8K01 · VC2HC8K03", icon: "🏛️", title: "Australia's democracy and the Constitution",
    learn: ["What the Constitution does", "The separation of powers", "Parliament, the Prime Minister and the Governor-General", "Elections, parties and forming government"],
    html: `<h3>The Constitution</h3><p>The <b>Australian Constitution</b> is the set of rules for how Australia is governed. It came into effect on <b>1 January 1901</b>, when the colonies joined together in <b>Federation</b>. It can only be changed by a <b>referendum</b>, which needs a <b>double majority</b>: most voters nationally <b>and</b> a majority of voters in at least 4 of the 6 states.</p>
      <h3>Separation of powers</h3>${grid([box("<b>Legislative ⚖️</b><br><b>Parliament</b> makes laws"), box("<b>Executive 🏢</b><br>The <b>Prime Minister, ministers</b> and Governor-General put laws into action"), box("<b>Judicial 👩‍⚖️</b><br>The <b>courts</b> (including the <b>High Court</b>) interpret and apply laws")], 140)}
      <p>Splitting power stops any one group from having too much.</p>
      <h3>Parliament</h3><ul><li><b>House of Representatives</b> (lower house): each member represents one area called an <b>electorate</b>. The party or coalition with a majority here forms government.</li><li><b>Senate</b> (upper house): <b>76 senators</b>, 12 from each state and 2 from each territory. It reviews laws.</li></ul>
      <h3>Key roles</h3><ul><li><b>Prime Minister:</b> leader of the party that forms government</li><li><b>Governor-General:</b> represents the King in Australia and signs laws (gives <b>royal assent</b>)</li><li><b>Opposition:</b> the biggest party not in government; it questions and checks the government</li></ul>
      <h3>Elections and parties</h3><p>Voting is <b>compulsory</b> for citizens 18 and over (you can enrol from 16). Federal elections use <b>preferential voting</b>: for the House of Representatives, you number every candidate in order of preference. <b>Independents</b> aren't in any party. If no side has a majority, independents and minor parties can hold the <b>balance of power</b>.</p>
      <h3>Three levels of government</h3>${grid([box("<b>Federal</b><br>Defence, foreign affairs, currency, immigration"), box("<b>State</b><br>Schools, hospitals, police, public transport"), box("<b>Local (council)</b><br>Rubbish collection, parks, libraries, local roads")], 140)}
      <div class="tip">💡 Parliament makes the laws, the executive carries them out, the courts judge them. Three branches, three jobs.</div>`,
    bank: [
      ["When did the Australian Constitution come into effect?", "1 January 1901", ["26 January 1788", "1 January 2000", "25 April 1915"], "It began with Federation on 1 January 1901."],
      ["How can the Constitution be changed?", "By a referendum with a double majority", ["The Prime Minister decides", "The High Court votes", "It can never be changed"], "A majority of voters nationally and in at least 4 of 6 states must agree."],
      ["Which branch of government makes laws?", "The legislative branch (Parliament)", ["The executive branch", "The judicial branch", "Local councils only"], "Parliament is the legislature: it makes laws."],
      ["Which branch interprets and applies laws?", "The judicial branch (the courts)", ["The legislative branch", "The executive branch", "The Senate"], "Courts, including the High Court, interpret laws."],
      ["Why is the separation of powers important?", "It stops any one group having too much power", ["It makes laws faster", "It saves money on elections", "It lets the PM make every decision"], "Spreading power across three branches protects democracy."],
      ["How many senators are in the Australian Senate?", "76", ["150", "12", "6"], "12 from each of the 6 states plus 2 from each of the 2 territories = 76."],
      ["Who forms government in Australia?", "The party or coalition with a majority in the House of Representatives", ["The party with the most senators", "Whoever the King chooses", "The High Court"], "Government is formed in the lower house."],
      ["Who represents the King in Australia?", "The Governor-General", ["The Prime Minister", "The Chief Justice", "The Premier"], "The Governor-General represents the monarch and gives royal assent to laws."],
      ["At what age is voting compulsory in federal elections?", "18", ["16", "21", "14"], "Citizens must enrol and vote from 18. You can enrol early at 16."],
      ["What is preferential voting?", "Numbering candidates in order of preference", ["Voting for only one person with a tick", "Voting online only", "Letting the PM choose"], "Preferences are counted until a candidate has over half the votes."],
      ["Which level of government runs public hospitals and schools?", "State government", ["Local council", "Federal government only", "The High Court"], "States are responsible for schools, hospitals and police."],
      ["Which level of government collects your rubbish?", "Local council", ["State government", "Federal government", "The Senate"], "Local councils handle rubbish, parks and local roads."],
      ["What does 'balance of power' mean?", "Minor parties or independents decide whether laws pass when no side has a majority", ["The PM and King share power", "Each state has equal power", "Courts can veto elections"], "Their votes become crucial when the major parties can't pass laws alone."]
    ] });

  add({ id: "hc2", unit: "Civics and Citizenship", code: "VC2HC8K05–K08", icon: "⚖️", title: "Laws, courts and justice",
    learn: ["How a bill becomes a law", "Statute law and common law", "Criminal law vs civil law", "Principles of justice like the rule of law and a fair trial"],
    html: `<h3>How a law is made</h3>${flow(["Bill introduced", "Debated and voted on in the lower house", "Debated and voted on in the upper house", "Royal assent from the Governor-General", "Act (law)"])}
      <p>A proposed law is called a <b>bill</b>. Once it passes both houses and gets <b>royal assent</b>, it becomes an <b>Act</b>.</p>
      <h3>Types of law</h3><ul><li><b>Statute law:</b> made by parliament</li><li><b>Common law:</b> made by judges deciding cases. Earlier decisions (called <b>precedents</b>) guide later ones</li><li><b>Aboriginal and Torres Strait Islander customary law:</b> traditional laws passed down over thousands of years</li></ul>
      ${grid([box("<b>Criminal law 🚓</b><br>Offences against society, like theft or assault. The <b>prosecution</b> (the state) must prove guilt <b>beyond reasonable doubt</b>."), box("<b>Civil law 📄</b><br>Disputes between people or businesses, like a broken contract. The <b>plaintiff</b> must prove the case <b>on the balance of probabilities</b>.")])}
      <h3>Principles of justice</h3><ul><li><b>Rule of law:</b> everyone, including the government, must follow the law</li><li><b>Presumption of innocence:</b> you're innocent until proven guilty</li><li><b>Burden of proof:</b> the side bringing the case must prove it</li><li><b>Right to a fair trial</b>, often with a <b>jury</b> of everyday citizens (12 in a Victorian criminal trial)</li><li><b>Right to legal representation:</b> Legal Aid can help people who can't afford a lawyer</li></ul>
      <p>The <b>Magna Carta</b> (England, 1215) is an early document limiting a ruler's power, and the source of ideas like a fair trial.</p>
      <h3>Having your say</h3><p>Citizens can influence laws by contacting their MP, joining <b>lobby or interest groups</b>, signing <b>petitions</b>, peaceful protest (<b>direct action</b>) and making <b>submissions</b> to parliamentary committees.</p>
      <div class="tip">💡 Criminal = beyond reasonable doubt (very sure). Civil = balance of probabilities (more likely than not).</div>`,
    bank: [
      ["What is a proposed law called before it's passed?", "A bill", ["An act", "A verdict", "A precedent"], "It's a bill until it passes parliament and gets royal assent."],
      ["What is the last step before a bill becomes law?", "Royal assent from the Governor-General", ["A vote by the High Court", "A referendum", "The PM signing it"], "The Governor-General gives royal assent and the bill becomes an Act."],
      ["What is statute law?", "Law made by parliament", ["Law made by judges in court", "Rules made by schools", "Laws from ancient Rome"], "Statute law comes from parliament."],
      ["What is common law?", "Law made by judges deciding cases", ["Law made by parliament", "Laws everyone already knows", "Laws only for children"], "Judges' decisions create precedents that guide later cases."],
      ["Which is an example of criminal law?", "Someone is charged with theft", ["Two neighbours argue over a fence", "A business sues over a contract", "A tenant disputes a bond"], "Theft is an offence against society, so it's criminal law."],
      ["Which is an example of civil law?", "A customer sues a builder for poor work", ["A person is charged with assault", "Police arrest a burglar", "Someone is charged with drink driving"], "A dispute between people or businesses is civil law."],
      ["In a criminal case, what must the prosecution prove?", "Guilt beyond reasonable doubt", ["Guilt on the balance of probabilities", "Nothing at all", "That the accused is popular"], "Criminal cases need a very high standard of proof."],
      ["In a civil case, what is the standard of proof?", "The balance of probabilities", ["Beyond reasonable doubt", "Absolute certainty", "A unanimous vote of parliament"], "The plaintiff must show their case is more likely than not."],
      ["What does 'presumption of innocence' mean?", "A person is innocent until proven guilty", ["A person is guilty until proven innocent", "Police always decide guilt", "Only children are innocent"], "The accused doesn't have to prove their innocence."],
      ["What does the 'rule of law' mean?", "Everyone, including the government, must follow the law", ["Only citizens must follow laws", "The King is above the law", "Judges make up rules as they go"], "Nobody is above the law."],
      ["How many jurors are on a Victorian criminal jury?", "12", ["6", "1", "76"], "Victorian criminal trials use a jury of 12."],
      ["Which document from 1215 limited a ruler's power?", "The Magna Carta", ["The Australian Constitution", "The Code of Hammurabi", "The Rosetta Stone"], "The Magna Carta is an early source of the right to a fair trial."],
      ["Which is a way citizens can influence a new law?", "Making a submission to a parliamentary committee", ["Ignoring the news", "Voting in a court case", "Writing their own laws"], "Citizens can contact MPs, petition, lobby, protest peacefully and make submissions."]
    ] });

  add({ id: "hc3", unit: "Civics and Citizenship", code: "VC2HC8K02 · VC2HC8K09+", icon: "🤝", title: "Freedoms, values and identity",
    learn: ["Democratic freedoms and their limits", "Australia as a secular, multi-faith and multicultural society", "Shared values that hold communities together", "National identity and different perspectives"],
    html: `<h3>Democratic freedoms</h3>${grid([box("<b>Speech</b><br>Say what you think"), box("<b>Association</b><br>Join groups and clubs"), box("<b>Assembly</b><br>Gather and protest peacefully"), box("<b>Religion</b><br>Follow any religion, or none"), box("<b>Movement</b><br>Travel freely")], 120)}
      <p>These freedoms have <b>limits</b>. For example, freedom of speech doesn't allow threats, defamation (lying to damage someone's reputation) or hate speech.</p>
      <h3>A secular, multi-faith nation</h3><p>Australia is <b>secular</b>: the government isn't run by any religion. <b>Section 116</b> of the Constitution stops the federal government from setting up an official religion or stopping people from practising theirs. Australians follow many faiths, and many follow none.</p>
      <h3>A multicultural society</h3><p>More than half of Australians were born overseas or have at least one parent who was. Hundreds of languages are spoken at home, including Mandarin, Arabic, Vietnamese, Cantonese and Punjabi.</p>
      <h3>Shared values</h3><p>Values like <b>freedom, respect, equality, inclusion, compassion, responsibility</b> and a <b>"fair go"</b> help diverse people live together peacefully. This is called <b>social cohesion</b>.</p>
      <h3>National identity</h3><p>National identity is the sense of what it means to be Australian. People see it differently: through sport, mateship, the land, multiculturalism, or the history and continuing cultures of Aboriginal and Torres Strait Islander Peoples. Groups express identity through language, festivals, food, clothing and faith.</p>
      <div class="tip">💡 Rights come with responsibilities: freedom of speech comes with the responsibility to respect others.</div>`,
    bank: [
      ["Which is an example of freedom of assembly?", "Gathering for a peaceful protest", ["Choosing your own religion", "Moving to another state", "Joining an online game"], "Freedom of assembly is the right to gather peacefully."],
      ["Which is an example of freedom of association?", "Joining a club, union or political party", ["Travelling overseas", "Speaking at a rally", "Praying at a temple"], "Association is about forming and joining groups."],
      ["Are democratic freedoms unlimited?", "No, they have limits, like not allowing threats or defamation", ["Yes, you can do anything", "Only the PM has freedoms", "Freedoms don't exist in Australia"], "Freedoms are balanced against other people's rights and safety."],
      ["What does it mean that Australia is secular?", "The government isn't run by any religion", ["Everyone must follow one religion", "Religion is banned", "Only priests can be in parliament"], "Government and religion are kept separate."],
      ["Which section of the Constitution protects freedom of religion?", "Section 116", ["Section 1", "Section 51", "Section 2000"], "Section 116 stops the Commonwealth establishing a religion or banning religious practice."],
      ["About what share of Australians were born overseas or have a parent born overseas?", "More than half", ["About 1 in 100", "About 1 in 10", "None"], "Australia is one of the world's most multicultural countries."],
      ["What does 'social cohesion' mean?", "People from different backgrounds living together peacefully", ["Everyone being exactly the same", "Having only one culture", "Banning new migrants"], "Shared values help diverse communities stick together."],
      ["What is a 'fair go'?", "The idea that everyone deserves an equal chance", ["A type of Australian sport", "A government payment", "A law about driving"], "A fair go means equal opportunity for everyone."],
      ["Which is a limit on freedom of speech?", "You can't spread lies that damage someone's reputation", ["You can't talk about sport", "You can't criticise the government", "You can't speak another language"], "Defamation laws protect people's reputations."],
      ["Which is a way groups express their identity?", "Celebrating festivals like Lunar New Year or Diwali", ["Paying income tax", "Driving on the left", "Using Australian dollars"], "Festivals, language, food and faith are ways people express identity."]
    ] });

  /* ===================== ECONOMICS AND BUSINESS ===================== */
  add({ id: "he1", unit: "Economics and Business", code: "VC2HE8K01 · VC2HE8K02", icon: "⚖️", title: "Scarcity, choices and markets",
    learn: ["Needs, wants and scarcity", "Opportunity cost", "How markets work: buyers and sellers", "Supply, demand and prices"],
    html: `<h3>Scarcity</h3><p>People have <b>unlimited wants</b>, but <b>resources are limited</b> (money, time, land, materials). This is the basic economic problem: <b>scarcity</b>. Because of scarcity, everyone has to make <b>choices</b>.</p>
      ${grid([box("<b>Needs</b><br>Things you must have to survive: food, water, shelter, clothing"), box("<b>Wants</b><br>Things you'd like but can live without: a new phone, collectibles, concert tickets")])}
      <h3>Opportunity cost</h3><p>When you choose one thing, you give up the next best alternative. That's the <b>opportunity cost</b>.</p><div class="ex">You have $50. You buy a collectible figure instead of soccer boots. The <b>opportunity cost</b> is the soccer boots.</div>
      <p>People also weigh up <b>costs and benefits</b>, and respond to <b>incentives</b> (like discounts or rewards).</p>
      <h3>Markets</h3><p>A <b>market</b> is anywhere buyers and sellers meet to trade, like a shopping centre, an online store or a school candy stall.</p>
      ${grid([box("<b>Demand 🛒</b><br>When the price goes <b>up</b>, people usually want to buy <b>less</b>."), box("<b>Supply 🏭</b><br>When the price goes <b>up</b>, sellers usually want to sell <b>more</b>.")])}
      <ul><li>If more people want something than there is (<b>shortage</b>), the price tends to <b>rise</b></li><li>If there's more than people want (<b>surplus</b>), the price tends to <b>fall</b></li><li><b>Consumer sovereignty</b>: what consumers choose to buy shapes what businesses make</li></ul>
      <div class="tip">💡 Opportunity cost is only the NEXT BEST option you gave up, not everything you could have bought.</div>`,
    bank: [
      ["What is scarcity?", "Unlimited wants but limited resources", ["Having too much money", "A shop running a sale", "When everything is free"], "Scarcity is the basic economic problem that forces us to make choices."],
      ["Which of these is a need?", "Clean drinking water", ["A new video game", "Concert tickets", "Designer sneakers"], "Needs are things we must have to survive."],
      ["Which of these is a want?", "A Pokémon card pack", ["Shelter", "Food", "Water"], "Wants are nice to have, but you can live without them."],
      ["What is opportunity cost?", "The next best alternative you give up when you make a choice", ["The price on the price tag", "Money you save in the bank", "The cost of opening a shop"], "It's the value of the best option you didn't choose."],
      ["Mia can either go to the movies or play soccer on Saturday. She picks the movies. What is the opportunity cost?", "Playing soccer", ["The movie ticket", "Going to the movies", "Nothing"], "Soccer was the next best option she gave up."],
      ["What is a market?", "Anywhere buyers and sellers meet to trade", ["Only a building that sells food", "A government department", "A bank account"], "Markets can be physical shops, online stores or stalls."],
      ["If the price of something goes up, what usually happens to demand?", "People want to buy less of it", ["People want to buy more of it", "Nothing changes", "It becomes free"], "Higher prices usually mean lower quantity demanded."],
      ["If the price of something goes up, what usually happens to supply?", "Sellers want to sell more of it", ["Sellers want to sell less", "Sellers stop selling completely", "Nothing changes"], "Higher prices make selling more attractive."],
      ["A new toy is so popular that shops run out. What will probably happen to its price?", "It will rise", ["It will fall", "It will stay exactly the same", "It will become free"], "A shortage (demand > supply) pushes prices up."],
      ["What is an incentive?", "Something that encourages people to act a certain way", ["A type of tax", "A business owner", "A government building"], "Discounts, rewards and bonuses are all incentives."],
      ["What does 'consumer sovereignty' mean?", "Consumers' choices shape what businesses produce", ["The government decides what to make", "Businesses decide what people need", "Consumers must buy everything"], "If people stop buying something, businesses make less of it."]
    ] });

  add({ id: "he2", unit: "Economics and Business", code: "VC2HE8K03 · VC2HE8K04", icon: "🚀", title: "Business and entrepreneurship",
    learn: ["Why businesses exist", "Types of business ownership", "Goods, services and target markets", "What makes a successful entrepreneur"],
    html: `<h3>Why do businesses exist?</h3><ul><li><b>For-profit businesses</b> aim to make a <b>profit</b> (income minus costs)</li><li><b>Not-for-profits</b> put any extra money back into a cause, like charities</li><li><b>Social enterprises</b> make money while solving a social or environmental problem</li></ul>
      <div class="ex"><b>Profit = revenue − expenses</b>. Sell 50 candy bundles at $2 ($100 revenue) that cost $1 each ($50 expenses) → <b>$50 profit</b>.</div>
      <h3>Types of ownership</h3><table class="tbtable"><tr><th>Type</th><th>Owners</th><th>Key point</th></tr><tr><td>Sole trader</td><td>1 person</td><td>Keeps all profit, but has <b>unlimited liability</b> (personally responsible for all debts)</td></tr><tr><td>Partnership</td><td>2 or more people</td><td>Share the work, decisions and profit</td></tr><tr><td>Company (Pty Ltd)</td><td>Shareholders</td><td><b>Limited liability</b>: owners only risk what they invested</td></tr><tr><td>Government business</td><td>The government</td><td>Provides services like Australia Post</td></tr></table>
      <h3>Products and target markets</h3><p>Businesses sell <b>goods</b> (things you can touch, like shoes) or <b>services</b> (things done for you, like haircuts). A <b>target market</b> is the group of customers a business aims at, for example Year 7 students or soccer players.</p>
      <h3>Entrepreneurs</h3><p>An <b>entrepreneur</b> spots an opportunity and takes a <b>risk</b> to start a business. Common traits: <b>creativity, resilience, risk-taking, problem-solving, communication</b>.</p>
      <ul><li><b>Canva</b> was founded in Perth by Melanie Perkins, Cliff Obrecht and Cameron Adams</li><li><b>Clothing The Gaps</b> is an Aboriginal-led social enterprise in Melbourne, co-founded by Gunditjmara woman Laura Thompson</li></ul>
      <div class="tip">💡 A market opportunity is a need or want that isn't being met yet. Spot one and you've got a business idea!</div>`,
    bank: [
      ["How do you calculate profit?", "Revenue minus expenses", ["Revenue plus expenses", "Expenses minus revenue", "Number of customers × 2"], "Profit = money coming in − money going out."],
      ["You sell 40 bundles at $3 each. They cost you $1 each. What is your profit?", "$80", ["$120", "$40", "$160"], "Revenue: 40 × $3 = $120. Expenses: 40 × $1 = $40. Profit: $120 − $40 = $80."],
      ["What is a sole trader?", "A business owned by one person", ["A business owned by shareholders", "A business owned by the government", "A business with exactly two owners"], "A sole trader is one owner who runs the business."],
      ["What does 'unlimited liability' mean?", "The owner is personally responsible for all the business's debts", ["The business can never go into debt", "The owner pays no tax", "There is no limit on profit"], "Sole traders and partners can lose personal belongings to pay business debts."],
      ["Which business structure gives owners limited liability?", "A company (Pty Ltd)", ["A sole trader", "A partnership", "A lemonade stand with no registration"], "Company shareholders only risk the money they invested."],
      ["Which of these is a service?", "A haircut", ["A pair of shoes", "A loaf of bread", "A video game disc"], "Services are things done for you; goods are things you can touch."],
      ["What is a target market?", "The group of customers a business aims to sell to", ["A store that sells targets", "The government's budget", "A business's main competitor"], "For example, a study app might target Year 7 students."],
      ["What does a not-for-profit organisation do with extra money?", "Puts it back into its cause", ["Pays it to shareholders as profit", "Gives it all to the owner", "Burns it"], "Charities reinvest any surplus into their mission."],
      ["What is a social enterprise?", "A business that makes money while helping solve a social or environmental problem", ["Any business on social media", "A government department", "A business with no customers"], "It combines earning money with doing good."],
      ["Which trait is most important for an entrepreneur to keep going after failures?", "Resilience", ["Laziness", "Avoiding all risk", "Never asking for feedback"], "Resilience helps entrepreneurs learn from setbacks and keep trying."],
      ["Which Australian company was founded in Perth by Melanie Perkins and her co-founders?", "Canva", ["Woolworths", "Qantas", "Australia Post"], "Canva grew from a Perth startup into a global design platform."],
      ["What is a market opportunity?", "A customer need or want that isn't being met yet", ["A day when shops have sales", "A loan from the bank", "A government law"], "Spotting unmet needs is how many businesses begin."]
    ] });

  add({ id: "he3", unit: "Economics and Business", code: "VC2HE8K05–K08", icon: "💳", title: "Work, money and smart consumers",
    learn: ["Why people work and how they earn income", "The changing world of work", "Consumer rights and responsibilities", "Budgeting, goals and avoiding scams"],
    html: `<h3>Why people work</h3><p>People work to earn <b>income</b>, but also for purpose, skills, social connection and to contribute to the community.</p>
      <h3>Ways to earn income</h3><ul><li><b>Wages and salaries:</b> pay for working</li><li><b>Profit:</b> from running a business</li><li><b>Interest:</b> from money saved in a bank</li><li><b>Dividends:</b> from owning shares in a company</li><li><b>Rent:</b> from owning property</li><li><b>Government payments:</b> like the age pension or Youth Allowance</li></ul>
      <p>The <b>Fair Work Commission</b> sets the national minimum wage. Younger workers can be paid lower <b>junior rates</b>.</p>
      <h3>The future of work</h3><p>Work is changing because of <b>automation, artificial intelligence</b>, the <b>gig economy</b> (short-term jobs through apps) and <b>working from home</b>. Skills like creativity, problem-solving and digital literacy are becoming more important.</p>
      <h3>Consumer rights</h3><p>The <b>Australian Consumer Law</b> gives you <b>consumer guarantees</b>: products must be safe, work properly and match their description. If there's a <b>major problem</b>, you can choose a <b>refund or replacement</b>. The <b>ACCC</b> enforces these laws.</p>
      <p>Consumers have responsibilities too: read the terms, keep receipts and use products properly.</p>
      <h3>Budgeting and goals</h3><div class="ex"><b>Budget:</b> income − expenses = what's left to save or spend<br>Pay for needs first, then savings, then wants</div><p>Make savings goals <b>SMART</b>: Specific, Measurable, Achievable, Relevant, Time-bound. Example: "Save $200 for a laptop case by March."</p>
      <h3>Scams 🚨</h3><ul><li>Never share passwords, PINs or verification codes, even with "your bank"</li><li>Be suspicious of offers that seem too good to be true, and of pressure to act fast</li><li>Check links before you click. Report scams to <b>Scamwatch</b></li></ul>
      <div class="tip">💡 If someone you don't know asks for a code that was texted to you, it's almost always a scam.</div>`,
    bank: [
      ["Which is a reason people work, besides money?", "To feel a sense of purpose and connection", ["To pay less tax", "Because it's illegal not to", "To avoid making friends"], "Work can give purpose, skills and social connection as well as income."],
      ["What is a dividend?", "Income from owning shares in a company", ["Pay for working at a job", "Interest from a bank", "A government fine"], "Companies share some profit with shareholders as dividends."],
      ["What is interest on savings?", "Money the bank pays you for keeping your money there", ["A fee for using a shop", "A type of wage", "Money you pay to the government"], "Banks pay interest because they can use your deposits."],
      ["Who sets Australia's national minimum wage?", "The Fair Work Commission", ["The High Court", "Each business owner", "The ACCC"], "The Fair Work Commission reviews it every year."],
      ["What is the 'gig economy'?", "Short-term or one-off jobs, often found through apps", ["Jobs in the music industry only", "Government jobs", "Jobs that last 40 years"], "Food delivery and rideshare apps are examples."],
      ["Under Australian Consumer Law, what can you ask for if a product has a major problem?", "A refund or a replacement", ["Nothing, all sales are final", "Only a store voucher", "A free extra product"], "Major failures entitle you to choose a refund or replacement."],
      ["Which organisation enforces Australia's consumer laws?", "The ACCC", ["The Senate", "The Fair Work Commission", "Your local council"], "The Australian Competition and Consumer Commission enforces the Australian Consumer Law."],
      ["What is a consumer responsibility?", "Keeping your receipt", ["Getting a refund whenever you change your mind", "Breaking products on purpose", "Ignoring the instructions"], "Receipts are proof of purchase if something goes wrong."],
      ["In a budget, what should you usually pay for first?", "Needs", ["Wants", "Gifts for friends", "The latest gadgets"], "Needs come first, then savings, then wants."],
      ["Which is a SMART savings goal?", "Save $200 for a laptop case by March", ["Save some money one day", "Be rich", "Buy everything I want"], "It's specific, measurable and has a time limit."],
      ["Someone texts saying they're from your bank and asks for the code you were just sent. What should you do?", "Don't share it: it's very likely a scam", ["Send the code quickly", "Reply with your password instead", "Post the code online"], "Real banks never ask for your verification codes."],
      ["Which is a warning sign of a scam?", "An offer that seems too good to be true, with pressure to act fast", ["A receipt from a shop", "A price tag in a store", "A bank statement you requested"], "Scammers use amazing offers and urgency to rush you."]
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
  window.TB_HUM = { key: "hum", title: "Year 7 Humanities", short: "Humanities", icon: "🌏", curriculum: "Victorian Curriculum F–10 Version 2.0 · Humanities Levels 7 and 8", chapters, units };
})();
