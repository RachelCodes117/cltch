/* Cltch Textbook: Year 8 Humanities
   Written for Cltch. Chapters follow the Victorian Curriculum F–10 Version 2.0, Humanities Levels 7 and 8,
   focusing on the topics usually taught in Year 8 (the medieval world c. 600–1750, landforms and landscapes,
   changing nations, and Year 8 civics and economics). Lessons and questions are original. */
(function () {
  const SH = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const box = (t, c) => `<div style="border:1.5px solid var(--line);border-radius:10px;padding:10px 12px;background:${c || "var(--surface-2)"}">${t}</div>`;
  const grid = (items, cols) => `<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(${cols || 150}px,1fr));gap:8px;margin:6px 0 12px">${items.join("")}</div>`;
  const flow = steps => `<div style="display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin:8px 0 12px">${steps.map((s, i) => `<span style="background:var(--accent-soft);border:1.5px solid var(--accent);border-radius:99px;padding:5px 12px;font-weight:600;font-size:13px">${s}</span>${i < steps.length - 1 ? '<span aria-hidden="true">→</span>' : ""}`).join("")}</div>`;
  const eg = t => `<div class="ex">${t}</div>`;
  function pyramid(rows) {
    return `<div style="display:flex;flex-direction:column;align-items:center;gap:4px;margin:8px 0 14px">${rows.map((r, i) => `<div style="width:${30 + i * (70 / (rows.length - 1 || 1))}%;background:var(--accent-soft);border:1.5px solid var(--accent);border-radius:8px;padding:6px 8px;text-align:center;font-size:13px"><b>${r[0]}</b><br><span class="muted">${r[1]}</span></div>`).join("")}</div>`;
  }
  const timeline = items => `<div style="border-left:3px solid var(--accent);margin:8px 0 14px 6px;padding-left:14px">${items.map(([d, t]) => `<div style="margin:0 0 8px"><b>${d}</b> · ${t}</div>`).join("")}</div>`;

  const chapters = [];
  const add = c => chapters.push(c);

  /* ===================== HISTORY ===================== */
  add({ id: "h8h1", unit: "History", code: "VC2HH8K19", icon: "🗺️", title: "The medieval world (c. 600–1750)",
    learn: ["What 'medieval' and 'the Middle Ages' mean", "The big empires and kingdoms of the period", "How historians use primary and secondary sources", "Continuity and change over time"],
    html: `<h3>What period is this?</h3><p><b>Medieval</b> means 'of the Middle Ages'. In Europe the Middle Ages are roughly <b>500 to 1500 CE</b>, between the fall of the Western Roman Empire and the Renaissance. Year 8 History looks more widely at about <b>600 to 1750 CE</b>, across Europe, the Middle East, Asia and the Pacific.</p>
      ${timeline([["c. 793", "Vikings raid the monastery at Lindisfarne, England"], ["1206", "Genghis Khan unites the Mongols"], ["1347–1351", "The Black Death sweeps through Europe"], ["c. 1440", "Gutenberg's printing press, Germany"], ["1453", "Ottomans capture Constantinople"], ["1603", "Tokugawa shogunate begins in Japan"]])}
      <h3>A connected world</h3><p>These societies were linked by <b>trade routes</b> such as the Silk Road and sea routes across the Indian Ocean. Goods, ideas, religions and also diseases travelled along them.</p>
      <h3>Sources</h3>${grid([box("<b>Primary source</b><br>Made at the time: a castle, a letter, a manuscript, armour, a map"), box("<b>Secondary source</b><br>Made later about the past: a textbook, a documentary, a historian's article")], 200)}
      <h3>Continuity and change</h3><p><b>Continuity</b> is what stays the same over time. <b>Change</b> is what becomes different. For example, farming stayed central to most people's lives (continuity), but the Black Death changed how much workers could earn (change).</p>
      <div class="tip">💡 CE means 'Common Era' (the same years as AD). BCE means 'before the Common Era'.</div>`,
    bank: [
      ["Roughly when are the European Middle Ages?", "About 500 to 1500 CE", ["About 3000 to 1000 BCE", "About 1800 to 1900 CE", "About 1900 to 2000 CE"], "They run from the fall of the Western Roman Empire to the Renaissance."],
      ["What does 'medieval' mean?", "Belonging to the Middle Ages", ["Belonging to ancient Egypt", "Belonging to the modern era", "Belonging to the Stone Age"], "Medieval comes from Latin words meaning 'middle age'."],
      ["Which is a primary source about medieval life?", "A letter written by a knight in 1350", ["A 2024 documentary about knights", "A Year 8 history textbook", "A historian's article written last year"], "Primary sources were made at the time being studied."],
      ["Which is a secondary source?", "A modern book explaining the Black Death", ["A suit of armour made in about 1400", "A map of Europe drawn in about 1300", "A diary kept by a monk around 1200"], "Secondary sources are made later, about the past."],
      ["What is 'continuity' in history?", "Things that stay the same over time", ["Things that change suddenly", "The order of events", "The cause of a war"], "Continuity is the opposite of change."],
      ["What did the Silk Road connect?", "China and Asia with the Middle East and Europe", ["Australia with South America and the Pacific", "Antarctica with Africa and southern India", "Japan with North America across the Pacific"], "It was a network of trade routes across Asia."],
      ["Besides goods, what else spread along medieval trade routes?", "Ideas, religions and diseases", ["Only gold and silver", "Nothing but silk", "Electricity and telephones"], "Trade routes spread far more than products."],
      ["What does CE stand for?", "Common Era", ["Century of Empires", "Christian Europe", "Central Era"], "CE uses the same year numbers as AD."],
      ["Which event happened in 1453?", "The Ottomans captured Constantinople", ["The Vikings raided Lindisfarne", "Genghis Khan united the Mongols", "The Tokugawa shogunate began"], "Sultan Mehmed II captured the city in 1453."],
      ["Farming remained the main job for most people throughout the period. This is an example of...", "continuity", ["change", "a primary source", "a turning point"], "Something that stays the same over a long time is continuity."],
      ["Which came first?", "The Viking raid on Lindisfarne (c. 793)", ["The Black Death reaching Europe (1347)", "Gutenberg's printing press (c. 1440)", "The Tokugawa shogunate beginning (1603)"], "The Lindisfarne raid in about 793 is the earliest of these."]
    ] });

  add({ id: "h8h2", unit: "History", code: "VC2HH8K19", icon: "🏰", title: "Feudalism and life in medieval Europe",
    learn: ["The feudal system and who owed what to whom", "Life for lords, knights and peasants", "The power of the Catholic Church", "Castles, manors and towns"],
    html: `<h3>The feudal system</h3><p><b>Feudalism</b> was a system where land was exchanged for loyalty and service. The king owned the land and granted pieces of it (<b>fiefs</b>) to nobles. In return they promised loyalty and soldiers.</p>
      ${pyramid([["King or queen", "Owns all the land"], ["Nobles (lords, barons)", "Get land; give loyalty and soldiers"], ["Knights", "Get land or pay; fight for their lord"], ["Peasants and serfs", "Farm the land; give crops, labour and taxes"]])}
      <h3>Who's who</h3><ul><li><b>Serfs</b> were peasants tied to their lord's land. They couldn't leave without permission.</li><li><b>Knights</b> were trained mounted warriors expected to follow a code called <b>chivalry</b> (bravery, loyalty, protecting the weak).</li><li>A <b>manor</b> was a lord's estate: his house, fields, village, mill and church.</li></ul>
      <h3>The Church</h3><p>The <b>Catholic Church</b> was the most powerful institution in western Europe. It owned huge amounts of land, collected a <b>tithe</b> (one tenth of people's produce), ran schools and hospitals, and monks copied books by hand in monasteries.</p>
      <h3>Towns grow</h3><p>From about 1100, trade grew and <b>towns</b> expanded. Craftspeople formed <b>guilds</b> to control quality, prices and training. Towns gave some people a way out of serfdom.</p>
      <div class="tip">💡 Feudalism is a 'pyramid' because power and land were concentrated at the top, while most people were at the bottom.</div>`,
    bank: [
      ["What was exchanged in the feudal system?", "Land in return for loyalty and service", ["Money in return for votes", "Food in return for electricity", "Gold in return for silence"], "Kings granted land (fiefs) to nobles in return for loyalty and soldiers."],
      ["Who was at the top of the feudal pyramid?", "The king or queen", ["The knights", "The peasants", "The guild members"], "The monarch owned all the land."],
      ["Who made up the largest group in medieval society?", "Peasants and serfs", ["Kings and queens", "Knights", "Bishops"], "Most people farmed the land."],
      ["What was a serf?", "A peasant tied to the lord's land", ["A merchant who travelled between towns", "A knight who served the king directly", "A monk who copied books by hand"], "Serfs couldn't leave the manor without permission."],
      ["What was chivalry?", "A code of behaviour for knights", ["A type of medieval tax", "A disease spread by fleas", "A trading route to China"], "It valued bravery, loyalty and protecting the weak."],
      ["What was a tithe?", "One tenth of a person's produce given to the Church", ["A payment a knight made to the king each year", "A tax on goods carried along the Silk Road", "Rent a lord paid for living in his castle"], "Everyone was expected to pay a tithe."],
      ["What was a manor?", "A lord's estate, with fields, a village and a mill", ["A walled town where guilds controlled trade", "A monastery where monks copied old books", "A royal court where the king made laws"], "The manor was the centre of rural medieval life."],
      ["What was a fief?", "A piece of land granted by a lord", ["A payment of crops made to the Church", "A promise of loyalty made by a knight", "A building where a lord's soldiers lived"], "Fiefs were given in return for loyalty and service."],
      ["Why was the Catholic Church so powerful?", "It owned lots of land and shaped almost everyone's beliefs", ["It had the largest and best trained army in Europe", "It controlled all of Europe's trade with Asia", "It chose every king and queen in Europe"], "The Church influenced daily life, education and politics."],
      ["What was the job of a guild?", "To control quality, prices and training in a craft", ["To defend the town walls during an attack", "To collect the king's taxes from peasants", "To copy and store books for the Church"], "Guilds were associations of craftspeople and merchants."],
      ["What did monks in monasteries famously do?", "Copied books by hand", ["Built longships", "Led cavalry charges", "Ran the guilds"], "This helped preserve many ancient texts."],
      ["Why might a serf move to a town?", "Towns offered a chance to escape serfdom and earn money", ["Towns had no laws, so people could do anything", "Lords and knights were only allowed in towns", "Towns were safe from the plague and from war"], "Growing towns gave some people more freedom."]
    ] });

  add({ id: "h8h3", unit: "History", code: "VC2HH8K19 · VC2HH8S08", icon: "🐀", title: "The Black Death",
    learn: ["What the Black Death was and how it spread", "How people at the time explained it", "Its huge death toll", "How it changed society (causes and consequences)"],
    html: `<h3>What was it?</h3><p>The <b>Black Death</b> was a pandemic of <b>plague</b> that swept through Asia, the Middle East and Europe. It reached Europe in <b>1347</b> and killed huge numbers by <b>1351</b>.</p>
      <h3>How it spread</h3><p>It was caused by the bacterium <b>Yersinia pestis</b>. It spread through <b>fleas</b> carried by rats and other animals, and between people. Rats and fleas travelled on <b>trading ships</b> and along caravan routes, so busy ports were hit first.</p>
      ${flow(["Infected fleas on rats", "Ships and trade routes", "Ports and cities", "Countryside"])}
      <h3>What people believed</h3><p>Medieval people didn't know about bacteria. They blamed bad air (<b>miasma</b>), the positions of the planets, or punishment from God. Some groups were unfairly blamed, and Jewish communities were attacked.</p>
      <h3>The death toll</h3><p>Historians estimate it killed roughly <b>one third to one half</b> of Europe's population.</p>
      <h3>Consequences</h3>${grid([box("<b>Labour shortage</b><br>Fewer workers meant survivors could demand higher wages."), box("<b>Feudalism weakened</b><br>Serfs left manors for better pay."), box("<b>Revolts</b><br>e.g. England's Peasants' Revolt, 1381"), box("<b>Doubts about the Church</b><br>Prayers didn't stop the plague.")], 160)}
      <div class="tip">💡 A great history answer links a <b>cause</b> to a <b>consequence</b>: "Because so many workers died, survivors could demand higher wages, which weakened feudalism."</div>`,
    bank: [
      ["When did the Black Death reach Europe?", "1347", ["793", "1066", "1603"], "It arrived in 1347 and peaked by 1351."],
      ["What caused the Black Death?", "A bacterium spread by fleas and people", ["Bad air rising from swamps and rubbish", "Unlucky positions of the planets", "Drinking water from the town well"], "The bacterium was Yersinia pestis."],
      ["How did the plague spread so far so quickly?", "Rats and fleas travelled on trading ships and routes", ["Birds carried it across the mountains each spring", "It was carried by the wind from city to city", "Knights spread it while fighting in the Crusades"], "Trade networks carried the disease."],
      ["What was 'miasma'?", "The belief that disease came from bad air", ["The belief that disease came from the stars", "A medicine made from herbs and honey", "A hospital run by monks in a monastery"], "People didn't know about germs yet."],
      ["About how much of Europe's population died?", "Roughly one third to one half", ["Roughly one in every hundred", "Almost every single person", "Roughly one in every twenty"], "It was one of the deadliest events in history."],
      ["Why could surviving workers demand higher wages?", "There was a shortage of workers", ["Lords had more money than ever", "The Church ordered it", "Crops stopped growing"], "With fewer workers, labour became more valuable."],
      ["How did the Black Death weaken feudalism?", "Serfs left the manors to find better-paid work", ["Lords became richer and bought more land", "More people became serfs to stay safe", "Kings gave all the land back to the Church"], "Labour shortages gave peasants more bargaining power."],
      ["Which revolt in England is linked to changes after the plague?", "The Peasants' Revolt of 1381", ["The French Revolution", "The Eureka Stockade", "The Boston Tea Party"], "Peasants protested against taxes and limits on wages."],
      ["Why did some people lose faith in the Church?", "Prayers and priests couldn't stop the plague", ["The Church banned the plague", "Priests were immune to the plague", "The Church caused the plague on purpose"], "Many priests died too, and people felt let down."],
      ["Where were people usually hit by the plague first?", "Busy port cities", ["Remote mountain villages", "Deserts", "Islands with no trade"], "Ships brought infected rats and fleas into ports."],
      ["Which is a CONSEQUENCE of the Black Death?", "Higher wages for surviving workers", ["Fleas living on black rats", "Busy trade along the Silk Road", "The belief in bad air (miasma)"], "The others are causes or context, not results."]
    ] });

  add({ id: "h8h4", unit: "History", code: "VC2HH8K19", icon: "🛶", title: "The Vikings",
    learn: ["Where the Vikings came from", "Raiders, traders and settlers", "Longships and exploration", "Viking society and beliefs"],
    html: `<h3>Who were they?</h3><p>The <b>Vikings</b> were seafaring people from <b>Scandinavia</b>: today's <b>Norway, Denmark and Sweden</b>. The 'Viking Age' runs from about <b>793</b> (the raid on Lindisfarne) to about <b>1066</b>.</p>
      <h3>More than raiders</h3>${grid([box("<b>Raiders</b><br>Attacked monasteries and towns for treasure and slaves"), box("<b>Traders</b><br>Traded furs, amber and slaves as far as Baghdad"), box("<b>Settlers</b><br>Farmed in Iceland, Greenland, Britain, Ireland and Normandy"), box("<b>Explorers</b><br>Reached North America around 1000 CE")], 150)}
      <h3>Longships</h3><p><b>Longships</b> were long, narrow and light, with oars and a sail. They were fast at sea and could sail up shallow rivers, so Vikings could raid far inland.</p>
      <h3>Exploration</h3><p>Leif Erikson is said to have reached North America about <b>500 years before Columbus</b>. Remains of a Viking site have been found at <b>L'Anse aux Meadows</b> in Newfoundland, Canada.</p>
      <h3>Society and beliefs</h3><ul><li>Most Vikings were <b>farmers</b>. Society had <b>jarls</b> (nobles), <b>karls</b> (free people) and <b>thralls</b> (slaves).</li><li>Assemblies called <b>things</b> settled disputes and made laws.</li><li>They worshipped Norse gods such as <b>Odin, Thor and Freya</b>, and believed brave warriors went to <b>Valhalla</b>. Many later became Christian.</li></ul>
      <div class="tip">💡 Much of what we know comes from sagas written down later and from archaeology. Monks who were raided wrote about Vikings very negatively, so think about their perspective.</div>`,
    bank: [
      ["Where did the Vikings come from?", "Scandinavia: Norway, Denmark and Sweden", ["Southern Europe: Italy, Spain and Portugal", "Central Asia: Mongolia and Kazakhstan", "North Africa: Egypt, Libya and Morocco"], "They were seafarers from northern Europe."],
      ["Which event is often said to start the Viking Age?", "The raid on Lindisfarne in 793", ["The fall of Constantinople in 1453", "The Black Death in 1347", "The printing press in 1440"], "Vikings attacked the monastery at Lindisfarne, England."],
      ["Why were longships so effective?", "They were fast and could sail up shallow rivers", ["They were huge and could carry hundreds of horses", "They had metal hulls that arrows couldn't pierce", "They were powered only by wind, with no oars"], "Longships let Vikings raid far inland."],
      ["Which describes Vikings most accurately?", "Raiders, but also traders, farmers and settlers", ["Only pirates who never farmed or settled", "Only peaceful traders who never fought", "Only explorers who never stayed anywhere"], "Most Vikings were actually farmers."],
      ["Where has evidence of a Viking site been found in North America?", "L'Anse aux Meadows, Newfoundland", ["Botany Bay, New South Wales", "The Cape of Good Hope, Africa", "Tierra del Fuego, South America"], "It shows Vikings reached America around 1000 CE."],
      ["About how long before Columbus did Vikings reach North America?", "About 500 years", ["About 50 years", "About 5 years", "About 5,000 years"], "Around 1000 CE versus Columbus in 1492."],
      ["What was a 'thing' in Viking society?", "An assembly that settled disputes and made laws", ["A large longship used for carrying goods", "A carved stone that marked a warrior's grave", "A feast held to celebrate a successful raid"], "Things were early forms of local government."],
      ["Who were thralls?", "Slaves", ["Nobles", "Priests", "Ship builders"], "Viking society had jarls, karls and thralls."],
      ["Which was a Norse god?", "Thor", ["Zeus", "Ra", "Jupiter"], "Zeus is Greek, Ra is Egyptian and Jupiter is Roman."],
      ["What was Valhalla?", "A great hall where brave warriors went after death", ["A trading town where Vikings sold furs and amber", "A law court where Viking disputes were settled", "A sacred island where Viking kings were crowned"], "It's ruled by Odin in Norse belief."],
      ["Why should historians be careful with monks' accounts of Vikings?", "Monks were victims of raids, so their accounts may be one-sided", ["Monks wrote in Latin, so their accounts can't be translated", "Monks were Vikings themselves, so they exaggerated", "Monks lived centuries later, so they never met Vikings"], "Always consider the perspective of a source."]
    ] });

  add({ id: "h8h5", unit: "History", code: "Investigation: the Ottoman Empire", icon: "🕌", title: "The Ottoman Empire",
    learn: ["How the Ottoman Empire began and grew", "The capture of Constantinople in 1453", "Suleiman the Magnificent", "Trade, religion and how the empire was run"],
    html: `<h3>Rise of an empire</h3><p>The Ottoman Empire was founded around <b>1299</b> by <b>Osman I</b> in Anatolia (modern Turkey). It grew to rule parts of south-eastern Europe, the Middle East and North Africa, and lasted until <b>1922</b>.</p>
      <h3>1453: Constantinople falls</h3><p>Sultan <b>Mehmed II</b> captured <b>Constantinople</b>, capital of the Byzantine Empire, in <b>1453</b> using enormous cannons to break its famous walls. The city became the Ottoman capital and is now called <b>Istanbul</b>.</p>
      <h3>Suleiman the Magnificent</h3><p><b>Suleiman I</b> ruled from <b>1520 to 1566</b>, when the empire was at its height. He was known in Turkey as 'the Lawgiver' for reforming the legal system, and his reign was a golden age of architecture and art.</p>
      <h3>How it worked</h3><table class="tbtable"><tr><th>Feature</th><th>What it was</th></tr><tr><td>Sultan</td><td>The ruler</td></tr><tr><td>Janissaries</td><td>Elite soldiers loyal to the sultan</td></tr><tr><td>Millet system</td><td>Religious communities (Christian, Jewish) could follow some of their own laws</td></tr><tr><td>Trade</td><td>Controlled routes between Europe and Asia, growing rich from spices, silk and taxes</td></tr></table>
      <h3>A big consequence</h3><p>Because the Ottomans controlled the land trade routes to Asia, European countries looked for <b>sea routes</b> instead. This helped push the <b>age of European exploration</b>.</p>
      <div class="tip">💡 Link it up: Ottoman control of trade → Europeans seek sea routes → voyages by explorers like Vasco da Gama.</div>`,
    bank: [
      ["Who founded the Ottoman Empire, around 1299?", "Osman I", ["Genghis Khan", "Charlemagne", "Leif Erikson"], "The empire is named after him."],
      ["Which city did the Ottomans capture in 1453?", "Constantinople", ["Rome", "Paris", "Beijing"], "It became the Ottoman capital, now Istanbul."],
      ["What is Constantinople called today?", "Istanbul", ["Athens", "Cairo", "Baghdad"], "Istanbul is in modern Turkey."],
      ["Which sultan captured Constantinople?", "Mehmed II", ["Suleiman I", "Osman I", "Kublai Khan"], "He used huge cannons to break the walls."],
      ["Why was Suleiman I called 'the Lawgiver'?", "He reformed the empire's legal system", ["He banned all laws", "He wrote the Magna Carta", "He was a famous judge in Rome"], "His legal reforms were a major achievement."],
      ["Who were the Janissaries?", "Elite soldiers loyal to the sultan", ["Merchants on the Silk Road", "Viking raiders", "Japanese warriors"], "They were the sultan's top troops."],
      ["What was the millet system?", "Religious communities could follow some of their own laws", ["Everyone had to follow the same religion as the sultan", "Each city elected its own sultan every few years", "Soldiers were paid with grain instead of money"], "It let Christians and Jews keep some self-rule."],
      ["How did the Ottoman Empire become rich?", "By controlling trade routes between Europe and Asia", ["By mining huge amounts of gold in South America", "By raiding Viking towns across northern Europe", "By selling silk that only Turkey could produce"], "They taxed and traded spices, silk and other goods."],
      ["How did Ottoman control of trade affect European explorers?", "It pushed Europeans to look for sea routes to Asia", ["It stopped Europeans exploring for 300 years", "It made most Europeans move to Turkey to trade", "It made the Silk Road cheaper for Europeans"], "Europeans wanted to avoid Ottoman-controlled land routes."],
      ["When did the Ottoman Empire end?", "1922", ["1453", "1066", "1789"], "It lasted for over 600 years."],
      ["What helped Mehmed II break Constantinople's walls?", "Huge cannons", ["Wooden longships", "Elephants", "Bows and arrows only"], "Gunpowder weapons changed siege warfare."]
    ] });

  add({ id: "h8h6", unit: "History", code: "VC2HH8K27 · Asia and the Pacific", icon: "🗡️", title: "Japan under the shoguns",
    learn: ["The roles of the emperor, shogun, daimyo and samurai", "Bushido: the way of the warrior", "The Tokugawa shogunate and Edo", "Japan's period of isolation"],
    html: `<h3>Who held power?</h3>${pyramid([["Emperor", "Respected, but mostly a figurehead"], ["Shogun", "Military ruler with real power"], ["Daimyo", "Powerful lords who controlled land"], ["Samurai", "Warriors who served the daimyo"], ["Peasants, artisans, merchants", "Most of the population"]])}
      <p>From <b>1185</b>, Japan was mostly ruled by <b>shoguns</b> (military rulers), while the <b>emperor</b> was a respected but largely symbolic figure.</p>
      <h3>Samurai and bushido</h3><p><b>Samurai</b> were trained warriors who served a lord. They were expected to follow <b>bushido</b>, 'the way of the warrior': loyalty, honour, courage and self-discipline. Many samurai also studied poetry, calligraphy and tea ceremony.</p>
      <h3>The Tokugawa shogunate (1603–1868)</h3><p>After long civil wars, <b>Tokugawa Ieyasu</b> became shogun in <b>1603</b>. His family ruled from <b>Edo</b> (today's <b>Tokyo</b>) for over 250 years of mostly peace.</p>
      <ul><li>Daimyo had to spend every second year in Edo, and leave family there when they went home. This kept them loyal and expensive to rebel.</li><li>Society had strict classes.</li></ul>
      <h3>Closed country</h3><p>From the <b>1630s</b>, Japan followed a policy called <b>sakoku</b> ('closed country'). Most foreigners were banned and Japanese people couldn't leave. Limited trade continued, for example with the Dutch at Nagasaki. It ended in the 1850s when US warships forced Japan to open up.</p>
      <div class="tip">💡 Shogun = military ruler. Daimyo = lord. Samurai = warrior. Bushido = code.</div>`,
    bank: [
      ["Who held real power in Japan under the shogunate?", "The shogun", ["The emperor", "The peasants", "The Dutch traders"], "The emperor was mostly a figurehead."],
      ["What was a shogun?", "A military ruler", ["A type of sword", "A rice farmer", "A Buddhist temple"], "Shoguns ruled Japan in the emperor's name."],
      ["What were daimyo?", "Powerful lords who controlled land", ["Warrior monks who lived in temples", "Foreign traders from the Netherlands", "Farmers who grew rice for the shogun"], "Samurai served the daimyo."],
      ["What was bushido?", "The samurai code of loyalty, honour and courage", ["The tea ceremony performed for the emperor", "The tax that peasants paid in rice to lords", "The rule that closed Japan to foreigners"], "Bushido means 'the way of the warrior'."],
      ["Who became shogun in 1603?", "Tokugawa Ieyasu", ["Genghis Khan", "Suleiman I", "Kublai Khan"], "He began the Tokugawa shogunate."],
      ["What is Edo called today?", "Tokyo", ["Kyoto", "Osaka", "Nagasaki"], "Edo was the shoguns' capital."],
      ["What was sakoku?", "Japan's policy of closing the country to most foreigners", ["Japan's code of honour for samurai warriors", "Japan's system of sending lords to Edo", "Japan's way of choosing a new emperor"], "It began in the 1630s."],
      ["Which Europeans were still allowed to trade during sakoku?", "The Dutch, at Nagasaki", ["The Vikings, at Edo", "The Spanish, at Tokyo", "The Ottomans, at Kyoto"], "Trade was limited to a small island in Nagasaki."],
      ["Why did daimyo have to spend every second year in Edo?", "To keep them loyal and make rebellion hard and expensive", ["To train their samurai in the shogun's army", "To learn how to grow rice in the capital", "To trade with the Dutch merchants in Edo"], "Their families also stayed in Edo as a guarantee."],
      ["What ended Japan's isolation in the 1850s?", "US warships forced Japan to open up to trade", ["The Mongols finally conquered Japan", "A plague killed most of the samurai", "The emperor banned the shogun's army"], "This led to big changes in Japan."],
      ["Which describes the emperor's role under the shoguns?", "Respected, but mostly symbolic", ["The army's main general", "A foreign trader", "The lowest class in society"], "Real power was with the shogun."]
    ] });

  add({ id: "h8h7", unit: "History", code: "VC2HH8K27 · Asia and the Pacific", icon: "🐎", title: "The Mongol Empire",
    learn: ["How Genghis Khan united the Mongols", "Why the Mongol army was so successful", "Kublai Khan and the Yuan dynasty", "The Pax Mongolica and the Silk Road"],
    html: `<h3>Genghis Khan</h3><p>The Mongols were nomadic herders from the grasslands (steppe) of Central Asia. In <b>1206</b> a leader named <b>Temüjin</b> united the Mongol tribes and took the title <b>Genghis Khan</b> ('universal ruler').</p>
      <h3>The largest land empire</h3><p>The Mongols built the <b>largest connected land empire in history</b>, stretching from Korea and China to Eastern Europe and the Middle East.</p>
      <h3>Why they won</h3>${grid([box("<b>Horse archers</b><br>Fast, skilled riders who shot from horseback"), box("<b>Organisation</b><br>Army in units of 10, 100, 1,000 and 10,000"), box("<b>Merit</b><br>Promotions based on skill, not family"), box("<b>Messengers</b><br>The Yam relay system carried news fast")], 160)}
      <p>Conquest was often brutal, and cities that resisted could be destroyed.</p>
      <h3>Kublai Khan and China</h3><p>Genghis Khan's grandson <b>Kublai Khan</b> conquered China and founded the <b>Yuan dynasty</b> (1271–1368). The Venetian traveller <b>Marco Polo</b> described visiting his court.</p>
      <h3>Pax Mongolica</h3><p>Once the empire was established, the Mongols kept the <b>Silk Road</b> relatively safe. This period, the <b>Pax Mongolica</b> ('Mongol peace'), boosted trade and the exchange of ideas and technologies. Sadly, trade routes may also have helped the <b>Black Death</b> spread west.</p>
      <div class="tip">💡 Historians debate the Mongols' legacy: brutal conquerors, or builders of connections between East and West? Strong answers consider both.</div>`,
    bank: [
      ["What was Genghis Khan's birth name?", "Temüjin", ["Kublai", "Osman", "Mehmed"], "He took the title Genghis Khan in 1206."],
      ["In which year did Genghis Khan unite the Mongol tribes?", "1206", ["793", "1453", "1603"], "He became 'universal ruler' in 1206."],
      ["What record does the Mongol Empire hold?", "The largest connected land empire in history", ["The first empire to cross the Atlantic", "The longest-lasting empire in history", "The first empire to use gunpowder"], "It stretched from Korea to Eastern Europe."],
      ["What kind of lifestyle did the early Mongols have?", "Nomadic herders on the steppe", ["Farmers in rice terraces", "Sailors on longships", "Merchants in Venice"], "They moved with their animals across the grasslands."],
      ["Which was a key strength of the Mongol army?", "Skilled horse archers", ["Huge battleships", "Heavy cannons only", "Castles in every town"], "Speed and archery from horseback were deadly."],
      ["Who founded the Yuan dynasty in China?", "Kublai Khan", ["Genghis Khan", "Tokugawa Ieyasu", "Suleiman I"], "He was Genghis Khan's grandson."],
      ["Which European traveller described Kublai Khan's court?", "Marco Polo", ["Leif Erikson", "Christopher Columbus", "Leonardo da Vinci"], "Marco Polo was from Venice."],
      ["What was the Pax Mongolica?", "A period when Mongol rule made Silk Road trade safer", ["A peace treaty the Mongols signed with Japan", "A religion the Mongols spread across Asia", "A long war between the Mongols and Ottomans"], "Pax means 'peace' in Latin."],
      ["How were Mongol officers often promoted?", "Based on skill and merit, not family", ["Only by being rich", "By winning a lottery", "Only by being related to a king"], "Merit-based promotion made the army effective."],
      ["What was the Yam?", "A relay system of riders and stations for carrying messages", ["A large felt tent used by Mongol families", "A breed of fast horse used in Mongol armies", "A tax paid by merchants on the Silk Road"], "It let news travel across the empire quickly."],
      ["Which is a balanced view of the Mongols' legacy?", "They were brutal conquerors but also boosted trade and connections", ["They had very little effect on the history of Asia or Europe", "They were peaceful traders who never fought any wars at all", "They destroyed all trade routes and cut off East from West"], "Historians weigh both the violence and the connections."]
    ] });

  add({ id: "h8h8", unit: "History", code: "VC2HH8K19 · VC2HH8K28", icon: "🎨", title: "The Renaissance",
    learn: ["What the Renaissance was and why it began in Italy", "Humanism", "Famous artists and their patrons", "The printing press and the spread of ideas"],
    html: `<h3>A 'rebirth'</h3><p><b>Renaissance</b> means 'rebirth'. It was a period of renewed interest in the art, writing and learning of <b>ancient Greece and Rome</b>, beginning in <b>Italy</b> in the <b>14th century</b> (the 1300s) and spreading across Europe.</p>
      <h3>Why Italy?</h3><ul><li>Rich trading cities like <b>Florence</b> and <b>Venice</b></li><li>Wealthy <b>patrons</b> like the <b>Medici</b> family who paid artists and scholars</li><li>Ancient Roman ruins and texts all around them</li><li>Scholars arriving from Constantinople, especially after 1453, bringing Greek texts</li></ul>
      <h3>Humanism</h3><p><b>Humanism</b> focused on human potential, achievement and the study of classical texts, not only religion.</p>
      <h3>Big names</h3><table class="tbtable"><tr><th>Person</th><th>Known for</th></tr><tr><td>Leonardo da Vinci</td><td><i>Mona Lisa</i>, <i>The Last Supper</i>, inventions and anatomy sketches</td></tr><tr><td>Michelangelo</td><td>Statue of <i>David</i>; Sistine Chapel ceiling</td></tr><tr><td>Johannes Gutenberg</td><td>Printing press with movable type, around 1440, in Germany</td></tr></table>
      <h3>The printing press changes everything</h3>${flow(["Books copied by hand (slow, rare)", "Printing press (c. 1440)", "Books faster and cheaper", "More people read; ideas spread"])}
      <p>Cheap printed books helped spread new ideas, including science and religious debates.</p>
      <div class="tip">💡 Some historians argue the Black Death helped cause the Renaissance: survivors had more wealth, and people questioned old ideas.</div>`,
    bank: [
      ["What does 'Renaissance' mean?", "Rebirth", ["Revolution", "Religion", "Retreat"], "It was a rebirth of classical learning and art."],
      ["Where did the Renaissance begin?", "Italy", ["Japan", "Mongolia", "Scandinavia"], "Cities like Florence led the way."],
      ["The Renaissance renewed interest in the learning of which civilisations?", "Ancient Greece and Rome", ["The Vikings and Mongols", "Ancient Egypt and China", "The Aztecs and Incas"], "Classical texts and art inspired Renaissance thinkers."],
      ["Who were the Medici?", "A wealthy Florentine family who funded artists", ["A group of Venetian explorers and traders", "A family of Ottoman sultans in Istanbul", "A religious order of monks in Rome"], "Patrons like the Medici made the Renaissance possible."],
      ["What is a patron?", "Someone who pays for and supports artists or scholars", ["Someone who paints portraits for a living", "Someone who collects the Church's taxes", "Someone who guards a city's art gallery"], "Patrons commissioned many famous works."],
      ["What is humanism?", "A focus on human potential and classical learning", ["A focus on prayer and religious study only", "A new method of farming and growing crops", "A system of government run by the Church"], "Humanists studied Greek and Roman texts."],
      ["Who painted the Mona Lisa?", "Leonardo da Vinci", ["Michelangelo", "Gutenberg", "Marco Polo"], "Leonardo was also an inventor and scientist."],
      ["Who painted the Sistine Chapel ceiling?", "Michelangelo", ["Leonardo da Vinci", "Johannes Gutenberg", "Suleiman I"], "He also sculpted the statue of David."],
      ["What did Johannes Gutenberg develop around 1440?", "A printing press with movable type", ["A telescope for studying the stars", "A compass for finding directions", "A cannon for breaking city walls"], "It made books faster and cheaper to produce."],
      ["What was the biggest effect of the printing press?", "Ideas spread faster to many more people", ["Fewer people bothered learning to read", "Books became rarer and more expensive", "Monks copied more books by hand"], "Cheap books spread knowledge widely."],
      ["How might the fall of Constantinople in 1453 have helped the Renaissance?", "Scholars fled to Italy with Greek texts", ["It closed all schools in Italy", "It ended trade with Asia forever", "It destroyed all ancient books"], "Byzantine scholars brought classical knowledge west."]
    ] });

  /* ===================== GEOGRAPHY ===================== */
  add({ id: "h8g1", unit: "Geography", code: "Landforms and landscapes", icon: "⛰️", title: "Landscapes and landforms",
    learn: ["The difference between a landscape and a landform", "Types of landscapes", "Distinctive Australian landforms", "The value of landscapes to people, including First Nations Australians"],
    html: `<h3>Landform vs landscape</h3>${grid([box("<b>Landform</b><br>One natural feature of the Earth's surface: a mountain, valley, cliff, dune, beach, plateau"), box("<b>Landscape</b><br>A whole area made up of many landforms, like a coastal or mountain landscape")], 200)}
      <h3>Types of landscapes</h3><table class="tbtable"><tr><th>Landscape</th><th>Example landforms</th></tr><tr><td>Coastal</td><td>Cliffs, beaches, headlands, sea stacks</td></tr><tr><td>Mountain</td><td>Peaks, ridges, valleys</td></tr><tr><td>Riverine (rivers)</td><td>Floodplains, meanders, waterfalls, deltas</td></tr><tr><td>Desert</td><td>Sand dunes, salt lakes, rocky plateaus</td></tr><tr><td>Karst (limestone)</td><td>Caves, sinkholes</td></tr></table>
      <h3>Australian landforms</h3><ul><li><b>Australia</b> is the <b>flattest</b> inhabited continent, with old, worn-down mountains.</li><li><b>Mount Kosciuszko</b> (2,228 m) is the highest point on the mainland.</li><li><b>Uluru</b> is a huge sandstone rock formation in the Northern Territory.</li><li>The <b>Twelve Apostles</b> are limestone sea stacks on Victoria's Great Ocean Road.</li></ul>
      <h3>Why landscapes matter</h3><p>Landscapes have <b>economic</b> value (farming, tourism, mining), <b>aesthetic</b> value (beauty), and <b>cultural and spiritual</b> value. For First Nations Australians, landscapes are part of <b>Country</b>, connected to identity, law, stories and responsibilities. Uluru is sacred to the <b>Anangu</b> people, and climbing it was banned from 2019.</p>
      <div class="tip">💡 Landform = one feature. Landscape = the whole scene.</div>`,
    bank: [
      ["What is a landform?", "A single natural feature of the Earth's surface", ["A whole region made up of many features", "A map showing a country's borders", "A pattern of weather over many years"], "e.g. a mountain, valley or beach."],
      ["What is a landscape?", "An area made up of many landforms", ["One single mountain or hill", "A type of rock found in cliffs", "A map of a country's rivers"], "e.g. a coastal landscape includes cliffs and beaches."],
      ["Which is a coastal landform?", "A sea stack", ["A sand dune in the desert", "A mountain peak", "A floodplain"], "Sea stacks form where waves erode headlands."],
      ["Which landform is found in riverine landscapes?", "A meander", ["A sea stack", "A sand dune", "A glacier"], "Meanders are bends in a river."],
      ["What is Australia's highest mainland mountain?", "Mount Kosciuszko", ["Uluru", "Mount Everest", "Mount Fuji"], "It is 2,228 m high, in New South Wales."],
      ["What are the Twelve Apostles?", "Limestone sea stacks on Victoria's Great Ocean Road", ["Granite mountain peaks in Tasmania's highlands", "Red sand dunes in Western Australia's desert", "Limestone caves under Queensland's rainforest"], "They formed through wave erosion."],
      ["Uluru is sacred to which Traditional Owners?", "The Anangu", ["The Wurundjeri", "The Noongar", "The Yolŋu"], "Climbing Uluru was banned from 2019 out of respect."],
      ["What does 'Country' mean to First Nations Australians?", "Land, water and sky connected to identity, law and stories", ["A nation with its own flag, borders and government", "Rural farming areas away from the big cities", "A style of music from the Australian bush"], "Country includes cultural and spiritual connections."],
      ["What kind of value does a beach have when it attracts tourists?", "Economic value", ["Spiritual value only", "No value", "Military value"], "Tourism brings money and jobs."],
      ["How is Australia's landscape often described?", "The flattest inhabited continent", ["The most mountainous continent", "The continent with the most volcanoes", "The coldest continent"], "Its mountains are old and worn down."],
      ["Which landscape type includes caves and sinkholes?", "Karst (limestone)", ["Desert (sandy)", "Coastal (beach)", "Alpine (snowy)"], "Water dissolves limestone to form karst features."]
    ] });

  add({ id: "h8g2", unit: "Geography", code: "Landforms and landscapes", icon: "🌊", title: "How landforms are made: weathering, erosion and deposition",
    learn: ["Geomorphic processes", "Weathering vs erosion vs deposition", "How coastal landforms like sea stacks form", "How people change and protect landscapes"],
    html: `<h3>Geomorphic processes</h3><p><b>Geomorphic processes</b> are the natural processes that shape the land. Three big ones:</p>
      ${flow(["<b>Weathering</b>: rock breaks down in place", "<b>Erosion</b>: pieces are moved away", "<b>Deposition</b>: pieces are dropped somewhere else"])}
      <h3>Weathering</h3><ul><li><b>Physical</b>: rock is broken by forces like freezing water expanding in cracks, or heating and cooling.</li><li><b>Chemical</b>: rock is changed by chemicals, e.g. slightly acidic rain dissolving limestone.</li><li><b>Biological</b>: plant roots and animals break rock.</li></ul>
      <h3>Erosion and deposition</h3><p>Erosion is caused by <b>water, wind, ice and gravity</b>. When the water or wind slows down, it drops what it was carrying: that's <b>deposition</b>. Beaches, sand dunes and river deltas are made by deposition.</p>
      <h3>How a sea stack forms</h3>${flow(["Waves attack a headland", "Cave", "Arch", "Arch collapses → stack", "Stack erodes → stump"])}
      <p>This is how the Twelve Apostles formed. In 2005 one of them collapsed, showing the process is still happening.</p>
      <h3>People change landscapes</h3><p>Mining, farming, building, and clearing vegetation can speed up erosion. People protect landscapes with <b>national parks</b>, sea walls, replanting vegetation and limiting access to fragile areas.</p>
      <div class="tip">💡 Weathering doesn't move anything. If it's moving, it's erosion.</div>`,
    bank: [
      ["What is weathering?", "Rock breaking down in place", ["Rock being moved by water", "Sediment being dropped", "Rain falling from clouds"], "Weathering happens without the pieces being moved away."],
      ["What is erosion?", "Pieces of rock and soil being moved away", ["Rock breaking down without moving", "Sediment being dropped", "New rock forming from lava"], "Water, wind, ice and gravity cause erosion."],
      ["What is deposition?", "Sediment being dropped in a new place", ["Rock breaking down where it is", "Plants growing over bare rocks", "Lava cooling into new rock"], "Water or wind drops material when it slows down."],
      ["Water freezes in a crack and splits a rock. What process is this?", "Physical weathering", ["Chemical weathering", "Deposition", "Biological erosion"], "Ice expands and forces the rock apart."],
      ["Slightly acidic rain dissolves limestone. What process is this?", "Chemical weathering", ["Physical weathering", "Deposition", "Wind erosion"], "The rock is changed chemically."],
      ["Tree roots growing into cracks and splitting rock is an example of...", "biological weathering", ["deposition", "chemical erosion", "a tectonic hazard"], "Living things can break rock."],
      ["Which landform is made by deposition?", "A beach", ["A sea cave", "A sea arch", "A cliff"], "Waves drop sand to build beaches."],
      ["What is the correct order of sea stack formation?", "Cave, arch, stack, stump", ["Stack, arch, cave, stump", "Stump, stack, cave, arch", "Arch, stump, cave, stack"], "Waves erode a cave, which becomes an arch that collapses into a stack."],
      ["Which of these causes erosion?", "Wind", ["Sunlight", "Moonlight", "Magnetism"], "Water, wind, ice and gravity cause erosion."],
      ["How can clearing vegetation affect a landscape?", "It speeds up erosion because roots no longer hold the soil", ["It stops erosion because there are fewer plants to break rock", "It creates new mountains as the soil is pushed upwards", "It has no effect, because erosion is caused only by waves"], "Plant roots hold soil in place."],
      ["Which is a way of protecting a fragile landscape?", "Creating a national park", ["Building a highway through it", "Clearing all the plants", "Mining it"], "Protected areas limit damage."]
    ] });

  add({ id: "h8g3", unit: "Geography", code: "Landforms and landscapes", icon: "🌋", title: "Natural hazards",
    learn: ["What makes something a natural hazard", "Earthquakes, volcanoes and tsunamis", "Landslides and floods", "Reducing the risk to people"],
    html: `<h3>Hazard vs disaster</h3><p>A <b>natural hazard</b> is a natural event that <i>could</i> harm people or property. It becomes a <b>disaster</b> when it causes major damage or loss of life.</p>
      <h3>Tectonic hazards</h3><p>The Earth's crust is broken into huge <b>tectonic plates</b> that move slowly. Where they meet (<b>plate boundaries</b>), you get:</p>
      ${grid([box("<b>Earthquakes</b><br>Sudden shaking when plates slip"), box("<b>Volcanoes</b><br>Magma reaches the surface as lava, ash and gas"), box("<b>Tsunamis</b><br>Giant waves, usually caused by undersea earthquakes")], 160)}
      <p>The <b>Pacific Ring of Fire</b> is a horseshoe of plate boundaries around the Pacific Ocean with many earthquakes and volcanoes (e.g. Japan, Indonesia, New Zealand, Chile).</p>
      <h3>Other landscape hazards</h3><ul><li><b>Landslides</b>: rock and soil slide downhill, often after heavy rain, earthquakes or vegetation clearing on steep slopes.</li><li><b>Floods</b>: rivers overflow onto floodplains.</li><li><b>Coastal erosion</b>: storms and waves eat away at the coast.</li></ul>
      <h3>Reducing the risk</h3><table class="tbtable"><tr><th>Stage</th><th>Examples</th></tr><tr><td>Prepare</td><td>Warning systems, evacuation plans, earthquake-resistant buildings, drills</td></tr><tr><td>Respond</td><td>Emergency services, shelters, food and water</td></tr><tr><td>Recover</td><td>Rebuilding, support for communities</td></tr></table>
      <div class="tip">💡 The same hazard can cause very different damage in different places, depending on building quality, warnings and wealth.</div>`,
    bank: [
      ["What is a natural hazard?", "A natural event that could harm people or property", ["Any disaster that is caused by people", "A map showing dangerous places", "A protected area like a national park"], "It becomes a disaster when it causes major harm."],
      ["What causes most earthquakes?", "Tectonic plates slipping at plate boundaries", ["Strong winds pushing on the land", "Heavy rain soaking into the soil", "The pull of the Moon on the oceans"], "Stress builds up and is suddenly released."],
      ["What usually causes a tsunami?", "An undersea earthquake", ["A very strong wind", "A full moon high tide", "A summer heatwave"], "The seafloor moves and pushes a huge volume of water."],
      ["What is the Pacific Ring of Fire?", "A zone of many volcanoes and earthquakes around the Pacific", ["A zone of frequent bushfires across northern Australia", "A ring of deserts that circles the equator", "A chain of coral reefs in the South Pacific"], "It includes Japan, Indonesia, New Zealand and Chile."],
      ["Which country is on the Ring of Fire?", "Japan", ["Australia", "Egypt", "France"], "Japan has many earthquakes and volcanoes."],
      ["What can trigger a landslide?", "Heavy rain on a steep slope", ["A calm sunny day", "A light breeze", "Planting more trees"], "Water makes soil heavy and slippery."],
      ["When does a natural hazard become a disaster?", "When it causes major damage or loss of life", ["Whenever it happens, even far from people", "Only when it happens at night", "Only when it is reported on the news"], "Impact on people is the key."],
      ["Which helps people PREPARE for a hazard?", "An early warning system", ["Rebuilding houses afterwards", "Sending food after the event", "Counting the damage"], "Preparation happens before the event."],
      ["Why might the same earthquake cause less damage in one country than another?", "Better buildings, warnings and emergency services", ["The earthquake is always weaker there", "The ground there is softer and absorbs shaking", "Earthquakes only strike poorer countries"], "Preparation and wealth affect the impact."],
      ["What comes out of a volcano?", "Lava, ash and gas", ["Only water", "Only ice", "Only sand"], "Magma reaches the surface as lava."],
      ["What happens during a flood?", "Water overflows onto normally dry land", ["Rock breaks apart into small pieces", "Two tectonic plates collide", "Wind piles sand into large dunes"], "Rivers often flood onto floodplains."]
    ] });

  add({ id: "h8g4", unit: "Geography", code: "VC2HG8K18 · VC2HG8K20 · VC2HG8K22", icon: "🏙️", title: "Changing nations: urbanisation",
    learn: ["What urbanisation means", "Why people move to cities", "Megacities and urbanising countries", "Impacts and sustainable cities"],
    html: `<h3>What is urbanisation?</h3><p><b>Urbanisation</b> is the growth in the share of people living in <b>urban</b> areas (towns and cities) compared with <b>rural</b> areas (the countryside). Since about <b>2007</b>, more than half of the world's people have lived in urban areas.</p>
      <h3>Why do people move to cities?</h3>${grid([box("<b>Pull factors</b> (attract to cities)<br>Jobs, higher wages, schools, hospitals, entertainment"), box("<b>Push factors</b> (drive from rural areas)<br>Few jobs, drought, poor services, farming becoming mechanised")], 200)}
      <p>Cities also grow by <b>natural increase</b> (more births than deaths).</p>
      <h3>Megacities</h3><p>A <b>megacity</b> has more than <b>10 million</b> people. Examples include Tokyo, Delhi, Shanghai, Jakarta and Mexico City.</p>
      <h3>Urbanising countries</h3><p>Countries like <b>Indonesia, India and China</b> are urbanising quickly. Jakarta, Indonesia's capital, has become so crowded and is sinking so fast that the government is building a new capital, <b>Nusantara</b>, on the island of Borneo.</p>
      <h3>Impacts</h3><table class="tbtable"><tr><th>Positive</th><th>Negative</th></tr><tr><td>More jobs and services</td><td>Traffic congestion and pollution</td></tr><tr><td>Economic growth</td><td>Informal settlements (slums) without proper water or sanitation</td></tr><tr><td>Easier access to education</td><td>Loss of farmland and habitats on the city edge</td></tr></table>
      <h3>Highly urbanised Australia</h3><p>Australia is one of the most urbanised countries: about <b>two in three</b> Australians live in a capital city, mostly along the coast, especially in Sydney and Melbourne.</p>
      <div class="tip">💡 Sustainable cities use public transport, green space, renewable energy and good housing to cope with growth.</div>`,
    bank: [
      ["What is urbanisation?", "The growing share of people living in towns and cities", ["The growing share of people moving to farms", "The growth of forests around big cities", "The building of more roads in rural areas"], "Urban areas are towns and cities."],
      ["Which is a PULL factor attracting people to a city?", "More jobs and higher wages", ["A long drought on the farm", "Few schools in the countryside", "Floods in a village"], "Pull factors attract people to a place."],
      ["Which is a PUSH factor driving people away from rural areas?", "Drought destroying crops", ["Good hospitals in the city", "City entertainment", "Higher city wages"], "Push factors drive people away."],
      ["What is a megacity?", "A city with more than 10 million people", ["Any capital city", "A city with tall buildings", "A city with more than 10,000 people"], "Tokyo and Delhi are megacities."],
      ["Since about when have more than half of the world's people lived in urban areas?", "About 2007", ["About 1800", "About 1900", "About 1950"], "The world became majority urban around 2007."],
      ["Why is Indonesia building a new capital called Nusantara?", "Jakarta is overcrowded and sinking", ["Jakarta was destroyed by a volcano", "Jakarta has too few people", "Nusantara is closer to Australia"], "Jakarta faces congestion and land subsidence."],
      ["Which is a negative impact of rapid urbanisation?", "Informal settlements without proper sanitation", ["Better access to schools and universities", "More jobs and higher incomes for many", "Faster economic growth in the country"], "Cities can't always provide services fast enough."],
      ["About how many Australians live in a capital city?", "About two in three", ["About one in ten", "Almost nobody", "About one in a hundred"], "Australia is highly urbanised."],
      ["Where do most Australians live?", "In cities along the coast", ["In the central deserts", "On farms in the outback", "In the mountains"], "Sydney and Melbourne are the largest."],
      ["What is 'natural increase'?", "When births are higher than deaths", ["When people move to other countries", "When forests grow back after a fire", "When more people move to the city"], "Cities grow from natural increase and migration."],
      ["Which helps make a city more sustainable?", "Good public transport and green spaces", ["More cars and wider highways", "Removing parks to build housing", "Building houses on wetlands"], "Sustainable design reduces pollution and improves liveability."]
    ] });

  add({ id: "h8g5", unit: "Geography", code: "Changing nations", icon: "✈️", title: "Migration and Australia's population",
    learn: ["Internal and international migration", "Push and pull factors for migration", "Australia's migrant population", "How migration changes places"],
    html: `<h3>Types of migration</h3>${grid([box("<b>Internal migration</b><br>Moving within a country, e.g. from a country town to Melbourne"), box("<b>International migration</b><br>Moving to another country, e.g. from India to Australia")], 200)}
      <ul><li><b>Emigrate</b> = leave your country. <b>Immigrate</b> = arrive in a new country.</li><li><b>Temporary</b> migrants (students, working holiday makers) vs <b>permanent</b> migrants.</li><li><b>Refugees</b> are forced to leave their country because of war, persecution or disaster.</li></ul>
      <h3>Why people migrate</h3><table class="tbtable"><tr><th>Push</th><th>Pull</th></tr><tr><td>War or conflict</td><td>Safety</td></tr><tr><td>Few jobs</td><td>Work opportunities</td></tr><tr><td>Natural disasters</td><td>Good schools and healthcare</td></tr><tr><td>Being apart from family</td><td>Joining family members</td></tr></table>
      <h3>Australia: a nation of migrants</h3><p>More than a quarter of people living in Australia were born overseas, and a lot more have at least one parent born overseas. Common countries of birth include England, India, China, New Zealand, the Philippines and Vietnam. Most migrants settle in the big cities.</p>
      <h3>How migration changes places</h3><ul><li>New food, festivals, languages and businesses (think of Box Hill, Footscray or Springvale in Melbourne)</li><li>More demand for housing, transport and schools</li><li>Workers with skills the country needs</li></ul>
      <h3>Sea change and tree change</h3><p>Some Australians move <b>out</b> of big cities: a <b>sea change</b> is moving to the coast and a <b>tree change</b> is moving to the country, often for a quieter lifestyle or cheaper housing.</p>
      <div class="tip">💡 Migration is two-sided: think about effects on the place people leave AND the place they move to.</div>`,
    bank: [
      ["What is internal migration?", "Moving to a new place within the same country", ["Moving to live in a different country", "Travelling overseas for a holiday", "Visiting family for the weekend"], "e.g. from Bendigo to Melbourne."],
      ["What is international migration?", "Moving to live in another country", ["Moving within your own city", "Visiting a friend", "Going to school"], "e.g. moving from Vietnam to Australia."],
      ["What does 'emigrate' mean?", "To leave your country to live elsewhere", ["To arrive in a new country to live", "To visit another country for a week", "To move to the next suburb over"], "Emigrate = exit; immigrate = in."],
      ["Who is a refugee?", "Someone forced to flee their country because of war, persecution or disaster", ["Someone who travels overseas for a few weeks to see famous places", "Someone who studies at a university in another country for a year", "Someone who moves to a different city for a bigger, cheaper house"], "Refugees don't choose to leave."],
      ["Which is a PULL factor for migrating to Australia?", "Job opportunities", ["War in the home country", "A natural disaster at home", "Few schools at home"], "Pull factors attract people to a destination."],
      ["Which is a PUSH factor?", "Conflict in your home country", ["Good universities overseas", "Family living overseas", "Higher wages overseas"], "Push factors drive people away."],
      ["Roughly what share of people in Australia were born overseas?", "More than a quarter", ["Less than 1%", "About 90%", "Nobody"], "Australia has one of the highest shares in the world."],
      ["Where do most migrants to Australia settle?", "The major cities", ["The central desert", "Antarctica", "Small islands"], "Jobs and communities are in cities."],
      ["What is a 'sea change'?", "Moving from a big city to a coastal town", ["Moving from the coast to the desert", "A change in ocean currents", "A new ferry route"], "A tree change is moving to the country."],
      ["How can migration change a suburb?", "New businesses, food, languages and festivals", ["Fewer shops and an emptier main street", "Only one language spoken in local schools", "No change at all to the local area"], "Migrant communities shape places."],
      ["Which is an example of a temporary migrant?", "An international university student", ["A citizen born in Australia", "A permanent resident of 30 years", "A tourist on a day trip"], "Students and working holiday makers are temporary."]
    ] });

  /* ===================== CIVICS AND CITIZENSHIP ===================== */
  add({ id: "h8c1", unit: "Civics and Citizenship", code: "Laws and citizens", icon: "📜", title: "Types of law in Australia",
    learn: ["Statute law made by parliaments", "Common law made by judges", "Delegated legislation", "Aboriginal and Torres Strait Islander customary law"],
    html: `<h3>Where do laws come from?</h3><table class="tbtable"><tr><th>Type</th><th>Made by</th><th>Example</th></tr>
      <tr><td><b>Statute law</b> (Acts)</td><td>Parliaments</td><td>Road rules, privacy laws</td></tr>
      <tr><td><b>Common law</b> (case law)</td><td>Judges, through court decisions</td><td>Rules about negligence and duty of care</td></tr>
      <tr><td><b>Delegated legislation</b></td><td>Bodies given power by parliament, like local councils</td><td>Council rules about parking or dogs on beaches</td></tr></table>
      <h3>Precedent</h3><p>In common law, judges follow earlier decisions on similar cases. This is called <b>precedent</b>. It keeps the law consistent: similar cases get similar outcomes.</p>
      ${eg("A famous case: in 1932 a woman in Scotland found a snail in her drink (<i>Donoghue v Stevenson</i>). The court decided manufacturers owe a duty of care to the people who use their products. Courts in Australia still follow that idea.")}
      <h3>Statute beats common law</h3><p>If parliament passes an Act that conflicts with a common law rule, the <b>statute wins</b>.</p>
      <h3>Customary law</h3><p><b>Aboriginal and Torres Strait Islander customary law</b> has been practised for tens of thousands of years. It's based on tradition and passed down through generations, and covers relationships, responsibilities to Country, and ceremony. Australian courts recognise it in some situations, such as native title.</p>
      <div class="tip">💡 Parliament makes statutes. Judges make common law. Councils make by-laws.</div>`,
    bank: [
      ["Who makes statute law?", "Parliaments", ["Judges", "Local sports clubs", "The police"], "Statutes are Acts passed by parliament."],
      ["Who makes common law?", "Judges, through their decisions in court", ["Parliaments, by passing new Acts", "Councils, by making local by-laws", "Police, by deciding who to arrest"], "It's also called case law or judge-made law."],
      ["What is precedent?", "Judges following earlier decisions in similar cases", ["Parliament passing a new law each year", "Police deciding which laws to enforce", "Judges ignoring earlier cases each time"], "It keeps decisions consistent."],
      ["What is delegated legislation?", "Rules made by bodies, like councils, that parliament has given power to", ["Laws made by judges when they decide important court cases", "Laws copied from other countries and used in Australia", "Laws written by citizens and passed by a public vote"], "e.g. local council by-laws."],
      ["A council rule bans dogs on a beach in summer. What type of law is this?", "Delegated legislation", ["Common law", "Customary law", "International law"], "Councils get law-making power from state parliament."],
      ["If a statute and a common law rule conflict, which wins?", "The statute", ["The common law", "Whichever is older", "Neither"], "Parliament's Acts override common law."],
      ["What did the 'snail in the bottle' case establish?", "Manufacturers owe a duty of care to users", ["Shops can't sell drinks in glass bottles", "Snails must be removed from all gardens", "Customers must check drinks before buying"], "Donoghue v Stevenson shaped negligence law."],
      ["What is Aboriginal and Torres Strait Islander customary law based on?", "Tradition passed down through generations", ["Acts passed by the federal parliament", "By-laws made by local councils", "Decisions made in the High Court"], "It has existed for tens of thousands of years."],
      ["Which is an example of statute law?", "The road rules passed by parliament", ["A judge's decision in a negligence case", "A family's house rules", "A school's canteen menu"], "Road rules are made in Acts and regulations."],
      ["Why is precedent useful?", "Similar cases get similar outcomes, making law fair and predictable", ["Judges can ignore earlier cases and decide however they like", "Trials take longer, so judges have more time to think", "It removes the need for parliament to make any new laws"], "Consistency is a key part of the rule of law."],
      ["Where can customary law be recognised by Australian courts?", "In areas such as native title", ["Only in speeding fines", "Never at all", "Only in other countries"], "Native title recognises traditional connections to land."]
    ] });

  add({ id: "h8c2", unit: "Civics and Citizenship", code: "Participation in democracy", icon: "🗳️", title: "Having your say in a democracy",
    learn: ["Voting in Australia", "Political parties and independents", "Pressure groups, petitions and protests", "The role of the media"],
    html: `<h3>Voting</h3><ul><li>Voting is <b>compulsory</b> for Australian citizens aged <b>18 and over</b>. You can enrol from 16 so you're ready at 18.</li><li>Elections are run by the <b>Australian Electoral Commission (AEC)</b>.</li><li>Voting is by <b>secret ballot</b>, so nobody can see how you voted.</li></ul>
      <h3>Parties and independents</h3><p>A <b>political party</b> is a group with shared ideas that tries to win seats in parliament. The party or coalition with a majority in the House of Representatives forms <b>government</b>. <b>Independents</b> are MPs who don't belong to a party.</p>
      <h3>Other ways to participate</h3>${grid([box("<b>Pressure groups</b><br>Organisations that try to influence decisions on an issue, e.g. environmental or industry groups"), box("<b>Petitions</b><br>A formal request signed by many people, presented to parliament"), box("<b>Contacting your MP</b><br>Email, letters or meetings"), box("<b>Peaceful protest</b><br>Rallies and marches"), box("<b>Volunteering</b><br>Helping in your community")], 150)}
      <p>You don't need to be 18 to participate: young people can sign petitions, join groups, speak up, and join a school council or youth parliament.</p>
      <h3>The media</h3><p>The media informs citizens about issues and holds governments to account. But reporting can be <b>biased</b>, so citizens should compare sources.</p>
      <div class="tip">💡 Democracy works best when citizens are informed and active, not just on election day.</div>`,
    bank: [
      ["At what age is voting compulsory for Australian citizens?", "18", ["16", "21", "14"], "You can enrol at 16, but voting starts at 18."],
      ["Who runs federal elections in Australia?", "The Australian Electoral Commission", ["The High Court of Australia", "The Prime Minister's office", "Each local council"], "The AEC is independent."],
      ["What is a secret ballot?", "A vote that nobody else can see", ["A vote that is shown on TV", "A vote counted by your teacher", "A vote you make out loud"], "It protects voters from pressure."],
      ["What is a political party?", "A group with shared ideas that tries to win seats in parliament", ["A group of judges who decide the most important court cases", "A group that counts the votes after an election is held", "A group of public servants who run government departments"], "Examples include the major parties and minor parties."],
      ["What is an independent MP?", "A member of parliament who doesn't belong to a party", ["A judge who sits on the High Court", "A public servant who runs elections", "A senator who leads the largest party"], "Independents vote on their own judgement."],
      ["Who forms government in Australia?", "The party or coalition with a majority in the House of Representatives", ["The party with the most members of any age across the country", "Whichever party wins the most seats in the Senate only", "The judges of the High Court, after each federal election"], "A majority of seats is needed to govern."],
      ["What is a pressure group?", "An organisation that tries to influence decisions on an issue", ["An organisation that runs and counts elections", "A political party that has formed government", "A court that decides disputes about laws"], "e.g. environment, health or industry groups."],
      ["What is a petition?", "A formal request signed by many people", ["A new law passed by parliament", "A secret vote at an election", "A decision made by a court"], "Petitions can be presented to parliament."],
      ["Which is a way a 13-year-old can participate in democracy?", "Signing a petition or joining a youth parliament", ["Voting in the next federal election", "Standing for election to the Senate", "Becoming a judge on the High Court"], "Many forms of participation have no age limit."],
      ["What is one important role of the media in a democracy?", "Informing citizens and holding governments to account", ["Counting votes after each election", "Writing and passing new laws", "Choosing who becomes Prime Minister"], "A free press is a key part of democracy."],
      ["Why should citizens compare news sources?", "Reporting can be biased", ["News is always identical everywhere", "It's required by law", "Only one source is ever correct"], "Comparing helps you get a balanced view."]
    ] });

  add({ id: "h8c3", unit: "Civics and Citizenship", code: "Citizenship, diversity and identity", icon: "🤝", title: "Identity and multicultural Australia",
    learn: ["What national identity is", "Australia as a multicultural society", "Shared values and rights", "Challenges and benefits of diversity"],
    html: `<h3>National identity</h3><p><b>National identity</b> is a sense of belonging to a nation, shaped by shared history, values, symbols and culture. Symbols include the flag, the national anthem and the Australian Aboriginal and Torres Strait Islander flags.</p>
      <h3>Multicultural Australia</h3><ul><li>Australia is home to the world's <b>oldest continuing cultures</b>, of Aboriginal and Torres Strait Islander peoples.</li><li>People from almost every country live here, and more than <b>300 languages</b> are spoken in Australian homes.</li><li><b>Multiculturalism</b> means people from many cultures can keep their heritage while sharing common values.</li></ul>
      <h3>Shared values</h3>${grid([box("Freedom of speech"), box("Freedom of religion"), box("Equality before the law"), box("Democracy"), box("A 'fair go' and mutual respect")], 130)}
      <h3>Identity is personal too</h3><p>People can have <b>multiple identities</b> at once: their family heritage, the language they speak at home, where they live, their religion, their sport team. Someone can be proudly Australian <i>and</i> proud of their family's culture.</p>
      <h3>Challenges and benefits</h3><table class="tbtable"><tr><th>Benefits</th><th>Challenges</th></tr><tr><td>Food, music, festivals and ideas from many cultures</td><td>Racism and discrimination still happen</td></tr><tr><td>Language skills and international connections</td><td>Newcomers can feel excluded or face barriers to jobs</td></tr></table>
      <p>Laws like the <b>Racial Discrimination Act 1975</b> make it illegal to treat people unfairly because of their race.</p>
      <div class="tip">💡 Social cohesion means people from different backgrounds getting along and feeling they belong.</div>`,
    bank: [
      ["What is national identity?", "A sense of belonging to a nation through shared history, values and symbols", ["The number printed on a person's passport when they travel overseas", "The name of the country's capital city and its largest cities", "The type of government a country has, such as a democracy"], "It's how people see themselves as part of a nation."],
      ["What does multiculturalism mean?", "People from many cultures keeping their heritage while sharing common values", ["Everyone giving up their heritage to follow one shared culture", "Only one language being allowed in schools and workplaces", "Each cultural group living separately with its own laws"], "It celebrates diversity within shared values."],
      ["Whose cultures are the world's oldest continuing cultures?", "Aboriginal and Torres Strait Islander peoples", ["The ancient Greeks and Romans", "The Vikings of Scandinavia", "The ancient Egyptians"], "They go back tens of thousands of years."],
      ["About how many languages are spoken in Australian homes?", "More than 300", ["About 3", "About 10", "Only 1"], "Australia is linguistically diverse."],
      ["Which is a shared Australian value?", "Equality before the law", ["Only some people can vote", "No freedom of religion", "Laws apply only to the rich"], "Everyone is treated equally by the law."],
      ["What does it mean to have multiple identities?", "Belonging to several groups at once, like a culture, a language and a sports team", ["Having passports from more than one country and nothing else", "Pretending to be a different person online or at school", "Changing your name and nationality every few years"], "Identity has many layers."],
      ["Which law makes it illegal to treat people unfairly because of their race?", "The Racial Discrimination Act 1975", ["The Constitution of 1901 only", "The road rules", "The Black Death Act"], "It's a key federal anti-discrimination law."],
      ["What is social cohesion?", "People from different backgrounds getting along and feeling they belong", ["Everyone living in the same suburb and going to one school", "A sports team made up of players from the same town", "A law court that settles arguments between neighbours"], "Cohesive communities are stronger."],
      ["Which is a challenge some migrants may face?", "Discrimination or barriers to getting jobs", ["Being forced to vote in two elections", "Being given too many job offers", "Having to speak only one language"], "Barriers can include racism and skills not being recognised."],
      ["Which is a benefit of cultural diversity?", "Food, festivals and ideas from many cultures", ["Everyone thinking and acting the same", "Fewer languages spoken in Australia", "Less trade with other countries"], "Diversity enriches communities."],
      ["Which is an Australian national symbol?", "The Aboriginal flag", ["The Eiffel Tower", "The Statue of Liberty", "The Great Wall"], "The Aboriginal and Torres Strait Islander flags are official national flags."]
    ] });

  /* ===================== ECONOMICS AND BUSINESS ===================== */
  add({ id: "h8e1", unit: "Economics and Business", code: "Markets and prices", icon: "📈", title: "Markets: supply, demand and prices",
    learn: ["What a market is", "The laws of demand and supply", "How prices are set", "Shortages and surpluses"],
    html: `<h3>Markets</h3><p>A <b>market</b> is anywhere buyers and sellers exchange goods and services: a farmers' market, a sneaker resale app, the stock market.</p>
      <h3>Demand and supply</h3>${grid([box("<b>Demand</b><br>How much buyers want to buy at each price.<br><b>Price up → buyers buy less.</b>"), box("<b>Supply</b><br>How much sellers want to sell at each price.<br><b>Price up → sellers sell more.</b>")], 200)}
      <h3>Finding the price</h3><p>The <b>equilibrium price</b> is where the amount buyers want equals the amount sellers offer.</p>
      <table class="tbtable"><tr><th>Situation</th><th>What happens</th><th>Price</th></tr><tr><td><b>Shortage</b>: demand > supply</td><td>Buyers compete for limited stock</td><td>Rises ⬆</td></tr><tr><td><b>Surplus</b>: supply > demand</td><td>Sellers have too much stock</td><td>Falls ⬇ (sales!)</td></tr></table>
      ${eg("A limited-edition pair of boots drops with only 500 pairs. Thousands want them, so resale prices shoot up. That's a shortage.")}
      <h3>What shifts demand?</h3><ul><li>Trends and advertising (a viral TikTok)</li><li>Income (more money to spend)</li><li>Price of related goods</li><li>Seasons (more ice cream in summer)</li></ul>
      <h3>What shifts supply?</h3><ul><li>Cost of materials and wages</li><li>Weather (a drought cuts crop supply)</li><li>New technology that makes production cheaper</li></ul>
      <div class="tip">💡 Remember: Demand Down when price goes up. Supply Soars when price goes up.</div>`,
    bank: [
      ["What is a market?", "Anywhere buyers and sellers exchange goods and services", ["Only a building where farmers sell fruit and vegetables", "A bank where people save and borrow money", "A government department that sets all prices"], "Markets can be physical or online."],
      ["According to the law of demand, what happens when price rises?", "Buyers want to buy less", ["Buyers want to buy more", "Nothing changes", "Sellers stop selling"], "Higher prices reduce the quantity demanded."],
      ["According to the law of supply, what happens when price rises?", "Sellers want to sell more", ["Sellers want to sell less", "Buyers buy more", "Nothing changes"], "Higher prices make selling more profitable."],
      ["What is the equilibrium price?", "The price where quantity demanded equals quantity supplied", ["The highest price that any buyer is willing to pay", "The price the government sets for every product", "The lowest price a seller has ever charged"], "It's where the market 'clears'."],
      ["What is a shortage?", "When demand is greater than supply", ["When supply is greater than demand", "When a shop closes", "When prices fall"], "Shortages push prices up."],
      ["What usually happens to price in a surplus?", "It falls", ["It rises", "It stays exactly the same", "It doubles"], "Sellers cut prices to clear extra stock."],
      ["Only 500 pairs of special boots are released but thousands want them. What happens to resale prices?", "They rise because of a shortage", ["They fall because of a surplus", "They stay the same", "The boots become free"], "High demand and low supply push prices up."],
      ["A drought destroys much of the mango crop. What happens?", "Supply falls and the price of mangoes rises", ["Supply rises and the price of mangoes falls", "Demand for mangoes disappears completely", "Nothing changes because farmers store mangoes"], "Less supply means higher prices."],
      ["Which would INCREASE demand for a product?", "It goes viral on social media", ["Its price goes up a lot", "People lose their jobs", "A scary news report about it"], "Trends boost demand."],
      ["Which would INCREASE supply?", "New technology that makes it cheaper to produce", ["A big rise in the cost of raw materials", "A fire that destroys the main factory", "A drought that ruins the growing season"], "Cheaper production lets sellers supply more."],
      ["Why are there big sales after Christmas?", "Shops have a surplus of stock to clear", ["There's a shortage of everything", "The government orders it", "Demand is at its highest"], "Lower prices help sell extra stock."]
    ] });

  add({ id: "h8e2", unit: "Economics and Business", code: "Businesses and competition", icon: "🏢", title: "Types of businesses and how they compete",
    learn: ["Sole traders, partnerships and companies", "Limited and unlimited liability", "Franchises", "How businesses compete and innovate"],
    html: `<h3>Types of business ownership</h3><table class="tbtable"><tr><th>Type</th><th>Owners</th><th>Liability</th><th>Example</th></tr>
      <tr><td><b>Sole trader</b></td><td>One person</td><td>Unlimited</td><td>A local hairdresser or a student selling candy</td></tr>
      <tr><td><b>Partnership</b></td><td>2 or more people</td><td>Usually unlimited</td><td>Two friends running a café</td></tr>
      <tr><td><b>Company</b> (Pty Ltd or Ltd)</td><td>Shareholders</td><td>Limited</td><td>Big supermarkets, airlines</td></tr></table>
      <h3>Liability</h3><p><b>Unlimited liability</b> means the owner is personally responsible for all the business's debts: they could lose their own house or savings. <b>Limited liability</b> means shareholders can only lose the money they invested.</p>
      <h3>Franchises</h3><p>A <b>franchise</b> lets someone run a business using another company's brand and system, in return for fees. Many fast-food outlets are franchises.</p>
      <h3>Competing for customers</h3>${grid([box("<b>Price</b><br>Being cheaper"), box("<b>Quality</b><br>Being better"), box("<b>Service</b><br>Being friendlier and faster"), box("<b>Brand</b><br>A strong image and loyalty"), box("<b>Innovation</b><br>New products or ideas")], 130)}
      <p>Competition is good for consumers: it pushes businesses to lower prices, improve quality and create new things.</p>
      <h3>Innovation</h3><p><b>Innovation</b> means creating new or improved products, services or ways of working. Businesses that don't innovate can be overtaken. Think of how streaming replaced DVD rental shops.</p>
      <div class="tip">💡 Entrepreneurs often start as sole traders, then form a company as the business grows to protect themselves with limited liability.</div>`,
    bank: [
      ["What is a sole trader?", "A business owned by one person", ["A business owned by shareholders", "A business owned by the government", "A business with two owners"], "Sole traders keep all profits but carry all the risk."],
      ["What is a partnership?", "A business owned by two or more people", ["A business owned by one person", "A government department", "A charity run by volunteers"], "Partners share decisions, profits and debts."],
      ["Who owns a company?", "Its shareholders", ["Only the customers", "The government always", "The workers' union"], "Shareholders own shares in the company."],
      ["What does unlimited liability mean?", "The owner is personally responsible for all business debts", ["The owner can never lose any of their own money", "The business is not allowed to borrow any money", "The government pays the business's debts if it fails"], "Their personal assets could be at risk."],
      ["What does limited liability mean?", "Owners can only lose the money they invested", ["Owners must pay all debts personally", "The business can't borrow money", "The business can only have one customer"], "It protects shareholders' personal assets."],
      ["What is a franchise?", "Running a business using another company's brand and system for a fee", ["A business owned and run by the government for the public", "A tax that businesses pay to use a well-known brand name", "A business that sells only its own products with no brand"], "Many fast-food outlets work this way."],
      ["Which business type is most likely to have limited liability?", "A company (Pty Ltd)", ["A sole trader", "A partnership", "A lemonade stand"], "Companies are separate legal entities."],
      ["How does competition benefit consumers?", "It pushes businesses to lower prices and improve quality", ["It makes all businesses raise their prices together", "It reduces the number of products people can choose", "It stops businesses wanting to create new products"], "Businesses compete for customers."],
      ["What is innovation?", "Creating new or improved products, services or methods", ["Copying a competitor's product exactly", "Closing stores that aren't making profit", "Raising prices to earn more from customers"], "Innovation helps businesses stay ahead."],
      ["How did streaming services affect DVD rental shops?", "They replaced them by offering something more convenient", ["They made DVD rental shops more popular than ever", "They had no effect on DVD rental shops at all", "They bought every DVD shop and kept them open"], "Businesses that don't adapt can be overtaken."],
      ["A student runs a candy stall alone at school. What business type is this?", "A sole trader", ["A company", "A franchise", "A partnership"], "One owner = sole trader."]
    ] });

  add({ id: "h8e3", unit: "Economics and Business", code: "Work and the workforce", icon: "💼", title: "Work and the changing workforce",
    learn: ["Why people work", "Types of employment", "How technology and AI are changing work", "Skills for the future"],
    html: `<h3>Why do people work?</h3><p>To earn <b>income</b>, but also for satisfaction, independence, social connection and to use their skills.</p>
      <h3>Types of employment</h3><table class="tbtable"><tr><th>Type</th><th>What it means</th></tr><tr><td><b>Full-time</b></td><td>About 38 hours a week, with paid leave</td></tr><tr><td><b>Part-time</b></td><td>Regular hours, fewer than full-time, with paid leave</td></tr><tr><td><b>Casual</b></td><td>Irregular hours, no paid leave, but a higher hourly rate</td></tr><tr><td><b>Self-employed / contractor</b></td><td>Working for yourself</td></tr><tr><td><b>Gig work</b></td><td>Short jobs through apps, like food delivery or ride-sharing</td></tr></table>
      <h3>The changing workforce</h3>${grid([box("<b>Automation</b><br>Machines doing repetitive tasks"), box("<b>Artificial intelligence</b><br>Software that can write, analyse and spot patterns"), box("<b>Remote work</b><br>Working from home or anywhere online"), box("<b>New jobs</b><br>App developers, data analysts, content creators")], 150)}
      <p>Some jobs disappear or change, while brand-new ones appear. Many workers will have several different careers.</p>
      <h3>Rights at work</h3><p>Workers in Australia have rights, including a <b>minimum wage</b>, safe workplaces and protection from unfair treatment. The <b>Fair Work Ombudsman</b> helps with workplace rights.</p>
      <h3>Skills for the future</h3><ul><li><b>Digital skills</b> and coding</li><li><b>Communication</b> and teamwork</li><li><b>Creativity</b> and problem solving</li><li><b>Adaptability</b>: being able to learn new things</li></ul>
      <div class="tip">💡 Skills that are hard for machines to copy, like creativity, leadership and empathy, are becoming more valuable.</div>`,
    bank: [
      ["Which is a reason people work, apart from money?", "Satisfaction and social connection", ["To avoid paying taxes", "Because it's always required at 13", "To stop learning"], "Work can give purpose and connection."],
      ["What is casual employment?", "Irregular hours, no paid leave, but a higher hourly rate", ["Guaranteed 38 hours a week with four weeks' paid leave", "Working for yourself and finding your own clients", "Unpaid work helping a charity or community group"], "Casual loading makes up for no leave."],
      ["About how many hours a week is full-time work in Australia?", "About 38", ["About 10", "About 70", "About 5"], "The standard full-time week is around 38 hours."],
      ["What is gig work?", "Short jobs found through apps, like food delivery", ["A long-term job in a government department", "A permanent teaching job at a local school", "A full-time job with the same employer for years"], "Gig workers are often contractors."],
      ["What is automation?", "Machines doing tasks that people used to do", ["Workers stopping work to protest their pay", "Workers taking paid holidays each year", "Businesses borrowing money from a bank"], "Examples include self-checkouts and robot arms."],
      ["How is artificial intelligence changing work?", "It can do some tasks like writing and analysis, changing many jobs", ["It has no effect on any jobs, because it can't do real work", "It only affects farming jobs, like harvesting crops", "It means workers no longer need to learn any skills"], "AI is reshaping many roles."],
      ["Which organisation helps workers with their workplace rights?", "The Fair Work Ombudsman", ["The Australian Electoral Commission", "The High Court only", "The Reserve Bank"], "It provides information and investigates complaints."],
      ["Which is a workplace right in Australia?", "Being paid at least the minimum wage", ["Working without breaks forever", "Being paid in snacks", "Having no safety rules"], "Minimum wages are set by law."],
      ["Which skill is hardest for machines to replace?", "Creativity and empathy", ["Repeating the same task", "Copying data", "Sorting items by size"], "Human skills are becoming more valuable."],
      ["Why is adaptability important for future workers?", "Jobs and technology keep changing, so workers need to learn new skills", ["Jobs never change, so workers can learn everything at once", "It means staying in exactly the same job for your whole life", "It's only important for machines and robots, not people"], "Many people will have several careers."],
      ["Which is an example of a newer type of job?", "Data analyst", ["Town crier", "Lamplighter", "Telegraph operator"], "Technology creates new careers."]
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
  window.TB_HUM8 = { key: "hum8", year: 8, title: "Year 8 Humanities", short: "Humanities", icon: "🌏", curriculum: "Victorian Curriculum F–10 Version 2.0 · Humanities Levels 7 and 8 (Year 8 topics)", chapters, units };
})();
