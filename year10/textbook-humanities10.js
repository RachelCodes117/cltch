/* Cltch Textbook: Year 10 Humanities
   Written for Cltch. Chapters cover the Year 10 topics of the Victorian Curriculum F–10 Version 2.0, Humanities Levels 9 and 10
   (the modern world and Australia 1918–present, environmental change and management, geographies of human wellbeing,
   Year 10 civics and economics). Lessons and questions are original. */
(function () {
  const SH = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const box = (t, c) => `<div style="border:1.5px solid var(--line);border-radius:10px;padding:10px 12px;background:${c || "var(--surface-2)"}">${t}</div>`;
  const grid = (items, cols) => `<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(${cols || 150}px,1fr));gap:8px;margin:6px 0 12px">${items.join("")}</div>`;
  const flow = steps => `<div style="display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin:8px 0 12px">${steps.map((s, i) => `<span style="background:var(--accent-soft);border:1.5px solid var(--accent);border-radius:99px;padding:5px 12px;font-weight:600;font-size:13px">${s}</span>${i < steps.length - 1 ? '<span aria-hidden="true">→</span>' : ""}`).join("")}</div>`;
  const eg = t => `<div class="ex">${t}</div>`;
  const timeline = rows => `<table class="tbtable">${rows.map(([d, e]) => `<tr><th style="white-space:nowrap">${d}</th><td>${e}</td></tr>`).join("")}</table>`;

  const chapters = [];
  const add = c => chapters.push(c);

  /* ===================== HISTORY ===================== */
  add({ id: "h10h1", unit: "History", code: "The modern world · Levels 9–10", icon: "📜", title: "The interwar years",
    learn: ["The Treaty of Versailles", "The 1920s boom", "The Great Depression in the world and Australia", "The rise of dictatorships"],
    html: `<h3>Peace on harsh terms</h3><p>The <b>Treaty of Versailles</b> (1919) ended WWI. Germany had to accept blame for the war (the 'war guilt' clause), pay huge <b>reparations</b>, give up territory and colonies, and cut its army to 100 000 soldiers. Many Germans felt humiliated.</p>
      <h3>Boom and bust</h3>${timeline([["1920s", "'Roaring Twenties': new technology (cars, radio, film), jazz, booming share markets"], ["Oct 1929", "Wall Street Crash in New York triggers the Great Depression"], ["1930s", "world trade collapses; mass unemployment"]])}
      <h3>Australia in the Depression</h3><p>Australia relied on exports like wool and wheat, so falling prices hit hard. Unemployment peaked at about 30% around 1932. Families were evicted, men travelled the country looking for work ('on the track'), and governments argued over whether to repay overseas debts.</p>
      <h3>Dictators rise</h3><p>Economic misery helped extremist leaders gain support: Mussolini in Italy, Hitler in Germany (Chancellor in 1933), and military rulers in Japan. Each pursued aggressive expansion.</p>
      <div class="tip">💡 Historians link the harsh treaty and the Depression as key long-term causes of WWII.</div>`,
    bank: [
      ["Which treaty officially ended WWI with Germany?", "The Treaty of Versailles", ["The Treaty of Waitangi", "The Treaty of Paris (1783)", "The Treaty of Rome"], "Signed in 1919."],
      ["What were reparations?", "Payments Germany had to make for war damage", ["Repairs to German factories paid by Britain", "Prizes given to soldiers who fought bravely", "Loans the USA gave to Germany for free"], "They strained Germany's economy."],
      ["How did many Germans feel about the Treaty of Versailles?", "Humiliated and resentful", ["Proud and grateful", "Mostly unaware of it", "Relieved it was gentle"], "Resentment was later exploited by Hitler."],
      ["What event in October 1929 triggered the Great Depression?", "The Wall Street Crash", ["The bombing of Darwin", "The fall of Singapore", "The invasion of Poland"], "Share prices collapsed in New York."],
      ["About how high did unemployment reach in Australia during the Depression?", "About 30 per cent", ["About 3 per cent", "About 10 per cent", "About 80 per cent"], "It peaked around 1932."],
      ["Why was Australia hit hard by the Depression?", "It relied on exports whose prices collapsed", ["It had no farms or factories at all", "It was at war with Britain at the time", "Its population suddenly doubled"], "Wool and wheat prices fell sharply."],
      ["What were the 1920s in the USA often called?", "The Roaring Twenties", ["The Silent Decade", "The Age of Steam", "The Cold War"], "A time of boom and new technology."],
      ["When did Hitler become Chancellor of Germany?", "1933", ["1919", "1929", "1939"], "January 1933."],
      ["How did the Depression help dictators gain power?", "Desperate people supported leaders promising quick fixes", ["Dictators promised to give everyone free houses", "Elections were banned everywhere at the same time", "The League of Nations appointed them as leaders"], "Economic crisis fuelled extremism."],
      ["What was one military term of the Treaty of Versailles?", "Germany's army was limited to 100 000 soldiers", ["Germany had to double the size of its army", "Germany could keep all of its submarines", "Germany took control of the French navy"], "Germany was also banned from having an air force."],
      ["Which leader ruled Italy as a fascist dictator from the 1920s?", "Benito Mussolini", ["Winston Churchill", "Franklin Roosevelt", "John Curtin"], "He came to power in 1922."]
    ] });

  add({ id: "h10h2", unit: "History", code: "The modern world · Levels 9–10", icon: "🌐", title: "World War II: causes and course",
    learn: ["Long- and short-term causes", "Key events in Europe", "War in the Pacific", "How the war ended"],
    html: `<h3>Causes</h3>${grid([box("<b>Long-term</b><br>Treaty of Versailles, the Depression, rise of dictators, a weak League of Nations"), box("<b>Short-term</b><br>German expansion (Austria, Czechoslovakia), the policy of appeasement, the Nazi–Soviet Pact")], 200)}
      <h3>Europe</h3>${timeline([["1 Sep 1939", "Germany invades Poland; Britain and France declare war on 3 September (Australia too)"], ["1940", "Germany conquers France; Battle of Britain"], ["1941", "Germany invades the Soviet Union"], ["6 Jun 1944", "D-Day: Allied landings in Normandy"], ["8 May 1945", "Germany surrenders (VE Day)"]])}
      <h3>The Pacific</h3>${timeline([["7 Dec 1941", "Japan attacks Pearl Harbor; the USA enters the war"], ["Feb 1942", "Singapore falls to Japan"], ["Jun 1942", "Battle of Midway turns the tide"], ["Aug 1945", "Atomic bombs on Hiroshima (6th) and Nagasaki (9th)"], ["15 Aug 1945", "Japan surrenders (Victory in the Pacific)"]])}
      <div class="tip">💡 'Appeasement' meant giving in to Hitler's demands to avoid war. It's now seen as having encouraged him.</div>`,
    bank: [
      ["Which event started WWII in Europe?", "Germany's invasion of Poland", ["The attack on Pearl Harbor", "The bombing of Darwin", "The D-Day landings"], "1 September 1939."],
      ["What was appeasement?", "Giving in to Hitler's demands to avoid war", ["Attacking Germany as early as possible", "Building a huge wall around France", "Paying soldiers extra to keep fighting"], "Britain and France tried it in the 1930s."],
      ["Which attack brought the USA into the war?", "Pearl Harbor", ["The fall of Singapore", "The invasion of Poland", "The Battle of Britain"], "Japan attacked on 7 December 1941."],
      ["What was D-Day?", "The Allied landings in Normandy, France", ["The day Germany finally surrendered", "The atomic bombing of Japan's cities", "Japan's surprise air attack on Darwin"], "6 June 1944."],
      ["Which battle in June 1942 turned the tide in the Pacific?", "The Battle of Midway", ["The Battle of Britain", "The Battle of Gallipoli", "The Battle of Hastings"], "The US Navy sank four Japanese carriers."],
      ["What does VE Day stand for?", "Victory in Europe", ["Victory Everywhere", "Very Early Day", "Veterans' Evening"], "8 May 1945."],
      ["Which two cities were hit by atomic bombs in August 1945?", "Hiroshima and Nagasaki", ["Tokyo and Osaka", "Kyoto and Kobe", "Seoul and Beijing"], "6 and 9 August."],
      ["Why was the League of Nations unable to stop aggression in the 1930s?", "It had no army and key powers weren't members", ["It controlled the strongest army in the world", "Every country followed all its decisions", "It was formed only after WWII ended"], "The USA never joined."],
      ["When did Australia enter WWII?", "September 1939", ["December 1941", "June 1944", "August 1945"], "PM Robert Menzies announced it on 3 September."],
      ["What was the Nazi–Soviet Pact of 1939?", "A German–Soviet deal not to fight", ["A treaty that ended the war", "A trade deal with Britain and Japan", "A secret plan to invade Australia"], "It let Hitler invade Poland without fighting the USSR."],
      ["When did Japan surrender, ending WWII?", "August 1945", ["May 1945", "December 1941", "June 1944"], "15 August 1945."]
    ] });

  add({ id: "h10h3", unit: "History", code: "The modern world · Levels 9–10", icon: "🕯️", title: "The Holocaust",
    learn: ["Nazi racial ideology", "Steps from discrimination to genocide", "The camps and the 'Final Solution'", "Remembering and learning from the Holocaust"],
    html: `<h3>What it was</h3><p>The <b>Holocaust</b> was the systematic, state-sponsored murder of about <b>six million Jews</b> by Nazi Germany and its collaborators. Roma, disabled people, Slavs, gay men, political opponents and others were also persecuted and murdered.</p>
      <h3>Escalation</h3>${timeline([["1933", "Boycotts of Jewish businesses; Jews removed from government jobs"], ["1935", "Nuremberg Laws strip Jews of citizenship and ban marriage with non-Jews"], ["Nov 1938", "Kristallnacht: synagogues, homes and shops attacked across Germany"], ["1939–41", "Ghettos in occupied Poland; mass shootings in the east"], ["1942", "Wannsee Conference coordinates the 'Final Solution'"], ["1942–45", "Death camps such as Auschwitz-Birkenau"]])}
      <h3>Resistance and rescue</h3><p>Some resisted, such as in the Warsaw Ghetto Uprising (1943). Some people risked their lives to hide or rescue Jews; Israel honours them as 'Righteous Among the Nations'.</p>
      <h3>Why remember</h3><p>The Holocaust shows how prejudice, propaganda and the silence of bystanders can escalate into genocide. It led to the 1948 Genocide Convention.</p>
      <div class="tip">💡 Use survivors' testimonies and primary sources respectfully. They're the voices of real people.</div>`,
    bank: [
      ["About how many Jews were murdered in the Holocaust?", "About six million", ["About sixty thousand", "About six hundred", "About sixty million"], "Around two-thirds of Europe's Jews."],
      ["What were the Nuremberg Laws (1935)?", "Laws stripping Jews of citizenship and rights", ["Laws punishing Nazi war criminals", "Laws giving Jewish people new protections", "Laws that ended the war in Europe"], "They legalised discrimination."],
      ["What was Kristallnacht?", "A night of attacks on Jewish homes, shops and synagogues", ["A peace treaty that was signed inside a glass palace", "A Jewish festival that is celebrated in mid-winter", "The day the camps were liberated by Allied soldiers"], "November 1938, the 'Night of Broken Glass'."],
      ["What was the Wannsee Conference (1942)?", "A meeting that coordinated the 'Final Solution'", ["A peace conference that ended the war", "A meeting held to create the United Nations", "A major international sports event in Berlin"], "Nazi officials organised mass murder."],
      ["Which was the largest Nazi death camp?", "Auschwitz-Birkenau", ["Gallipoli Peninsula", "Changi Prison", "Kokoda Village"], "Over a million people were murdered there."],
      ["Besides Jews, which group did the Nazis also persecute and murder?", "Roma people", ["British soldiers only", "Australian farmers", "Japanese diplomats"], "Roma, disabled people and others were also targeted."],
      ["What was the Warsaw Ghetto Uprising?", "An armed revolt by Jews against the Nazis in 1943", ["A celebration after Germany surrendered", "A protest against high food prices in Poland", "A British bombing raid on the city of Warsaw"], "An act of courageous resistance."],
      ["Who are the 'Righteous Among the Nations'?", "Non-Jews who risked their lives to save Jews", ["Nazi leaders who were tried after the war", "Allied soldiers who fought on D-Day", "The first leaders of the United Nations"], "Honoured by Yad Vashem in Israel."],
      ["What does 'genocide' mean?", "Deliberately destroying a national, ethnic or religious group", ["A long war fought between two neighbouring countries", "A disease that spreads very quickly through a population", "A law that is passed in order to protect minority groups"], "The term was coined in 1944."],
      ["What role did propaganda play in the Holocaust?", "It spread hatred and made persecution seem normal", ["It warned the whole world about the death camps", "It protected Jewish communities from any harm", "It had no effect at all on ordinary German people"], "Prejudice was deliberately encouraged."],
      ["Which international agreement followed the Holocaust?", "The 1948 Genocide Convention", ["The Treaty of Versailles", "The Paris Climate Agreement", "The Kyoto Protocol"], "It made genocide a crime under international law."]
    ] });

  add({ id: "h10h4", unit: "History", code: "The modern world · Levels 9–10", icon: "🪖", title: "Australia's war and the home front",
    learn: ["Australians in the Middle East and Pacific", "The threat to Australia in 1942", "Kokoda and Milne Bay", "Prisoners of war and the home front"],
    html: `<h3>Fighting abroad</h3><p>Australians fought in North Africa (the 'Rats of Tobruk', 1941) and later across the Pacific.</p>
      <h3>1942: war comes to Australia</h3>${timeline([["Dec 1941", "PM John Curtin says Australia now 'looks to America'"], ["15 Feb 1942", "Singapore falls; about 15 000 Australians become prisoners of war"], ["19 Feb 1942", "Japanese aircraft bomb Darwin"], ["May–Jun 1942", "Midget submarines attack Sydney Harbour"], ["Jul–Nov 1942", "Kokoda Track campaign in Papua"], ["Aug–Sep 1942", "Milne Bay: the first land defeat of Japanese forces in the war"]])}
      <h3>Prisoners of war</h3><p>POWs held by Japan suffered starvation, disease and brutality, including on the Burma–Thailand Railway and the Sandakan death marches in Borneo.</p>
      <h3>The home front</h3><ul><li>Rationing of food, clothing and petrol (from 1942)</li><li>Women took on jobs in factories, farms (Australian Women's Land Army) and the services</li><li>Government controlled jobs and industry; censorship of news</li><li>'Enemy aliens' (German, Italian, Japanese residents) were interned</li></ul>
      <div class="tip">💡 Curtin's turn to the USA marked a lasting shift in Australia's foreign policy away from Britain.</div>`,
    bank: [
      ["Which city was bombed by Japan on 19 February 1942?", "Darwin", ["Sydney", "Perth", "Brisbane"], "The first and deadliest attack on Australia."],
      ["What was the significance of the Battle of Milne Bay?", "It was Japan's first defeat on land in the war", ["It was the very first battle of WWI", "It brought the war in Europe to an end", "It was fought entirely at sea by navies"], "August–September 1942."],
      ["Where was the Kokoda Track campaign fought?", "Papua", ["Malaya", "Borneo", "Burma"], "Over rugged mountains in 1942."],
      ["What happened when Singapore fell in February 1942?", "About 15 000 Australians became prisoners", ["Japan surrendered to the Allied forces", "Australia captured most of Japan's navy", "The war in Europe finally came to an end"], "A major defeat for the Allies."],
      ["What did PM John Curtin's 1941 statement signal?", "Australia would look to the USA rather than Britain", ["Australia would leave the war immediately", "Australia would invade Japan all on its own", "Australia would join the Axis powers instead"], "A major shift in alliances."],
      ["What was rationing?", "Limiting how much food, clothing and fuel people could buy", ["Paying soldiers extra money for doing dangerous work", "Sending children overseas to keep them safe from bombs", "Making all the factories close down on the weekends"], "It ensured supplies for the war effort."],
      ["What was the Burma–Thailand Railway?", "A railway built by POWs in brutal conditions", ["A train line that ran from Sydney to Darwin", "A scenic railway built to carry tourists", "A route used to evacuate civilians to safety"], "Thousands died building it."],
      ["How did WWII change work for many Australian women?", "They took on jobs in factories, farms and the forces", ["They were banned from doing any kind of paid work", "They had to leave Australia for their own safety", "Nothing about women's work changed at all"], "e.g. the Australian Women's Land Army."],
      ["Who were the 'Rats of Tobruk'?", "Allied soldiers, many Australian, besieged in Libya", ["Japanese troops fighting on the Kokoda Track", "A ring of spies who worked secretly in Sydney", "Sailors trapped on a sunken submarine"], "They held out for months."],
      ["What was internment?", "Detaining residents with links to enemy nations", ["Sending soldiers home when the war ended", "Training new nurses for the army", "Teaching school children about the war"], "Germans, Italians and Japanese were interned."],
      ["What happened in Sydney Harbour in mid-1942?", "Japanese midget submarines attacked", ["The war in the Pacific officially ended", "The Australian navy was founded", "The UN was formed there"], "On 31 May–1 June 1942."]
    ] });

  add({ id: "h10h5", unit: "History", code: "Rights and freedoms · Levels 9–10", icon: "🕊️", title: "After the war: the UN and human rights",
    learn: ["The impact of WWII", "The founding of the United Nations", "The Universal Declaration of Human Rights", "Post-war migration to Australia"],
    html: `<h3>The cost</h3><p>WWII killed an estimated 70–85 million people, most of them civilians. Cities lay in ruins and millions were refugees.</p>
      <h3>The United Nations</h3><p>Founded in <b>1945</b> to keep world peace and promote cooperation. Australia was a founding member, and Australia's foreign minister <b>H.V. Evatt</b> was a strong voice for smaller nations.</p>
      <h3>Universal Declaration of Human Rights</h3><p>Adopted by the UN on <b>10 December 1948</b>, with Evatt as President of the General Assembly. It sets out 30 rights that belong to every person, such as freedom from torture and slavery, equality before the law, education and freedom of thought.</p>
      <h3>Post-war Australia</h3><ul><li><b>'Populate or perish'</b>: a huge migration program from 1945, first from Britain and war-torn Europe</li><li>Migrants built projects like the Snowy Mountains Scheme (1949–1974)</li><li>The White Australia policy was gradually dismantled from 1966 and ended by 1973</li></ul>
      <div class="tip">💡 The UDHR isn't a law itself, but it inspired many binding treaties and national laws.</div>`,
    bank: [
      ["When was the United Nations founded?", "1945", ["1919", "1939", "1965"], "After WWII ended."],
      ["What does the UDHR stand for?", "Universal Declaration of Human Rights", ["United Department of Human Resources", "Union for Democratic Human Reform", "Universal Defence of Home Regions"], "Adopted in 1948."],
      ["Which Australian was President of the UN General Assembly when the UDHR was adopted?", "H.V. Evatt", ["John Curtin", "Robert Menzies", "Edmund Barton"], "Evatt championed human rights."],
      ["How many articles (rights) does the UDHR contain?", "30", ["10", "100", "3"], "From the right to life to freedom of thought."],
      ["What was the main purpose of the UN?", "To maintain international peace and security", ["To run the economy of every country", "To replace all the national governments", "To organise and run the Olympic Games"], "Also to promote cooperation and rights."],
      ["What did the slogan 'populate or perish' mean?", "Australia needed more people to be secure", ["Australia should reduce its population", "Migrants were not welcome in Australia", "Farmers needed to grow a lot more food"], "It drove post-war migration."],
      ["Which major project relied heavily on post-war migrant workers?", "The Snowy Mountains Scheme", ["The Sydney Opera House roof", "The Burma–Thailand Railway", "The Great Wall of China"], "It built dams and power stations."],
      ["When was the White Australia policy finally ended?", "By 1973", ["In 1901", "In 1945", "In 2008"], "The Whitlam government removed race from migration rules."],
      ["Is the UDHR itself a binding law?", "No, but it inspired many binding laws", ["Yes, every country must obey it by law", "Yes, but only for countries in Europe", "No, and it has had no influence at all"], "It's a declaration of principles."],
      ["Roughly how many people died in WWII?", "70–85 million", ["7–8 million", "700 000", "1–2 million"], "Most were civilians."],
      ["Which right is included in the UDHR?", "Freedom from torture", ["The right to own a car", "The right to free holidays", "The right to vote in every country's elections"], "Article 5."]
    ] });

  add({ id: "h10h6", unit: "History", code: "Rights and freedoms · Levels 9–10", icon: "✊", title: "The US civil rights movement",
    learn: ["Segregation and 'Jim Crow' laws", "Key events and leaders", "Methods: non-violent protest", "Influence on movements around the world"],
    html: `<h3>Segregation</h3><p>In the southern USA, 'Jim Crow' laws separated Black and white Americans in schools, transport, restaurants and more. Many Black Americans were also blocked from voting.</p>
      <h3>Key events</h3>${timeline([["1954", "Brown v. Board of Education: segregated schools ruled unconstitutional"], ["1955–56", "Montgomery Bus Boycott after Rosa Parks refuses to give up her seat"], ["1960", "Sit-ins at segregated lunch counters"], ["1963", "March on Washington; Martin Luther King Jr's 'I Have a Dream' speech"], ["1964", "Civil Rights Act bans discrimination in public places and employment"], ["1965", "Voting Rights Act protects Black Americans' right to vote"]])}
      <h3>Methods</h3><p>Most activists used <b>non-violent direct action</b>: boycotts, sit-ins, marches and freedom rides. Others, like Malcolm X, argued for self-defence and Black pride.</p>
      <h3>Global influence</h3><p>The movement inspired activists worldwide, including Charles Perkins and the 1965 Freedom Ride in Australia.</p>
      <div class="tip">💡 Ask how effective each method was, and why media coverage mattered so much.</div>`,
    bank: [
      ["What were 'Jim Crow' laws?", "Laws enforcing segregation in the southern USA", ["Laws protecting the rights of poor farmers", "Laws giving every adult the right to vote", "Laws about how to train and pay soldiers"], "They separated Black and white Americans."],
      ["What did Brown v. Board of Education (1954) decide?", "Segregated schools were unconstitutional", ["All schools should charge fees", "Only white children could attend college", "Buses must be segregated"], "A landmark Supreme Court ruling."],
      ["What sparked the Montgomery Bus Boycott?", "Rosa Parks refusing to give up her bus seat", ["A new city law that banned all buses", "A big rise in the price of bus tickets", "A strike by the local bus drivers' union"], "Montgomery, Alabama, 1955."],
      ["Which leader gave the 'I Have a Dream' speech in 1963?", "Martin Luther King Jr", ["Malcolm X", "John F. Kennedy", "Barack Obama"], "At the March on Washington."],
      ["What did the Civil Rights Act of 1964 do?", "Banned discrimination in public places and jobs", ["Gave women the vote for the very first time", "Officially ended the Second World War", "Created the United Nations in New York City"], "A major legal victory."],
      ["What was a sit-in?", "Peacefully occupying a segregated place in protest", ["Sitting a test in order to become a citizen", "A private meeting between two presidents", "A violent riot in the centre of a city"], "e.g. lunch counters in 1960."],
      ["Which method did most civil rights activists use?", "Non-violent direct action", ["Armed rebellion", "Secret bombings", "Leaving the country"], "Marches, boycotts and sit-ins."],
      ["What did the Voting Rights Act of 1965 protect?", "Black Americans' right to vote", ["The right to own land", "Freedom of religion", "The right to a free education"], "It banned tactics like literacy tests."],
      ["Why was TV coverage important to the movement?", "It showed the nation the violence protesters faced", ["It kept all of the protests completely secret", "It stopped people from joining the marches", "It replaced the need for any new civil laws"], "Public sympathy grew."],
      ["Which Australian movement was inspired by the US civil rights movement?", "The 1965 Freedom Ride", ["The Eureka Stockade", "The gold rushes", "The Overland Telegraph"], "Led by Charles Perkins."],
      ["How did Malcolm X's views differ from Martin Luther King Jr's?", "He accepted self-defence and stressed Black pride", ["He wanted complete segregation by law", "He opposed any change to American law", "He was an elected member of the US Congress"], "He criticised strict non-violence."]
    ] });

  add({ id: "h10h7", unit: "History", code: "Rights and freedoms · Levels 9–10", icon: "🖤", title: "First Nations rights and freedoms in Australia",
    learn: ["Protest from the Day of Mourning to the Freedom Ride", "The Wave Hill Walk-off and land rights", "The 1967 referendum", "Mabo, Bringing Them Home and the Apology"],
    html: `<h3>Key milestones</h3>${timeline([["1938", "Day of Mourning on 26 January, organised by Aboriginal activists in Sydney"], ["1962", "All Aboriginal and Torres Strait Islander people gain the right to vote in federal elections"], ["1965", "Freedom Ride through NSW towns led by Charles Perkins exposes segregation"], ["1966", "Wave Hill Walk-off: Gurindji workers led by Vincent Lingiari strike for wages and land"], ["1967", "Referendum: over 90% vote Yes to count Aboriginal people in the census and let the Commonwealth make laws for them"], ["1972", "Aboriginal Tent Embassy set up outside Parliament House in Canberra"], ["1975", "PM Gough Whitlam hands back Gurindji land; Racial Discrimination Act passed"], ["1992", "Mabo decision: the High Court rejects terra nullius"], ["1997", "Bringing Them Home report on the Stolen Generations"], ["2008", "National Apology to the Stolen Generations by PM Kevin Rudd"]])}
      <h3>Terra nullius</h3><p>'Land belonging to no one': the false legal idea that justified taking land without treaty. Eddie Mabo's case proved Meriam people's continuous connection to their land, leading to <b>native title</b>.</p>
      <h3>The Stolen Generations</h3><p>From the late 1800s to the 1970s, governments and churches forcibly removed many Aboriginal and Torres Strait Islander children from their families. The effects are still felt today.</p>
      <div class="tip">💡 These rights were won through decades of First Nations activism, not simply given.</div>`,
    bank: [
      ["What was the Day of Mourning (26 January 1938)?", "An Aboriginal protest on the 150th anniversary of British arrival", ["A national holiday held to mark the end of the Second World War", "The day that Federal Parliament first met in the city of Canberra", "A big celebration of the gold rushes held in Ballarat and Bendigo"], "Activists called for full citizenship rights."],
      ["Who led the 1965 Freedom Ride?", "Charles Perkins", ["Eddie Mabo", "Vincent Lingiari", "Gough Whitlam"], "University students toured NSW towns."],
      ["What did the Gurindji people's Wave Hill Walk-off (1966) demand?", "Fair wages and the return of their land", ["Higher prices for cattle exports", "A new railway line to Darwin", "The right to leave Australia"], "Led by Vincent Lingiari."],
      ["What did the 1967 referendum change?", "Aboriginal people were counted in the census and under federal laws", ["Aboriginal people gained the right to vote for the very first time", "Australia stopped being a monarchy and became a republic", "Native title was created by law for all of Australia's land"], "Over 90% voted Yes."],
      ["When did all Aboriginal and Torres Strait Islander people gain the right to vote in federal elections?", "1962", ["1901", "1967", "1992"], "A common misconception is 1967."],
      ["What did the Mabo decision (1992) overturn?", "The idea of terra nullius", ["The White Australia policy", "The 1967 referendum result", "The right to vote"], "It recognised native title."],
      ["Who were the Stolen Generations?", "First Nations children forcibly removed from their families", ["Soldiers who went missing in action during the Second World War", "Migrants who arrived in Australia from Europe after 1945", "Workers who lost their jobs during the Great Depression"], "Documented in the 1997 Bringing Them Home report."],
      ["Which Prime Minister delivered the National Apology in 2008?", "Kevin Rudd", ["John Howard", "Gough Whitlam", "Bob Hawke"], "13 February 2008."],
      ["What is the Aboriginal Tent Embassy?", "A land rights protest site outside Parliament House", ["An embassy run by a foreign country in Canberra", "A government office that helps newly arrived migrants", "A museum of Aboriginal art in the centre of Sydney"], "Set up in 1972."],
      ["What does 'terra nullius' mean?", "Land belonging to no one", ["Land owned by the King", "Land used only for farming", "Land shared by two countries"], "A false legal idea used to justify colonisation."],
      ["What famous gesture did Gough Whitlam make in 1975?", "Pouring soil into Vincent Lingiari's hand", ["Raising a new flag over Darwin", "Signing a treaty with Japan", "Opening the Snowy Mountains Scheme"], "Symbolising the return of Gurindji land."]
    ] });
  /* ===================== GEOGRAPHY ===================== */
  add({ id: "h10g1", unit: "Geography", code: "Environmental change · Levels 9–10", icon: "🌱", title: "Environmental change and human impact",
    learn: ["Types of environmental change", "Human causes of change", "Land, water, coastal and atmospheric environments", "Interconnections between people and environments"],
    html: `<h3>What changes environments?</h3>${grid([box("<b>Natural causes</b><br>volcanoes, droughts, bushfires, climate cycles"), box("<b>Human causes</b><br>land clearing, urban growth, pollution, overuse of water, greenhouse gas emissions")], 200)}
      <h3>Examples</h3><table class="tbtable"><tr><th>Land</th><td>clearing causes erosion and dryland salinity (salt rising to the surface)</td></tr><tr><th>Inland water</th><td>over-extraction for irrigation reduces river flows and harms wetlands</td></tr><tr><th>Coasts</th><td>development, rising seas and storms speed up erosion</td></tr><tr><th>Marine</th><td>warming seas cause coral bleaching on the Great Barrier Reef</td></tr><tr><th>Urban</th><td>concrete creates 'urban heat islands'</td></tr></table>
      <h3>Interconnections</h3><p>Changes ripple outward: clearing trees upstream can increase flooding and sediment downstream, which affects fishing and farming communities.</p>
      <h3>First Nations knowledge</h3><p>Cultural burning (cool, low-intensity fires) has managed Country for tens of thousands of years and is now used to reduce bushfire risk.</p>
      <div class="tip">💡 Use the SPICESS concepts: space, place, interconnection, change, environment, sustainability, scale.</div>`,
    bank: [
      ["What is dryland salinity?", "Salt rising to the surface after vegetation is cleared", ["Salt water flooding inland from the ocean", "Salt added to farmland as a type of fertiliser", "Salt that is mined from dry inland lake beds"], "Rising water tables bring salt up."],
      ["What causes coral bleaching?", "Warming sea temperatures stressing the coral", ["Too many fish eating the coral", "Cold winter storms on the reef", "Divers touching the coral by mistake"], "Coral expels the algae it relies on."],
      ["What is an 'urban heat island'?", "A city area that is hotter than its surroundings", ["An island where new cities are being built", "A cool, shady park in the middle of a city", "A hot desert area right next to a city"], "Concrete and asphalt absorb heat."],
      ["Which is a human cause of environmental change?", "Land clearing for farming", ["A volcanic eruption", "A natural drought cycle", "A lightning-strike bushfire"], "People clear vegetation."],
      ["How can clearing trees upstream affect people downstream?", "More flooding and sediment in the river", ["Cleaner river water and many more fish", "No effect at all on the river downstream", "Lower average temperatures in the town"], "An example of interconnection."],
      ["What is cultural burning?", "Cool, low-intensity fires First Nations peoples use to manage land", ["Burning household rubbish in large open pits outside a town", "A type of very hot bushfire that is started by lightning", "Fireworks and bonfires that are used in cultural festivals"], "It reduces fuel and supports biodiversity."],
      ["What harm can over-extraction of river water cause?", "Reduced flows that damage wetlands and wildlife", ["Rivers becoming much deeper and faster flowing", "Many more fish breeding along the river", "Cleaner, fresher water for towns downstream"], "Common in the Murray–Darling Basin."],
      ["What does 'interconnection' mean in geography?", "How places, people and environments affect one another", ["The speed of the internet connection in a region", "The network of roads between two country towns", "The official border line between two countries"], "Changes in one place affect others."],
      ["Which environment does coastal erosion affect?", "Beaches and shorelines", ["Deserts far inland", "Mountain glaciers", "Underground aquifers"], "Waves, storms and rising seas wear away coasts."],
      ["Which is a natural cause of environmental change?", "A volcanic eruption", ["Building a new freeway", "Clearing a rainforest", "Dumping waste in a river"], "Natural processes also change environments."],
      ["What does 'sustainability' mean?", "Meeting today's needs without harming future generations", ["Using up resources as quickly as we possibly can", "Keeping an environment exactly the same forever", "Stopping all farming and industry everywhere"], "A key geographical concept."]
    ] });

  add({ id: "h10g2", unit: "Geography", code: "Environmental change · Levels 9–10", icon: "🛠️", title: "Managing environmental change",
    learn: ["Management strategies and who decides", "Case study: the Murray–Darling Basin", "Coastal management options", "Evaluating strategies"],
    html: `<h3>Who manages?</h3><p>Governments, councils, businesses, First Nations groups, scientists, farmers and community groups all play a role, and they often disagree.</p>
      <h3>Case study: the Murray–Darling Basin</h3><p>Australia's largest river system supplies water for towns and about 40% of the nation's agricultural production. Over-extraction caused dying red gum forests, algal blooms and fish kills. The <b>Murray–Darling Basin Plan</b> (2012) sets sustainable limits and buys back water for the environment. Farmers, towns and environmentalists still debate the balance.</p>
      <h3>Coastal management</h3><table class="tbtable"><tr><th>Hard engineering</th><td>sea walls, groynes, rock walls: strong but costly, and can shift erosion elsewhere</td></tr><tr><th>Soft engineering</th><td>beach nourishment (adding sand), dune planting: more natural but needs repeating</td></tr><tr><th>Planned retreat</th><td>moving buildings back from the coast over time</td></tr></table>
      <h3>Evaluating</h3><p>Weigh environmental, economic and social effects (and who wins and loses), over the short and long term.</p>
      <div class="tip">💡 Strong answers recommend a strategy and justify it with evidence, admitting its downsides.</div>`,
    bank: [
      ["What is a groyne?", "A wall built out to sea to trap sand", ["A dam that holds back a river", "A sand dune planted with grass", "A boat used to dredge harbours"], "A hard engineering strategy."],
      ["What is beach nourishment?", "Adding sand to a beach to replace what's eroded", ["Feeding the fish that live near a beach", "Building a sea wall along the shore", "Banning swimming on a beach"], "A soft engineering strategy."],
      ["What is a downside of hard engineering like sea walls?", "It's costly and can shift erosion along the coast", ["It is completely free to build and maintain", "It has no effect on coastal erosion at all", "It always looks natural and blends in"], "Waves may scour beside the wall."],
      ["What is 'planned retreat'?", "Moving buildings back from an eroding coast", ["Sending soldiers away from a battle zone", "Closing the beaches during big storms", "Building new homes even closer to the sea"], "Accepting the coast will move."],
      ["What problem did the Murray–Darling Basin Plan try to fix?", "Too much water taken from the rivers", ["Too much rain falling in the basin", "Too few towns along the river", "Rivers that were too cold for fish"], "It set sustainable diversion limits."],
      ["Roughly what share of Australia's agricultural production comes from the Murray–Darling Basin?", "About 40 per cent", ["About 4 per cent", "About 90 per cent", "None of it"], "It's vital for farming."],
      ["Why do groups disagree about water management in the Murray–Darling?", "Farmers, towns and the environment all need the water", ["Nobody actually uses any water from the rivers", "The rivers are all owned by one single person", "Everyone already agrees on every single decision"], "Competing needs create conflict."],
      ["What should a strong evaluation of a strategy consider?", "Environmental, economic and social effects", ["Only how much the strategy costs", "Only what the local mayor thinks", "Only how the strategy looks in photos"], "Balanced criteria."],
      ["Which is a soft engineering strategy?", "Planting vegetation on dunes", ["Building a concrete sea wall", "Placing large rock walls", "Constructing a steel barrier"], "Plants stabilise sand naturally."],
      ["Which signs showed the Murray–Darling was under stress?", "Dying red gums, algal blooms and fish kills", ["Rising fish numbers and clear water", "New forests growing along the banks", "More birds than ever before"], "Signs of over-extraction and drought."],
      ["Why might a council choose soft engineering over hard engineering?", "It's cheaper and works with natural processes", ["It lasts forever with no maintenance", "It's always stronger than concrete walls", "It stops all erosion everywhere for good"], "But it needs repeating."]
    ] });

  add({ id: "h10g3", unit: "Geography", code: "Human wellbeing · Levels 9–10", icon: "📊", title: "Measuring human wellbeing",
    learn: ["What 'wellbeing' means", "GDP per capita and its limits", "The Human Development Index", "Mapping differences between and within countries"],
    html: `<h3>What is wellbeing?</h3><p>Wellbeing is the quality of people's lives: health, education, income, safety, freedom, housing and connection to community and environment.</p>
      <h3>Measures</h3><table class="tbtable"><tr><th>GDP per capita</th><td>total value of a country's output ÷ population. Easy to compare, but ignores inequality and non-money factors</td></tr><tr><th>Human Development Index (HDI)</th><td>combines life expectancy, education (years of schooling) and income; scores from 0 to 1</td></tr><tr><th>Other indicators</th><td>infant mortality, literacy, access to clean water, happiness surveys</td></tr></table>
      <h3>Spatial patterns</h3><p>Choropleth maps show HDI is generally higher in Europe, North America, East Asia and Australia, and lower in parts of sub-Saharan Africa and South Asia.</p>
      <h3>Differences within countries</h3><p>Australia ranks very high on HDI, but outcomes vary between cities and remote areas, and First Nations Australians have a life expectancy gap that the Closing the Gap agreement aims to close.</p>
      <div class="tip">💡 Always ask what a measure leaves out. Two countries with equal GDP per capita can have very different lives for ordinary people.</div>`,
    bank: [
      ["What three things does the Human Development Index combine?", "Life expectancy, education and income", ["Population, area and rainfall", "Exports, imports and tourism", "Crime, traffic and pollution"], "HDI scores range from 0 to 1."],
      ["What is GDP per capita?", "A country's total output divided by its population", ["The number of people in a country's capital", "A country's total land area per person", "The average age of a country's people"], "A common income measure."],
      ["What is a weakness of GDP per capita as a wellbeing measure?", "It ignores inequality and non-money factors", ["It can't actually be measured at all", "It is exactly the same for every country", "It only counts the children in a country"], "Averages hide who gets the money."],
      ["What does an HDI score close to 1 indicate?", "Very high human development", ["Very low human development", "A very small population", "A country at war"], "Australia scores close to 1."],
      ["Which indicator measures deaths of babies under one year old?", "Infant mortality rate", ["Literacy rate", "Birth rate", "Life expectancy"], "A sensitive sign of health care quality."],
      ["What type of map shades regions by data values, like HDI?", "A choropleth map", ["A topographic map", "A street directory", "A weather radar"], "Darker shading usually means higher values."],
      ["Which region generally has lower HDI scores?", "Parts of sub-Saharan Africa", ["Western Europe", "Scandinavia", "Australia and New Zealand"], "Due to factors including poverty and conflict."],
      ["Why might wellbeing differ within Australia?", "Access to services varies between cities and remote areas", ["Every Australian has exactly the same kind of life", "Remote areas always have many more hospitals", "Wellbeing can't be measured anywhere in Australia"], "Distance affects health and education access."],
      ["What does 'Closing the Gap' aim to do?", "Reduce gaps in outcomes for First Nations people", ["Close Australia's borders to all new migrants", "Reduce the gap between the two coastlines", "Shut down the small schools in rural towns"], "Targets include health, education and justice."],
      ["Which is a non-material aspect of wellbeing?", "Freedom and safety", ["Car ownership", "Household income", "Number of televisions"], "Not all wellbeing is about money."],
      ["Two countries have the same GDP per capita. Why might their wellbeing differ?", "Income may be shared very differently", ["GDP per capita always tells the full story", "They must have identical health systems", "Their populations must be the same size"], "Inequality matters."]
    ] });

  add({ id: "h10g4", unit: "Geography", code: "Human wellbeing · Levels 9–10", icon: "🤲", title: "Improving wellbeing",
    learn: ["Causes of low wellbeing", "The Sustainable Development Goals", "Aid: types and debates", "Programs that improve wellbeing"],
    html: `<h3>Why does wellbeing vary?</h3><p>Factors include conflict, poor governance and corruption, debt, natural disasters, disease, lack of education, discrimination, and the legacies of colonialism.</p>
      <h3>The Sustainable Development Goals</h3><p>In 2015, UN members agreed on <b>17 SDGs</b> to reach by 2030, such as No Poverty, Zero Hunger, Quality Education, Gender Equality, Clean Water and Climate Action.</p>
      <h3>Aid</h3><table class="tbtable"><tr><th>Emergency aid</th><td>short-term help after disasters: food, shelter, medicine</td></tr><tr><th>Development aid</th><td>long-term projects: schools, clean water, training</td></tr><tr><th>Bilateral</th><td>one government to another</td></tr><tr><th>Non-government (NGO)</th><td>charities and community groups</td></tr></table>
      <h3>What works?</h3><p>Programs that involve local communities, build local skills and target root causes (like educating girls or providing clean water) tend to have lasting effects. Microfinance (small loans to start businesses) has helped many, though results are mixed.</p>
      <div class="tip">💡 Evaluate aid by asking: is it sustainable, is it what the community wants, and does it build independence?</div>`,
    bank: [
      ["How many Sustainable Development Goals are there?", "17", ["8", "10", "30"], "Adopted in 2015, target date 2030."],
      ["By what year are the SDGs meant to be achieved?", "2030", ["2020", "2050", "2100"], "They followed the earlier Millennium Development Goals."],
      ["What is emergency aid?", "Short-term help after a disaster", ["Long-term school building programs", "Loans to start a small business", "Training doctors over many years"], "Food, water, shelter and medicine."],
      ["What is development aid?", "Long-term projects that build local capacity", ["Food delivered straight after a big flood", "Money spent on buying military weapons", "Advertising tourism in other countries"], "e.g. schools and clean water systems."],
      ["What is an NGO?", "A non-government organisation, like a charity", ["A national government office in Canberra", "A type of low-interest loan from a bank", "A UN peacekeeping military force"], "e.g. Red Cross, Oxfam."],
      ["What is microfinance?", "Small loans to help people start businesses", ["Very large loans given to governments", "Free money given to every single citizen", "A type of tiny bank building in a village"], "Popularised in Bangladesh."],
      ["Which factor can lower a country's wellbeing?", "Ongoing armed conflict", ["A stable government", "High literacy rates", "Clean drinking water"], "Conflict destroys services and livelihoods."],
      ["Why is educating girls considered so effective?", "It improves health, income and opportunity for families", ["It reduces the number of schools a country needs", "It only benefits the girls themselves and nobody else", "It has no measurable effects on a community"], "One of the highest-impact investments."],
      ["What makes an aid project more likely to succeed long-term?", "Involving locals and building local skills", ["Imposing it without asking any locals", "Running it for just one week at a time", "Using only workers flown in from overseas"], "Community ownership matters."],
      ["What is bilateral aid?", "Aid given directly from one government to another", ["Aid from many different countries pooled together", "Aid that is given only by charities and churches", "Aid that must be repaid twice over by a country"], "e.g. Australia to Papua New Guinea."],
      ["Which is one of the SDGs?", "Clean Water and Sanitation", ["Faster Internet for All", "More Cars in Cities", "Bigger Sports Stadiums"], "SDG 6."]
    ] });

  /* ===================== CIVICS AND CITIZENSHIP ===================== */
  add({ id: "h10c1", unit: "Civics and Citizenship", code: "Government and democracy · Levels 9–10", icon: "🏛️", title: "The Constitution, the High Court and referendums",
    learn: ["What the Australian Constitution does", "Separation of powers", "The role of the High Court", "Changing the Constitution by referendum"],
    html: `<h3>The rulebook</h3><p>The <b>Australian Constitution</b> came into effect on 1 January 1901 when the colonies federated. It sets up the Parliament, the executive and the courts, and divides powers between the Commonwealth and the states.</p>
      <h3>Separation of powers</h3><table class="tbtable"><tr><th>Legislature</th><td>Parliament makes laws</td></tr><tr><th>Executive</th><td>Governor-General, Prime Minister and ministers carry out laws</td></tr><tr><th>Judiciary</th><td>courts interpret and apply laws</td></tr></table><p>Splitting power stops any one group from having too much.</p>
      <h3>The High Court</h3><p>Australia's highest court interprets the Constitution and can strike down laws that go beyond Parliament's powers.</p>
      <h3>Referendums</h3><p>The Constitution can only be changed by a <b>referendum</b> with a <b>double majority</b>: a majority of voters nationally <b>and</b> a majority of voters in at least four of the six states. Only 8 of 45 proposals have succeeded, including 1967. The 2023 referendum on an Indigenous Voice to Parliament did not pass.</p>
      <div class="tip">💡 Australia has no national bill of rights. Some rights are protected in the Constitution, and others by ordinary laws (Victoria has its own Charter of Human Rights).</div>`,
    bank: [
      ["When did the Australian Constitution come into effect?", "1 January 1901", ["26 January 1788", "1 January 1945", "11 November 1975"], "Federation."],
      ["What is the 'double majority' needed to change the Constitution?", "A national majority plus majorities in at least four states", ["Two-thirds of the members of the House of Representatives", "Approval from the Governor-General on two separate days", "A majority of votes in the Senate, but not the House"], "Set out in section 128."],
      ["Which branch of government makes laws?", "The legislature (Parliament)", ["The executive branch", "The judiciary (courts)", "The public service"], "Parliament debates and passes laws."],
      ["What is the role of the judiciary?", "To interpret and apply the law in courts", ["To make new laws in Parliament", "To collect taxes from all citizens", "To command Australia's armed forces"], "Courts are independent."],
      ["Why is the separation of powers important?", "It stops any one group having too much power", ["It lets the Prime Minister make all decisions", "It joins all three branches into one", "It means courts write the laws"], "Checks and balances."],
      ["What can the High Court do with a law that goes beyond Parliament's powers?", "Declare it invalid", ["Make it twice as strong", "Send it to the Queen to sign", "Turn it into a referendum"], "It interprets the Constitution."],
      ["How many referendum proposals have succeeded in Australia?", "8 out of 45", ["45 out of 45", "1 out of 8", "20 out of 45"], "Changing the Constitution is hard."],
      ["Does Australia have a national bill of rights?", "No, rights are protected in other ways", ["Yes, it was added in 1901", "Yes, it was added in 1967", "Yes, it is part of every state's laws"], "Victoria has its own Charter."],
      ["Who is part of the executive branch?", "The Prime Minister and ministers", ["High Court judges", "Magistrates in local courts", "Jury members"], "Along with the Governor-General."],
      ["What was the result of the 2023 Voice to Parliament referendum?", "It did not pass", ["It passed in every state", "It was cancelled before the vote", "It passed by a double majority"], "A majority voted No nationally and in every state."],
      ["What does the Constitution divide between the Commonwealth and the states?", "Law-making powers", ["Sports teams", "School holidays", "Public transport tickets"], "e.g. defence is federal; schools are mainly state."]
    ] });

  add({ id: "h10c2", unit: "Civics and Citizenship", code: "Laws and citizens · Levels 9–10", icon: "⚖️", title: "Principles of Australia's legal system",
    learn: ["The rule of law", "Presumption of innocence and a fair trial", "Criminal and civil cases", "Comparing with another country's system"],
    html: `<h3>Key principles</h3><table class="tbtable"><tr><th>Rule of law</th><td>everyone, including the government, must obey the law</td></tr><tr><th>Presumption of innocence</th><td>an accused person is innocent until proven guilty</td></tr><tr><th>Right to a fair trial</th><td>an independent judge, a chance to answer charges, legal representation</td></tr><tr><th>Equality before the law</th><td>the same laws apply to everyone</td></tr><tr><th>Independent judiciary</th><td>judges free from political pressure</td></tr></table>
      <h3>Criminal vs civil</h3>${grid([box("<b>Criminal</b><br>the state prosecutes a crime; proof <b>beyond reasonable doubt</b>"), box("<b>Civil</b><br>disputes between people or groups; proof <b>on the balance of probabilities</b>")], 200)}
      <h3>Juries</h3><p>In serious criminal trials, a jury of 12 citizens decides guilt; the judge decides the sentence.</p>
      <h3>Comparing systems</h3><p>Australia's common-law system (from Britain) builds law from Parliament and past court decisions (precedent). Many countries, such as Indonesia and France, use civil-law systems based mainly on written codes. Some countries have a constitutional bill of rights, like the USA.</p>
      <div class="tip">💡 These principles protect people from the abuse of power by governments.</div>`,
    bank: [
      ["What does the 'rule of law' mean?", "Everyone, even the government, must obey the law", ["The Prime Minister can ignore any law at all", "Only police officers have to obey the laws", "Laws apply only to adults who are over 21"], "No one is above the law."],
      ["What is the presumption of innocence?", "An accused person is innocent until proven guilty", ["An accused person must prove they're innocent", "Police decide who is guilty", "Everyone arrested is guilty"], "The prosecution must prove guilt."],
      ["What standard of proof is needed in a criminal trial?", "Beyond reasonable doubt", ["On the balance of probabilities", "Any suspicion at all", "A majority vote of the public"], "A very high standard."],
      ["What standard of proof applies in a civil case?", "On the balance of probabilities", ["Beyond reasonable doubt", "Absolute certainty", "A confession from both sides"], "More likely than not."],
      ["Who decides guilt in a serious criminal jury trial?", "A jury of 12 citizens", ["The Prime Minister", "The police officer in charge", "The victim's family"], "The judge decides the sentence."],
      ["Why is an independent judiciary important?", "Judges can decide cases free from political pressure", ["Judges can make up and collect brand-new taxes", "Judges must follow the PM's personal orders", "It lets judges run all of the national elections"], "It protects fairness."],
      ["Which is a civil case?", "A dispute over a broken contract", ["A trial for murder", "A charge of armed robbery", "A drink-driving offence"], "Civil law covers disputes between parties."],
      ["What is precedent?", "Earlier court decisions guiding later cases", ["A new law passed by Parliament", "The first person to speak in a court", "A punishment given to a criminal"], "Key to common-law systems."],
      ["Australia's legal system is based on which tradition?", "The common-law tradition from Britain", ["The civil-law code of France", "Religious law and nothing else", "Military law from the army"], "Brought by British colonisation."],
      ["What does 'equality before the law' mean?", "The same laws apply to everyone equally", ["Everyone earns the same income", "Everyone must have the same job", "Laws change for wealthy people"], "No special treatment."],
      ["Which country has a bill of rights in its constitution?", "The United States", ["Australia", "The United Kingdom", "New Zealand"], "The US Bill of Rights (1791)."]
    ] });

  add({ id: "h10c3", unit: "Civics and Citizenship", code: "Government and democracy · Levels 9–10", icon: "🌏", title: "Australia's global roles and obligations",
    learn: ["Australia and the United Nations", "International treaties and obligations", "Peacekeeping, aid and alliances", "Debates about Australia's global responsibilities"],
    html: `<h3>Australia in the world</h3><p>Australia was a founding member of the United Nations in 1945 and has served on the UN Security Council several times.</p>
      <h3>Treaties</h3><p>When Australia signs and ratifies an international treaty, it agrees to meet its obligations, usually by passing domestic laws.</p><table class="tbtable"><tr><th>Refugee Convention (1951)</th><td>protects people fleeing persecution</td></tr><tr><th>Convention on the Rights of the Child</th><td>children's rights to protection, education and a voice</td></tr><tr><th>Paris Agreement (2015)</th><td>limiting global warming through emissions targets</td></tr></table>
      <h3>Roles</h3><ul><li><b>Peacekeeping</b>: Australia has contributed to UN missions since 1947, including in East Timor (Timor-Leste).</li><li><b>Aid</b>: especially in the Indo-Pacific region.</li><li><b>Alliances</b>: such as ANZUS (with the USA and New Zealand, 1951).</li></ul>
      <h3>Debates</h3><p>Australians debate how much aid to give, how to treat people seeking asylum, and how fast to cut emissions. These involve balancing national interests with global responsibilities.</p>
      <div class="tip">💡 International law depends largely on countries choosing to follow it. There is no world police force.</div>`,
    bank: [
      ["When did Australia become a member of the United Nations?", "1945, as a founding member", ["1901, at Federation", "1967, after the referendum", "2000, for the Sydney Olympics"], "Australia helped draft the UN Charter."],
      ["What does it mean to 'ratify' a treaty?", "To formally agree to be bound by it", ["To cancel a treaty already signed", "To translate a treaty into English", "To write a brand-new treaty"], "Ratification creates obligations."],
      ["What does the Refugee Convention protect?", "People fleeing persecution", ["Tourists on holiday overseas", "Companies trading internationally", "Soldiers fighting in wars"], "Australia signed it in 1954."],
      ["What is the main aim of the Paris Agreement?", "To limit global warming", ["To end the Second World War", "To create the European Union", "To set the price of oil"], "Adopted in 2015."],
      ["What is the ANZUS treaty?", "A security alliance of Australia, NZ and the USA", ["A trade deal between Australia, China and Japan", "An international agreement to ban all whaling", "A sports exchange program for school students"], "Signed in 1951."],
      ["Where did Australia lead a major peacekeeping mission in 1999?", "East Timor (Timor-Leste)", ["The Falkland Islands", "Iceland and Greenland", "Northern Canada"], "INTERFET helped restore security."],
      ["How do treaties usually affect Australian law?", "Parliament passes laws to meet the obligations", ["Treaties automatically replace the Constitution", "The UN writes Australia's laws", "They have no effect on any law"], "Treaties are implemented domestically."],
      ["Which region receives much of Australia's foreign aid?", "The Indo-Pacific", ["South America", "Western Europe", "North America"], "Neighbours such as Papua New Guinea and Pacific nations."],
      ["Why is international law hard to enforce?", "There's no world government or police force", ["Every country must obey it instantly", "It is enforced by the Australian army", "It only applies to small countries"], "It relies on cooperation and pressure."],
      ["Which convention focuses on the rights of people under 18?", "The Convention on the Rights of the Child", ["The 1951 Convention on Refugees", "The Paris Agreement on climate change", "The Kyoto Protocol on emissions"], "The most widely ratified human rights treaty."],
      ["What is an example of balancing national interest and global responsibility?", "Deciding how quickly to cut emissions", ["Choosing the colour of the flag", "Picking the national anthem", "Setting school holiday dates"], "Economic and global concerns compete."]
    ] });

  /* ===================== ECONOMICS AND BUSINESS ===================== */
  add({ id: "h10e1", unit: "Economics and Business", code: "Economic performance · Levels 9–10", icon: "📈", title: "Economic performance and living standards",
    learn: ["Measuring the economy: GDP and growth", "Unemployment", "Inflation and the CPI", "Material and non-material living standards"],
    html: `<h3>Key indicators</h3><table class="tbtable"><tr><th>GDP</th><td>total value of goods and services produced in a year</td></tr><tr><th>Economic growth</th><td>the % increase in real GDP</td></tr><tr><th>Unemployment rate</th><td>% of the labour force without work but actively looking</td></tr><tr><th>Inflation</th><td>the general rise in prices, measured by the Consumer Price Index (CPI)</td></tr></table>
      <h3>The business cycle</h3>${flow(["Boom", "Downturn", "Recession", "Recovery"])}<p>A recession is commonly defined as two quarters in a row of falling GDP.</p>
      <h3>Living standards</h3>${grid([box("<b>Material</b><br>income, goods and services, housing"), box("<b>Non-material</b><br>health, education, freedom, environment, leisure, safety")], 200)}
      <h3>Inflation's impact</h3><p>If wages rise 3% but prices rise 5%, people's <b>real</b> income falls: they can buy less.</p>
      <div class="tip">💡 The Reserve Bank aims to keep inflation between 2% and 3% on average.</div>`,
    bank: [
      ["What does GDP measure?", "The total value of goods and services produced", ["The total amount of money in all the banks", "The number of people who have jobs", "The price of a typical house in a city"], "Gross Domestic Product."],
      ["What is inflation?", "A general rise in prices over time", ["A fall in the number of jobs", "An increase in the population", "A drop in interest rates"], "Measured by the CPI."],
      ["What does the unemployment rate measure?", "The % of the labour force without work but looking", ["The % of all people in the country who are retired", "The % of school-age children not going to school", "The % of all workers who are working part-time"], "Labour force = employed + unemployed."],
      ["What is a common definition of a recession?", "Two quarters in a row of falling GDP", ["One day of falling share prices", "A year of rising prices", "Any month with high unemployment"], "Quarters are three-month periods."],
      ["What index is used to measure inflation in Australia?", "The Consumer Price Index (CPI)", ["The Human Development Index", "The ASX 200", "The Richter scale"], "It tracks a basket of goods and services."],
      ["Wages rise 2% and prices rise 4%. What happens to real income?", "It falls", ["It rises", "It stays the same", "It doubles"], "Purchasing power drops."],
      ["Which is a non-material living standard?", "Clean air and a safe environment", ["Owning a brand-new car", "Total household income", "The size of your house or flat"], "Not all wellbeing can be bought."],
      ["What does 'economic growth' mean?", "An increase in real GDP", ["An increase in the price of goods", "An increase in the population", "An increase in government debt"], "More goods and services produced."],
      ["What is the Reserve Bank's inflation target?", "2–3% on average", ["0% every year", "10–12% on average", "5–7% every month"], "Low, stable inflation."],
      ["Which phase of the business cycle has rising output and jobs?", "Boom (expansion)", ["Recession", "Downturn", "Depression"], "Spending and confidence are high."],
      ["Why can high inflation hurt people on fixed incomes?", "Their money buys less as prices rise", ["They automatically get paid more", "Prices fall when they shop", "Inflation only affects businesses"], "e.g. some pensioners."]
    ] });

  add({ id: "h10e2", unit: "Economics and Business", code: "Economic performance · Levels 9–10", icon: "🏦", title: "Government and the economy",
    learn: ["Fiscal policy and the federal Budget", "Monetary policy and the Reserve Bank", "Interest rates and spending", "Government's role in fairness"],
    html: `<h3>Fiscal policy</h3><p>The government's taxing and spending decisions, set out in the annual <b>federal Budget</b>.</p>${grid([box("<b>Surplus</b><br>revenue > spending"), box("<b>Deficit</b><br>spending > revenue")], 180)}<p>In a downturn, governments may spend more or cut taxes to boost activity (expansionary). In a boom, they may spend less to cool the economy.</p>
      <h3>Monetary policy</h3><p>The <b>Reserve Bank of Australia (RBA)</b> sets the <b>cash rate</b>, which influences the interest rates banks charge.</p><table class="tbtable"><tr><th>Raise rates</th><td>loans cost more → people borrow and spend less → inflation slows</td></tr><tr><th>Cut rates</th><td>loans are cheaper → more borrowing and spending → growth and jobs rise</td></tr></table>
      <h3>Fairness</h3><p>Governments also redistribute income through progressive taxes (higher earners pay a higher rate) and welfare payments, and they provide public goods like roads, schools and hospitals.</p>
      <div class="tip">💡 Fiscal = government budget. Monetary = interest rates set by the RBA.</div>`,
    bank: [
      ["What is fiscal policy?", "Government decisions on taxing and spending", ["The RBA setting the interest rates", "Banks deciding who can get a loan", "Businesses deciding on their prices"], "Shown in the Budget."],
      ["What is monetary policy?", "The RBA using interest rates to manage the economy", ["The government's spending on new roads and rail", "Printing new designs for the country's banknotes", "Putting taxes on goods imported from overseas"], "Mainly through the cash rate."],
      ["What is a budget surplus?", "When government revenue is more than spending", ["When government spending is more than revenue", "When all of the taxes are cut to zero", "When the RBA lowers the interest rates"], "The opposite is a deficit."],
      ["Why might the RBA raise interest rates?", "To slow inflation by cutting borrowing and spending", ["To encourage people to borrow much more money", "To make houses a lot cheaper for people to buy", "To increase the amount the government spends"], "Higher rates cool demand."],
      ["What usually happens when interest rates are cut?", "Borrowing and spending increase", ["Everyone saves more and spends less", "Inflation falls immediately", "Unemployment always rises"], "Cheaper loans boost activity."],
      ["What is a progressive tax system?", "Higher earners pay a higher rate of tax", ["Everyone pays exactly the same amount", "Lower earners pay a higher rate", "Only businesses pay tax"], "It helps redistribute income."],
      ["What might a government do to boost the economy in a downturn?", "Increase spending or cut taxes", ["Raise taxes sharply", "Cut all welfare payments", "Close public hospitals"], "Expansionary fiscal policy."],
      ["What are public goods?", "Services like roads and parks for everyone", ["Products that are sold in supermarkets", "Shares in large private companies", "Items that people buy online"], "Often funded by taxes."],
      ["Who sets the cash rate in Australia?", "The Reserve Bank of Australia", ["The Prime Minister", "The High Court", "The Australian Taxation Office"], "The RBA is independent of government."],
      ["What is a budget deficit?", "When government spending is more than revenue", ["When government revenue is more than spending", "When the economy is in a very strong boom", "When interest rates are set very high"], "Usually funded by borrowing."],
      ["How do welfare payments contribute to fairness?", "They support people with low or no income", ["They give extra money to the wealthy", "They replace all wages in the economy", "They raise the price of food"], "A safety net."]
    ] });

  add({ id: "h10e3", unit: "Economics and Business", code: "Business and the workforce · Levels 9–10", icon: "🏢", title: "Business strategies and the changing workforce",
    learn: ["Productivity and competitive strategies", "How businesses respond to change", "Changes in the workforce", "Rights and responsibilities at work"],
    html: `<h3>Productivity</h3><p>Productivity is how much output is produced per worker or per hour. Businesses lift it through better technology, training and organisation.</p>
      <h3>Strategies</h3><table class="tbtable"><tr><th>Innovation</th><td>new products, services or processes</td></tr><tr><th>Marketing</th><td>branding, social media, targeting customers</td></tr><tr><th>Cost leadership</th><td>being the lowest-cost provider</td></tr><tr><th>Differentiation</th><td>offering something unique, like quality or service</td></tr><tr><th>Workforce</th><td>training, flexible hours and good culture to keep skilled staff</td></tr></table>
      <h3>A changing workforce</h3><ul><li><b>Automation and AI</b> replace some routine tasks and create new jobs</li><li><b>Gig economy</b>: short-term, task-based work through apps</li><li>More casual, part-time and remote work</li><li>Demand for digital and problem-solving skills</li></ul>
      <h3>At work</h3><p>Employees have rights (minimum wages, safe workplaces, freedom from discrimination) and responsibilities (follow safety rules, do the job properly). The Fair Work Commission sets minimum wages and award conditions.</p>
      <div class="tip">💡 A business's strategy should match what makes it stand out from competitors.</div>`,
    bank: [
      ["What is productivity?", "The output produced per worker or per hour", ["The number of products a shop sells", "The total profit of a business", "The number of workers in a business"], "Higher productivity = more from the same inputs."],
      ["What is a differentiation strategy?", "Offering something unique, like quality", ["Charging the lowest price in the market", "Closing stores in order to cut costs", "Copying a competitor's products exactly"], "It makes a business stand out."],
      ["What is the gig economy?", "Short-term, task-based work, often through apps", ["Jobs only in the music and concert industry", "Permanent, full-time government jobs", "Work that is done only late at night"], "e.g. rideshare and food delivery."],
      ["How can automation affect the workforce?", "It replaces some routine tasks and creates new jobs", ["It removes the need for any human workers at all", "It only affects jobs on farms and cattle stations", "It has no effect on any kind of work or job"], "Skills demand shifts."],
      ["What does the Fair Work Commission do?", "Sets minimum wages and award conditions", ["Collects income tax from workers", "Runs the national employment ads", "Builds new factories and offices"], "An independent workplace tribunal."],
      ["Which is an employee responsibility?", "Following workplace safety rules", ["Setting the minimum wage", "Paying the business's taxes", "Deciding the company's prices"], "Rights come with responsibilities."],
      ["What is a cost leadership strategy?", "Being the lowest-cost provider in a market", ["Charging the highest prices possible", "Spending the most on advertising", "Offering the most luxurious products"], "e.g. discount supermarkets."],
      ["What is innovation in business?", "Developing new products, services or processes", ["Keeping everything about the business the same", "Reducing the total number of customers", "Closing the business down earlier each day"], "It helps businesses compete."],
      ["Why do businesses invest in staff training?", "To lift productivity and keep skilled workers", ["To make the business a lot smaller", "To avoid paying any minimum wages", "To reduce the number of products sold"], "Skilled staff add value."],
      ["Which is a right employees have in Australia?", "A safe workplace", ["Choosing their own pay rate", "Working without any rules", "Ignoring their manager's instructions"], "Work health and safety laws protect workers."],
      ["Which skill is in rising demand as workplaces change?", "Digital and problem-solving skills", ["Using only old typewriters", "Avoiding all new technology", "Copying documents by hand"], "Technology is reshaping jobs."]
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
  window.TB_HUM10 = { key: "hum10", year: 10, title: "Year 10 Humanities", short: "Humanities", icon: "🌏", curriculum: "Victorian Curriculum F–10 Version 2.0 · Humanities Levels 9 and 10 (Year 10 topics)", chapters, units };
})();
