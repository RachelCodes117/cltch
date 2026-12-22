/* Cltch Textbook: Year 12 English
   Written for Cltch. Chapters follow VCE English Units 3 and 4 (Study Design 2024–2027).
   Lessons and questions are original. */
(function () {
  const SH = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const box = (t, c) => `<div style="border:1.5px solid var(--line);border-radius:10px;padding:10px 12px;background:${c || "var(--surface-2)"}">${t}</div>`;
  const grid = (items, cols) => `<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(${cols || 150}px,1fr));gap:8px;margin:6px 0 12px">${items.join("")}</div>`;
  const flow = steps => `<div style="display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin:8px 0 12px">${steps.map((s, i) => `<span style="background:var(--accent-soft);border:1.5px solid var(--accent);border-radius:99px;padding:5px 12px;font-weight:600;font-size:13px">${s}</span>${i < steps.length - 1 ? '<span aria-hidden="true">→</span>' : ""}`).join("")}</div>`;
  const eg = t => `<div class="ex">${t}</div>`;

  const chapters = [];
  const add = c => chapters.push(c);
  /* ===================== UNIT 3 · READING AND RESPONDING TO TEXTS ===================== */
  add({ id: "e12r1", unit: "Reading and responding to texts", code: "VCE English Units 3 & 4 · Reading and responding to texts", icon: "📚", title: "Reading a set text closely",
    learn: ["Inferential reading: reading beyond the plot", "Ideas, concerns and values", "Tracking characters and their development", "How context shapes a text"],
    html: `<h3>Beyond the plot</h3><p>Units 3 and 4 reward <b>inferential reading</b>: working out what a text suggests, not just what happens. Ask what the author wants readers to question, feel or value.</p>
      <h3>Ideas, concerns and values</h3><table class="tbtable"><tr><th>Ideas</th><td>big concepts the text explores: power, belonging, justice</td></tr><tr><th>Concerns</th><td>problems the author seems worried about</td></tr><tr><th>Values</th><td>what the text implies is important or admirable</td></tr></table>
      <h3>Context</h3><p>Consider when, where and why the text was written, and how its world (historical, social, cultural) shapes its ideas. Use context to support analysis, not as a history lesson.</p>
      ${eg("A novel written after a war may question heroism, so a 'hero' who hesitates could reflect the author's concern about glorifying violence.")}
      <div class="tip">💡 Keep a quote bank organised by idea and character, with a note on why each quote matters.</div>`,
    bank: [
      ["What is inferential reading?", "Working out what a text suggests", ["Summarising the text chapter by chapter", "Memorising the plot in order", "Counting how often words appear"], "It reads between the lines."],
      ["A text's 'values' are…", "What it implies is important", ["The prices of items in the story", "The number of pages it contains", "The author's personal income"], "Values are implied beliefs."],
      ["How should context be used in an analytical essay?", "To support analysis of ideas", ["As a separate history paragraph", "Instead of using any quotations", "Only in the final sentence"], "Context explains why ideas matter."],
      ["Which is an 'idea' rather than a plot point?", "The cost of ambition", ["The wedding happens in chapter 3", "The hero moves to the city", "The book has three narrators"], "Ideas are concepts the text explores."],
      ["What does tracking a character's development help you see?", "How the text's ideas shift and grow", ["Exactly how old the character is", "How many lines the character has", "Which actor should play them"], "Change in character often signals meaning."],
      ["Why build a quote bank organised by idea?", "To find evidence quickly for any topic", ["To memorise the entire text word for word", "So the essay can be all quotations", "Because teachers count the quotes"], "Flexible evidence suits any prompt."],
      ["An author's 'concerns' are best described as…", "Problems the text seems worried about", ["Spelling errors the editor missed", "Characters who are always anxious", "Questions on the back cover"], "Concerns reveal the author's view."],
      ["A minor character is described in detail. What might that signal?", "They carry symbolic importance", ["The author had space to fill", "They will be the narrator", "The text has a printing error"], "Detail usually means significance."],
      ["Which question shows the deepest reading?", "Why does the author let the villain go free?", ["What happens in the very last chapter?", "How many characters die in the story?", "Where does the story take place?"], "It asks about authorial choice and meaning."],
      ["What is an 'authorial view'?", "The perspective the author seems to hold", ["The view from the author's window", "A character's opinion in dialogue", "A review written by a critic"], "Infer it from the text's choices."]
    ] });

  add({ id: "e12r2", unit: "Reading and responding to texts", code: "VCE English Units 3 & 4 · Reading and responding to texts", icon: "✍️", title: "Writing the analytical essay",
    learn: ["Unpacking an essay topic", "Writing a contention", "Building topic sentences", "TEEL paragraphs that analyse"],
    html: `<h3>Unpacking the prompt</h3>${flow(["Find key words", "Spot assumptions", "Decide your view", "Plan 3–4 points"])}
      <p>Topics may be statements to discuss, questions, or 'How does…' prompts. Watch for words like <i>only</i>, <i>always</i> and <i>ultimately</i>: you can agree in part.</p>
      <h3>Contention and topic sentences</h3>${eg("Topic: 'The novel suggests power always corrupts.' Discuss. Contention: While power corrupts the officials, the author shows that shared power within the community can protect people.")}
      <h3>Analytical paragraphs</h3><table class="tbtable"><tr><th>T</th><td>Topic sentence: an argument linked to the prompt</td></tr><tr><th>E</th><td>Explain and develop the idea</td></tr><tr><th>E</th><td>Evidence: short embedded quotes with analysis</td></tr><tr><th>L</th><td>Link back to the topic and contention</td></tr></table>
      <div class="tip">💡 Analysis beats summary: every quote should be followed by what it shows and how.</div>`,
    bank: [
      ["What is a contention?", "Your overall answer to the essay topic", ["A list of the text's main characters", "The opening quote of the essay", "A summary of the text's ending"], "It drives the whole essay."],
      ["What should a topic sentence do?", "State an argument linked to the prompt", ["Retell an event from the plot", "Introduce the author's biography", "List quotations to be used"], "It's the paragraph's main claim."],
      ["Why watch for words like 'only' or 'always' in a prompt?", "They let you agree in part", ["They mean the prompt is wrong", "They tell you the word limit", "They show which quote to use"], "Absolute words invite nuance."],
      ["What does 'embedding' a quote mean?", "Weaving it into your own sentence", ["Putting it in a separate paragraph", "Writing it in bold capital letters", "Placing it only in the conclusion"], "Embedded quotes read smoothly."],
      ["Which sentence analyses rather than summarises?", "The broken clock suggests time has stopped for her", ["Then she goes to the house and sees the clock", "The clock appears in chapter four of the novel", "She has a clock in her room by the window"], "Analysis explains meaning."],
      ["What belongs in a conclusion?", "A synthesis of your argument", ["A brand-new main argument", "Several long new quotations", "An apology for the length"], "Pull the ideas together."],
      ["What is the purpose of the 'Link' in TEEL?", "Connect back to the topic and contention", ["Add a hyperlink to a relevant website", "Start a new idea for the next paragraph", "Name the text's publisher and its year"], "It keeps the essay focused."],
      ["How long should most quotes in an essay be?", "Short: a few well-chosen words", ["Full paragraphs copied out", "At least three full sentences", "Exactly one line of the page"], "Short quotes allow close analysis."],
      ["Where should the author's name usually appear first?", "In the introduction", ["Only in the conclusion", "In every topic sentence", "In the essay's title only"], "Introduce author and text early."],
      ["A strong essay answers the topic by…", "Arguing a clear, nuanced position", ["Listing everything known about the text", "Agreeing completely in every paragraph", "Avoiding any opinion on the topic"], "Nuance shows sophistication."]
    ] });

  add({ id: "e12r3", unit: "Reading and responding to texts", code: "VCE English Units 3 & 4 · Reading and responding to texts", icon: "🔍", title: "Analysing language, structure and form",
    learn: ["How authors use language features", "Structural choices and their effects", "Writing about films, plays and poetry", "Precise metalanguage"],
    html: `<h3>Language</h3><p>Look at imagery, symbolism, motifs, dialogue, irony and tone. Ask what each choice makes readers think or feel.</p>
      <h3>Structure</h3><ul><li>Opening and closing scenes</li><li>Shifts in narrative voice or time</li><li>Juxtaposed scenes or chapters</li></ul>
      <h3>Form</h3><table class="tbtable"><tr><th>Film</th><td>camera angles, lighting, sound, editing, mise-en-scène</td></tr><tr><th>Play</th><td>stage directions, dialogue, soliloquy, dramatic irony</td></tr><tr><th>Poetry</th><td>line breaks, enjambment, rhythm, rhyme, stanza form</td></tr><tr><th>Memoir</th><td>reflective voice, selective memory, hindsight</td></tr></table>
      ${eg("A low-angle shot makes the general loom over the soldiers, reinforcing the film's concern with unchecked authority.")}
      <div class="tip">💡 Use the correct terms for the form: talk about 'the viewer' for film and 'the audience' for a play.</div>`,
    bank: [
      ["What effect does a low-angle camera shot usually have?", "Makes the subject seem powerful", ["Makes the subject seem small", "Shows the subject's thoughts", "Speeds up the scene's pace"], "Looking up suggests dominance."],
      ["What is dramatic irony?", "The audience knows more than a character", ["A character tells a joke on stage", "A play ends with a twist wedding", "Two characters argue in rhyme"], "Common in plays and films."],
      ["What is a soliloquy?", "A character speaking thoughts alone on stage", ["A private conversation between two lovers", "A song sung together by the whole cast", "The final bow taken at the end of a play"], "It reveals inner thoughts."],
      ["What is enjambment in poetry?", "A sentence running over a line break", ["A rhyme at the end of every line", "A poem with exactly fourteen lines", "Repeating the first line at the end"], "It can create momentum or tension."],
      ["What does 'mise-en-scène' refer to?", "Everything arranged in the frame", ["The film's background music", "The list of actors at the end", "The order of scenes in editing"], "Set, costume, lighting and props."],
      ["Why might a memoir's voice be considered unreliable?", "Memory is selective and shaped by hindsight", ["Memoirs are always completely made up", "Authors never remember anything at all", "The narrator is always a different person"], "Reflection shapes recollection."],
      ["Which is the best metalanguage for discussing a film?", "The viewer", ["The reader", "The listener", "The narrator"], "Films have viewers."],
      ["What might a recurring motif of birds in cages suggest?", "Freedom being restricted", ["The author's love of pets", "The story is set in a zoo", "Characters enjoy bird watching"], "Motifs build ideas over time."],
      ["What effect can juxtaposing two scenes have?", "It highlights a contrast between them", ["It hides the meaning of both", "It makes the text much shorter", "It shows the scenes are identical"], "Contrast sharpens ideas."],
      ["Why analyse a text's final scene closely?", "Endings often confirm or complicate ideas", ["Endings are always the most exciting", "The final scene is usually the longest", "Essays should only discuss the end"], "Closure shapes meaning."]
    ] });

  /* ===================== UNIT 3 · CREATING TEXTS ===================== */
  add({ id: "e12c1", unit: "Creating texts", code: "VCE English Units 3 & 4 · Creating texts", icon: "💡", title: "Frameworks of ideas and mentor texts",
    learn: ["What a Framework of Ideas is", "Reading mentor texts like a writer", "Gathering ideas from different perspectives", "Turning ideas into writing"],
    html: `<h3>Frameworks of Ideas</h3><p>In Creating texts, you explore one idea from the VCAA Framework of Ideas (for example, writing about personal journeys, protest, play or country) through a set of <b>mentor texts</b>.</p>
      <h3>Reading like a writer</h3><table class="tbtable"><tr><th>What?</th><td>What ideas and perspectives does the mentor text offer?</td></tr><tr><th>How?</th><td>What structures, voices and language features does it use?</td></tr><tr><th>So what?</th><td>Which techniques could I borrow for my own writing?</td></tr></table>
      <h3>From ideas to writing</h3>${flow(["Explore the idea", "Collect perspectives", "Choose a purpose", "Pick a form", "Draft and refine"])}
      <div class="tip">💡 Imitate the technique, not the content: borrow a structure or voice, then use your own ideas.</div>`,
    bank: [
      ["What is a mentor text?", "A model text you learn writing craft from", ["A text written specially by your teacher", "A textbook that explains grammar rules", "The text you will write in the final exam"], "You study how it's written."],
      ["What does 'reading like a writer' focus on?", "How the text was constructed", ["Only whether you enjoyed it", "How long it took to read", "The text's sales figures"], "Notice craft choices."],
      ["What should you borrow from a mentor text?", "Techniques, structures and voice", ["Its exact sentences and plot", "The author's name and title", "Its characters and setting"], "Borrow craft, not content."],
      ["Why explore several perspectives on an idea?", "It gives your writing depth and nuance", ["It makes the writing much longer", "Teachers want a list of opinions", "It avoids needing a purpose"], "Complex ideas need multiple angles."],
      ["Which is a valid response form in Creating texts?", "A personal essay, short story or speech", ["A multiple-choice quiz with answers", "A copied version of a mentor text", "A list of dot points with no prose"], "Forms can be imaginative, persuasive or expository."],
      ["What comes first when developing a piece?", "Exploring the idea", ["Choosing a font", "Writing the final line", "Counting the words"], "Ideas drive the writing."],
      ["What makes a piece of writing 'crafted'?", "Deliberate choices for purpose and audience", ["Using as many long words as possible", "Writing it very quickly in one go", "Including every technique you know"], "Craft means intention."],
      ["Why annotate a mentor text?", "To record techniques you might use", ["To prove you read every page", "To decorate the margins", "To check for spelling errors"], "Annotations become a toolkit."],
      ["A Framework of Ideas idea is best seen as…", "A theme to explore in your own writing", ["A set text to write analytical essays on", "A list of topics banned from discussion", "A grammar rule to follow in every piece"], "You write in response to it."],
      ["Which is the best use of a mentor text's structure?", "Use a similar fragmented form for a new story", ["Copy its paragraphs and just change the names", "Summarise the mentor text in your own words", "Quote the mentor text in every paragraph"], "Adapt the technique to your content."]
    ] });

  add({ id: "e12c2", unit: "Creating texts", code: "VCE English Units 3 & 4 · Creating texts", icon: "🎯", title: "Purpose, audience, context and voice",
    learn: ["Writing to inform, persuade, reflect or entertain", "Shaping writing for an audience", "Choosing a form and register", "Developing a distinctive voice"],
    html: `<h3>Purpose</h3><table class="tbtable"><tr><th>Imaginative</th><td>to entertain, evoke, explore an experience</td></tr><tr><th>Persuasive</th><td>to convince, position or call to action</td></tr><tr><th>Expository</th><td>to explain, inform or explore an idea</td></tr><tr><th>Reflective</th><td>to think through experiences and meaning</td></tr></table>
      <h3>Audience and context</h3><p>Who is reading, and where? A speech to a school assembly needs a different register from a magazine feature or a blog.</p>
      <h3>Voice</h3><p>Voice comes from word choice, sentence rhythm, point of view and tone.</p>${eg("Short, clipped sentences. A tense voice. A sense that something is about to break.")}
      <div class="tip">💡 Decide purpose, audience, form and context before you draft, then check every paragraph serves them.</div>`,
    bank: [
      ["What is the purpose of expository writing?", "To explain or explore an idea", ["To tell a fictional story", "To sell a product to buyers", "To describe a dream in detail"], "Exposition informs."],
      ["What does 'register' mean?", "The level of formality of language", ["The list of students in a class", "The volume of a speaker's voice", "The number of words in a piece"], "Formal versus informal."],
      ["Which creates a tense voice?", "Short, clipped sentences", ["Long, flowing sentences", "Lists of happy adjectives", "Formal academic phrasing"], "Rhythm shapes voice."],
      ["Why consider context when writing?", "It shapes what form and style will work", ["It decides the font you must use", "It limits the length to 500 words", "It replaces the need for audience"], "e.g. a speech vs a blog."],
      ["Which purpose suits a speech urging change?", "Persuasive", ["Imaginative", "Expository", "Descriptive"], "It aims to convince."],
      ["How does second-person 'you' affect readers?", "It draws them directly into the piece", ["It pushes them far away from it", "It makes the text more formal", "It turns the text into a poem"], "Direct address is immersive."],
      ["What makes reflective writing distinct?", "Thinking through what experiences mean", ["Retelling events in strict order", "Listing facts with no opinion", "Persuading readers to act now"], "Reflection explores meaning."],
      ["A piece for a teen magazine should usually be…", "Engaging and conversational", ["Dense and highly technical", "Written as a legal contract", "Formal like a scientific report"], "Match the audience."],
      ["What is a writer's 'voice'?", "Their distinctive style on the page", ["The audio recording of them reading aloud", "The grammar rules they follow most closely", "The title they choose to give the text"], "Voice makes writing recognisable."],
      ["Which question should you ask before drafting?", "Who is my audience and what's my purpose?", ["How many pages does this need to be?", "What font will look the most stylish?", "Which words are the longest I know?"], "Plan with purpose."]
    ] });

  add({ id: "e12c3", unit: "Creating texts", code: "VCE English Units 3 & 4 · Creating texts", icon: "🗒️", title: "Commentaries and refining your writing",
    learn: ["Writing a commentary about your choices", "Explaining decisions with metalanguage", "Drafting, editing and proofreading", "Responding to feedback"],
    html: `<h3>The commentary</h3><p>Alongside your own writing, you explain your <b>decisions</b>: how you responded to the idea, what you took from mentor texts, and why you chose your form, structure and language for your purpose and audience.</p>
      ${eg("I chose a fragmented diary form, inspired by the mentor text's shifting timeline, to show how memory breaks under grief.")}
      <h3>Refining</h3>${flow(["Draft", "Revise ideas", "Edit sentences", "Proofread", "Final read aloud"])}
      <table class="tbtable"><tr><th>Revising</th><td>big changes: ideas, structure, purpose</td></tr><tr><th>Editing</th><td>sentence-level: clarity, word choice, flow</td></tr><tr><th>Proofreading</th><td>spelling, punctuation, formatting</td></tr></table>
      <div class="tip">💡 A commentary explains 'why', not just 'what'. Link each choice to its effect on your audience.</div>`,
    bank: [
      ["What does a commentary explain?", "Why you made your writing choices", ["The plot of the mentor texts", "Your marks from last term", "A summary of your teacher's notes"], "It justifies decisions."],
      ["Which commentary sentence is strongest?", "I used a diary form to show memory breaking", ["My story is about a girl and her family", "I wrote my piece in about two hours", "I think my piece is really quite good"], "It links a choice to its effect."],
      ["What is the difference between revising and proofreading?", "Revising changes ideas; proofreading fixes errors", ["They are exactly the same process", "Proofreading reshapes the whole structure", "Revising only ever fixes the spelling"], "Big picture vs final polish."],
      ["Why read your writing aloud?", "To hear rhythm problems and errors", ["To memorise it for the exam", "Because it's required by law", "To make the piece longer"], "The ear catches clunky sentences."],
      ["How should you use feedback?", "Consider it and revise with purpose", ["Ignore it if you happen to disagree", "Accept every single suggested change", "Use it only to correct your spelling"], "Feedback guides revision."],
      ["What should a commentary mention about mentor texts?", "What techniques you drew from them", ["How much each mentor text cost", "Which mentor text was longest", "The publishers of each mentor text"], "Show how they influenced you."],
      ["Which is an editing task?", "Replacing vague words with precise ones", ["Changing the piece from a story to a speech", "Picking a completely different idea", "Printing the final copy"], "Editing works at sentence level."],
      ["Why use metalanguage in a commentary?", "To explain choices precisely", ["To make it sound complicated", "To fill the word count", "Because slang isn't allowed"], "Precise terms show understanding."],
      ["A commentary is mainly written in which person?", "First person", ["Third person", "Second person", "No person at all"], "You explain your own choices."],
      ["What does 'purpose' mean in a commentary?", "What you wanted your writing to achieve", ["Why you chose English as a subject", "The reason the task was set", "How long the piece took"], "Purpose drives choices."]
    ] });

  /* ===================== UNIT 4 · ANALYSING AND PRESENTING ARGUMENT ===================== */
  add({ id: "e12a1", unit: "Analysing and presenting argument", code: "VCE English Units 3 & 4 · Analysing and presenting argument", icon: "📰", title: "Analysing argument and persuasive language",
    learn: ["Contention, issue and audience", "Persuasive techniques and their effects", "Tone and how it shifts", "Analysing how writers position readers"],
    html: `<h3>The basics</h3><table class="tbtable"><tr><th>Issue</th><td>the topic being debated</td></tr><tr><th>Contention</th><td>the writer's main point of view</td></tr><tr><th>Audience</th><td>who the writer is trying to persuade</td></tr><tr><th>Tone</th><td>the attitude: outraged, measured, sarcastic, urgent</td></tr></table>
      <h3>Analysis formula</h3>${flow(["Technique", "Example", "Effect on reader", "Link to contention"])}
      ${eg("By describing the plan as a 'reckless gamble with our children's future', the writer stirs parents' fear, positioning them to reject the proposal.")}
      <h3>Common techniques</h3><p>Appeals (to fear, fairness, family, hip pocket), inclusive language, rhetorical questions, statistics, expert opinion, anecdotes, emotive language, attacks on opponents.</p>
      <div class="tip">💡 Name the technique if it helps, but focus on HOW it works on the audience.</div>`,
    bank: [
      ["In argument analysis, what is the writer's contention?", "The writer's main point of view", ["The topic being debated", "The name of the newspaper", "The tone of the article"], "Contention = what they argue."],
      ["What is the effect of inclusive language like 'we' and 'us'?", "It makes readers feel part of a shared group", ["It pushes readers away from the writer", "It makes the writing more formal", "It shows the writer is unsure"], "It builds unity."],
      ["Which is an appeal to the hip pocket?", "This will cost every family $500 a year", ["Think of the children's future", "Experts all agree with this plan", "We are a fair and decent nation"], "It targets money."],
      ["Why do writers use expert opinion?", "To add credibility to their argument", ["To fill up space in the article", "To show they disagree with experts", "To make the text more emotional"], "Authority persuades."],
      ["What does an analysis focus on most?", "How language positions the audience", ["Whether you agree with the writer", "How many techniques you can list", "The writer's spelling accuracy"], "Effect is key."],
      ["A writer calls opponents 'out-of-touch elites'. This is…", "An attack designed to discredit them", ["A neutral description of experts", "An appeal to family values", "A statistic about the opposition"], "It undermines credibility."],
      ["What is the purpose of a rhetorical question?", "To lead readers to an obvious answer", ["To get readers to write back", "To show the writer is confused", "To end the article politely"], "It invites agreement."],
      ["How can tone shift within an argument?", "From calm reasoning to urgent alarm", ["From one font to another font", "From page one to page two", "From author to editor"], "Tone shifts are worth analysing."],
      ["Why might a writer open with an anecdote?", "To make the issue personal and relatable", ["To prove that the issue is not real", "To show they have no other evidence", "To confuse the target audience on purpose"], "Stories engage readers."],
      ["What is the target audience?", "The people the writer wants to persuade", ["Everyone who might see the paper", "The editor who checks the piece", "The writer's own friends only"], "Audience shapes technique."]
    ] });

  add({ id: "e12a2", unit: "Analysing and presenting argument", code: "VCE English Units 3 & 4 · Analysing and presenting argument", icon: "🖼️", title: "Visuals, structure and comparing arguments",
    learn: ["Analysing images and cartoons", "How argument structure persuades", "Comparing two or more texts", "Writing an analysis with flow"],
    html: `<h3>Visuals</h3><table class="tbtable"><tr><th>Cartoons</th><td>exaggeration, labels, symbolism, humour to mock or criticise</td></tr><tr><th>Photos</th><td>framing, facial expressions, focus, what's left out</td></tr><tr><th>Graphs</th><td>data that makes the argument seem objective</td></tr></table>
      <h3>Structure</h3><p>Where a writer places points matters: a dramatic opening grabs attention; a call to action closes strongly; rebuttals neutralise opponents.</p>
      <h3>Comparing texts</h3>${eg("While the editorial calmly cites statistics to reassure readers, the letter writer adopts an angry, personal tone to rally locals against the plan.")}
      <p>Use comparison words: <i>similarly, in contrast, whereas, likewise, however</i>.</p>
      <div class="tip">💡 Visuals should be analysed for their persuasive effect, and linked to the written argument they support.</div>`,
    bank: [
      ["What does exaggeration in a cartoon usually do?", "Mocks or criticises its subject", ["Makes the subject seem admirable", "Adds facts to the argument", "Shows exactly what happened"], "Caricature ridicules."],
      ["Why might a writer include a graph?", "To make the argument seem objective", ["To fill a gap on the page", "To confuse readers with data", "To show the article is fiction"], "Data appears neutral."],
      ["What does a rebuttal do?", "Counters opposing arguments", ["Repeats the contention", "Introduces the writer", "Thanks the reader"], "It neutralises opposition."],
      ["Which word signals contrast when comparing texts?", "Whereas", ["Similarly", "Likewise", "Furthermore"], "It shows difference."],
      ["Why might a writer end with a call to action?", "To leave readers with something to do", ["To admit the argument is weak", "To introduce a new topic", "To summarise the opposing view"], "It mobilises the audience."],
      ["A photo shows a crying child next to a bulldozer. Its likely effect is…", "Evoking sympathy and anger at the project", ["Making readers trust the developer", "Showing the project is popular", "Proving the bulldozer is safe"], "Images trigger emotion."],
      ["What should you analyse about what a photo leaves out?", "How the framing shapes the viewer's view", ["How many pixels the image contains", "Which brand of camera was used", "Whether the photo is in colour or not"], "Selection is persuasive."],
      ["When comparing two texts, you should…", "Discuss them together, noting likenesses and differences", ["Write about each of the texts in two separate essays", "Only analyse the longer of the two texts given", "Ignore the second text's audience and its purpose"], "Integrated comparison is strongest."],
      ["Why does argument structure matter?", "The order of ideas shapes how persuasive they feel", ["Structure has no effect at all on readers", "All arguments follow exactly the same order", "Only the headline of an article is important"], "Placement influences impact."],
      ["Labels in a political cartoon mainly…", "Make the target and message clear", ["Tell you the cartoonist's name", "Show the date it was printed", "Translate the cartoon into English"], "They direct interpretation."]
    ] });

  add({ id: "e12a3", unit: "Analysing and presenting argument", code: "VCE English Units 3 & 4 · Analysing and presenting argument", icon: "🎤", title: "Presenting your point of view",
    learn: ["Choosing a contemporary issue", "Building a reasoned, evidence-based argument", "Spoken persuasion: voice and delivery", "Writing a statement of intention"],
    html: `<h3>Choosing an issue</h3><p>Pick a contemporary, debatable issue you care about that has appeared in the media. Research multiple viewpoints.</p>
      <h3>Building your argument</h3>${flow(["Clear contention", "3 strong arguments", "Evidence", "Rebuttal", "Call to action"])}
      <h3>Delivery</h3><table class="tbtable"><tr><th>Voice</th><td>pace, volume, pauses, emphasis</td></tr><tr><th>Body language</th><td>eye contact, gestures, posture</td></tr><tr><th>Structure for listeners</th><td>signposting: 'Firstly… My second point…'</td></tr></table>
      ${eg("A pause after a shocking statistic gives the audience time to feel its weight.")}
      <div class="tip">💡 Write for the ear: shorter sentences, repetition and signposting help listeners follow you.</div>`,
    bank: [
      ["What makes a good issue for a point of view presentation?", "A current, debatable issue in the media", ["A topic everyone already agrees on", "A historical event with no debate", "A personal fact about yourself"], "It needs two sides."],
      ["Why include a rebuttal?", "To address and weaken opposing views", ["To agree with the other side", "To make the speech longer", "To introduce yourself again"], "It strengthens your case."],
      ["What does signposting do in a speech?", "Helps listeners follow the structure", ["Shows where the exits are", "Tells the audience when to clap", "Lists the speaker's sources"], "e.g. 'Firstly… Finally…'"],
      ["Why pause after a key statistic?", "To let its impact sink in", ["To check the notes for errors", "To give the teacher time to mark", "To show you are nervous"], "Pauses add emphasis."],
      ["Writing 'for the ear' means using…", "Shorter sentences and repetition", ["Long, complex academic sentences", "Many footnotes and citations", "Lots of technical jargon"], "Listeners can't reread."],
      ["What strengthens credibility in a spoken argument?", "Accurate, relevant evidence", ["Speaking as fast as possible", "Avoiding eye contact", "Using only personal opinion"], "Evidence builds trust."],
      ["What is a call to action?", "Asking the audience to do something", ["Calling a friend during a speech", "The first line of the speech", "A question from the teacher"], "It ends powerfully."],
      ["Why research several viewpoints?", "To understand and rebut the opposition", ["To change your view every week", "To copy someone else's speech", "To avoid taking any position"], "Know the counterarguments."],
      ["Which delivery choice builds connection with an audience?", "Making eye contact", ["Reading every word from a page", "Speaking in a flat monotone", "Facing the whiteboard"], "Eye contact engages."],
      ["A statement of intention explains…", "Your persuasive choices for your audience", ["Your marks for the whole semester", "Your plans for life after Year 12", "The history of the issue and nothing else"], "It justifies your approach."]
    ] });

  add({ id: "e12a4", unit: "Analysing and presenting argument", code: "VCE English Units 3 & 4 · Analysing and presenting argument", icon: "⚖️", title: "Reasoning, evidence and logical fallacies",
    learn: ["Types of evidence", "Judging the strength of an argument", "Spotting logical fallacies", "Balancing logic and emotion"],
    html: `<h3>Evidence</h3><table class="tbtable"><tr><th>Statistics</th><td>numbers that suggest scale or proof</td></tr><tr><th>Expert opinion</th><td>authority and credibility</td></tr><tr><th>Anecdotes</th><td>personal stories that make issues relatable</td></tr><tr><th>Examples</th><td>real cases that ground an argument</td></tr></table>
      <h3>Logical fallacies</h3><table class="tbtable"><tr><th>Slippery slope</th><td>one step will lead to disaster</td></tr><tr><th>Straw man</th><td>misrepresenting the other side to attack it</td></tr><tr><th>Ad hominem</th><td>attacking the person, not the argument</td></tr><tr><th>False dilemma</th><td>presenting only two options</td></tr><tr><th>Bandwagon</th><td>it's right because everyone does it</td></tr></table>
      <h3>Logos, ethos, pathos</h3><p>Logic, credibility and emotion: strong arguments use all three.</p>
      <div class="tip">💡 Spotting a fallacy in your analysis shows how a writer manipulates rather than reasons.</div>`,
    bank: [
      ["'If we allow phones in class, next students will skip school entirely.' This is…", "A slippery slope", ["A straw man", "An ad hominem attack", "A bandwagon appeal"], "One step leads to an extreme."],
      ["Attacking the speaker instead of their argument is called…", "Ad hominem", ["Straw man", "False dilemma", "Slippery slope"], "Latin for 'to the person'."],
      ["'Either we ban cars or the planet dies.' This is…", "A false dilemma", ["An appeal to authority", "A rhetorical question", "An anecdote"], "Only two options are offered."],
      ["What is 'pathos'?", "Appealing to emotion", ["Appealing to logic", "Appealing to credibility", "Appealing to tradition"], "Pathos = feeling."],
      ["What is 'ethos'?", "Building the speaker's credibility", ["Using statistics and data", "Making the audience feel sad", "Repeating key words often"], "Ethos = character."],
      ["Misrepresenting an opponent's view to attack it easily is a…", "Straw man", ["Bandwagon", "Red herring", "False cause"], "An easy target."],
      ["'Everyone is switching to electric cars, so you should too.' This is…", "A bandwagon appeal", ["A false dilemma", "A slippery slope", "An ad hominem"], "Popularity isn't proof."],
      ["Why might statistics be misleading?", "They can be selected or framed to suit a view", ["Numbers in articles are always made up", "Readers never trust any kind of number", "They are banned from all opinion pieces"], "Context matters."],
      ["Which is the strongest evidence for a claim about health?", "A peer-reviewed study's findings", ["One person's social media post", "A rumour from a friend", "An advert for a product"], "Reliable sources matter."],
      ["Why can anecdotes be persuasive?", "They put a human face on the issue", ["They prove a general rule", "They are always statistically valid", "They avoid emotion completely"], "Stories are relatable, not proof."]
    ] });

  add({ id: "e12x1", unit: "Analysing and presenting argument", code: "VCE English Units 3 & 4 · Exam preparation", icon: "⏱️", title: "Exam strategies and timing",
    learn: ["The structure of the English exam", "Reading time strategies", "Planning under time pressure", "Common mistakes to avoid"],
    html: `<h3>The exam</h3><p>The end-of-year exam covers Reading and responding to texts, Creating texts and Analysing argument. It's worth 50% of your study score.</p>
      <h3>Reading time</h3><ul><li>Choose your text topics and Creating texts prompt</li><li>Read the argument material and annotate mentally</li><li>Plan your contentions</li></ul>
      <h3>Time management</h3>${flow(["Plan (5 min)", "Write", "Leave 5 min to check", "Move on, don't over-perfect"])}
      <h3>Common mistakes</h3><table class="tbtable"><tr><th>Summarising</th><td>retelling the plot instead of analysing</td></tr><tr><th>Ignoring the prompt</th><td>writing a memorised essay that doesn't fit</td></tr><tr><th>Running out of time</th><td>leaving a section unfinished</td></tr></table>
      <div class="tip">💡 A finished, good essay beats an unfinished brilliant one. Stick to your timing plan.</div>`,
    bank: [
      ["What is the best use of reading time?", "Choosing topics and planning responses", ["Resting your eyes before writing", "Reading only the first question", "Writing notes in the margins"], "You can't write during reading time."],
      ["Why shouldn't you use a pre-written essay in the exam?", "It may not answer the actual prompt", ["Examiners can't read memorised work", "Memorised essays are always too short", "It is against the law to memorise"], "Answer the question set."],
      ["What is the biggest risk of over-perfecting one section?", "Running out of time for others", ["Getting too high a mark", "Writing too neatly", "Finishing too early"], "Balance your time."],
      ["What should you do in the last few minutes?", "Check for errors and clarity", ["Start a brand-new essay", "Rewrite the whole introduction", "Leave the exam room early"], "Proofreading catches slips."],
      ["Summarising the plot instead of analysing is…", "A common mistake that loses marks", ["The best way to show knowledge", "Required in every paragraph", "Encouraged by examiners"], "Analysis is rewarded."],
      ["How much of the study score is the final exam?", "50%", ["25%", "75%", "100%"], "School-based assessment is the rest."],
      ["Why plan before writing an essay?", "To keep your argument focused", ["To use up spare time", "Because plans are marked", "To avoid writing a conclusion"], "Plans prevent drifting."],
      ["What should you do if a prompt looks unfamiliar?", "Unpack its key words and adapt your knowledge", ["Skip the whole section and move on", "Write about a completely different text", "Copy the prompt out several times over"], "Flexible thinking wins."],
      ["What makes handwriting matter in the exam?", "Examiners must be able to read it", ["Neat writing earns bonus marks", "Cursive is required by VCAA", "It's the only thing marked"], "Legibility is essential."],
      ["Which is a good habit in practice?", "Writing timed essays under exam conditions", ["Only ever reading other people's model essays", "Practising essays without any time limit", "Avoiding feedback from your English teachers"], "Simulate the real thing."]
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
  window.TB_ENG12 = { key: "eng12", year: 12, title: "Year 12 English", short: "English", icon: "📖", curriculum: "VCE English Units 3 and 4 (Study Design 2024–2027)", chapters, units };
})();
