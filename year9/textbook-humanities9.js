/* Cltch Textbook: Year 9 Humanities
   Written for Cltch. Chapters cover the Year 9 topics of the Victorian Curriculum F–10 Version 2.0, Humanities Levels 9 and 10
   (the making of the modern world 1750–1918, biomes and food security, geographies of interconnection, Year 9 civics and economics).
   Lessons and questions are original. */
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
  add({ id: "h9h1", unit: "History", code: "Industrial Revolution · VC2HH10K01", icon: "🏭", title: "Causes of the Industrial Revolution",
    learn: ["What the Industrial Revolution was", "Why it began in Britain", "Key inventions: steam power, textiles, railways", "The factory system"],
    html: `<h3>A huge change</h3><p>The <b>Industrial Revolution</b> was the shift from making things by hand at home to making them with <b>machines</b> in <b>factories</b>. It began in <b>Britain</b> in the mid-1700s and spread around the world.</p>
      <h3>Why Britain?</h3>${grid([box("<b>Agricultural revolution</b><br>New farming methods grew more food with fewer workers"), box("<b>Coal and iron</b><br>Plenty of both for fuel and machines"), box("<b>Money to invest</b><br>A wealthy middle class and banks"), box("<b>Empire and trade</b><br>Raw materials (like cotton) in, markets for goods out"), box("<b>Cheap labour</b><br>Workers moving from farms to towns")], 150)}
      ${timeline([["c. 1764", "Spinning jenny speeds up making thread"], ["1769", "James Watt patents his improved steam engine"], ["1820s–30s", "Railways spread; Stephenson's Rocket (1829)"], ["1830", "Liverpool–Manchester Railway opens"]])}
      <h3>The factory system</h3><p>Machines powered by water and later <b>steam</b> were too big and expensive for homes, so owners built factories and paid workers wages. Work followed the clock, not the seasons.</p>
      <div class="tip">💡 Causes link together: more food → bigger population → more workers and more customers → more factories.</div>`,
    bank: [
      ["What was the Industrial Revolution?", "A shift from making goods by hand to making them with machines in factories", ["A long war between Britain and France over control of trade routes", "A movement to stop people from moving from farms into the cities", "A plan to return to making all goods by hand in small villages"], "It changed how goods were made, where people lived and how they worked."],
      ["Where did the Industrial Revolution begin?", "Britain", ["China", "Australia", "Brazil"], "It began in Britain in the mid-1700s."],
      ["How did the agricultural revolution help cause the Industrial Revolution?", "More food with fewer farm workers freed people to work in factories", ["It made farming much harder, so food became scarce and expensive", "It stopped people from moving off farms and into the towns", "It replaced most factories with large farms run by landowners"], "Food surpluses supported a growing population and workforce."],
      ["Why were coal and iron important?", "Coal fuelled steam engines and iron built the machines", ["They were mainly used to decorate grand new buildings", "They were sold overseas to buy more farmland in Britain", "They replaced the need for any workers in the factories"], "Britain had plenty of both."],
      ["Who patented an improved steam engine in 1769?", "James Watt", ["Charles Darwin", "Isaac Newton", "Captain Cook"], "Watt's engine was far more efficient."],
      ["Why did the factory system develop?", "New machines were too big and expensive to use at home", ["Workers asked to work fewer hours in a central place", "Governments made working from home against the law", "Factories were cheaper to build than workers' houses"], "Owners built factories to house machines and workers."],
      ["How did Britain's empire help industrialisation?", "It supplied raw materials and markets for goods", ["It stopped Britain trading with other countries", "It sent all of Britain's workers overseas", "It meant Britain didn't need any machines"], "e.g. cotton came in; finished cloth was sold abroad."],
      ["What did the spinning jenny do?", "Sped up the making of thread", ["Pumped water out of coal mines", "Pulled the first passenger trains", "Printed newspapers more quickly"], "It let one worker spin many threads at once."],
      ["Which invention transformed transport in the 1820s and 1830s?", "The steam railway", ["The aeroplane", "The petrol car", "The bicycle"], "Railways moved goods and people quickly."],
      ["How did work change in factories?", "Work followed the clock, with set hours and wages", ["Work followed the seasons, just like on farms", "Workers chose their own hours and breaks freely", "Workers were paid in food instead of wages"], "Factory life was strictly timed."],
      ["Which is a cause of the Industrial Revolution?", "A wealthy middle class with money to invest", ["The invention of the internet", "The end of all trade with other countries", "A sudden drop in population"], "Investors funded factories and machines."]
    ] });

  add({ id: "h9h2", unit: "History", code: "Industrial Revolution · VC2HH10K01 · VC2HH10K02", icon: "👷", title: "Life and work in industrial Britain",
    learn: ["Working conditions in factories and mines", "Child labour", "Crowded industrial cities", "Reforms, unions and protests"],
    html: `<h3>Tough conditions</h3><ul><li>Shifts of 12–16 hours, six days a week</li><li>Dangerous machines with no safety guards</li><li>Strict fines and punishments</li><li>Low pay, especially for women and children</li></ul>
      <h3>Child labour</h3><p>Children worked in mills and mines because they were cheap and small enough to crawl under machines or through tunnels. Many were injured or became ill.</p>
      <h3>Cities</h3><p>Towns like Manchester grew rapidly. Workers lived in crowded, poorly built housing with dirty water and no proper sewers, so diseases like <b>cholera</b> spread quickly.</p>
      <h3>Responses</h3><table class="tbtable"><tr><th>Response</th><th>What happened</th></tr><tr><td><b>Luddites</b> (1811–1816)</td><td>workers smashed machines they blamed for taking their jobs</td></tr><tr><td><b>Factory Act 1833</b></td><td>banned children under 9 from working in textile mills and limited hours for older children</td></tr><tr><td><b>Trade unions</b></td><td>workers joined together to demand better pay and conditions</td></tr><tr><td><b>Public health reforms</b></td><td>clean water and sewers improved city life</td></tr></table>
      <div class="tip">💡 Not everyone experienced industrialisation the same way: factory owners grew rich while many workers struggled.</div>`,
    bank: [
      ["What were working hours often like in early factories?", "12 to 16 hours a day, six days a week", ["4 hours a day, three days a week", "8 hours a day with weekends off", "Workers chose any hours they wanted"], "Long shifts were normal."],
      ["Why did factory owners employ children?", "They were cheap and small enough for tight spaces", ["Children demanded the highest wages", "The law required every factory to hire children", "Children were stronger than adult workers"], "Children could crawl under machines and through mine tunnels."],
      ["Why did diseases like cholera spread in industrial cities?", "Crowded housing had dirty water and no proper sewers", ["Cities had too many hospitals and not enough patients", "People ate too much fresh fruit from the countryside", "Factories cleaned the water but spread germs in the air"], "Poor sanitation spread disease."],
      ["Who were the Luddites?", "Workers who smashed machines they blamed for taking their jobs", ["Factory owners who invented and sold new spinning machines", "Doctors who worked to clean up the cities' water supply", "Engineers who designed and built the first steam railways"], "They protested between 1811 and 1816."],
      ["What did the Factory Act of 1833 do?", "Banned young children from textile mills and limited older children's hours", ["Required every child over five to work in a textile mill for wages", "Closed every factory in Britain until conditions had improved", "Gave all factory workers a four-day week and paid holidays"], "It was an early step in protecting child workers."],
      ["What is a trade union?", "A group of workers who join together to demand better pay and conditions", ["A company that owns and runs several factories in the same town", "A trade route used to ship cotton between Britain and India", "A law that bans workers from protesting about their pay"], "Unions gave workers collective power."],
      ["Which group generally benefited most from early industrialisation?", "Factory owners and investors", ["Child workers in the mills", "Families in crowded slums", "Farm workers who lost their jobs"], "Owners made large profits."],
      ["What improved public health in industrial cities?", "Clean water supplies and proper sewers", ["Building more crowded housing estates", "Closing hospitals to save the city money", "Moving factories closer to the houses"], "Reforms reduced disease."],
      ["Which was a common danger in early factories?", "Machines with no safety guards", ["Too many safety inspectors", "Air conditioning that was too cold", "Very short working hours"], "Many workers were injured."],
      ["Why did industrial towns like Manchester grow so quickly?", "People moved from farms to find factory work", ["People moved away from towns to farms", "Factories were built only in the countryside", "The government banned living on farms"], "This is called urbanisation."],
      ["Why is it important to consider different perspectives on industrialisation?", "Owners, workers and children experienced it very differently", ["Everyone experienced it in exactly the same way", "Only the factory owners' views matter to historians", "Workers left no evidence, so their views can't be known"], "Perspective shapes how events are remembered."]
    ] });

  add({ id: "h9h3", unit: "History", code: "Movement of people · VC2HH10K01", icon: "⛵", title: "Convicts, settlers and the gold rushes",
    learn: ["Why convicts were transported to Australia", "Free settlers and assisted migration", "The Victorian gold rushes", "The Eureka Stockade"],
    html: `<h3>Convicts</h3><p>Britain's prisons were overcrowded, partly because of crime in fast-growing industrial cities. From <b>1788</b>, when the <b>First Fleet</b> arrived at Sydney Cove, Britain transported convicts to Australia. About <b>160 000</b> convicts were sent before transportation ended in <b>1868</b>.</p>
      <h3>Free settlers</h3><p>People also chose to come for land, work and a fresh start. Some had their fares paid through <b>assisted migration</b> schemes.</p>
      <h3>Gold!</h3><p>Gold was found in Victoria in <b>1851</b>, at places like <b>Ballarat</b> and <b>Bendigo</b>. Hundreds of thousands of people rushed in from Britain, Europe, America and <b>China</b>. Melbourne quickly became one of the richest cities in the world.</p>
      <h3>The Eureka Stockade (1854)</h3><p>Miners at Ballarat were angry about expensive <b>mining licences</b>, harsh police and having no vote. On <b>3 December 1854</b>, soldiers attacked their stockade and about 30 people died. Afterwards, licences were replaced and miners gained the right to vote. Many see Eureka as an important moment for democracy in Australia.</p>
      <h3>Chinese miners</h3><p>Chinese miners faced racism, special taxes and violence. These attitudes later fed into the <b>Immigration Restriction Act 1901</b> (part of the 'White Australia' policy).</p>
      <div class="tip">💡 Push factors (overcrowding, poverty) and pull factors (land, gold) explain these movements of people.</div>`,
    bank: [
      ["When did the First Fleet arrive at Sydney Cove?", "1788", ["1851", "1901", "1770"], "It arrived in January 1788."],
      ["Why did Britain transport convicts to Australia?", "British prisons were overcrowded", ["Australia had too many workers", "Convicts asked to go there", "Britain had no prisons at all"], "Transportation eased pressure on British jails."],
      ["When did convict transportation to Australia end?", "1868", ["1788", "1901", "1945"], "The last convict ship arrived in Western Australia in 1868."],
      ["When was gold discovered in Victoria?", "1851", ["1788", "1914", "1868"], "The gold rush began in 1851."],
      ["Which places were famous for gold in Victoria?", "Ballarat and Bendigo", ["Darwin and Alice Springs", "Hobart and Launceston", "Perth and Broome"], "These towns boomed during the gold rush."],
      ["What were miners at the Eureka Stockade protesting about?", "Expensive mining licences, harsh policing and no vote", ["The end of convict transportation to Victoria", "The arrival of the First Fleet at Sydney Cove", "Chinese miners being given special voting rights"], "Miners wanted fairer treatment and a say in government."],
      ["When did the Eureka Stockade take place?", "1854", ["1788", "1915", "1901"], "Soldiers attacked the stockade on 3 December 1854."],
      ["What changed after the Eureka Stockade?", "Licences were replaced and miners gained the vote", ["Gold mining was banned across the whole colony", "Convict transportation to Victoria started again", "The miners were all sent back to Britain by ship"], "Many see it as a step towards democracy."],
      ["What did many Chinese miners face on the goldfields?", "Racism, special taxes and violence", ["Free land and extra gold", "Special voting rights", "Protection from all police"], "Discrimination was widespread."],
      ["What is assisted migration?", "A scheme where some migrants had their fares paid", ["A law that banned all migration to the colonies", "A ship that carried only convicts from Britain", "A tax that migrants paid on any gold they found"], "It attracted free settlers to the colonies."],
      ["Which was a PULL factor bringing people to Victoria in the 1850s?", "The chance to find gold", ["Overcrowded British prisons", "Poverty in British cities", "Crop failures in Ireland"], "Pull factors attract people to a place."]
    ] });

  add({ id: "h9h4", unit: "History", code: "Colonial Australia · VC2HH10K07", icon: "🪃", title: "Colonisation and First Nations peoples",
    learn: ["Aboriginal and Torres Strait Islander connection to Country", "Dispossession and the Frontier Wars", "Disease, missions and protection policies", "Resistance and survival"],
    html: `<h3>Before 1788</h3><p>Aboriginal and Torres Strait Islander peoples had lived on and cared for Country for at least <b>65 000 years</b>, with hundreds of distinct nations, languages, laws and economies.</p>
      <h3>Dispossession</h3><p>British colonists took land for farming and grazing without treaties or consent. The idea of <b>terra nullius</b> ('land belonging to no one') was used to justify this. In 1992 the High Court's <b>Mabo decision</b> rejected terra nullius.</p>
      <h3>The Frontier Wars</h3><p>As settlement spread, there was violent conflict across the continent, often called the <b>Frontier Wars</b>. Many Aboriginal people were killed in massacres. Leaders such as <b>Pemulwuy</b> and <b>Jandamarra</b> led resistance.</p>
      <h3>Disease and policies</h3><ul><li>Introduced diseases like <b>smallpox</b> killed many people, with a major outbreak around Sydney in 1789</li><li>From the 1800s, governments moved many people onto <b>missions and reserves</b>, controlling where they could live and work</li><li>Later policies removed many children from their families (the Stolen Generations)</li></ul>
      <h3>Survival</h3><p>Despite enormous loss, First Nations cultures, languages and connections to Country have survived and continue today.</p>
      <div class="tip">💡 Historians use oral histories and records from both sides to understand these events. Perspective matters.</div>`,
    bank: [
      ["For at least how long have Aboriginal and Torres Strait Islander peoples lived in Australia?", "65 000 years", ["650 years", "6500 years", "265 years"], "They are among the world's oldest continuing cultures."],
      ["What does 'terra nullius' mean?", "Land belonging to no one", ["Land belonging to the king", "Land covered by water", "Land used only for farming"], "It was used to justify taking land without treaties."],
      ["Which 1992 High Court decision rejected terra nullius?", "The Mabo decision", ["The Eureka decision", "The Federation decision", "The Gallipoli decision"], "It recognised native title."],
      ["What are the Frontier Wars?", "Violent conflicts between colonists and Aboriginal peoples as settlement spread", ["Wars fought by Australian soldiers in Europe between 1914 and 1918", "Battles between gold miners and British soldiers at the Eureka Stockade", "Disputes between different British colonies over their borders"], "They happened across the continent."],
      ["Who was Pemulwuy?", "A Bidjigal leader who resisted British colonists near Sydney", ["The British naval captain who led the First Fleet", "A gold miner who led the protest at the Eureka Stockade", "A governor of New South Wales appointed by Britain"], "He led resistance in the 1790s and early 1800s."],
      ["Which introduced disease killed many Aboriginal people around Sydney in 1789?", "Smallpox", ["Cholera", "Malaria", "Polio"], "Aboriginal people had no immunity to it."],
      ["What were missions and reserves?", "Places where governments moved and controlled Aboriginal people", ["Gold mining towns that grew quickly in central Victoria", "Prisons in Tasmania built for British convicts", "Trading posts set up for Chinese miners on the goldfields"], "They restricted where people could live and work."],
      ["Who are the Stolen Generations?", "Aboriginal and Torres Strait Islander children removed from their families", ["Convicts who were transported from Britain to Australia as children", "Young Australian soldiers who fought at Gallipoli in 1915", "Children of gold miners who moved to Victoria in the 1850s"], "Government policies removed many children."],
      ["Why are oral histories important for understanding colonisation?", "They record First Nations perspectives that written records often left out", ["They are always less accurate than written diaries and letters", "They only describe events that happened after the year 2000", "They were written down by British officials at the time"], "Multiple perspectives give a fuller picture."],
      ["Which word describes British colonists taking land without consent?", "Dispossession", ["Federation", "Immigration", "Industrialisation"], "Dispossession means having land taken away."],
      ["What is true about First Nations cultures today?", "They have survived and continue, despite enormous loss", ["They disappeared completely soon after 1788", "They now exist only in museums and books", "They were never affected by colonisation at all"], "Cultures, languages and connections to Country continue."]
    ] });

  add({ id: "h9h5", unit: "History", code: "Making of the modern world · VC2HH10K01", icon: "🗾", title: "Empires, nationalism and Asia",
    learn: ["Imperialism: building empires", "Nationalism", "China and the Opium Wars", "Japan's Meiji Restoration"],
    html: `<h3>Imperialism</h3><p><b>Imperialism</b> is when a powerful country takes control of other lands to build an empire. By 1900 European powers controlled most of Africa and large parts of Asia. Industrial countries wanted <b>raw materials</b>, <b>markets</b> and <b>prestige</b>.</p>
      <h3>Nationalism</h3><p><b>Nationalism</b> is strong pride in and loyalty to your nation. It could unite people (Italy and Germany became unified countries in the 1860s–70s) but also fuel rivalry between nations.</p>
      <h3>China and the Opium Wars</h3><p>Britain sold opium from India into China. When China tried to stop it, Britain fought the <b>First Opium War (1839–1842)</b>. In the Treaty of Nanjing, China had to open ports to trade and give <b>Hong Kong Island</b> to Britain.</p>
      <h3>Japan's Meiji Restoration</h3><p>After US warships forced Japan to open to trade in the 1850s, Japan's leaders chose to modernise fast. From <b>1868</b>, in the <b>Meiji Restoration</b>, Japan built railways, factories, a modern army and schools. By 1905 it had defeated Russia in a war.</p>
      ${grid([box("<b>China</b><br>Forced open by Western powers; weakened"), box("<b>Japan</b><br>Modernised rapidly; became an imperial power itself")], 200)}
      <div class="tip">💡 Industrialisation and imperialism were linked: factories needed resources and customers from around the world.</div>`,
    bank: [
      ["What is imperialism?", "A powerful country taking control of other lands to build an empire", ["A country choosing to stay out of all foreign affairs and wars", "A group of factory workers forming a union to demand better pay", "A country holding free elections to choose its own leaders"], "Empires were built for resources, markets and prestige."],
      ["What is nationalism?", "Strong pride in and loyalty to your nation", ["Wanting your country to join an empire", "Moving from the country to the city", "Trading only with nearby countries"], "It could unite or divide."],
      ["Why did industrial countries want colonies?", "For raw materials, markets and prestige", ["To give their factories to other countries", "To stop trading with the rest of the world", "Because they had too much spare land at home"], "Factories needed resources and customers."],
      ["What caused the First Opium War?", "China tried to stop Britain selling opium into China", ["Japan invaded China's northern coast and its ports", "China banned all trade with Japan and Russia", "Britain refused to buy any more Chinese tea"], "Britain fought to keep the opium trade going."],
      ["What did China give to Britain in the Treaty of Nanjing (1842)?", "Hong Kong Island", ["Shanghai and Beijing", "Taiwan", "Macau"], "China also had to open ports to trade."],
      ["What was the Meiji Restoration?", "Japan's rapid modernisation from 1868", ["China's defeat in the Opium Wars", "The unification of Italy", "Britain's takeover of India"], "Japan built railways, factories and a modern army."],
      ["How did Japan respond to Western pressure differently from China?", "It modernised quickly and became an imperial power itself", ["It refused all change and was colonised by Britain", "It joined the British Empire as a new colony", "It closed itself off from the world forever"], "Japan defeated Russia in 1905."],
      ["Which two countries became unified nations in the 1860s–70s?", "Italy and Germany", ["China and Japan", "India and Australia", "Spain and Portugal"], "Nationalism helped unite them."],
      ["How were industrialisation and imperialism linked?", "Factories needed resources and markets from around the world", ["Factories made empires unnecessary for industrial countries", "Empires banned new factories from being built at home", "There was no real connection between the two at all"], "Colonies supplied raw materials and bought goods."],
      ["Which country did Japan defeat in a war in 1905?", "Russia", ["Britain", "China", "France"], "It shocked European powers."],
      ["By 1900, which continent was almost entirely controlled by European powers?", "Africa", ["Antarctica", "North America", "Australia"], "This was called the 'Scramble for Africa'."]
    ] });

  add({ id: "h9h6", unit: "History", code: "World War I · VC2HH10K04", icon: "🎖️", title: "World War I: causes and battles",
    learn: ["The long-term causes of WWI (MAIN)", "The spark: Sarajevo, 1914", "Australia and Gallipoli", "The Western Front"],
    html: `<h3>Long-term causes: MAIN</h3><table class="tbtable"><tr><th>M</th><td><b>Militarism</b>: building huge armies and navies</td></tr><tr><th>A</th><td><b>Alliances</b>: countries promised to defend each other</td></tr><tr><th>I</th><td><b>Imperialism</b>: competition for colonies</td></tr><tr><th>N</th><td><b>Nationalism</b>: intense national pride and rivalry</td></tr></table>
      <h3>The spark</h3><p>On <b>28 June 1914</b>, Archduke <b>Franz Ferdinand</b> of Austria-Hungary was assassinated in Sarajevo. Austria-Hungary declared war on Serbia, and the alliances pulled in Germany, Russia, France and Britain within weeks.</p>
      ${grid([box("<b>Allies</b><br>Britain, France, Russia (later Italy, USA). Australia joined as part of the British Empire."), box("<b>Central Powers</b><br>Germany, Austria-Hungary, the Ottoman Empire")], 200)}
      <h3>Gallipoli</h3><p>On <b>25 April 1915</b>, Australian and New Zealand troops (the <b>ANZACs</b>) landed at Gallipoli in the Ottoman Empire. The campaign failed, and troops were evacuated in December 1915.</p>
      <h3>The Western Front</h3><p>In France and Belgium, armies dug <b>trenches</b>. Machine guns, artillery and gas made attacks deadly. Australians fought at Fromelles, Pozières and Villers-Bretonneux. The war ended with an <b>armistice</b> on <b>11 November 1918</b>.</p>
      <div class="tip">💡 Remember MAIN for the causes, and Sarajevo as the spark that lit them.</div>`,
    bank: [
      ["What does the 'A' in MAIN stand for?", "Alliances", ["Armies", "Assassination", "Agriculture"], "Militarism, Alliances, Imperialism, Nationalism."],
      ["Whose assassination sparked World War I?", "Archduke Franz Ferdinand", ["Queen Victoria", "Napoleon Bonaparte", "Captain Cook"], "He was killed in Sarajevo on 28 June 1914."],
      ["Why did the war spread so quickly after the assassination?", "Alliances pulled one country after another into the war", ["Every country wanted to defend Serbia", "The assassination happened in every capital city", "There were no alliances in 1914"], "Promises to defend allies widened the conflict."],
      ["Why did Australia join World War I?", "As part of the British Empire, it supported Britain", ["Australia was invaded by Germany", "Australia wanted to conquer Europe", "Australia was allied with the Central Powers"], "Most Australians saw themselves as British subjects."],
      ["When did the ANZACs land at Gallipoli?", "25 April 1915", ["11 November 1918", "28 June 1914", "1 January 1901"], "This date is now marked as Anzac Day."],
      ["What was the outcome of the Gallipoli campaign?", "It failed, and troops were evacuated in December 1915", ["The ANZACs captured the Ottoman capital of Constantinople", "It ended the whole war in the Allies' favour in 1915", "The Central Powers surrendered after the first landing"], "Despite failing, it became central to Australian identity."],
      ["Which side was the Ottoman Empire on in WWI?", "The Central Powers", ["The Allies", "It stayed neutral", "It joined only in 1918"], "It fought alongside Germany and Austria-Hungary."],
      ["What made attacks on the Western Front so deadly?", "Machine guns, artillery and gas against soldiers in the open", ["Soldiers fought mainly with swords and spears", "There was very little fighting on the Western Front", "Most battles took place at sea, not on land"], "Trench warfare led to huge casualties."],
      ["When did World War I end?", "11 November 1918", ["25 April 1915", "28 June 1914", "8 May 1945"], "The armistice was signed at 11 am."],
      ["Which was a battle where Australians fought on the Western Front?", "Villers-Bretonneux", ["Eureka Stockade", "Gallipoli", "Waterloo"], "Australians helped recapture it in April 1918."],
      ["What does 'militarism' mean?", "Building up powerful armed forces and valuing military strength", ["Refusing to take part in any war, whatever the reason", "Trading weapons with other countries in return for food", "Signing peace treaties with every neighbouring country"], "Europe's arms race raised tensions."]
    ] });

  add({ id: "h9h7", unit: "History", code: "World War I · VC2HH10K04", icon: "🏠", title: "The home front and the legacy of WWI",
    learn: ["Life in Australia during the war", "The conscription debates", "Women's changing roles", "The Anzac legend and remembrance"],
    html: `<h3>A nation at war</h3><p>Australia had about 5 million people. More than <b>400 000</b> enlisted, and more than <b>60 000</b> died. Almost every town lost someone.</p>
      <h3>Conscription</h3><p><b>Conscription</b> means forcing people to join the army. Prime Minister Billy Hughes held two votes (<b>plebiscites</b>), in <b>1916</b> and <b>1917</b>. Both were narrowly <b>rejected</b>, so Australia's forces stayed all-volunteer. The debates bitterly divided the country.</p>
      <h3>Women at war</h3><ul><li>Worked as nurses overseas</li><li>Raised money and knitted socks and supplies for soldiers</li><li>Took on some jobs left by men</li></ul>
      <h3>Propaganda and control</h3><p>The government used posters to encourage enlistment, censored newspapers, and interned (locked up) many people of German background.</p>
      <h3>The Anzac legend</h3><p>The <b>Anzac legend</b> celebrates qualities like courage, mateship and endurance. <b>Anzac Day (25 April)</b> is a day of remembrance. Historians debate how the legend has been used and whose stories it includes, such as Aboriginal and Torres Strait Islander soldiers who served but were often not treated equally at home.</p>
      <div class="tip">💡 A legend isn't the same as a lie, but it can simplify the past. Ask: whose experiences does it leave out?</div>`,
    bank: [
      ["About how many Australians died in World War I?", "More than 60 000", ["About 600", "About 6000", "More than 6 million"], "A huge loss for a population of about 5 million."],
      ["What is conscription?", "Forcing people to join the armed forces", ["Volunteering to join the army or navy", "Sending letters and parcels to soldiers", "Building factories to make weapons"], "It was hotly debated in Australia."],
      ["What happened in the 1916 and 1917 conscription votes?", "Both were rejected, so forces stayed volunteer", ["Both passed, so men were forced to fight", "Only women were allowed to vote", "The votes were cancelled"], "They narrowly failed."],
      ["Which prime minister pushed for conscription during WWI?", "Billy Hughes", ["Edmund Barton", "Robert Menzies", "John Curtin"], "He held both plebiscites."],
      ["Which was a role many women took on during WWI?", "Nursing soldiers overseas", ["Leading the army at Gallipoli", "Voting in the 1914 German election", "Captaining navy warships"], "Thousands of Australian nurses served."],
      ["What is propaganda?", "Information designed to persuade people to support a cause", ["A secret code used by soldiers to send messages", "A type of weapon used in the trenches in France", "A peace treaty signed by both sides in 1918"], "Recruitment posters are an example."],
      ["What happened to many people of German background in Australia during WWI?", "They were interned (held in camps)", ["They were made generals", "They were given free land", "They became members of parliament"], "Fear and suspicion led to internment."],
      ["Which qualities does the Anzac legend celebrate?", "Courage, mateship and endurance", ["Wealth, fame and luxury", "Silence, isolation and fear", "Speed, cunning and secrecy"], "These became part of Australian national identity."],
      ["When is Anzac Day?", "25 April", ["11 November", "26 January", "1 January"], "It marks the Gallipoli landing."],
      ["Why do historians debate the Anzac legend?", "It can simplify the past and leave out some people's experiences", ["Because the Gallipoli landing never actually happened in 1915", "Because no Australian soldiers fought in World War I at all", "Because Anzac Day is a new holiday that started in 2000"], "e.g. the experiences of First Nations soldiers."],
      ["How did the conscription debates affect Australia?", "They bitterly divided the country", ["They united everyone completely", "They ended the war early", "They had no effect on anyone"], "Families and communities split over the issue."]
    ] });

  /* ===================== GEOGRAPHY ===================== */
  add({ id: "h9g1", unit: "Geography", code: "Biomes and food security", icon: "🌳", title: "Biomes of the world",
    learn: ["What a biome is", "The world's major biomes", "What determines where biomes are", "Australia's biomes"],
    html: `<h3>What is a biome?</h3><p>A <b>biome</b> is a large region with a similar <b>climate</b>, <b>vegetation</b> and <b>animals</b>. Temperature and rainfall are the biggest factors deciding which biome is found where.</p>
      <table class="tbtable"><tr><th>Biome</th><th>Climate</th><th>Example</th></tr><tr><td>Tropical rainforest</td><td>hot and very wet all year</td><td>the Amazon; the Daintree, Qld</td></tr><tr><td>Desert</td><td>very dry (under about 250 mm rain a year)</td><td>the Sahara; the Simpson Desert</td></tr><tr><td>Grassland / savanna</td><td>wet and dry seasons</td><td>African savanna; northern Australia</td></tr><tr><td>Temperate forest</td><td>mild, with seasons</td><td>forests of Victoria and Tasmania</td></tr><tr><td>Boreal forest (taiga)</td><td>long, cold winters</td><td>Canada, Russia</td></tr><tr><td>Tundra</td><td>freezing, treeless</td><td>the Arctic</td></tr></table>
      <h3>Australia</h3><p>About <b>70%</b> of Australia is <b>arid or semi-arid</b> (dry). Most people and farming are on the wetter coasts.</p>
      <h3>Biomes and people</h3><p>Humans have changed biomes hugely by clearing them for <b>farming</b>. Grasslands and forests have been turned into crops and pasture, which affects biodiversity.</p>
      <div class="tip">💡 Look at latitude: rainforests cluster near the equator, deserts around 30° north and south, tundra near the poles.</div>`,
    bank: [
      ["What is a biome?", "A large region with similar climate, plants and animals", ["A single small pond, park or backyard garden", "A country with its own borders and government", "A type of rock that is found only in deserts"], "e.g. tropical rainforest, desert, tundra."],
      ["Which two factors most determine a biome?", "Temperature and rainfall", ["Population and income", "Language and religion", "Time zone and altitude only"], "Climate shapes vegetation."],
      ["Which biome is hot and very wet all year?", "Tropical rainforest", ["Desert", "Tundra", "Boreal forest"], "e.g. the Amazon and the Daintree."],
      ["What is a desert?", "A biome with very little rainfall", ["A biome with long, freezing winters", "A biome covered in tall trees", "A biome with heavy rain all year"], "Deserts usually get under about 250 mm a year."],
      ["About how much of Australia is arid or semi-arid?", "About 70%", ["About 10%", "About 30%", "About 95%"], "Most of the continent is dry."],
      ["Which biome is found in the Arctic?", "Tundra", ["Tropical rainforest", "Savanna", "Temperate forest"], "It's freezing and treeless."],
      ["Where are most tropical rainforests found?", "Near the equator", ["Near the North Pole", "At 30° north and south", "Only in Europe"], "The equator is hot and wet."],
      ["Which biome has distinct wet and dry seasons with grasses and scattered trees?", "Savanna", ["Tundra", "Boreal forest", "Desert"], "Northern Australia has savanna."],
      ["What is the boreal forest also called?", "Taiga", ["Savanna", "Tundra", "Steppe"], "It's found in Canada and Russia."],
      ["How have humans most changed the world's biomes?", "By clearing them for farming", ["By making deserts wetter", "By moving the equator", "By creating new continents"], "Agriculture has transformed grasslands and forests."],
      ["Where do most Australians live and farm?", "On the wetter coasts", ["In the central deserts", "On the tundra", "In tropical rainforests only"], "Water availability shapes where people live."]
    ] });

  add({ id: "h9g2", unit: "Geography", code: "Biomes and food security · VCGGK135", icon: "🌾", title: "Food production and environmental challenges",
    learn: ["How biomes are used to produce food", "Land degradation: erosion, salinity, desertification", "Water scarcity", "Competing land uses and climate change"],
    html: `<h3>From biome to food</h3><p>Farmers turn natural biomes into <b>agricultural</b> land: crops, grazing, orchards and fisheries. Australia exports large amounts of wheat, beef, wool and wine.</p>
      <h3>Land degradation</h3><table class="tbtable"><tr><th>Problem</th><th>What happens</th></tr><tr><td><b>Soil erosion</b></td><td>wind and water strip away topsoil, especially after overgrazing or clearing</td></tr><tr><td><b>Salinity</b></td><td>clearing native trees lets the water table rise, bringing salt to the surface and killing crops</td></tr><tr><td><b>Desertification</b></td><td>dry land loses its productivity and becomes desert-like</td></tr></table>
      <h3>Water scarcity</h3><p>Farming uses most of the world's fresh water. In the <b>Murray–Darling Basin</b>, farms, towns and the environment all compete for limited water.</p>
      <h3>Competing land uses</h3><p>Good farmland can be lost to <b>housing</b>, <b>mining</b> or crops grown for <b>biofuels</b>.</p>
      <h3>Climate change</h3><p>More droughts, heatwaves and floods make food production less predictable.</p>
      <div class="tip">💡 Ask whether a way of producing more food is sustainable: will the land still be productive in 50 years?</div>`,
    bank: [
      ["What is land degradation?", "The decline in the quality and productivity of land", ["The building of new farms in places that were forests", "The rise of sea levels along a country's coastline", "The planting of new native trees on old farmland"], "Erosion, salinity and desertification are examples."],
      ["What causes dryland salinity?", "Clearing native trees lets the water table rise and bring salt up", ["Heavy rain washes salt from the sea onto farms near the coast", "Farmers add salt to their crops to help them grow faster", "Cold weather freezes the soil, which turns the water salty"], "Deep-rooted trees used to keep the water table low."],
      ["What is soil erosion?", "Wind and water stripping away topsoil", ["Soil becoming more fertile over time", "Salt rising to the surface", "Rocks forming deep underground"], "Overgrazing and clearing make it worse."],
      ["What is desertification?", "Dry land losing productivity and becoming desert-like", ["A desert slowly turning into a tropical rainforest", "New towns being built in the middle of a desert", "Sand dunes being turned into successful farmland"], "It often results from overuse and drought."],
      ["What uses most of the world's fresh water?", "Farming", ["Swimming pools", "Drinking water", "Car washes"], "Irrigation is the biggest user."],
      ["Which Australian river system has major competition for water?", "The Murray–Darling Basin", ["The Yarra River only", "The Great Barrier Reef", "Sydney Harbour"], "Farms, towns and ecosystems share it."],
      ["Which is a competing land use that can reduce farmland?", "Building new housing estates", ["Planting more wheat", "Grazing more sheep", "Growing more vegetables"], "Cities often expand onto fertile land."],
      ["How does climate change affect food production?", "More droughts, heatwaves and floods make it less predictable", ["It guarantees bigger and better harvests every single year", "It has no effect at all on how farmers grow their food", "It removes the need for farms to use any water at all"], "Extreme weather damages crops and livestock."],
      ["Which practice increases the risk of soil erosion?", "Overgrazing by too many animals", ["Planting windbreak trees", "Leaving crop stubble on fields", "Rotating crops each season"], "Bare soil is easily blown or washed away."],
      ["What does it mean for food production to be sustainable?", "The land stays productive for future generations", ["The farm makes as much money as possible this year", "The farm uses as much water as it wants", "The farm grows only one crop forever"], "Sustainability balances present and future needs."],
      ["Why might farmland be used to grow biofuel crops?", "To produce fuel instead of food", ["To make the soil saltier", "To feed more people directly", "To stop all farming"], "This can compete with food production."]
    ] });

  add({ id: "h9g3", unit: "Geography", code: "Biomes and food security · VCGGK138", icon: "🍽️", title: "Food security",
    learn: ["What food security means", "Feeding a growing population", "Causes of food insecurity", "Solutions and innovations"],
    html: `<h3>Food security</h3><p><b>Food security</b> means all people, at all times, can get enough safe and nutritious food. <b>Food insecurity</b> is when they can't.</p>
      <h3>The challenge</h3><p>The world has about <b>8 billion</b> people, and the UN projects nearly <b>10 billion</b> by 2050. More food will be needed without destroying more land.</p>
      <h3>Causes of food insecurity</h3>${grid([box("<b>Poverty</b><br>Food is available but people can't afford it"), box("<b>Conflict</b><br>War destroys farms and supply routes"), box("<b>Climate events</b><br>Droughts and floods ruin harvests"), box("<b>Waste</b><br>Roughly a third of food is lost or wasted")], 150)}
      <h3>Solutions</h3><ul><li><b>Reducing food waste</b> in homes, shops and transport</li><li><b>New technology</b>: drought-resistant crops, efficient irrigation, vertical farming</li><li><b>Aid and fair trade</b> to support farmers in poorer countries</li><li>Developing farming in places like northern Australia (with care for the environment)</li></ul>
      <div class="tip">💡 The world grows enough food to feed everyone; the problem is often access and distribution, not just production.</div>`,
    bank: [
      ["What is food security?", "When all people at all times can get enough safe, nutritious food", ["When a country chooses to grow only one kind of crop for everyone", "When a government locks food away for use in emergencies only", "When a country imports all of its food from other countries"], "It's about availability and access."],
      ["About how many people are there in the world today?", "About 8 billion", ["About 8 million", "About 80 billion", "About 800 million"], "The population keeps growing."],
      ["Roughly what fraction of the world's food is lost or wasted?", "About a third", ["Almost none", "About a tenth", "About three-quarters"], "Reducing waste is a major solution."],
      ["How can poverty cause food insecurity?", "People can't afford food, even when it's available", ["Poor countries grow far too much food to sell", "Poverty makes crops grow faster than usual", "Poverty has no link to how much food people get"], "Access matters as much as supply."],
      ["How does conflict affect food security?", "War destroys farms and supply routes", ["War always increases food supplies", "War makes food cheaper for everyone", "War has no effect on food"], "Conflict is a major cause of hunger."],
      ["Which is an innovation that can improve food security?", "Drought-resistant crops", ["Burning more forests", "Throwing away more food", "Using more water than needed"], "New crop varieties survive tough conditions."],
      ["What is vertical farming?", "Growing crops in stacked layers, often indoors", ["Farming only on very steep mountainsides", "Growing fruit trees upside down in pots", "Farming seaweed out in the open ocean"], "It uses less land and water."],
      ["Why is the world's population growth a challenge for food?", "More food will be needed without destroying more land", ["Fewer people will need food in the future", "Population growth will make food free for all", "It means farms will be able to stop working"], "The UN projects nearly 10 billion people by 2050."],
      ["Which statement about world hunger is most accurate?", "The world grows enough food, but access and distribution are problems", ["The world can't grow enough food for anyone, anywhere, any more", "Hunger only happens in Australia and nowhere else in the world", "Hunger is caused only by bad weather and nothing else at all"], "Distribution, poverty and waste are key issues."],
      ["What can households do to improve food security?", "Reduce the food they waste", ["Buy more food than they need", "Throw out food before it expires", "Leave food uneaten every day"], "Less waste means more food for others."],
      ["How do climate events cause food insecurity?", "Droughts and floods can ruin harvests", ["They always make harvests bigger", "They make food last longer", "They only affect cities"], "Extreme weather threatens supply."]
    ] });

  add({ id: "h9g4", unit: "Geography", code: "Geographies of interconnection", icon: "🌐", title: "Geographies of interconnection",
    learn: ["How people are connected to places", "Global supply chains", "Technology, tourism and trade", "The impacts of our choices on other places"],
    html: `<h3>Connected to the world</h3><p>People are <b>interconnected</b> with places near and far through trade, travel, technology, family and culture.</p>
      <h3>Supply chains</h3><p>Your phone might be designed in one country, use minerals mined in others, be assembled in another, and be sold in Australia. This chain of steps is a <b>global supply chain</b>.</p>
      ${flow(["Raw materials", "Manufacturing", "Transport", "Retail", "You"])}
      <h3>Ways places connect</h3>${grid([box("<b>Trade</b><br>Buying and selling goods worldwide"), box("<b>Tourism</b><br>Visitors spending money and changing places"), box("<b>Technology</b><br>The internet links people instantly"), box("<b>Migration and family</b><br>Ties between Australia and other countries")], 150)}
      <h3>Impacts</h3><ul><li>Cheap clothing can depend on low-paid workers in poor conditions</li><li>Tourism brings money and jobs but can damage environments and raise housing costs</li><li><b>Ethical consumption</b>: choosing fair-trade, recycled or local products</li></ul>
      <div class="tip">💡 Every product has a geography: where it was made, by whom, and with what impacts.</div>`,
    bank: [
      ["What is a global supply chain?", "The steps a product passes through across different countries", ["A shop that sells only goods made in its own town", "A chain of mountains that runs between two countries", "A list of laws that a country uses to control trade"], "e.g. mining, manufacturing, shipping, selling."],
      ["What does 'interconnection' mean in geography?", "The links between people, places and environments", ["The border line between two neighbouring countries", "A single place that is cut off from everywhere else", "A type of weather system that moves across the land"], "Places affect each other."],
      ["Which is an example of interconnection through technology?", "Video-calling a relative overseas", ["Walking to a local park", "Reading a paper map", "Growing vegetables at home"], "The internet links people instantly."],
      ["How can cheap clothing connect you to people in other countries?", "It may be made by low-paid workers in poor conditions", ["It is always made by robots in Australian factories", "It has no connection to anyone in any other country", "It is made only by volunteers who aren't paid at all"], "Supply chains link consumers to workers."],
      ["What is ethical consumption?", "Choosing products that are fairer to people and the environment", ["Always buying whichever product is the cheapest on the shelf", "Buying as many products as possible to support businesses", "Only buying products that were made in other countries"], "e.g. fair-trade or recycled products."],
      ["Which is a negative impact of mass tourism?", "Damage to environments and higher housing costs", ["More jobs and higher wages for local people", "More customers and money for local businesses", "New friendships and understanding between cultures"], "Tourism has costs and benefits."],
      ["Which is a positive impact of tourism?", "Money and jobs for local communities", ["Crowded streets and pollution", "Higher rents for locals", "Damage to coral reefs"], "Tourism supports many economies."],
      ["What is the correct order of a simple supply chain?", "Raw materials, manufacturing, transport, retail", ["Retail, transport, raw materials, manufacturing", "Manufacturing, retail, raw materials, transport", "Transport, retail, manufacturing, raw materials"], "Products move from resources to customers."],
      ["Why is fair trade important?", "It helps producers in poorer countries get a fair price", ["It makes every product as cheap as it can possibly be", "It stops all trade between rich and poor countries", "It only benefits very large international companies"], "Fair trade aims for fairer conditions."],
      ["How does migration create interconnection?", "Families and communities keep ties between countries", ["Migration cuts all of the links between two countries", "Migrants never contact anyone in their home countries", "Migration only ever affects the country people move to"], "e.g. sending money, visits, cultural exchange."],
      ["Which question best explores a product's geography?", "Where was it made, by whom, and with what impacts?", ["What colour is the packaging, and why was it chosen?", "How heavy is the box when it arrives at the shop?", "What time does the shop that sells it close at night?"], "Every product has a story across places."]
    ] });

  /* ===================== CIVICS AND CITIZENSHIP ===================== */
  add({ id: "h9c1", unit: "Civics and Citizenship", code: "Government and democracy · Levels 9–10", icon: "🏛️", title: "Australia's political system",
    learn: ["The Westminster system", "The separation of powers", "The two houses of federal Parliament", "Preferential voting"],
    html: `<h3>A constitutional monarchy</h3><p>Australia is a <b>constitutional monarchy</b> and a <b>parliamentary democracy</b>. The King is head of state, represented in Australia by the <b>Governor-General</b>, but power is limited by the <b>Constitution</b> and real decisions are made by elected representatives.</p>
      <h3>The Westminster system</h3><p>Australia's system is based on Britain's. The party (or coalition) with a majority in the <b>House of Representatives</b> forms government, and its leader becomes <b>Prime Minister</b>. Ministers must be members of Parliament.</p>
      <h3>Separation of powers</h3><table class="tbtable"><tr><th>Legislative</th><td>Parliament makes laws</td></tr><tr><th>Executive</th><td>Government (ministers and the Governor-General) puts laws into action</td></tr><tr><th>Judicial</th><td>Courts interpret laws and settle disputes</td></tr></table><p>Splitting power stops any one group from having too much.</p>
      <h3>Two houses</h3>${grid([box("<b>House of Representatives</b><br>Members represent electorates of roughly equal population. Government is formed here."), box("<b>Senate</b><br>76 senators: 12 per state and 2 per territory. It reviews laws and is called the 'states' house'.")], 200)}
      <h3>Preferential voting</h3><p>For the House of Representatives, voters number every candidate in order of preference. If no one has over 50% of first preferences, the lowest candidate is excluded and their votes are passed on until someone has a majority.</p>
      <div class="tip">💡 Separation of powers: Parliament makes laws, the executive carries them out, courts interpret them.</div>`,
    bank: [
      ["What type of government does Australia have?", "A constitutional monarchy and parliamentary democracy", ["An absolute monarchy ruled by the King on his own", "A dictatorship led by the Prime Minister alone", "A government that is run only by judges and courts"], "Power is limited by the Constitution."],
      ["Who represents the King in Australia?", "The Governor-General", ["The Prime Minister", "The Chief Justice", "The Speaker of the House"], "The Governor-General performs the King's role here."],
      ["Who forms government in Australia?", "The party or coalition with a majority in the House of Representatives", ["The party or coalition that has the most senators in the Senate", "The party that the Governor-General personally prefers", "The party whose leader has been in parliament the longest"], "This is part of the Westminster system."],
      ["What does the legislative branch do?", "Makes laws", ["Interprets laws in court", "Puts laws into action", "Runs elections"], "Parliament is the legislative branch."],
      ["What does the judicial branch do?", "Interprets laws and settles disputes", ["Makes new laws and changes old ones", "Collects taxes from all citizens", "Commands the army, navy and air force"], "Courts are the judicial branch."],
      ["Why is there a separation of powers?", "To stop any one group from having too much power", ["To make sure laws can be passed as fast as possible", "To let one person make all the important decisions", "To remove the need for courts to settle disputes"], "Each branch checks the others."],
      ["How many senators are there in the federal Senate?", "76", ["150", "12", "200"], "12 for each state and 2 for each territory."],
      ["Why is the Senate called the 'states' house'?", "Each state has the same number of senators", ["It only meets in the states' capitals", "It's made up of state premiers", "It only makes state laws"], "It protects smaller states' interests."],
      ["How does preferential voting work?", "Voters number candidates in order; low candidates' votes pass on until someone has a majority", ["Voters tick one candidate only, and whoever gets the most ticks wins straight away", "The candidate who spends the most money on advertising is declared the winner", "The Governor-General looks at the results and chooses the best candidate to win"], "It's used for the House of Representatives."],
      ["Which branch includes ministers and the Governor-General?", "The executive", ["The legislative", "The judicial", "None of them"], "The executive carries out laws."],
      ["What document sets out the rules for Australia's system of government?", "The Constitution", ["The Magna Carta", "The Bill of Rights", "The Treaty of Nanjing"], "It came into effect in 1901."]
    ] });

  add({ id: "h9c2", unit: "Civics and Citizenship", code: "Laws and citizens · Levels 9–10", icon: "⚖️", title: "Making laws and the court system",
    learn: ["How a bill becomes law", "The court hierarchy", "Criminal and civil law", "Principles of justice: fair trials and juries"],
    html: `<h3>How a bill becomes law</h3>${flow(["Bill introduced", "Debated in one house", "Passed by both houses", "Royal Assent", "Act (law)"])}<p>A proposed law is a <b>bill</b>. It's debated, can be amended, and must pass both houses. The Governor-General then gives <b>Royal Assent</b> and it becomes an <b>Act</b>.</p>
      <h3>Courts in Victoria</h3>${grid([box("<b>Magistrates' Court</b><br>Less serious cases; most cases start here"), box("<b>County Court</b><br>Serious cases, often with a jury"), box("<b>Supreme Court</b><br>The most serious cases (like murder), plus appeals"), box("<b>High Court of Australia</b><br>The highest court; final appeals and constitutional cases")], 150)}
      <h3>Criminal vs civil</h3><table class="tbtable"><tr><th></th><th>Criminal</th><th>Civil</th></tr><tr><td>About</td><td>offences against society (theft, assault)</td><td>disputes between people or groups (contracts, damages)</td></tr><tr><td>Brought by</td><td>the prosecution (the state)</td><td>the plaintiff</td></tr><tr><td>Standard of proof</td><td>beyond reasonable doubt</td><td>on the balance of probabilities</td></tr></table>
      <h3>Principles of justice</h3><ul><li><b>Presumption of innocence</b>: innocent until proven guilty</li><li>The right to a <b>fair trial</b> and to legal representation</li><li><b>Juries</b>: in Victoria, 12 ordinary citizens decide guilt in serious criminal trials</li></ul>
      <div class="tip">💡 'Beyond reasonable doubt' is a much higher standard than 'on the balance of probabilities'.</div>`,
    bank: [
      ["What is a bill?", "A proposed law being considered by parliament", ["A law that has already passed both houses", "A final decision made by the High Court", "A list of rights that every citizen has"], "A bill becomes an Act once passed and assented to."],
      ["What is the final step before a bill becomes an Act?", "Royal Assent by the Governor-General", ["A vote by the High Court", "A signature from the Prime Minister only", "A public referendum every time"], "Royal Assent makes it law."],
      ["Which is the highest court in Australia?", "The High Court", ["The Supreme Court of Victoria", "The County Court", "The Magistrates' Court"], "It hears final appeals and constitutional cases."],
      ["Where do most court cases in Victoria start?", "The Magistrates' Court", ["The High Court", "The Supreme Court", "Parliament House"], "It handles less serious matters."],
      ["What is criminal law about?", "Offences against society, like theft or assault", ["Disputes about contracts between people", "Making new laws in parliament", "Elections and voting rules"], "The state prosecutes criminal offences."],
      ["What is civil law about?", "Disputes between people or organisations", ["Crimes against the whole community", "Voting in federal elections", "The powers of the Senate"], "e.g. contracts, damages, neighbour disputes."],
      ["What is the standard of proof in a criminal case?", "Beyond reasonable doubt", ["On the balance of probabilities", "A majority vote of the public", "Whatever the judge feels"], "It's a very high standard."],
      ["What is the standard of proof in a civil case?", "On the balance of probabilities", ["Beyond reasonable doubt", "Beyond all possible doubt", "No proof is needed"], "It means 'more likely than not'."],
      ["What does the presumption of innocence mean?", "A person is innocent until proven guilty", ["A person is guilty until proven innocent", "The judge decides guilt before the trial", "Only innocent people go to court"], "It's a key principle of justice."],
      ["How many jurors decide a serious criminal trial in Victoria?", "12", ["1", "6", "100"], "Twelve ordinary citizens make up the jury."],
      ["Who brings a criminal case to court?", "The prosecution, on behalf of the state", ["The plaintiff, on their own behalf", "The jury, after hearing the evidence", "The defendant, to clear their name"], "Crimes are offences against society."]
    ] });

  /* ===================== ECONOMICS AND BUSINESS ===================== */
  add({ id: "h9e1", unit: "Economics and Business", code: "Australia and the global economy", icon: "🚢", title: "Australia in the global economy",
    learn: ["Imports and exports", "Australia's key exports and trading partners", "Economic interdependence", "How global events affect Australia"],
    html: `<h3>Trade</h3>${grid([box("<b>Exports</b><br>Goods and services sold to other countries"), box("<b>Imports</b><br>Goods and services bought from other countries")], 200)}
      <h3>What Australia sells</h3><p>Australia's biggest exports include <b>iron ore</b>, <b>coal</b>, <b>natural gas</b>, <b>gold</b>, <b>beef</b> and <b>education</b> (international students paying to study here is a service export).</p>
      <h3>What Australia buys</h3><p>Imports include cars, refined fuel, phones, computers and medicines.</p>
      <h3>Trading partners</h3><p><b>China</b> is Australia's largest trading partner. Others include Japan, the USA, South Korea and India.</p>
      <h3>Interdependence</h3><p>Countries rely on each other. If China builds less, it buys less iron ore, which affects Australian mining jobs and government revenue. A war or pandemic overseas can disrupt supply chains and raise prices here.</p>
      <h3>Trade agreements</h3><p><b>Free trade agreements</b> reduce taxes on imports (tariffs) between countries, making trade easier.</p>
      <div class="tip">💡 Australia is rich in resources but relies on imports for many manufactured goods.</div>`,
    bank: [
      ["What is an export?", "A good or service sold to another country", ["A good or service bought from another country", "A tax on goods made locally", "A product that can't be sold"], "Australia exports iron ore and coal."],
      ["What is an import?", "A good or service bought from another country", ["A good or service sold to another country", "A product that is made and sold locally", "A law that controls trade between countries"], "Australia imports cars and phones."],
      ["Who is Australia's largest trading partner?", "China", ["New Zealand", "Brazil", "Canada"], "China buys much of Australia's iron ore."],
      ["Which is one of Australia's biggest exports?", "Iron ore", ["Cars", "Smartphones", "Aeroplanes"], "Iron ore is used to make steel."],
      ["Why is education counted as an export?", "International students pay to study in Australia", ["Australian teachers move overseas to work", "Australian schools sell textbooks to China", "Australian students sit exams in other countries"], "It's a service export."],
      ["What is economic interdependence?", "When countries rely on each other for trade", ["When one country trades with nobody", "When all goods are made locally", "When prices never change"], "Events in one country affect others."],
      ["How might a slowdown in China's building industry affect Australia?", "Less demand for iron ore, affecting mining jobs", ["More demand for Australian-made cars", "No effect at all on Australia's economy", "Cheaper houses in Australia straight away"], "Interdependence links economies."],
      ["What is a tariff?", "A tax on imported goods", ["A gift from another country", "A type of export", "A bank loan"], "Tariffs make imports more expensive."],
      ["What does a free trade agreement do?", "Reduces tariffs between countries to make trade easier", ["Bans all trade between the countries that sign it", "Makes every product free for customers to take", "Increases taxes on all goods that are exported"], "It encourages trade."],
      ["How can a pandemic overseas affect Australian prices?", "It can disrupt supply chains and raise prices", ["It always lowers the prices of goods in Australia", "It has no effect on Australia's shops or prices", "It makes all imported goods free for a short time"], "Fewer goods arriving can push prices up."],
      ["Which goods does Australia mostly import rather than make?", "Many manufactured goods like phones and cars", ["Mining products like iron ore and coal", "Farm products like beef and wool", "Grain crops like wheat and barley"], "Australia is resource-rich but imports manufactured goods."]
    ] });

  add({ id: "h9e2", unit: "Economics and Business", code: "Consumers and financial decisions", icon: "💳", title: "Money, risk and smart financial choices",
    learn: ["Risk and return", "Saving and investing", "Credit, debt and interest", "Scams and protecting yourself"],
    html: `<h3>Risk and return</h3><p>In general, the chance of a <b>higher return</b> comes with <b>higher risk</b>.</p><table class="tbtable"><tr><th>Option</th><th>Risk</th><th>Typical return</th></tr><tr><td>Bank savings account</td><td>low</td><td>low, steady interest</td></tr><tr><td>Shares (owning part of a company)</td><td>medium to high</td><td>can grow a lot or fall</td></tr><tr><td>Property</td><td>medium</td><td>rent and value growth, but expensive to buy</td></tr></table>
      <p><b>Diversifying</b> (spreading money across different investments) reduces risk.</p>
      <h3>Compound interest</h3><p>When you earn interest on your interest, your money grows faster over time. Starting early makes a big difference.</p>
      <h3>Credit and debt</h3><ul><li><b>Credit cards</b> and <b>buy now, pay later</b> let you spend money you don't have yet</li><li>Credit cards often charge <b>high interest</b> if the balance isn't paid off</li><li>Missing payments can damage your <b>credit score</b></li></ul>
      <h3>Scams</h3><p>Warning signs: promises of huge returns with 'no risk', pressure to act fast, requests for passwords or codes, payment in gift cards or crypto. If it sounds too good to be true, it probably is.</p>
      <div class="tip">💡 This is general information, not financial advice. Talk to a trusted adult before making money decisions.</div>`,
    bank: [
      ["What is the general link between risk and return?", "Higher possible returns usually come with higher risk", ["Higher possible returns always come with no risk", "Risk and return have no connection to each other", "Lower risk always leads to the highest returns"], "Safe options usually grow slowly."],
      ["Which is usually the lowest-risk option?", "A bank savings account", ["Buying shares in a new start-up", "Buying a cryptocurrency", "Betting on a horse race"], "Savings accounts are low risk with low returns."],
      ["What does owning shares mean?", "Owning a small part of a company", ["Lending money to a friend", "Renting a house to someone", "Having a savings account"], "Share values can rise or fall."],
      ["What does diversifying mean?", "Spreading money across different investments to reduce risk", ["Putting all of your money into a single company's shares", "Spending all of your savings in one go on something big", "Keeping all of your cash hidden at home in a safe place"], "Don't put all your eggs in one basket."],
      ["What is compound interest?", "Earning interest on your interest as well as your savings", ["Interest that is charged only once, on the first day", "A fee that the bank charges for closing an account", "Interest that never changes how much money you have"], "It makes money grow faster over time."],
      ["Why does starting to save early make a big difference?", "Compound interest has more time to grow the money", ["Banks only accept young customers", "Interest rates are always higher for teenagers", "Savings disappear if you wait"], "Time is powerful with compounding."],
      ["What is a risk of credit cards?", "High interest if the balance isn't paid off", ["They can never be used online", "They always give you free money", "They lower your credit score when paid on time"], "Unpaid balances grow quickly."],
      ["What can missed loan or bill payments damage?", "Your credit score", ["Your passport", "Your school report", "Your tax file number"], "Lenders check credit scores."],
      ["Which is a warning sign of an investment scam?", "A promise of huge returns with no risk", ["A bank explaining its fees clearly", "A receipt for a purchase", "A statement showing your balance"], "If it's too good to be true, it probably is."],
      ["Someone asks you to pay for a 'prize' using gift cards. What should you do?", "Refuse, because it's a common scam tactic", ["Pay quickly before the prize expires", "Send them your bank password too", "Buy extra gift cards to be safe"], "Real organisations don't ask for gift card payments."],
      ["What is 'buy now, pay later'?", "A service that lets you get items now and pay in instalments", ["A savings account that pays a very high rate of interest", "A type of payment that the government gives to students", "A shop that never charges customers for anything they take"], "Missed payments can lead to fees."]
    ] });

  add({ id: "h9e3", unit: "Economics and Business", code: "Business and innovation", icon: "🚀", title: "Innovation, entrepreneurship and competitive advantage",
    learn: ["What entrepreneurs do", "Innovation in business", "Competitive advantage", "How businesses respond to change"],
    html: `<h3>Entrepreneurs</h3><p>An <b>entrepreneur</b> spots an opportunity, takes a risk, and starts a business to solve a problem or meet a need. Good entrepreneurs are creative, resilient and willing to learn from failure.</p>
      <h3>Innovation</h3>${grid([box("<b>Product innovation</b><br>A new or improved product (e.g. a foldable phone)"), box("<b>Process innovation</b><br>A better way of making or delivering (e.g. self-checkouts)"), box("<b>Business model innovation</b><br>A new way to make money (e.g. subscriptions)")], 160)}
      <h3>Competitive advantage</h3><p>A <b>competitive advantage</b> is what makes customers choose one business over its rivals:</p><ul><li><b>Lower prices</b> (cost advantage)</li><li><b>Better quality or features</b> (differentiation)</li><li><b>Strong brand</b> and customer loyalty</li><li><b>Great service</b> or convenience</li></ul>
      <h3>Responding to change</h3><p>Businesses must adapt to new technology, changing customer tastes, competitors and economic conditions. Those that don't, like many video rental stores after streaming arrived, can fail.</p>
      <h3>Testing ideas</h3><p>Smart businesses test ideas cheaply first: a small trial, a survey, or a simple version of the product (a <b>minimum viable product</b>) before investing a lot.</p>
      <div class="tip">💡 Ask: what problem does this business solve, and why would customers pick it over the alternatives?</div>`,
    bank: [
      ["What is an entrepreneur?", "Someone who takes a risk to start a business that meets a need", ["Someone who only ever works for a large, established company", "A government official whose job is to collect business taxes", "A customer who buys most of their products from online shops"], "Entrepreneurs spot opportunities."],
      ["What is product innovation?", "Creating a new or improved product", ["Lowering prices to beat rivals", "Hiring more staff for a shop", "Closing a store at night"], "e.g. a foldable phone."],
      ["What is process innovation?", "Finding a better way to make or deliver something", ["Inventing a brand-new product nobody has seen", "Changing the colour and design of a logo", "Raising the price of a popular product"], "e.g. self-checkouts or robots in warehouses."],
      ["What is a competitive advantage?", "What makes customers choose one business over its rivals", ["A law that stops any other business from competing", "A loan that the government gives to a new business", "The amount of tax that a business pays each year"], "e.g. lower prices or better quality."],
      ["Which is an example of differentiation?", "Offering better quality or unique features than rivals", ["Charging exactly the same price as every competitor", "Copying a rival's best-selling product exactly", "Closing the business early to cut down costs"], "Differentiation makes a product stand out."],
      ["Why did many video rental stores fail?", "They didn't adapt when streaming services arrived", ["They had far too many customers to serve", "The government banned people from renting movies", "Streaming made renting DVDs more popular than ever"], "Businesses must respond to change."],
      ["What is a minimum viable product?", "A simple version of a product used to test an idea", ["The most expensive version of a product on sale", "A product that the company has stopped making", "A product that is made only for the owner's use"], "It lets businesses learn before investing a lot."],
      ["Which quality helps entrepreneurs succeed?", "Resilience and learning from failure", ["Avoiding all risks completely", "Never listening to customers", "Refusing to change ideas"], "Many successful founders failed first."],
      ["What is business model innovation?", "A new way for a business to make money", ["A new colour for an old product", "A new chair for the boss's office", "A new uniform for all of the staff"], "e.g. subscriptions instead of one-off sales."],
      ["Why should a business test an idea before investing a lot?", "To learn whether customers want it without risking too much money", ["Because the law requires every new product to be tested first", "To make the final product more expensive for customers", "To slow down competitors who might copy the idea"], "Cheap tests reduce risk."],
      ["Which question best helps evaluate a business idea?", "What problem does it solve, and why would customers choose it?", ["What font is the logo in, and what colour is the sign?", "How tall is the founder, and where did they go to school?", "What day of the week was the business first started on?"], "Good ideas meet a real need better than alternatives."]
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
  window.TB_HUM9 = { key: "hum9", year: 9, title: "Year 9 Humanities", short: "Humanities", icon: "🌏", curriculum: "Victorian Curriculum F–10 Version 2.0 · Humanities Levels 9 and 10 (Year 9 topics)", chapters, units };
})();
