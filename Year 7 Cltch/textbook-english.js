/* Cltch Textbook: Year 7 English
   Written for Cltch. Chapters follow the Victorian Curriculum F–10 Version 2.0, English Level 7
   (Language, Literature and Literacy strands). Lessons and questions are original. */
(function () {
  const SH = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const box = (t, c) => `<div style="border:1.5px solid var(--line);border-radius:10px;padding:10px 12px;background:${c || "var(--surface-2)"}">${t}</div>`;
  const grid = (items, cols) => `<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(${cols || 150}px,1fr));gap:8px;margin:6px 0 12px">${items.join("")}</div>`;
  const flow = steps => `<div style="display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin:8px 0 12px">${steps.map((s, i) => `<span style="background:var(--accent-soft);border:1.5px solid var(--accent);border-radius:99px;padding:5px 12px;font-weight:600;font-size:13px">${s}</span>${i < steps.length - 1 ? '<span aria-hidden="true">→</span>' : ""}`).join("")}</div>`;
  const eg = t => `<div class="ex">${t}</div>`;

  const chapters = [];
  const add = c => chapters.push(c);

  /* ===================== LANGUAGE ===================== */
  add({ id: "el1", unit: "Language", code: "VC2E7LA05", icon: "🧱", title: "Clauses and sentence types",
    learn: ["Main (independent) and subordinate (dependent) clauses", "Coordinating and subordinating conjunctions", "Simple, compound, complex and compound-complex sentences", "Using sentence variety to improve writing"],
    html: `<h3>Clauses</h3><p>A <b>clause</b> is a group of words with a verb (and usually a subject).</p>
      ${grid([box("<b>Main clause</b><br>Makes sense on its own.<br><i>The bell rang.</i>"), box("<b>Subordinate clause</b><br>Doesn't make sense on its own.<br><i>because it was 3:30</i>")])}
      <h3>Conjunctions</h3><ul><li><b>Coordinating</b> conjunctions join two main clauses. Remember <b>FANBOYS</b>: <b>f</b>or, <b>a</b>nd, <b>n</b>or, <b>b</b>ut, <b>o</b>r, <b>y</b>et, <b>s</b>o</li><li><b>Subordinating</b> conjunctions start a subordinate clause: because, although, when, if, since, while, unless, until</li></ul>
      <h3>Four sentence types</h3><table class="tbtable"><tr><th>Type</th><th>Made of</th><th>Example</th></tr>
      <tr><td>Simple</td><td>1 main clause</td><td>The bell rang.</td></tr>
      <tr><td>Compound</td><td>2+ main clauses</td><td>The bell rang, and we ran outside.</td></tr>
      <tr><td>Complex</td><td>1 main + 1+ subordinate</td><td>When the bell rang, we ran outside.</td></tr>
      <tr><td>Compound-complex</td><td>2+ main + 1+ subordinate</td><td>When the bell rang, we ran outside, but Mia stayed in.</td></tr></table>
      <h3>Why it matters</h3><p>Mixing sentence types makes writing interesting. Short simple sentences add drama. Longer complex ones explain ideas.</p>
      ${eg("The door creaked. Nobody moved. Although every instinct told her to run, Ava stepped forward into the dark.")}
      <div class="tip">💡 If a sentence starts with a subordinate clause, put a comma after it: <i>Because it rained, the game was cancelled.</i></div>`,
    bank: [
      ["What is a main clause?", "A group of words with a verb that makes sense on its own", ["A word that describes a noun", "A clause that can't stand alone", "A list of items"], "A main (independent) clause can stand alone as a sentence."],
      ["Which is a subordinate clause?", "because the train was late", ["The train was late.", "Sam missed the bus.", "We walked home."], "'Because the train was late' doesn't make sense on its own."],
      ["What does FANBOYS help you remember?", "The coordinating conjunctions", ["The parts of a narrative", "Persuasive techniques", "Types of nouns"], "For, and, nor, but, or, yet, so."],
      ["Which is a subordinating conjunction?", "although", ["and", "but", "so"], "'Although' starts a subordinate clause. The others are coordinating conjunctions."],
      ["What type of sentence is this? 'The dog barked.'", "Simple", ["Compound", "Complex", "Compound-complex"], "It has one main clause."],
      ["What type of sentence is this? 'I wanted to play, but it started raining.'", "Compound", ["Simple", "Complex", "Compound-complex"], "Two main clauses joined by the coordinating conjunction 'but'."],
      ["What type of sentence is this? 'When the whistle blew, the players froze.'", "Complex", ["Simple", "Compound", "Compound-complex"], "One subordinate clause ('When the whistle blew') + one main clause."],
      ["What type of sentence is this? 'Although she was tired, Zoe finished her homework, and she went to bed.'", "Compound-complex", ["Complex", "Compound", "Simple"], "Two main clauses plus one subordinate clause."],
      ["Where should the comma go? 'If you finish early you can help me.'", "After 'early'", ["After 'If'", "After 'you can'", "No comma is needed anywhere"], "Put a comma after an opening subordinate clause: 'If you finish early, you can help me.'"],
      ["Why might a writer use a very short sentence in a story?", "To create drama or tension", ["To explain a complicated idea", "Because they ran out of words", "To make the story longer"], "Short sentences slow the reader down and build suspense."],
      ["Which sentence is a fragment (incomplete)?", "Running down the hallway.", ["She ran down the hallway.", "The hallway was long.", "We ran because we were late."], "'Running down the hallway' has no subject doing the action, so it isn't a complete sentence."]
    ] });

  add({ id: "el2", unit: "Language", code: "VC2E7LA06", icon: "⏱️", title: "Verbs, tense and voice",
    learn: ["Verbs and verb groups", "Past, present and future tense", "Keeping tense consistent", "Active and passive voice"],
    html: `<h3>Verbs and verb groups</h3><p><b>Verbs</b> show actions (<i>run, write</i>), states (<i>is, seem</i>) or feelings (<i>love, hate</i>). A <b>verb group</b> is the main verb plus helper verbs: <i>was running</i>, <i>will have finished</i>, <i>might be going</i>.</p>
      <h3>Tense</h3><table class="tbtable"><tr><th>Past</th><th>Present</th><th>Future</th></tr><tr><td>I walked</td><td>I walk / I am walking</td><td>I will walk</td></tr></table>
      <h3>Keep it consistent</h3><p>Don't switch tenses for no reason. It confuses readers.</p>
      ${eg("❌ Yesterday I <b>walk</b> to school and <b>saw</b> a dog.<br>✅ Yesterday I <b>walked</b> to school and <b>saw</b> a dog.")}
      <p>Most stories are told in <b>past tense</b>. Instructions and information reports usually use <b>present tense</b>.</p>
      <h3>Active and passive voice</h3>${grid([box("<b>Active</b><br>The doer comes first.<br><i>Sam kicked the ball.</i>"), box("<b>Passive</b><br>The thing affected comes first.<br><i>The ball was kicked by Sam.</i>")])}
      <p>Active voice is usually clearer and stronger. Passive voice is useful when the doer is unknown or unimportant: <i>The window was broken.</i></p>
      <div class="tip">💡 Test for passive voice: can you add "by zombies" after the verb? "The ball was kicked (by zombies)" works, so it's passive!</div>`,
    bank: [
      ["Which word is a verb?", "whispered", ["quiet", "library", "softly"], "'Whispered' is an action, so it's a verb."],
      ["What is the verb group in: 'They will have finished by noon.'?", "will have finished", ["They", "by noon", "noon"], "The verb group includes the helper verbs 'will have' and the main verb 'finished'."],
      ["Which sentence is in the future tense?", "We will travel to Hong Kong.", ["We travelled to Hong Kong.", "We travel to Hong Kong every year.", "We were travelling to Hong Kong."], "'Will travel' shows the future."],
      ["Which sentence has a tense error?", "Last week she plays netball and won.", ["Last week she played netball and won.", "Every week she plays netball and wins.", "Next week she will play netball."], "'Last week' is past, so 'plays' should be 'played'."],
      ["Fix the tense: 'The knight drew his sword and charges at the dragon.'", "charged", ["charging", "will charge", "charges"], "'Drew' is past tense, so 'charges' should be 'charged'."],
      ["Which tense are most stories written in?", "Past tense", ["Future tense", "No tense", "Only present tense"], "Most narratives are told as if they already happened."],
      ["Which tense do instructions usually use?", "Present tense", ["Past tense", "Future tense", "A mix of every tense"], "Instructions like 'Mix the flour' use present tense commands."],
      ["Which sentence is in the active voice?", "The chef cooked the meal.", ["The meal was cooked by the chef.", "The meal was cooked.", "The meal had been cooked."], "The doer (the chef) comes first, so it's active."],
      ["Which sentence is in the passive voice?", "The trophy was won by our team.", ["Our team won the trophy.", "We celebrated all night.", "The coach smiled."], "The thing affected (the trophy) comes first, and the doer comes after 'by'."],
      ["When is the passive voice useful?", "When the doer is unknown or not important", ["When you want to sound more exciting", "In every sentence", "Never"], "'My bike was stolen' works because we don't know who did it."],
      ["Change to active voice: 'The cake was eaten by the dog.'", "The dog ate the cake.", ["The cake ate the dog.", "The cake was eating.", "The dog was eaten by the cake."], "In the active voice, the doer (the dog) comes first."]
    ] });

  add({ id: "el3", unit: "Language", code: "VC2E7LA09", icon: "❗", title: "Punctuation power",
    learn: ["Colons and brackets", "Commas", "Apostrophes for contractions and possession", "Semicolons and quotation marks"],
    html: `<h3>Colons ( : )</h3><p>A colon comes after a complete sentence and introduces a <b>list</b>, an <b>explanation</b> or a <b>quote</b>.</p>${eg("Pack three things: a hat, sunscreen and water.<br>There was one problem: nobody had the key.")}
      <h3>Brackets ( )</h3><p>Brackets add <b>extra information</b>. The sentence should still make sense without them.</p>${eg("The Great Barrier Reef (the world's largest coral reef system) is in Queensland.")}
      <h3>Commas ( , )</h3><ul><li>In lists: <i>apples, pears and grapes</i></li><li>After an opening clause or phrase: <i>After lunch, we played soccer.</i></li><li>Around extra information: <i>My brother, who is 15, loves cards.</i></li></ul>
      <h3>Apostrophes ( ' )</h3>${grid([box("<b>Contractions</b><br>Show missing letters<br>do not → don't<br>it is → it's"), box("<b>Possession</b><br>Show ownership<br>the dog's bone (one dog)<br>the dogs' bones (many dogs)")])}
      <p>⚠️ <b>its</b> = belonging to it (<i>The cat licked its paw</i>). <b>it's</b> = it is (<i>It's raining</i>).</p>
      <h3>Semicolons ( ; )</h3><p>A semicolon joins two <b>closely related</b> main clauses without a conjunction: <i>The rain stopped; the sun came out.</i></p>
      <h3>Quotation marks ( ' ' or " " )</h3><p>Use them for speech and quotes. Start a new paragraph each time a new person speaks.</p>${eg('"Are you coming?" asked Leo.<br>"In a minute," Priya replied.')}
      <div class="tip">💡 Read your sentence without the brackets. If it still makes sense, your brackets are in the right place.</div>`,
    bank: [
      ["Where should the colon go? 'You need three things a pen, a ruler and a calculator.'", "After 'things'", ["After 'You'", "After 'pen'", "After 'calculator'"], "A colon introduces the list: 'You need three things: a pen, a ruler and a calculator.'"],
      ["What do brackets do?", "Add extra information that the sentence could do without", ["End a sentence", "Show someone is speaking", "Join two lists"], "The sentence still makes sense if you remove the brackets."],
      ["Which sentence uses brackets correctly?", "Uluru (in the Northern Territory) is sacred to the Anangu.", ["Uluru is (sacred) to the Anangu people (.)", "(Uluru is sacred to) the Anangu.", "Uluru is sacred to the (Anangu people in the Northern Territory and."], "The bracketed part is extra information, and the sentence works without it."],
      ["Which is correct?", "The dog wagged its tail.", ["The dog wagged it's tail.", "The dog wagged its' tail.", "The dog wagged it is tail."], "'Its' (no apostrophe) means 'belonging to it'."],
      ["What does 'it's' mean?", "It is (or it has)", ["Belonging to it", "More than one 'it'", "It was"], "The apostrophe shows missing letters: it's = it is."],
      ["Which shows the bones belonging to several dogs?", "the dogs' bones", ["the dog's bones", "the dogs bone's", "the dogs's bones"], "For plural nouns ending in s, the apostrophe goes after the s."],
      ["Which shows a contraction?", "They're late.", ["The girls' bags", "Sam's book", "Its colour"], "'They're' is short for 'they are'."],
      ["Where should a comma go? 'After the game we had pizza.'", "After 'game'", ["After 'After'", "After 'we'", "After 'had'"], "Put a comma after an opening phrase: 'After the game, we had pizza.'"],
      ["Which sentence uses a semicolon correctly?", "The bus was late; we missed the start of the movie.", ["The bus; was late.", "I bought; apples and pears.", "Hello; how are you; today?"], "A semicolon joins two closely related main clauses."],
      ["When writing dialogue, when do you start a new paragraph?", "Each time a new person speaks", ["After every sentence", "Only at the end of the story", "Never"], "A new speaker means a new paragraph, so readers can follow who's talking."],
      ["Which uses a colon to introduce an explanation?", "There was only one problem: the shop was closed.", ["There was: only one problem.", "The: shop was closed.", "Only one: problem the shop was closed."], "The colon comes after a complete clause and introduces the explanation."]
    ] });

  add({ id: "el4", unit: "Language", code: "VC2E7LA03 · VC2E7LA04", icon: "🔗", title: "Paragraphs and cohesion",
    learn: ["How texts are structured for their purpose", "Writing TEEL paragraphs", "Text connectives that link ideas", "Cohesion: making a text flow"],
    html: `<h3>Structure depends on purpose</h3><p>A recipe, a persuasive essay and a story are organised differently because they have different <b>purposes</b>. Most longer texts have an <b>introduction</b> (overview), <b>body paragraphs</b> and a <b>conclusion</b>.</p>
      <h3>TEEL paragraphs</h3><table class="tbtable"><tr><th>T</th><td><b>Topic sentence</b>: the main idea of the paragraph</td></tr><tr><th>E</th><td><b>Explanation</b>: explain the idea</td></tr><tr><th>E</th><td><b>Evidence</b>: examples, quotes, facts</td></tr><tr><th>L</th><td><b>Link</b>: connect back to the topic or question</td></tr></table>
      <h3>Text connectives</h3><table class="tbtable"><tr><th>Adding</th><td>furthermore, also, in addition, moreover</td></tr><tr><th>Contrasting</th><td>however, on the other hand, although, whereas</td></tr><tr><th>Cause and effect</th><td>therefore, as a result, consequently, because</td></tr><tr><th>Time / order</th><td>firstly, next, meanwhile, finally</td></tr><tr><th>Examples</th><td>for example, for instance, such as</td></tr></table>
      <h3>Cohesion</h3><p><b>Cohesion</b> means a text holds together and flows. Writers create it with connectives, <b>pronouns</b> that refer back (<i>Ava… she</i>), word chains on the same topic (<i>ocean, waves, tide</i>), and openings and closings that link to each other.</p>
      <div class="tip">💡 Start each body paragraph with a clear topic sentence. If a reader only read your topic sentences, they should still get your argument.</div>`,
    bank: [
      ["What is a topic sentence?", "A sentence that states the main idea of a paragraph", ["The last sentence of a story", "A quote from an expert", "A sentence with no verb"], "It tells the reader what the paragraph is about."],
      ["In TEEL, what does the second 'E' usually stand for?", "Evidence", ["Ending", "Emotion", "Exclamation"], "Topic sentence, Explanation, Evidence, Link."],
      ["What does the 'L' in TEEL do?", "Links the paragraph back to the topic or question", ["Lists more examples", "Leaves the reader on a cliffhanger", "Lowers the word count"], "The link sentence ties the paragraph back to your main argument."],
      ["Which connective shows contrast?", "however", ["furthermore", "therefore", "firstly"], "'However' introduces an opposite or different idea."],
      ["Which connective shows cause and effect?", "as a result", ["for example", "meanwhile", "in addition"], "'As a result' shows that one thing caused another."],
      ["Which connective adds another point?", "furthermore", ["however", "although", "whereas"], "'Furthermore' adds more information to the same argument."],
      ["Choose the best connective: 'It rained all week. ___, the oval was flooded.'", "As a result", ["However", "For example", "Firstly"], "The rain caused the flooding, so a cause-and-effect connective fits."],
      ["What is cohesion in writing?", "How well a text holds together and flows", ["How long a text is", "How many big words are used", "Whether it rhymes"], "Connectives, pronouns and linked ideas create cohesion."],
      ["In 'Zara found the key. She hid it in her pocket.', what does 'it' refer to?", "The key", ["Zara", "Her pocket", "Nothing"], "The pronoun 'it' refers back to 'the key', which helps cohesion."],
      ["Why are a recipe and a story structured differently?", "They have different purposes", ["Recipes are always longer", "Stories can't have paragraphs", "There is no reason"], "A recipe instructs and a story entertains, so they're organised differently."],
      ["Which part of an essay gives an overview of the argument?", "The introduction", ["The conclusion", "The bibliography", "The title only"], "The introduction sets up the topic and your main points."]
    ] });

  add({ id: "el5", unit: "Language", code: "VC2E7LA01", icon: "🗣️", title: "Language and identity",
    learn: ["Formal and informal register", "Slang, dialect and accent", "Code-switching", "How language changes over time"],
    html: `<h3>Register</h3><p><b>Register</b> is how formal or informal your language is. We change it to suit the <b>audience</b> and <b>situation</b>.</p>
      ${grid([box("<b>Formal</b><br><i>Good morning, Principal. Could I please ask a question?</i><br>Used in essays, speeches, job interviews"), box("<b>Informal</b><br><i>Hey! Wanna come over?</i><br>Used with friends and family")])}
      <h3>Slang, dialect and accent</h3><ul><li><b>Slang:</b> informal words used by a group, like Aussie slang <i>arvo</i> (afternoon), <i>servo</i> (service station) or <i>heaps</i></li><li><b>Dialect:</b> a version of a language with its own words and grammar, used by a region or community. Aboriginal English is a dialect of English with its own rules.</li><li><b>Accent:</b> the way words sound when spoken</li></ul>
      <h3>Code-switching</h3><p><b>Code-switching</b> is moving between languages, dialects or registers depending on who you're with. For example, speaking Cantonese with your family, Aussie English with friends, and formal English in a presentation.</p>
      <h3>Language shows identity</h3><p>The way we speak shows who we are: our culture, age group, friends and background. Language can include people, or leave them out.</p>
      <h3>Language changes</h3><p>New words appear all the time (<i>selfie, emoji, unfriend</i>), old meanings shift (<i>cool</i> used to just mean "a bit cold"), and words are borrowed from other languages (<i>kangaroo</i> from Guugu Yimithirr, <i>typhoon</i> possibly from Cantonese <i>taai fung</i>).</p>
      <div class="tip">💡 No register is "wrong". The skill is choosing the right one for the situation.</div>`,
    bank: [
      ["What is register?", "How formal or informal language is", ["How loud you speak", "The number of words in a sentence", "A list of spelling rules"], "We adjust register to suit our audience and situation."],
      ["Which is the most formal?", "I would appreciate your assistance with this matter.", ["Can ya help me out?", "Help pls!!", "Yo, give us a hand."], "It uses complete, polite language with no slang."],
      ["When should you usually use formal register?", "In a job interview or speech", ["Texting your best friend", "Chatting at lunch", "Playing a video game with mates"], "Formal situations call for formal language."],
      ["What is slang?", "Informal words used by a particular group", ["The rules of grammar", "A type of poem", "Formal language used in court"], "Slang like 'arvo' or 'heaps' is informal and changes quickly."],
      ["What does the Aussie slang 'arvo' mean?", "Afternoon", ["Avocado", "Service station", "Breakfast"], "'Arvo' is short for afternoon."],
      ["What is a dialect?", "A version of a language with its own words and grammar", ["A spelling mistake", "A foreign language", "A type of punctuation"], "Dialects belong to regions or communities, like Aboriginal English."],
      ["What is code-switching?", "Changing how you speak depending on who you're with", ["Writing computer code", "Using secret codes", "Switching off your phone"], "Moving between languages, dialects or registers is code-switching."],
      ["Mei speaks Cantonese at home and English at school. This is an example of…", "code-switching", ["slang", "an accent", "passive voice"], "She switches between languages to suit the situation."],
      ["Which word was added to English recently?", "selfie", ["tree", "mother", "water"], "'Selfie' became widely used in the 2010s."],
      ["The word 'kangaroo' came into English from…", "an Aboriginal language (Guugu Yimithirr)", ["Latin", "French", "Japanese"], "It was recorded from Guugu Yimithirr speakers in north Queensland in 1770."],
      ["How can language show identity?", "The words and way we speak reflect our culture, age and community", ["It can't show anything about a person", "Only through spelling", "Only formal language shows identity"], "Language is closely tied to who we are and where we belong."]
    ] });

  add({ id: "el6", unit: "Language", code: "VC2E7LA08 · VC2E7LY03", icon: "🔤", title: "Words, roots and spelling",
    learn: ["Base words, prefixes and suffixes", "Greek and Latin roots", "Useful spelling rules", "Homophones and technical vocabulary"],
    html: `<h3>Building words</h3>${flow(["prefix", "base word", "suffix"])}${eg("<b>un</b> + <b>help</b> + <b>ful</b> = unhelpful")}
      <table class="tbtable"><tr><th>Prefix</th><th>Meaning</th><th>Example</th></tr><tr><td>un-, dis-</td><td>not</td><td>unfair, dislike</td></tr><tr><td>re-</td><td>again</td><td>replay</td></tr><tr><td>pre-</td><td>before</td><td>preview</td></tr><tr><td>mis-</td><td>wrongly</td><td>misspell</td></tr><tr><td>sub-</td><td>under</td><td>submarine</td></tr><tr><td>inter-</td><td>between</td><td>international</td></tr></table>
      <p>Suffixes change the word type: <i>-ful, -less, -able</i> (adjectives), <i>-ness, -ment, -tion</i> (nouns), <i>-ly</i> (adverbs).</p>
      <h3>Greek and Latin roots</h3><table class="tbtable"><tr><th>Root</th><th>Meaning</th><th>Examples</th></tr><tr><td>graph (Greek)</td><td>write</td><td>autograph, paragraph</td></tr><tr><td>tele (Greek)</td><td>far</td><td>telephone, television</td></tr><tr><td>bio (Greek)</td><td>life</td><td>biology, biography</td></tr><tr><td>chron (Greek)</td><td>time</td><td>chronological</td></tr><tr><td>aqua (Latin)</td><td>water</td><td>aquarium</td></tr><tr><td>port (Latin)</td><td>carry</td><td>transport, portable</td></tr><tr><td>scrib / script (Latin)</td><td>write</td><td>describe, manuscript</td></tr><tr><td>rupt (Latin)</td><td>break</td><td>erupt, interrupt</td></tr></table>
      <h3>Spelling rules</h3><ul><li><b>Drop the e</b> before a suffix starting with a vowel: make → making</li><li><b>Double the last consonant</b> in short words ending consonant-vowel-consonant: run → running, hop → hopped</li><li><b>Change y to i</b> after a consonant: happy → happiness, carry → carried (but keep the y before -ing: carrying)</li></ul>
      <h3>Homophones</h3><p>Words that sound the same but have different meanings and spellings: <i>their / there / they're, your / you're, to / too / two, whose / who's</i>.</p>
      <h3>Technical vocabulary</h3><p>Some words have an everyday meaning and a technical one. <i>Mass</i>, <i>volume</i> and <i>table</i> mean different things in science, music or maths than in everyday talk.</p>
      <div class="tip">💡 Know a root, unlock lots of words: if "rupt" means break, "rupture" and "disrupt" make sense straight away.</div>`,
    bank: [
      ["What is the base word in 'unhappiness'?", "happy", ["un", "ness", "happi"], "un (prefix) + happy (base) + ness (suffix)."],
      ["What does the prefix 're-' mean?", "Again", ["Not", "Before", "Under"], "Redo, replay and rewrite all mean doing something again."],
      ["What does the prefix 'pre-' mean?", "Before", ["After", "Again", "Wrongly"], "A preview is something you see before the main thing."],
      ["What does the Greek root 'tele' mean?", "Far", ["Write", "Life", "Water"], "Telephone = far sound; television = far sight."],
      ["What does the Greek root 'bio' mean?", "Life", ["Time", "Earth", "Light"], "Biology is the study of life."],
      ["What does the Latin root 'port' mean?", "Carry", ["Break", "Water", "Write"], "Portable means able to be carried."],
      ["What does the Latin root 'rupt' mean?", "Break", ["Carry", "Look", "Hear"], "Erupt means to break out; interrupt means to break in between."],
      ["Add -ing to 'make'. Which spelling is correct?", "making", ["makeing", "makking", "makin"], "Drop the e before adding -ing: make → making."],
      ["Add -ing to 'run'. Which spelling is correct?", "running", ["runing", "runnning", "runeing"], "Double the n: run → running."],
      ["Add -ness to 'happy'. Which spelling is correct?", "happiness", ["happyness", "happiess", "hapiness"], "Change y to i: happy → happiness."],
      ["Which sentence uses they're, their and there correctly?", "They're bringing their dog over there.", ["There bringing they're dog over their.", "Their bringing there dog over they're.", "They're bringing there dog over their."], "They're = they are; their = belonging to them; there = a place."],
      ["Which sentence uses you're and your correctly?", "You're going to love your new phone.", ["Your going to love you're new phone.", "You're going to love you're new phone.", "Your going to love your new phone."], "You're = you are; your = belonging to you."],
      ["Which suffix turns 'enjoy' into a noun?", "-ment", ["-ly", "-ful", "-ing"], "Enjoy + ment = enjoyment (a noun)."]
    ] });

  add({ id: "el7", unit: "Language", code: "VC2E7LA02", icon: "🎚️", title: "Evaluative language and modality",
    learn: ["Fact vs opinion", "Evaluative language that shows judgement", "High, medium and low modality", "Backing up opinions with evidence (substantiation)"],
    html: `<h3>Fact or opinion?</h3>${grid([box("<b>Fact</b><br>Can be proven true or false.<br><i>Melbourne is the capital of Victoria.</i>"), box("<b>Opinion</b><br>A belief or judgement.<br><i>Melbourne is the best city in the world.</i>")])}
      <h3>Evaluative language</h3><p>Words that show the writer's <b>judgement</b>: <i>brilliant, disappointing, gripping, unfair, outstanding, dull</i>. They reveal whether the writer feels positively or negatively.</p>
      <h3>Modality</h3><p><b>Modality</b> shows how certain or forceful something is.</p>
      <table class="tbtable"><tr><th>High</th><td>must, will, always, definitely, certainly, never</td></tr><tr><th>Medium</th><td>should, would, probably, usually, likely</td></tr><tr><th>Low</th><td>might, could, may, possibly, perhaps, sometimes</td></tr></table>
      ${eg("Students <b>must</b> wear hats. (high: a rule)<br>Students <b>should</b> wear hats. (medium: advice)<br>Students <b>might</b> want to wear hats. (low: a suggestion)")}
      <h3>Substantiation</h3><p>To <b>substantiate</b> means to back up your judgement with evidence: quotes, examples, facts or statistics.</p>
      ${eg("Opinion: The novel's ending is powerful.<br>Substantiated: The novel's ending is powerful <b>because</b> the final line, 'She never looked back', shows how much Kira has changed.")}
      <div class="tip">💡 In persuasive writing, high modality sounds confident. In a review, balanced modality can sound fairer.</div>`,
    bank: [
      ["Which statement is a fact?", "The Murray is Australia's longest river.", ["Soccer is the best sport.", "Summer is more fun than winter.", "Maths is boring."], "This can be checked and proven."],
      ["Which statement is an opinion?", "Pizza is the most delicious food ever.", ["Pizza was first made in Italy.", "Pizza usually has cheese on it.", "Some pizzas are round."], "'Most delicious' is a personal judgement."],
      ["Which word is evaluative language?", "brilliant", ["table", "walked", "seven"], "'Brilliant' shows a positive judgement."],
      ["Which word shows high modality?", "must", ["might", "perhaps", "could"], "'Must' is very certain and forceful."],
      ["Which word shows low modality?", "possibly", ["definitely", "always", "certainly"], "'Possibly' shows low certainty."],
      ["Which sentence has medium modality?", "You should try out for the team.", ["You must try out for the team.", "You might try out for the team.", "You will definitely make the team."], "'Should' is medium: advice, not a rule."],
      ["Why would a persuasive writer use high modality?", "To sound confident and convincing", ["To sound unsure", "To make the text longer", "To be more polite"], "Words like 'must' and 'clearly' make arguments sound strong."],
      ["What does 'substantiate' mean?", "Back up a judgement with evidence", ["Change your mind", "Use slang", "Write a summary"], "Substantiation uses quotes, facts or examples as support."],
      ["Which sentence best substantiates an opinion?", "The film is scary because the music builds tension before each attack.", ["The film is scary.", "The film is really, really scary.", "I think the film is scary, I guess."], "It gives a reason and evidence for the judgement."],
      ["Which is a negative evaluative word?", "disappointing", ["outstanding", "gripping", "impressive"], "'Disappointing' shows a negative judgement."]
    ] });

  add({ id: "el8", unit: "Language", code: "VC2E7LA07", icon: "🎬", title: "Images, film and multimodal texts",
    learn: ["What a multimodal text is", "Camera shots and angles", "Colour, lighting, framing and sound", "How visual choices create meaning and perspective"],
    html: `<h3>Multimodal texts</h3><p>A <b>multimodal</b> text combines two or more modes: words, images, sound, movement or gesture. Films, websites, ads, comics and picture books are all multimodal.</p>
      <h3>Camera shots</h3><table class="tbtable"><tr><th>Long shot</th><td>Shows the whole person and the setting. Establishes where we are.</td></tr><tr><th>Mid shot</th><td>From the waist up. Shows body language.</td></tr><tr><th>Close-up</th><td>Just the face or an object. Shows emotion or importance.</td></tr></table>
      <h3>Camera angles</h3><table class="tbtable"><tr><th>Low angle (looking up)</th><td>Makes the subject seem <b>powerful</b> or threatening</td></tr><tr><th>High angle (looking down)</th><td>Makes the subject seem <b>small, weak or vulnerable</b></td></tr><tr><th>Eye level</th><td>Feels neutral and equal</td></tr></table>
      <h3>Other visual techniques</h3><ul><li><b>Colour:</b> red can suggest danger or passion, blue calm or sadness</li><li><b>Lighting:</b> dark, shadowy lighting creates mystery or fear</li><li><b>Salience:</b> the part of an image that grabs your eye first (biggest, brightest, central)</li><li><b>Vectors:</b> lines (including a character's gaze) that lead your eye</li><li><b>Sound:</b> music, sound effects and silence build mood</li></ul>
      <div class="tip">💡 Always explain the EFFECT: "The low-angle shot makes the villain seem powerful and threatening."</div>`,
    bank: [
      ["What is a multimodal text?", "A text that combines modes like words, images and sound", ["A text with only words", "A very long novel", "A text in two languages"], "Films, comics and websites combine several modes."],
      ["What effect does a low-angle shot usually create?", "The subject seems powerful", ["The subject seems small and weak", "The subject seems far away", "It shows the whole setting"], "Looking up at someone makes them seem big and powerful."],
      ["What effect does a high-angle shot usually create?", "The subject seems small or vulnerable", ["The subject seems powerful", "It shows emotion close-up", "It makes the scene brighter"], "Looking down on someone makes them seem weak."],
      ["Which shot best shows a character's emotion?", "Close-up", ["Long shot", "Aerial shot", "Wide establishing shot"], "A close-up on the face shows feelings clearly."],
      ["Why might a film begin with a long shot?", "To establish the setting", ["To show a tear on someone's cheek", "To hide the location", "To make it shorter"], "Long shots show where the story takes place."],
      ["What is salience in an image?", "The part that grabs your attention first", ["The text at the bottom", "The colour of the border", "The name of the artist"], "The biggest, brightest or most central thing is the most salient."],
      ["What is a vector in a visual text?", "A line that leads the viewer's eye", ["A type of font", "A sound effect", "The title of a film"], "Vectors, like a pointing arm or someone's gaze, direct where you look."],
      ["Dark, shadowy lighting in a scene usually creates…", "Mystery or fear", ["Happiness and joy", "A sense of calm", "A funny mood"], "Low, shadowy lighting builds suspense."],
      ["Which is a multimodal text?", "A TikTok video with music and captions", ["A plain text essay", "A list of spelling words", "A handwritten diary page with no pictures"], "It combines moving images, sound and words."],
      ["How should you write about a visual technique?", "Name the technique and explain its effect", ["Only describe the colours", "Just say if you liked it", "Copy the caption"], "For example: 'The close-up shows how terrified she is.'"]
    ] });

  /* ===================== LITERATURE ===================== */
  add({ id: "et1", unit: "Literature", code: "VC2E7LE03 · VC2E7LE04", icon: "📖", title: "Narrative: plot, character and setting",
    learn: ["Narrative structure", "How authors build characters", "Point of view", "Setting, conflict and theme"],
    html: `<h3>Narrative structure</h3>${flow(["Orientation", "Complication", "Rising action", "Climax", "Falling action", "Resolution"])}
      <ul><li><b>Orientation:</b> introduces characters, setting and situation</li><li><b>Complication:</b> a problem disrupts things</li><li><b>Climax:</b> the most intense, turning-point moment</li><li><b>Resolution:</b> the problem is solved (or not) and the story ends</li></ul>
      <h3>Characterisation</h3><p>Authors show what characters are like through <b>STEAL</b>: <b>S</b>peech, <b>T</b>houghts, <b>E</b>ffect on others, <b>A</b>ctions and <b>L</b>ooks.</p>
      ${eg("<b>Telling:</b> Jack was nervous.<br><b>Showing:</b> Jack's hands shook as he wiped them on his shorts for the third time.")}
      <p><b>Show, don't tell</b> lets readers work out feelings for themselves, which is more powerful.</p>
      <h3>Point of view</h3><ul><li><b>First person:</b> the narrator is a character, using "I" and "we"</li><li><b>Third person limited:</b> "he" or "she", following one character's thoughts</li><li><b>Third person omniscient:</b> an all-knowing narrator who knows everyone's thoughts</li></ul>
      <h3>Setting, conflict and theme</h3><p><b>Setting</b> is where and when the story happens, and it can create mood. <b>Conflict</b> can be character vs character, vs nature, vs society, or vs self. A <b>theme</b> is the big idea or message, like courage, friendship or belonging. It's different from the plot, which is <i>what happens</i>.</p>
      <div class="tip">💡 Plot is what happens. Theme is what it means.</div>`,
    bank: [
      ["Which part of a narrative introduces the characters and setting?", "The orientation", ["The climax", "The resolution", "The complication"], "The orientation sets the scene."],
      ["What is the climax of a story?", "The most intense, turning-point moment", ["The first page", "The list of characters", "The happy ending"], "The climax is the peak of tension."],
      ["What is the complication?", "The problem that disrupts the characters' lives", ["The end of the story", "The author's name", "The setting"], "The complication drives the action."],
      ["Which is an example of 'showing' rather than 'telling'?", "Her voice cracked and she stared at the floor.", ["She was sad.", "She felt very upset.", "She was nervous and sad."], "It lets the reader work out her feelings from her actions."],
      ["In STEAL, what does the 'A' stand for?", "Actions", ["Adjectives", "Audience", "Atmosphere"], "Speech, Thoughts, Effect on others, Actions, Looks."],
      ["'I couldn't believe my eyes when I opened the box.' What point of view is this?", "First person", ["Second person", "Third person limited", "Third person omniscient"], "The narrator uses 'I', so it's first person."],
      ["What does an omniscient narrator know?", "Every character's thoughts and feelings", ["Only their own thoughts", "Nothing about the characters", "Only the setting"], "Omniscient means all-knowing."],
      ["What is a theme?", "The big idea or message of a text", ["The events of the story", "The main character's name", "The book's cover"], "Themes include friendship, courage and belonging."],
      ["A character struggles with her own fear of failing. What type of conflict is this?", "Character vs self", ["Character vs nature", "Character vs society", "Character vs character"], "An inner struggle is character vs self."],
      ["Survivors fight to escape a bushfire. What type of conflict is this?", "Character vs nature", ["Character vs self", "Character vs society", "No conflict"], "Battling the environment is character vs nature."],
      ["How can setting affect a story?", "It can create mood and atmosphere", ["It never matters", "It only tells the date", "It replaces the characters"], "A stormy night or a sunny beach creates very different moods."],
      ["What's the difference between plot and theme?", "Plot is what happens; theme is what it means", ["They are the same", "Theme is the setting", "Plot is only the ending"], "The plot of a story might be a soccer final; its theme might be teamwork."]
    ] });

  add({ id: "et2", unit: "Literature", code: "VC2E7LE05 · VC2E7LE06", icon: "✨", title: "Figurative language and poetry",
    learn: ["Simile, metaphor and personification", "Sound devices like alliteration and onomatopoeia", "Imagery and hyperbole", "Poetry forms and features"],
    html: `<h3>Figurative language</h3><table class="tbtable"><tr><th>Simile</th><td>Compares using <b>like</b> or <b>as</b></td><td>as fast as lightning</td></tr><tr><th>Metaphor</th><td>Says something <b>is</b> something else</td><td>The classroom was a zoo.</td></tr><tr><th>Personification</th><td>Gives human qualities to non-human things</td><td>The wind howled.</td></tr><tr><th>Hyperbole</th><td>Huge exaggeration</td><td>I've told you a million times!</td></tr></table>
      <p>An <b>extended metaphor</b> continues one comparison through a whole poem or passage.</p>
      <h3>Sound devices</h3><table class="tbtable"><tr><th>Alliteration</th><td>Repeated first consonant sounds</td><td>Silly Sally sang softly</td></tr><tr><th>Onomatopoeia</th><td>Words that sound like the noise</td><td>buzz, crash, sizzle</td></tr><tr><th>Assonance</th><td>Repeated vowel sounds</td><td>the rain in Spain</td></tr><tr><th>Rhyme</th><td>Words that end with the same sound</td><td>night / light</td></tr></table>
      <h3>Imagery</h3><p><b>Imagery</b> uses the five senses to create pictures in the reader's mind: <i>the salty sting of sea spray</i>.</p>
      <h3>Poetry</h3><ul><li>A <b>stanza</b> is a group of lines (like a paragraph in a poem)</li><li><b>Rhythm</b> is the beat of a poem</li><li><b>Free verse</b> has no regular rhyme or rhythm</li><li>A <b>haiku</b> is a Japanese form with 3 lines of <b>5, 7 and 5 syllables</b></li><li>A <b>sonnet</b> has 14 lines</li></ul>
      <div class="tip">💡 Like/as = simile. No like/as = probably metaphor.</div>`,
    bank: [
      ["Which is a simile?", "Her smile was as bright as the sun.", ["Her smile was the sun.", "The sun smiled at her.", "Smiling Sally shone."], "It compares using 'as'."],
      ["Which is a metaphor?", "My brother is a couch potato.", ["My brother is like a potato.", "My brother sat on the couch.", "My brother eats potatoes."], "It says he IS something else, without 'like' or 'as'."],
      ["Which is personification?", "The leaves danced in the breeze.", ["The leaves were green.", "The leaves were like dancers.", "Leaves fall in autumn."], "Leaves can't really dance: that's a human action."],
      ["Which is alliteration?", "Peter Piper picked peppers", ["The bee buzzed", "I'm so hungry I could eat a horse", "The moon is a ghostly galleon"], "The 'p' sound repeats at the start of words."],
      ["Which word is onomatopoeia?", "sizzle", ["beautiful", "quickly", "mountain"], "'Sizzle' sounds like the noise it describes."],
      ["Which is hyperbole?", "This bag weighs a tonne!", ["This bag is heavy.", "The bag is like a rock.", "The bag sighed."], "It's a huge exaggeration."],
      ["What is imagery?", "Language that appeals to the senses to create pictures", ["Photos in a book", "A list of facts", "Only words about colour"], "Imagery helps readers see, hear, smell, taste and feel."],
      ["What is a stanza?", "A group of lines in a poem", ["A rhyming word", "The title of a poem", "The poet's name"], "Stanzas are like paragraphs in poetry."],
      ["How many syllables does a haiku have in each line?", "5, 7, 5", ["7, 5, 7", "3, 3, 3", "10, 10, 10"], "A haiku has three lines of 5, 7 and 5 syllables."],
      ["What is free verse?", "Poetry without regular rhyme or rhythm", ["Poetry that costs nothing", "A poem that must rhyme", "A poem with exactly 14 lines"], "Free verse follows natural speech patterns."],
      ["How many lines does a sonnet have?", "14", ["3", "5", "100"], "A sonnet has 14 lines."],
      ["What is an extended metaphor?", "One comparison that continues through a whole text", ["A very long simile", "A metaphor with 'like'", "Two metaphors in one sentence"], "For example, describing life as a journey throughout a whole poem."]
    ] });

  add({ id: "et3", unit: "Literature", code: "VC2E7LE01 · VC2E7LE02", icon: "💬", title: "Responding to texts",
    learn: ["Exploring ideas, perspectives and issues in texts", "Reading texts by Aboriginal, Torres Strait Islander, Australian and world authors", "Forming and justifying your own opinion", "Using quotes as evidence"],
    html: `<h3>Texts from many voices</h3><p>In Year 7 you read texts from different times, places and cultures, including texts by <b>Aboriginal and Torres Strait Islander authors</b> and by Australian and world authors. Each one shows different <b>perspectives</b>: ways of seeing the world shaped by experience and culture.</p>
      <h3>Context</h3><p>The <b>context</b> is when, where and why a text was created. It helps explain the author's ideas. A story set during a war, for example, is shaped by that history.</p>
      <h3>Your response</h3><p>A good response gives <b>your opinion</b>, backs it up with <b>evidence</b>, and explains <b>how</b> the evidence supports it. It's fine if your view differs from someone else's, as long as you can justify it.</p>
      <h3>Using quotes</h3><ul><li>Keep quotes short and copy them exactly</li><li>Use quotation marks</li><li><b>Embed</b> quotes into your own sentence</li><li>Always explain the quote. Don't just drop it in!</li></ul>
      ${eg("The author shows Kai's loneliness when he describes the empty lunch table as <b>'an island in a sea of noise'</b>. This metaphor suggests that Kai feels cut off from everyone around him.")}
      <h3>Discussing texts</h3><p>In class discussions, listen carefully, build on others' ideas ("I agree with Sam, and I'd add…"), and disagree respectfully ("I see it differently because…").</p>
      <div class="tip">💡 Use the formula: Point → Quote → Explain how the quote proves your point.</div>`,
    bank: [
      ["What is a perspective?", "A way of seeing the world shaped by experience and culture", ["The final page of a book", "A spelling rule", "The genre of a text"], "Different people see the same event differently."],
      ["What is the context of a text?", "When, where and why it was created", ["The number of chapters", "The font size", "The price of the book"], "Context helps explain an author's ideas and choices."],
      ["Which is the best way to use a quote?", "Embed it in your sentence and explain it", ["Write it on its own with no explanation", "Change the words to suit you", "Use a very long paragraph-length quote"], "Short, embedded and explained quotes are the most effective."],
      ["What should you always do after a quote?", "Explain how it supports your point", ["Start a new essay", "Write another quote", "Draw a picture"], "Never just drop a quote in: explain it."],
      ["Is it okay to disagree with a classmate's interpretation?", "Yes, if you can justify your view with evidence", ["No, everyone must agree", "Only if the teacher agrees", "Only in writing"], "Different interpretations are fine when they're supported."],
      ["Which is a respectful way to disagree in a discussion?", "'I see it differently because…'", ["'That's dumb.'", "'You're wrong, obviously.'", "Ignoring them"], "Explain your reasons politely."],
      ["Why read texts by Aboriginal and Torres Strait Islander authors?", "To understand perspectives and experiences from the world's oldest continuing cultures", ["Because they're the shortest", "They're only about the past", "They aren't part of the curriculum"], "Their stories share perspectives, histories and experiences."],
      ["Which is the correct order for a strong analytical sentence?", "Point → Quote → Explain", ["Quote → Quote → Quote", "Explain → Stop", "Point → Stop"], "Make your point, prove it, then explain."],
      ["Which sentence is a justified opinion?", "The ending is hopeful because Rosa finally plants the seeds her grandmother gave her.", ["The ending is hopeful.", "I liked the ending a lot.", "The ending happened at the end."], "It gives an opinion and the evidence behind it."],
      ["When you quote a text, you should copy the words…", "exactly", ["in your own words", "with extra words added", "backwards"], "Quotes must be exact. Use your own words when paraphrasing."]
    ] });

  /* ===================== LITERACY ===================== */
  add({ id: "ey1", unit: "Literacy", code: "VC2E7LY05 · VC2E7LY08", icon: "🗂️", title: "Text types, audience and purpose",
    learn: ["The main text types and their purposes", "Thinking about audience, purpose and context", "Features of each text type", "Choosing the right language for your audience"],
    html: `<h3>Three big purposes</h3>${grid([box("<b>To entertain</b><br>Narratives, poems, plays, comics"), box("<b>To inform</b><br>Reports, news articles, explanations, procedures"), box("<b>To persuade</b><br>Essays, ads, speeches, reviews, letters to the editor")], 140)}
      <h3>Text types</h3><table class="tbtable"><tr><th>Narrative</th><td>Tells a story with characters, a complication and a resolution</td></tr><tr><th>Recount</th><td>Retells real events in time order (diary, biography)</td></tr><tr><th>Procedure</th><td>Instructions: goal, materials, numbered steps, command verbs</td></tr><tr><th>Information report</th><td>Facts about a topic, headings, technical words, present tense</td></tr><tr><th>Explanation</th><td>How or why something happens, cause and effect</td></tr><tr><th>Persuasive</th><td>Argues a position with reasons and evidence</td></tr><tr><th>Review</th><td>Describes and evaluates a book, film or product</td></tr></table>
      <h3>Audience, purpose, context</h3><p>Before writing, ask: <b>Who</b> is my audience? <b>Why</b> am I writing? <b>Where</b> will it be read? A speech for Year 3s needs simpler words than an essay for your teacher.</p>
      <div class="tip">💡 Command verbs (Mix, Cut, Place) are a giveaway that you're reading a procedure.</div>`,
    bank: [
      ["What is the main purpose of a narrative?", "To entertain", ["To instruct", "To persuade", "To list facts"], "Narratives tell stories to entertain."],
      ["What is the main purpose of a persuasive text?", "To convince the reader of a point of view", ["To tell a fairy tale", "To give instructions", "To retell a holiday"], "Persuasive texts argue a position."],
      ["Which text type uses numbered steps and command verbs?", "Procedure", ["Narrative", "Poem", "Review"], "Procedures like recipes use steps and commands."],
      ["A diary entry about your trip to the zoo is a…", "recount", ["procedure", "persuasive essay", "information report"], "Recounts retell real events in time order."],
      ["Which text type explains how or why something happens?", "Explanation", ["Recount", "Narrative", "Review"], "Explanations focus on processes and causes."],
      ["Which text type usually describes AND evaluates a film?", "Review", ["Procedure", "Recount", "Information report"], "Reviews give a summary and a judgement."],
      ["Which feature is typical of an information report?", "Headings and technical vocabulary", ["A villain and a hero", "Rhyming lines", "Command verbs like 'stir'"], "Reports organise facts under headings."],
      ["Why should you think about your audience before writing?", "So you choose language and content that suit them", ["To make your text longer", "So you can use more slang", "It doesn't matter"], "A text for young children needs different language than one for adults."],
      ["Which is a command verb?", "Pour", ["Happy", "Slowly", "Beautiful"], "Command verbs tell the reader what to do."],
      ["Which is a persuasive text?", "An advertisement for sneakers", ["A recipe for pancakes", "A bedtime story", "A list of ingredients"], "Ads try to persuade you to buy something."],
      ["What three questions should you ask before writing?", "Who is the audience, what's the purpose, and what's the context?", ["What colour, what font, what size?", "How long, how short, how late?", "Who, which and whatever?"], "Audience, purpose and context shape every text."]
    ] });

  add({ id: "ey2", unit: "Literacy", code: "VC2E7LY02 · VC2E7LY05", icon: "📣", title: "Persuasive writing and speaking",
    learn: ["Persuasive techniques", "Structuring a persuasive essay", "Delivering a persuasive speech", "Spotting persuasion in the media"],
    html: `<h3>Persuasive techniques</h3><table class="tbtable"><tr><th>Rhetorical question</th><td>A question that doesn't need an answer</td><td>Don't we all deserve a fair go?</td></tr><tr><th>Emotive language</th><td>Words that trigger strong feelings</td><td>helpless, heartbreaking, outrageous</td></tr><tr><th>Inclusive language</th><td>Makes the audience feel part of a group</td><td>we, us, our</td></tr><tr><th>Statistics</th><td>Numbers as evidence</td><td>9 out of 10 students agree</td></tr><tr><th>Expert opinion</th><td>Quoting an authority</td><td>Doctors recommend…</td></tr><tr><th>Anecdote</th><td>A short personal story</td><td>Last year my friend…</td></tr><tr><th>Rule of three</th><td>Three ideas in a row</td><td>faster, cheaper, better</td></tr><tr><th>Repetition</th><td>Repeating key words for emphasis</td><td>We will not stop. We will not give up.</td></tr><tr><th>Call to action</th><td>Tells the audience what to do</td><td>Sign the petition today!</td></tr></table>
      <h3>Essay structure</h3>${flow(["Introduction: your contention + main points", "Body: one argument per TEEL paragraph", "Conclusion: restate + call to action"])}
      <p>Your <b>contention</b> is the main point you're arguing, like "School should start at 10 am."</p>
      <h3>Persuasive speeches</h3><ul><li>Hook your audience in the first line</li><li>Use eye contact, gestures and a confident voice</li><li>Vary your pace and pause for effect</li><li>Use slides or visuals to support (not replace) your points</li></ul>
      <div class="tip">💡 Ads and news sites use these techniques too. Spotting them makes you a smarter reader.</div>`,
    bank: [
      ["What is a rhetorical question?", "A question asked for effect that doesn't need an answer", ["A question on a test", "A question with a yes/no answer", "A question asked by a teacher"], "For example: 'Who wouldn't want a longer lunch break?'"],
      ["Which is an example of emotive language?", "innocent, defenceless puppies", ["brown dogs", "a dog shelter", "five dogs"], "These words are chosen to make readers feel sympathy."],
      ["Which is inclusive language?", "Together, we can make our school greener.", ["You must recycle.", "Students recycle sometimes.", "Recycling is a process."], "'We' and 'our' make the audience feel part of the group."],
      ["'Four out of five dentists recommend this toothpaste.' Which technique is this?", "Statistics and expert opinion", ["Rhetorical question", "Anecdote", "Onomatopoeia"], "It uses numbers and an authority (dentists)."],
      ["What is an anecdote?", "A short personal story used to support a point", ["A type of poem", "A statistic", "A command"], "Anecdotes make arguments relatable."],
      ["'It's quick, cheap and easy.' Which technique is this?", "Rule of three", ["Hyperbole", "Rhetorical question", "Passive voice"], "Three ideas in a row sound complete and memorable."],
      ["What is a call to action?", "Telling the audience what to do", ["The first sentence of a story", "A phone call", "A summary of facts"], "Like 'Donate now!' or 'Vote yes!'"],
      ["What is a contention?", "The main point you are arguing", ["A type of punctuation", "A conclusion only", "A list of sources"], "Your contention is your overall position."],
      ["Where should you state your contention in an essay?", "In the introduction", ["Only in the last sentence", "Nowhere", "In the bibliography"], "Readers should know your position from the start."],
      ["Which is a good speech-delivery technique?", "Making eye contact with the audience", ["Reading with your face behind the page", "Speaking as fast as possible", "Mumbling"], "Eye contact helps you connect with listeners."],
      ["Which technique is this? 'We will not quit. We will not fail. We will not stop.'", "Repetition", ["Statistics", "Anecdote", "Expert opinion"], "Repeating 'We will not' adds emphasis and rhythm."],
      ["Why do advertisers use emotive language?", "To make people feel something so they act", ["To give neutral facts", "To make the ad longer", "Because it's required by law"], "Strong feelings can push people to buy or donate."]
    ] });

  add({ id: "ey3", unit: "Literacy", code: "VC2E7LY06 · VC2E7LY07", icon: "🧠", title: "Reading and comprehension strategies",
    learn: ["Finding the main idea", "Skimming and scanning", "Making inferences", "Summarising and recognising text structures"],
    html: `<h3>Main idea</h3><p>The <b>main idea</b> is what a text or paragraph is mostly about. Topic sentences and headings are great clues.</p>
      <h3>Skimming and scanning</h3>${grid([box("<b>Skimming</b><br>Reading quickly for the <b>general idea</b>: headings, first sentences, pictures"), box("<b>Scanning</b><br>Searching for <b>specific information</b>, like a date, name or keyword")])}
      <h3>Inference</h3><p>An <b>inference</b> is working out something the author doesn't say directly, using clues + what you already know.</p>${eg("Text: <i>Lena slammed her bag down and refused to look at anyone.</i><br>Inference: Lena is angry or upset.")}
      <h3>Summarising</h3><p>A <b>summary</b> gives the key points in your own words, much shorter than the original. Leave out small details and examples.</p>
      <h3>Text structures</h3><table class="tbtable"><tr><th>Chronological</th><td>In time order (first, then, finally)</td></tr><tr><th>Cause and effect</th><td>Why things happen (because, as a result)</td></tr><tr><th>Compare and contrast</th><td>Similarities and differences (whereas, similarly)</td></tr><tr><th>Problem and solution</th><td>An issue and how to fix it</td></tr><tr><th>Taxonomy</th><td>Organising into groups and sub-groups (like animal classification)</td></tr></table>
      <h3>Reading on screens</h3><p>Online texts have links, videos and ads competing for attention. Check the source, look for the date, and don't believe a headline without reading the article.</p>
      <div class="tip">💡 For inference questions, find the clue in the text, then ask: "What does this suggest?"</div>`,
    bank: [
      ["What is the main idea of a text?", "What the text is mostly about", ["The first word", "The longest sentence", "A tiny detail"], "The main idea is the central point."],
      ["What is skimming?", "Reading quickly to get the general idea", ["Reading every word slowly", "Looking for one specific fact", "Reading backwards"], "Skimming gives you the gist."],
      ["You need to find the year a war ended in a long article. What should you do?", "Scan for dates", ["Skim the pictures only", "Read the conclusion only", "Summarise the article first"], "Scanning finds specific information fast."],
      ["What is an inference?", "Working something out from clues the author gives", ["Copying a sentence", "A fact stated directly", "A spelling mistake"], "Inferences 'read between the lines'."],
      ["'Tom kept checking the clock and tapping his foot.' What can you infer?", "Tom is impatient or nervous", ["Tom is asleep", "Tom loves clocks", "Tom is very calm"], "Clock-checking and tapping suggest impatience or nerves."],
      ["'The lights flickered. A cold draught swept through the empty house.' What mood is being created?", "Creepy and tense", ["Happy and relaxed", "Funny and silly", "Boring"], "The details build suspense."],
      ["What makes a good summary?", "Key points in your own words, much shorter than the original", ["Every detail copied out", "Only the title", "Your opinion of the text"], "Summaries are short and focus on the main points."],
      ["A text uses 'first', 'then' and 'finally'. Which structure is this?", "Chronological", ["Compare and contrast", "Problem and solution", "Taxonomy"], "Time words show chronological order."],
      ["A text uses 'whereas' and 'similarly'. Which structure is this?", "Compare and contrast", ["Chronological", "Cause and effect", "Procedure"], "These words compare similarities and differences."],
      ["Which structure organises information into groups and sub-groups?", "Taxonomy", ["Chronological", "Narrative", "Recount"], "Like classifying animals into mammals, reptiles, and so on."],
      ["What should you check before trusting an online article?", "The source and the date", ["How many ads it has", "Whether it has a nice font", "Only the headline"], "Reliable sources and up-to-date info matter."]
    ] });

  add({ id: "ey4", unit: "Literacy", code: "VC2E7LY09", icon: "✏️", title: "Editing and proofreading",
    learn: ["The difference between editing and proofreading", "Fixing common errors", "Run-on sentences and repetition", "Improving word choice"],
    html: `<h3>Editing vs proofreading</h3>${grid([box("<b>Editing</b><br>Improving the <b>content</b>: ideas, structure, order, word choice, cutting repetition"), box("<b>Proofreading</b><br>Fixing <b>surface errors</b>: spelling, punctuation, grammar, typos")])}
      <h3>Common errors to hunt</h3><ul><li><b>Homophones:</b> their/there/they're, your/you're, its/it's, to/too/two</li><li><b>Tense switches:</b> keep the same tense</li><li><b>Run-on sentences:</b> two sentences jammed together with no punctuation</li><li><b>Comma splices:</b> two sentences joined with just a comma</li><li><b>Missing capitals</b> for names, places and the start of sentences</li></ul>
      ${eg("❌ I love soccer it's my favourite sport.<br>✅ I love soccer. It's my favourite sport.<br>✅ I love soccer because it's my favourite sport.")}
      <h3>Cut repetition, upgrade words</h3>${eg("❌ The movie was good. The acting was good and the music was good.<br>✅ The movie was gripping, with powerful acting and a haunting soundtrack.")}
      <p>Swap vague words (<i>good, nice, things, stuff, said</i>) for precise ones (<i>gripping, generous, items, whispered</i>).</p>
      <h3>Tips</h3><ul><li>Read your work <b>aloud</b>: your ear catches mistakes your eye misses</li><li>Take a break, then reread with fresh eyes</li><li>Check one thing at a time (spelling, then punctuation)</li></ul>
      <div class="tip">💡 Spellcheck won't catch "their" when you meant "there". Always proofread yourself!</div>`,
    bank: [
      ["What's the difference between editing and proofreading?", "Editing improves content; proofreading fixes surface errors", ["They're exactly the same", "Proofreading changes your ideas", "Editing only fixes spelling"], "Edit first for ideas, then proofread for errors."],
      ["Which is a run-on sentence?", "We went to the beach we swam all day.", ["We went to the beach and swam all day.", "We went to the beach. We swam all day.", "After going to the beach, we swam all day."], "Two sentences are jammed together with no punctuation."],
      ["Which is a comma splice?", "I was tired, I went to bed.", ["I was tired, so I went to bed.", "I was tired. I went to bed.", "Because I was tired, I went to bed."], "Two main clauses joined only by a comma."],
      ["Fix this: 'Me and Sam went to the shops.'", "Sam and I went to the shops.", ["Sam and me went to the shops.", "Me and Sam goes to the shops.", "I and Sam went to the shop's."], "Use 'I' as the subject, and put the other person first to be polite."],
      ["Which is the best replacement for 'good' in: 'It was a good book.'?", "gripping", ["nice", "okay", "thing"], "'Gripping' is precise and shows why the book was good."],
      ["Which word should be replaced with a more precise verb? 'She said quietly.'", "said", ["She", "quietly", "None of them"], "'Whispered' or 'murmured' is more precise than 'said quietly'."],
      ["Which needs capital letters? 'on monday we went to melbourne.'", "on, monday and melbourne", ["we and went", "Only 'we'", "Nothing"], "Sentence starts, days and place names need capitals."],
      ["Why read your writing aloud?", "Your ear catches mistakes your eye misses", ["To make it longer", "To annoy people", "It doesn't help"], "Awkward sentences and missing words become obvious."],
      ["Which sentence has NO errors?", "It's time for the team to celebrate its win.", ["Its time for the team to celebrate it's win.", "It's time for the team to celebrate it's win.", "Its time for the team to celebrate its win."], "It's = it is; its = belonging to it."],
      ["What's the best way to fix repetition like 'The food was nice. The waiter was nice.'?", "Use different, precise words for each", ["Add more 'nice's", "Delete the whole paragraph", "Make the sentences longer with 'and'"], "For example: 'The food was delicious and the waiter was friendly.'"],
      ["Why can't you rely only on spellcheck?", "It won't catch correctly spelled wrong words, like 'their' for 'there'", ["Spellcheck always works perfectly", "Spellcheck changes your ideas", "Spellcheck is illegal at school"], "Homophones pass spellcheck but are still wrong."]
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
  window.TB_ENG = { key: "eng", title: "Year 7 English", short: "English", icon: "📝", curriculum: "Victorian Curriculum F–10 Version 2.0 · English Level 7", chapters, units };
})();
