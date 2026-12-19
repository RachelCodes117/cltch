/* Cltch Textbook: Year 8 English
   Written for Cltch. Chapters follow the Victorian Curriculum F–10 Version 2.0, English Level 8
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
  add({ id: "e8l1", unit: "Language", code: "VC2E8LA05", icon: "🧩", title: "Embedded clauses and expanding ideas",
    learn: ["Relative clauses (who, which, that, whose, where)", "Embedded clauses that sit inside another clause", "Commas for extra (non-essential) information", "Expanding a plain sentence to pack in detail"],
    html: `<h3>Quick recap</h3><p>A <b>main clause</b> makes sense on its own. A <b>subordinate clause</b> doesn't. In Year 8 you learn to put clauses <i>inside</i> other clauses.</p>
      <h3>Relative clauses</h3><p>A <b>relative clause</b> adds information about a noun. It usually starts with a <b>relative pronoun</b>: <b>who</b> (people), <b>which</b> (things), <b>that</b> (people or things), <b>whose</b> (belonging), <b>where</b> (places), <b>when</b> (times).</p>
      ${eg("The striker <u>who scored the winner</u> was only sixteen.")}
      <h3>Embedded clauses</h3><p>When a clause is placed in the <b>middle</b> of a main clause, it is <b>embedded</b>. The main clause is split around it.</p>
      ${grid([box("<b>Main clause</b><br><i>The old bridge collapsed.</i>"), box("<b>With an embedded clause</b><br><i>The old bridge, <u>which had stood for a century</u>, collapsed.</i>")], 200)}
      <h3>Essential or extra?</h3><table class="tbtable"><tr><th>Type</th><th>Commas?</th><th>Example</th></tr>
      <tr><td><b>Essential</b> (tells you <i>which one</i>)</td><td>No commas</td><td>Students <u>who finish early</u> can leave.</td></tr>
      <tr><td><b>Extra</b> (bonus detail)</td><td>Commas around it</td><td>My sister, <u>who finished early</u>, left.</td></tr></table>
      <p>Test: delete the clause. If the sentence still says what you mean, it was extra, so it needs commas.</p>
      <h3>Expanding ideas</h3>${flow(["The dog barked.", "The neighbour's dog barked.", "The neighbour's dog, which never sleeps, barked all night."])}
      <div class="tip">💡 Embedded clauses are great for analytical writing: <i>The poem, which was written during the war, shows...</i> But don't stack too many, or the reader gets lost.</div>`,
    bank: [
      ["What is an embedded clause?", "A clause placed inside another clause, splitting it", ["A clause that always begins the whole sentence", "A clause added to the very end after a comma", "A short sentence that has no verb in it at all"], "An embedded clause sits in the middle of a main clause, e.g. 'The car, which was red, stopped.'"],
      ["Find the embedded clause: 'The museum, which opened in 1854, is free to visit.'", "which opened in 1854", ["The museum", "is free to visit", "free to visit"], "It sits inside the main clause 'The museum is free to visit'."],
      ["Which relative pronoun fits? 'The girl ___ bag was stolen called the police.'", "whose", ["who", "which", "where"], "'Whose' shows belonging: the bag belonged to the girl."],
      ["Which relative pronoun fits? 'The stadium ___ we played the final was packed.'", "where", ["who", "whose", "when"], "'Where' introduces a clause about a place."],
      ["Which relative pronoun should you use for a person?", "who", ["which", "where", "when"], "'Who' refers to people. 'Which' refers to things."],
      ["Which sentence is punctuated correctly?", "My coach, who used to play for Victoria, is strict.", ["My coach who used to play for Victoria, is strict.", "My coach, who used to play for Victoria is strict.", "My coach who, used to play for Victoria is strict."], "Extra information needs a comma on both sides."],
      ["Why are there NO commas in: 'Students who are late must sign in.'?", "The clause tells you which students, so it's essential", ["Commas are never allowed before or after 'who'", "The clause is extra detail, so commas aren't needed", "The sentence is a command, so it can't have commas"], "Without the clause, the meaning changes (all students would have to sign in)."],
      ["What does this embedded clause add? 'The volcano, which had been silent for 300 years, suddenly erupted.'", "Background detail that makes the eruption more surprising", ["The main action, which is the most important event", "A warning to the reader about what happens next", "A description of how loud the eruption sounded"], "The clause adds context: it had been quiet for a very long time."],
      ["Which sentence has an embedded clause?", "The parcel, which arrived late, was damaged.", ["The parcel arrived late and was damaged.", "The parcel was damaged.", "Late again, the parcel was damaged."], "'Which arrived late' is placed inside 'The parcel was damaged'."],
      ["Which is the best expansion of 'The tree fell.'?", "The gum tree, which had been dying for years, fell during the storm.", ["The tree fell down, and then the tree fell over again.", "The tree, the tree, the tree fell, it fell in the storm.", "Fell the tree did, which storm, during the years dying."], "It adds what kind of tree, background and when, using an embedded clause."],
      ["What is a risk of using too many embedded clauses?", "The sentence becomes hard to follow", ["The writing becomes too short", "It breaks spelling rules", "It turns the sentence into a question"], "Stacking clauses makes readers lose track of the main idea."],
      ["In 'The book that I borrowed is overdue', what is the main clause?", "The book is overdue", ["that I borrowed", "I borrowed", "is overdue that"], "Remove the embedded clause 'that I borrowed' and you're left with the main clause."]
    ] });

  add({ id: "e8l2", unit: "Language", code: "VC2E8LA06", icon: "🏗️", title: "Nominalisation",
    learn: ["What nominalisation is", "Turning verbs and adjectives into nouns", "How it makes writing sound formal and objective", "When it hides who did what"],
    html: `<h3>What is it?</h3><p><b>Nominalisation</b> means turning a <b>verb</b> (action) or <b>adjective</b> (description) into a <b>noun</b> (a thing).</p>
      <table class="tbtable"><tr><th>Verb / adjective</th><th>Noun</th></tr>
      <tr><td>decide</td><td>decision</td></tr><tr><td>develop</td><td>development</td></tr><tr><td>arrive</td><td>arrival</td></tr>
      <tr><td>fail</td><td>failure</td></tr><tr><td>important</td><td>importance</td></tr><tr><td>difficult</td><td>difficulty</td></tr><tr><td>analyse</td><td>analysis</td></tr></table>
      <p>Common noun endings: <b>-tion, -sion, -ment, -ance, -ence, -ity, -ness, -al, -ure</b>.</p>
      <h3>How it changes a sentence</h3>
      ${grid([box("<b>Everyday</b><br><i>The council decided to close the pool, and people got angry.</i>"), box("<b>Nominalised</b><br><i>The <u>closure</u> of the pool caused public <u>anger</u>.</i>")], 220)}
      <h3>Why writers use it</h3><ul><li>Sounds more <b>formal</b> and <b>academic</b> (essays, reports, news)</li><li>Packs a lot of information into fewer words</li><li>Sounds more <b>objective</b>, because the focus is on ideas, not people</li></ul>
      <h3>Watch out</h3><p>Nominalisation can <b>hide who is responsible</b>. <i>"Mistakes were made in the selection of players"</i> doesn't say who made them. Readers should ask: <i>who actually did this?</i></p>
      <div class="tip">💡 In your essays, try one nominalisation per paragraph: <i>"The <b>destruction</b> of the forest shows..."</i> sounds sharper than <i>"When they destroyed the forest, it shows..."</i></div>`,
    bank: [
      ["What is nominalisation?", "Turning a verb or adjective into a noun", ["Turning a noun into a verb or adjective", "Giving a name to a place or character", "Adding extra adjectives to every noun"], "e.g. 'decide' becomes 'decision'."],
      ["What is the nominalised form of 'explain'?", "explanation", ["explaining", "explained", "explainer"], "'Explanation' is a noun naming the thing."],
      ["What is the nominalised form of 'fail'?", "failure", ["failing", "failed", "failful"], "'Failure' is the noun."],
      ["What is the nominalised form of 'important'?", "importance", ["importantly", "importanted", "importing"], "'Importance' turns the adjective into a noun."],
      ["Which sentence uses nominalisation?", "The destruction of the reef worries scientists.", ["People destroyed the reef and scientists worry.", "Scientists are worried about the reef.", "The reef is being destroyed fast."], "'Destruction' is the noun form of 'destroy'."],
      ["Which ending often shows a nominalisation?", "-tion", ["-ly", "-ing", "-ed"], "-tion, -ment, -ance, -ity and -ness often make nouns."],
      ["Why might a news report use 'The closure of the road caused delays'?", "It sounds formal and fits a lot of information into a few words", ["It sounds casual and chatty, like talking to a friend", "It shows the reporter's strong personal feelings about it", "It makes clear exactly which person closed the road"], "Nominalisation makes writing concise and formal."],
      ["What can nominalisation hide?", "Who is responsible for an action", ["What the main topic of the text is", "Which tense the writer is using", "How formal the writing sounds"], "'Mistakes were made' doesn't say who made them."],
      ["Rewrite with nominalisation: 'Because it rained heavily, the match was cancelled.'", "Heavy rain caused the cancellation of the match.", ["It rained so they cancelled the match.", "The match got cancelled because of rain.", "It was raining and the match was off."], "'Cancellation' turns the verb into a noun."],
      ["Which is the noun form of 'arrive'?", "arrival", ["arriving", "arrived", "arrivement"], "'Arrival' is the noun."],
      ["Which text type uses the MOST nominalisation?", "A science report", ["A text message to a friend", "A children's picture book", "A casual vlog"], "Formal, academic texts use lots of nominalisation."],
      ["What is the noun form of 'kind' (adjective)?", "kindness", ["kindly", "kinder", "kinded"], "-ness turns an adjective into a noun."]
    ] });

  add({ id: "e8l3", unit: "Language", code: "VC2E8LA09", icon: "➖", title: "Semicolons, colons and dashes",
    learn: ["Semicolons to join related main clauses", "Semicolons in complex lists", "Colons to introduce lists, explanations and quotes", "Dashes for emphasis and interruptions"],
    html: `<h3>Semicolon ;</h3><p>A semicolon joins two <b>main clauses</b> that are closely related. It's stronger than a comma but softer than a full stop.</p>
      ${eg("The crowd fell silent; the penalty taker stepped up.")}
      <p>It also separates items in a list when the items already have commas:</p>${eg("We visited Hobart, Tasmania; Cairns, Queensland; and Broome, Western Australia.")}
      <h3>Colon :</h3><p>A colon says <b>"here it comes"</b>. The part before it must be a full main clause.</p><ul><li>A list: <i>Bring three things: water, sunscreen and a hat.</i></li><li>An explanation: <i>There was one problem: nobody had the key.</i></li><li>A quotation: <i>The narrator admits the truth: "I was afraid."</i></li></ul>
      <h3>Dash —</h3><p>Dashes are more dramatic. Use them for:</p><ul><li><b>Emphasis</b> at the end: <i>She opened the box and saw it — nothing.</i></li><li><b>An interruption</b> in pairs (like brackets but louder): <i>My brother — who never cooks — made dinner.</i></li></ul>
      <table class="tbtable"><tr><th>Mark</th><th>Job</th></tr><tr><td>;</td><td>joins two related main clauses / complex lists</td></tr><tr><td>:</td><td>introduces a list, explanation or quote</td></tr><tr><td>—</td><td>adds emphasis or an interruption</td></tr></table>
      <div class="tip">💡 Semicolon test: could each side be its own sentence? If yes, a semicolon works. Don't use a semicolon before 'because' or 'although'.</div>`,
    bank: [
      ["When can you use a semicolon to join two parts?", "When both parts are main clauses that are closely related", ["Whenever you want a pause", "Before every list", "After a subordinate clause like 'because it rained'"], "Each side should be able to stand as a sentence."],
      ["Which sentence uses a semicolon correctly?", "It was late; the streets were empty.", ["It was late; and empty.", "Because it was late; the streets were empty.", "The streets; were empty."], "Both 'It was late' and 'the streets were empty' are main clauses."],
      ["Which sentence uses a colon correctly?", "You need three things: patience, practice and sleep.", ["You need: patience, practice and also some sleep.", "You need three things; patience, practice, sleep.", "You need three: things, patience, practice, sleep."], "The part before a colon should be a complete clause."],
      ["What does a colon usually signal?", "Something is about to be listed, explained or quoted", ["The sentence is a question that needs an answer", "The writer is unsure about what comes next", "Two main clauses of equal weight are joined"], "A colon introduces what follows."],
      ["Why use a semicolon in: 'Perth, WA; Darwin, NT; and Hobart, Tasmania'?", "The list items already contain commas", ["Semicolons replace all commas", "Each item is a question", "It makes the list sound casual"], "Semicolons keep complex list items clear."],
      ["What effect does the dash have? 'He reached for the handle and froze — it was already turning.'", "It builds tension and emphasises the surprise", ["It introduces a formal list of what he saw", "It shows that someone is quoting the narrator", "It calmly joins two completely separate ideas"], "A dash creates a dramatic pause before the key detail."],
      ["Which sentence uses a pair of dashes correctly?", "The coach — usually calm — was shouting.", ["The coach — usually calm was shouting.", "The — coach usually calm was shouting.", "The coach usually — calm was — shouting."], "Paired dashes surround the interruption like brackets."],
      ["Which punctuation mark best fits? 'There was only one explanation ___ someone had taken it.'", "a colon", ["a comma", "a question mark", "an apostrophe"], "A colon introduces the explanation."],
      ["Which is WRONG?", "I stayed home; because I was sick.", ["I was sick; I stayed home.", "I was sick: I had the flu.", "I was sick — really sick."], "'Because I was sick' isn't a main clause, so a semicolon doesn't fit."],
      ["How is a semicolon different from a full stop?", "It shows the two clauses are closely linked", ["It ends a question", "It is used only in lists of single words", "It's more final than a full stop"], "A semicolon keeps related ideas in one sentence."],
      ["Which mark is best for introducing a quotation in an essay?", "a colon", ["a semicolon", "a dash", "an exclamation mark"], "e.g. The narrator admits her fear: \"I couldn't move.\""],
      ["Which sentence uses a dash for emphasis at the end?", "After months of training, she finally did it — gold.", ["After months of training; she finally won gold.", "After months of training, she finally won: gold, silver.", "After months of training, she, finally, won gold."], "The dash pauses before the big reveal."]
    ] });

  add({ id: "e8l4", unit: "Language", code: "VC2E8LA03", icon: "🧬", title: "Text structures and hybrid texts",
    learn: ["How purpose shapes structure", "Common structures: narrative, persuasive, informative, procedural", "What a hybrid text is", "Spotting features borrowed from different text types"],
    html: `<h3>Purpose decides structure</h3><table class="tbtable"><tr><th>Purpose</th><th>Text type</th><th>Typical structure</th></tr>
      <tr><td>Entertain</td><td>Narrative</td><td>Orientation → complication → climax → resolution</td></tr>
      <tr><td>Persuade</td><td>Opinion piece, speech</td><td>Contention → arguments with evidence → rebuttal → call to action</td></tr>
      <tr><td>Inform</td><td>Report, news article</td><td>Headline → lead (who/what/when/where/why) → details → background</td></tr>
      <tr><td>Instruct</td><td>Procedure, recipe</td><td>Goal → materials → numbered steps</td></tr></table>
      <h3>Hybrid texts</h3><p>A <b>hybrid text</b> mixes the structures and features of two or more text types. Lots of real-world texts are hybrids.</p>
      ${grid([box("<b>Feature article</b><br>News facts + a story-like opening + the writer's opinion"), box("<b>Infomercial</b><br>Information + persuasion + entertainment"), box("<b>Travel blog</b><br>Recount + recommendations + photos"), box("<b>Historical fiction</b><br>Narrative + real facts from the past")], 160)}
      <h3>Why mix?</h3><p>Writers blend forms to reach more readers. A documentary that tells a <b>personal story</b> makes facts feel emotional. An ad that looks like a <b>news report</b> seems more trustworthy.</p>
      <div class="tip">💡 To work out a text's purpose, ask: what does the writer want me to <b>do</b>, <b>know</b> or <b>feel</b> by the end?</div>`,
    bank: [
      ["What is a hybrid text?", "A text that mixes features of two or more text types", ["A text written together by two or more authors", "A text that has no clear structure or purpose", "A text written partly in two different languages"], "e.g. a feature article blends news, narrative and opinion."],
      ["Which is the usual structure of a news report?", "Headline, lead paragraph, details, background", ["Orientation, complication, resolution", "Goal, materials, steps", "Contention, rebuttal, call to action"], "News reports put the most important facts first."],
      ["Which text is most likely a hybrid?", "A cooking show that tells the chef's life story while teaching a recipe", ["A printed list of ingredients stuck on the fridge door at home", "A train timetable showing every stop on the Frankston line", "A dictionary entry explaining what the word 'recipe' means"], "It mixes procedure (recipe) with narrative (life story)."],
      ["What decides a text's structure most?", "Its purpose", ["Its font", "Its length", "The author's age"], "Structure is chosen to suit what the text is trying to do."],
      ["Which part belongs to a persuasive text?", "Rebuttal", ["Orientation", "Materials list", "Resolution"], "A rebuttal answers the other side's arguments."],
      ["Why might an advertisement be designed to look like a news article?", "To seem more trustworthy and factual", ["To be cheaper to print", "Because ads can't use pictures", "To confuse the advertiser"], "Borrowing the news format borrows its credibility."],
      ["A travel blog includes a recount of the trip and '5 must-do tips'. What two types does it mix?", "Recount and persuasive/advice", ["Narrative poem and procedure", "Report and play script", "Dictionary and timetable"], "It retells events and recommends things to do."],
      ["What does the lead paragraph of a news report usually answer?", "Who, what, when, where and why", ["How the story ends", "What the writer's opinion is", "Which steps to follow"], "The lead gives the key facts quickly."],
      ["Which structure suits a narrative?", "Orientation, complication, climax, resolution", ["Headline, lead, background, quotes, details", "Introduction, arguments, rebuttal, conclusion", "Goal, materials, method, steps, and testing"], "Narratives build to a climax and resolve."],
      ["A documentary follows one family to explain climate change. Why use a family's story?", "Personal stories make facts feel real and emotional", ["Filming one family is cheaper than using experts", "A family's story means no facts are needed at all", "It turns the documentary into a set of instructions"], "Blending narrative with information engages viewers."],
      ["Historical fiction blends which two things?", "Narrative and real historical facts", ["Recipes and instructions for cooking", "News reports and train timetables", "Persuasive speeches and procedures"], "It tells an invented story inside a real time period."]
    ] });

  add({ id: "e8l5", unit: "Language", code: "VC2E8LA04 · VC2E8LY05", icon: "🧵", title: "Cohesion, evidence and quoting",
    learn: ["Topic sentences and logical sequence", "Linking words between ideas", "TEEL paragraphs with evidence", "Embedding quotations smoothly"],
    html: `<h3>Cohesion</h3><p>A <b>cohesive</b> text holds together: each idea links clearly to the next. Tools:</p>
      <ul><li><b>Topic sentences</b> that state each paragraph's main idea</li><li><b>Connectives</b>: furthermore, however, as a result, in contrast, similarly, consequently</li><li><b>Referring back</b>: <i>this</i> shows, <i>these</i> changes, <i>such</i> behaviour</li></ul>
      <h3>TEEL paragraphs</h3>${flow(["<b>T</b>opic sentence", "<b>E</b>xplanation", "<b>E</b>vidence", "<b>L</b>ink"])}
      <h3>Using quotations as evidence</h3><p>Don't drop a quote in by itself. <b>Embed</b> it so it fits your own sentence.</p>
      ${grid([box("<b>Dropped ✗</b><br>Jonah is lonely. \"He ate lunch by the bins.\""), box("<b>Embedded ✓</b><br>Jonah's isolation is clear when he eats lunch \"by the bins\", away from everyone.")], 200)}
      <ul><li>Keep quotes <b>short</b>: a few powerful words is enough</li><li>Use <b>quotation marks</b> and copy the words exactly</li><li>Use <b>[square brackets]</b> to change a word so it fits your grammar, and <b>...</b> (ellipsis) to show missing words</li><li><b>Always explain</b> what the quote shows</li></ul>
      <h3>Quotes can be repurposed</h3><p>Writers sometimes take a quote <b>out of context</b> to support their own view. A film review saying <i>"...brilliant..."</i> might have come from <i>"It's brilliant how boring this film is."</i> Always check the original.</p>
      <div class="tip">💡 After every quote, write a sentence starting with "This shows..." or "This suggests..."</div>`,
    bank: [
      ["What does 'cohesive' mean for a text?", "Its ideas link together clearly and logically", ["It is short, with very few paragraphs", "It uses lots of pictures and diagrams", "It is written only in simple sentences"], "Cohesive texts flow from idea to idea."],
      ["What does TEEL stand for?", "Topic sentence, Explanation, Evidence, Link", ["Title, Example, Ending, Language features", "Text, Edit, Evaluate, Learn from feedback", "Topic, Emotion, Example, Layout and design"], "It's a structure for analytical paragraphs."],
      ["Which quotation is embedded smoothly?", "The storm is described as \"a beast\", which makes it seem alive.", ["\"A beast.\" The storm. This is a quote that I found in the text.", "The storm. Quote: \"a beast\". The quote is from the third chapter.", "The storm is \"a beast\". \"A beast\" is the quote. \"A beast\" is good."], "It fits inside the student's own sentence and is explained."],
      ["What do square brackets [ ] show in a quotation?", "A word has been changed or added to fit your sentence", ["Those words are the writer's very favourite part", "The quoted words are a question from a character", "The words were made up and are not in the text"], "e.g. \"[He] ran to the gate.\""],
      ["What does an ellipsis (...) show inside a quotation?", "Some words have been left out", ["The speaker is shouting", "The quote is finished", "The writer is joking"], "It shows you've removed words without changing the meaning."],
      ["Which connective shows a contrast?", "However", ["Furthermore", "Similarly", "In addition"], "'However' signals the opposite idea is coming."],
      ["Which connective shows a result?", "Consequently", ["Although", "Meanwhile", "For example"], "'Consequently' means 'as a result'."],
      ["What should always come after a quotation in an analytical paragraph?", "An explanation of what it shows", ["Another quotation", "A new topic", "A question to the reader"], "Evidence needs explaining, e.g. 'This suggests...'"],
      ["A movie poster says: '\"Unforgettable!\" – Daily Times'. The review actually said 'an unforgettable mess'. What has happened?", "The quote was taken out of context to change its meaning", ["The quote was paraphrased fairly and kept its meaning", "The poster used a statistic instead of a real quote", "The original review was positive, so it was quoted fairly"], "Repurposed quotes can twist the original meaning."],
      ["Why keep quotations short?", "So your own analysis stays the focus", ["Because long quotes are illegal", "To make the essay shorter than required", "Teachers can't read long quotes"], "A few key words are enough as evidence."],
      ["Which sentence refers back to the previous idea to build cohesion?", "This decision changed everything.", ["A decision was made.", "Decisions are hard.", "Some people decide quickly."], "'This decision' links back to an idea already mentioned."],
      ["What is the job of a topic sentence?", "To state the main idea of the paragraph", ["To end the paragraph with a final link", "To give the quotation used as evidence", "To list the sources at the very end"], "It tells the reader what the paragraph is about."]
    ] });

  add({ id: "e8l6", unit: "Language", code: "VC2E8LA01", icon: "🫂", title: "Language, relationships and group identity",
    learn: ["How language shows relationships and roles", "Forms of address", "Jargon, slang and in-group language", "Inclusive and exclusive language"],
    html: `<h3>Language shows who we are to each other</h3><p>The words we choose change depending on <b>who we're talking to</b> and our <b>role</b>: student, captain, customer, friend.</p>
      <h3>Forms of address</h3><table class="tbtable"><tr><th>Form</th><th>Suggests</th></tr><tr><td>Ms Nguyen / Sir</td><td>Respect, formal distance</td></tr><tr><td>Sarah</td><td>Friendly, equal</td></tr><tr><td>Bestie / mate / bro</td><td>Close, casual, same group</td></tr><tr><td>Excuse me, young lady</td><td>Can sound like someone is placing themselves above you</td></tr></table>
      <h3>Group language</h3>${grid([box("<b>Slang</b><br>Casual words a group uses (e.g. gaming or school slang)"), box("<b>Jargon</b><br>Technical words of a job or hobby (e.g. 'offside', 'nutmeg', 'debug')"), box("<b>In-jokes & nicknames</b><br>Shared terms that show you belong")], 160)}
      <p>Using a group's language shows you <b>belong</b>. But it can also <b>exclude</b> people who don't know the words.</p>
      <h3>Inclusive vs exclusive</h3><ul><li><b>Inclusive</b>: <i>we, us, our team, everyone</i>, and explaining terms</li><li><b>Exclusive</b>: <i>us vs them</i>, unexplained jargon, nicknames that leave people out</li></ul>
      ${eg("Coach: \"<b>We</b> win together and <b>we</b> lose together.\" → builds a shared identity")}
      <div class="tip">💡 In a speech, switching from 'you' to 'we' makes the audience feel like part of your team.</div>`,
    bank: [
      ["What can a form of address show?", "The relationship and roles between speakers", ["How long the conversation is going to last", "Which tense the speakers are talking in", "Where the conversation is taking place"], "e.g. 'Sir' shows respect and formality."],
      ["What is jargon?", "Technical words used by a particular job, sport or hobby", ["Rude or offensive words that are not allowed at school", "Words that English has borrowed from other languages", "Old-fashioned words that hardly anyone uses anymore"], "e.g. 'offside' in football or 'debug' in coding."],
      ["How can slang build group identity?", "Shared words show who belongs to the group", ["It makes everyone sound formal", "It is understood by everyone equally", "It is only used in essays"], "Knowing the group's words signals membership."],
      ["How can group language exclude people?", "Outsiders may not understand the words", ["It always sounds far too formal", "It uses too many full stops and commas", "It is always more polite than other language"], "Unexplained jargon or slang shuts others out."],
      ["Which sentence is the most inclusive?", "We all have a part to play in this.", ["You lot need to sort yourselves out.", "Only real fans would understand.", "People like them never get it."], "'We all' brings everyone in."],
      ["A captain says 'We fight for each other.' What effect does 'we' have?", "It builds unity and a shared identity", ["It blames the team", "It makes the captain sound distant", "It shows the captain is unsure"], "Inclusive pronouns create belonging."],
      ["Why might a student call a teacher 'Mr Tan' but a friend 'Tanny'?", "Different relationships call for different forms of address", ["The student has forgotten what the teacher's name is", "Nicknames are rude to use with absolutely everyone", "Teachers always prefer to be called by a nickname"], "Formality changes with the relationship."],
      ["Which is an example of 'us versus them' language?", "Those people will never understand us.", ["Let's work together.", "Everyone is welcome.", "Thanks for coming, all of you."], "It divides people into opposing groups."],
      ["A doctor tells a patient 'You have a contusion' instead of 'a bruise'. What's the effect?", "The jargon may confuse the patient and create distance", ["It makes the patient feel included and relaxed", "It's the most casual and friendly way to say it", "It shows the doctor is joking about the injury"], "Jargon can exclude non-experts."],
      ["What makes jargon useful?", "It lets experts communicate precisely and quickly", ["Everyone, including beginners, understands it", "It always makes conversations funnier and lighter", "It means you never need to use full sentences"], "In the right group, jargon is efficient."],
      ["Which form of address is most formal?", "Good morning, Principal Davies.", ["Hey Davo, how's it going?", "Yo sir, what's up today?", "Morning mate, you good?"], "Full title and name show formality and respect."]
    ] });

  add({ id: "e8l7", unit: "Language", code: "VC2E8LA02", icon: "⚖️", title: "Evaluative and figurative language",
    learn: ["Evaluative language: judging and praising", "Using simile and metaphor to evaluate", "Substantiating (backing up) a judgement", "Spotting loaded and emotive words"],
    html: `<h3>Evaluative language</h3><p><b>Evaluative language</b> shows a judgement: good or bad, right or wrong, beautiful or ugly.</p>
      ${grid([box("<b>Positive</b><br>gripping, masterful, inspiring, heroic"), box("<b>Negative</b><br>clumsy, tedious, reckless, shameful")])}
      <h3>Figurative evaluation</h3><p>Writers often judge things using <b>similes</b> and <b>metaphors</b>. These add a layer of feeling on top of the judgement.</p>
      <table class="tbtable"><tr><th>Plain</th><th>Figurative</th></tr><tr><td>The defence was weak.</td><td>The defence was <b>a sieve</b>.</td></tr><tr><td>The film was slow.</td><td>Watching it was <b>like waiting for paint to dry</b>.</td></tr><tr><td>She is a great leader.</td><td>She is <b>the engine of the team</b>.</td></tr></table>
      <h3>Substantiating</h3><p>A judgement is stronger when it is <b>substantiated</b>: backed up with reasons or evidence.</p>
      ${eg("The new park is a gift to the suburb (<i>judgement</i>): it has shaded play areas, free barbecues and a path the whole way round the lake (<i>evidence</i>).")}
      <h3>Loaded words</h3><p>Some words carry strong positive or negative <b>connotations</b>. Compare <i>slim</i> / <i>skinny</i> / <i>scrawny</i>: similar meaning, very different judgement.</p>
      <div class="tip">💡 When analysing, name the device and the judgement: "The metaphor 'a sieve' criticises the defence as full of holes."</div>`,
    bank: [
      ["What is evaluative language?", "Language that shows a judgement or opinion", ["Language that gives step-by-step instructions", "Language that uses no adjectives whatsoever", "Language used to report facts and numbers only"], "e.g. 'brilliant', 'reckless', 'shameful'."],
      ["Which word is the most negative evaluation?", "reckless", ["brave", "bold", "daring"], "'Reckless' judges someone as careless."],
      ["What does the metaphor in 'The goalkeeper was a brick wall' suggest?", "The goalkeeper stopped everything", ["The goalkeeper was lazy", "The goalkeeper was injured", "The goalkeeper was made of bricks"], "It praises the goalkeeper as impossible to get past."],
      ["What does 'substantiate' mean?", "Back up a judgement with reasons or evidence", ["Make a judgement weaker so it sounds polite", "Repeat the same opinion again in other words", "Remove all opinions so a text sounds neutral"], "Evidence makes evaluations more convincing."],
      ["Which simile criticises a speech as boring?", "It was like listening to a dripping tap.", ["It was like being struck by lightning.", "It was as bright as the midday sun.", "It was like watching a rocket launch."], "A dripping tap is repetitive and dull."],
      ["Which word has the most positive connotation?", "slender", ["skinny", "scrawny", "bony"], "They mean similar things but 'slender' sounds approving."],
      ["Why use a metaphor instead of a plain judgement?", "It adds feeling and makes the judgement memorable", ["It makes the meaning less clear on purpose", "It is required in every sentence", "It removes the writer's opinion"], "Figurative language layers emotion on the evaluation."],
      ["Which sentence evaluates AND substantiates?", "The book is gripping because every chapter ends on a cliffhanger.", ["The book is gripping, and I think everyone will like reading it.", "The book has 20 chapters, and each chapter is about 12 pages.", "I read the book over the holidays, and then I read another one."], "It gives a judgement plus a reason."],
      ["In 'The council's plan is a ticking time bomb', what is being judged?", "The plan is dangerous and will cause problems later", ["The plan is exciting and will be finished on time", "The council has been very careful about timing", "The plan is about fixing the clocks in the town"], "The metaphor warns of future disaster."],
      ["Which describes a new playground most positively?", "a vibrant haven for local kids", ["a space with equipment", "a fenced area", "a patch of ground"], "'Vibrant haven' strongly praises it."],
      ["What is a connotation?", "The feelings or ideas a word suggests beyond its dictionary meaning", ["The exact definition of a word as found in the dictionary", "The correct spelling of a word, including its silent letters", "The number of syllables and the stress pattern of a word"], "e.g. 'home' suggests warmth and safety."]
    ] });

  add({ id: "e8l8", unit: "Language", code: "VC2E8LA08 · VC2E8LY03", icon: "🎓", title: "Academic vocabulary and word building",
    learn: ["What academic vocabulary is and why it matters", "Prefixes, suffixes and roots (morphemes)", "Spelling technical words using word parts", "Words English has borrowed from Aboriginal languages"],
    html: `<h3>Academic vocabulary</h3><p><b>Academic words</b> are used across many subjects to talk about ideas precisely: <i>analyse, evaluate, significant, evidence, perspective, consequence, interpret, contrast</i>.</p>
      ${grid([box("<b>Everyday</b><br>This bit shows he's scared."), box("<b>Academic</b><br>This passage <u>suggests</u> his <u>fear</u> is <u>significant</u>.")], 200)}
      <h3>Task words</h3><table class="tbtable"><tr><th>Word</th><th>What it asks you to do</th></tr><tr><td>Describe</td><td>Say what something is like</td></tr><tr><td>Explain</td><td>Say how or why</td></tr><tr><td>Analyse</td><td>Break it into parts and show how they work</td></tr><tr><td>Evaluate</td><td>Judge how good or effective something is, with reasons</td></tr><tr><td>Compare</td><td>Show similarities and differences</td></tr></table>
      <h3>Morphemes</h3><p>A <b>morpheme</b> is the smallest part of a word with meaning. Knowing them helps you spell and understand new words.</p>
      <table class="tbtable"><tr><th>Part</th><th>Meaning</th><th>Example</th></tr><tr><td>bio-</td><td>life</td><td>biology</td></tr><tr><td>geo-</td><td>earth</td><td>geography</td></tr><tr><td>-ology</td><td>study of</td><td>zoology</td></tr><tr><td>chron</td><td>time</td><td>chronological</td></tr><tr><td>dict</td><td>say</td><td>contradict</td></tr><tr><td>mis-</td><td>wrongly</td><td>misinterpret</td></tr><tr><td>-ible / -able</td><td>can be</td><td>visible, readable</td></tr></table>
      <p>Spelling tip: keep each part whole. <i>dis + satisfied = di<b>ss</b>atisfied</i>, <i>un + necessary = u<b>nn</b>ecessary</i>.</p>
      <h3>Words from Aboriginal languages</h3><p>Australian English borrowed many words from Aboriginal languages, for example <b>kangaroo</b> (from Guugu Yimithirr), <b>koala</b>, <b>wombat</b> and <b>boomerang</b> (from Dharug) and <b>billabong</b> (from Wiradjuri). Many place names come from Aboriginal languages too.</p>
      <div class="tip">💡 Stuck on a long word? Break it up: <i>un-predict-able</i> = not + say before + can be.</div>`,
    bank: [
      ["What is a morpheme?", "The smallest part of a word that has meaning", ["Any word that has at least three syllables", "A punctuation mark used inside a long word", "A word that English borrowed from French"], "e.g. 'un', 'help', 'ful' in 'unhelpful'."],
      ["What does the root 'chron' mean?", "time", ["life", "earth", "sound"], "As in 'chronological' (in time order)."],
      ["What does 'bio' mean in 'biology'?", "life", ["earth", "time", "water"], "Biology is the study of life."],
      ["What does 'evaluate' ask you to do?", "Judge how good or effective something is, with reasons", ["Copy out the most important parts of the text", "List all of the facts without any judgement", "Describe the setting and characters in detail"], "Evaluating means making a reasoned judgement."],
      ["What does 'analyse' ask you to do?", "Break something into parts and show how they work", ["Summarise the whole text in a single sentence", "Retell the plot from beginning to end in order", "Say which part of it you personally liked best"], "Analysis looks closely at how something works."],
      ["Which spelling of dis + satisfied is correct?", "dissatisfied", ["disatisfied", "dissatisfyed", "disattisfied"], "dis + satisfied keeps both s's."],
      ["Which spelling of un + necessary is correct?", "unnecessary", ["unecessary", "unneccessary", "unnecesary"], "un + necessary keeps both n's."],
      ["Which word is academic vocabulary?", "significant", ["awesome", "stuff", "kinda"], "'Significant' is precise and used across subjects."],
      ["Which Australian English word comes from the Guugu Yimithirr language?", "kangaroo", ["bungalow", "pyjamas", "kindergarten"], "It comes from 'gangurru'. Bungalow and pyjamas come from Indian languages; kindergarten from German."],
      ["'Billabong' comes from which Aboriginal language?", "Wiradjuri", ["Guugu Yimithirr", "Dharug", "Yolŋu Matha"], "Wiradjuri is spoken in central New South Wales."],
      ["What does the prefix 'mis-' mean in 'misinterpret'?", "wrongly", ["again", "before", "not ever"], "To misinterpret is to interpret wrongly."],
      ["Using morphemes, what does 'geology' mean?", "The study of the earth", ["The study of life", "The study of time", "The study of maps only"], "geo = earth, ology = study of."],
      ["What does 'compare' ask you to do?", "Show similarities and differences", ["Pick a favourite and explain it", "Describe just one thing in detail", "Write a story about the two things"], "Comparing looks at how things are alike and different."]
    ] });

  add({ id: "e8l9", unit: "Language", code: "VC2E8LA07 · VC2E8LE04", icon: "🔁", title: "Intertextuality",
    learn: ["What intertextuality is", "Allusion, parody and homage", "Intertextual references in images, film and music", "How references create new meaning"],
    html: `<h3>Texts talking to texts</h3><p><b>Intertextuality</b> is when one text refers to, borrows from or echoes another text. The audience's knowledge of the first text adds a new layer of meaning to the second.</p>
      <table class="tbtable"><tr><th>Type</th><th>What it is</th><th>Example</th></tr>
      <tr><td><b>Allusion</b></td><td>A brief reference</td><td>Calling a small team that beats a giant a "David and Goliath" story</td></tr>
      <tr><td><b>Parody</b></td><td>Copying a style to make fun of it</td><td>A comedy sketch mocking superhero movie trailers</td></tr>
      <tr><td><b>Homage</b></td><td>Copying to show respect</td><td>A director recreating a famous shot from an older film</td></tr>
      <tr><td><b>Retelling</b></td><td>A new version of an old story</td><td>A fairytale set in a modern high school</td></tr></table>
      <h3>In images, film and sound</h3><ul><li><b>Images</b>: an ad that copies the pose of a famous painting</li><li><b>Film</b>: a character quoting a line from a classic movie</li><li><b>Sound</b>: a song that samples an older song, or spooky music borrowed from horror films to signal danger</li></ul>
      <h3>Why use it?</h3>${grid([box("Creates <b>humour</b> (parody)"), box("Adds <b>depth</b>: ideas from the old text carry over"), box("Rewards the <b>audience</b> for noticing"), box("Makes a <b>comment</b> on the original")], 150)}
      ${eg("A poster shows a footballer in the pose of a famous statue. The reference makes the player seem <b>legendary</b>.")}
      <div class="tip">💡 When you spot a reference, ask: what do I already know about the original, and how does that change what this text means?</div>`,
    bank: [
      ["What is intertextuality?", "When a text refers to or borrows from another text", ["When a text is published without any title at all", "When two people work together to write one text", "When a text is translated into another language"], "The earlier text adds meaning to the new one."],
      ["What is a parody?", "An imitation of a text's style to make fun of it", ["A serious, shortened summary of a famous text", "A word that sounds like the noise it describes", "An exact copy of a text that is sold for profit"], "Parodies exaggerate features for humour."],
      ["What is an allusion?", "A brief reference to another text, person or event", ["A long retelling of a whole story in a new setting", "A pattern of rhyming words at the end of lines", "A mistake in grammar that changes the meaning"], "e.g. calling someone 'a real Romeo'."],
      ["A director recreates a famous scene from a classic film to show respect. This is a...", "homage", ["parody", "rebuttal", "summary"], "Homage honours the original."],
      ["A news headline calls an underdog's win a 'David and Goliath' victory. What does this allusion suggest?", "A small, weaker side beat a much stronger one", ["The match was long, boring and low-scoring", "Both teams were equal in size and strength", "The winning team broke the rules to win it"], "It refers to the story of small David defeating the giant Goliath."],
      ["A song samples the chorus of an older hit. What is this an example of?", "Intertextuality in sound", ["Nominalisation", "A rhetorical question", "Hyperbole"], "Sampling borrows from an earlier text."],
      ["Why might an ad copy the look of a famous painting?", "To borrow the painting's status and make the product seem classy", ["Because famous paintings are always free for anyone to copy", "To make the advertisement harder for people to understand", "To give step-by-step instructions for using the product"], "The reference transfers ideas from the original."],
      ["A modern novel retells Cinderella in a Melbourne high school. What is this?", "A retelling", ["A parody of a news report", "A procedure", "An allusion only"], "It's a new version of an old story."],
      ["What does an audience need to fully 'get' an intertextual reference?", "Knowledge of the original text", ["A dictionary", "The author's phone number", "Nothing at all"], "Without knowing the original, the extra layer is missed."],
      ["A comedy sketch exaggerates the dramatic voiceover of movie trailers. What is the main purpose?", "To make fun of trailer clichés", ["To advertise a real film", "To give facts about cinema", "To pay respect to the trailers"], "Exaggerating to mock is parody."],
      ["Horror-style music plays when a cat appears in a comedy. What is the effect?", "Humour, because the audience recognises the horror reference", ["Real fear, because the audience thinks the cat is in danger", "Information, because the music explains what the plot is", "No effect at all, because background music has no meaning"], "The borrowed sound creates a funny mismatch."]
    ] });

  /* ===================== LITERATURE ===================== */
  add({ id: "e8t1", unit: "Literature", code: "VC2E8LE01 · VC2E8LY04", icon: "🌏", title: "Values and contexts in texts",
    learn: ["What values are", "How texts reflect the context they were written in", "Representations of people, places and events", "Reading texts from diverse cultures and times"],
    html: `<h3>Values</h3><p><b>Values</b> are the ideas a person or group thinks are important: family, loyalty, honesty, freedom, fairness, respect for Country, success.</p>
      <p>Characters <b>show</b> values through what they do and say. Texts often <b>endorse</b> (support) some values and <b>challenge</b> others.</p>
      <h3>Context</h3><p><b>Context</b> is the time, place and culture in which a text was created. It shapes what the writer thought was normal.</p>
      ${grid([box("<b>Historical</b><br>When was it written? What was happening?"), box("<b>Cultural</b><br>Whose beliefs and traditions does it show?"), box("<b>Social</b><br>How were different groups treated then?")], 160)}
      ${eg("A 1950s adventure novel might show girls only as helpers, because of attitudes at that time. A modern novel may challenge that by giving girls the leading role.")}
      <h3>Representation</h3><p>A <b>representation</b> is the way a text shows a person, group, place or event. It is never the full truth; the creator chooses what to include and leave out.</p>
      <ul><li>Who is given a voice? Who is silent?</li><li>Is a place shown as dangerous, exotic, home, empty?</li><li>Would someone from that group agree with how they're shown?</li></ul>
      <h3>Diverse voices</h3><p>Reading texts by First Nations Australians, migrants and writers from other countries shows how values differ and overlap. A story told <b>from inside</b> a culture often represents it very differently from one told by an outsider.</p>
      <div class="tip">💡 Essay phrase: "Written in [time/place], the text reflects the value of... which was important because..."</div>`,
    bank: [
      ["What are values?", "Ideas that a person or group believes are important", ["The prices that a group pays for important things", "Facts about history that everyone has to learn", "Rules of grammar that a person must always follow"], "e.g. loyalty, honesty, freedom."],
      ["What is a text's context?", "The time, place and culture it was created in", ["The names of the main characters in the text", "The number of chapters and pages in the text", "The design of the cover and the title's font"], "Context shapes the ideas in a text."],
      ["What is a representation?", "The way a text shows a person, group, place or event", ["An exact, complete copy of what happened in reality", "A list of every character who appears in the text", "A short summary of the whole plot from start to end"], "Representations are shaped by the creator's choices."],
      ["A novel from 1900 shows only men as leaders. What does this probably reflect?", "The attitudes of the time it was written", ["The author's personal favourite characters", "A mistake made when the book was printed", "What all readers today believe is correct"], "Texts reflect the values of their context."],
      ["What does it mean if a text 'endorses' a value?", "It presents the value as good or right", ["It ignores the value completely", "It mocks the value as silly or wrong", "It gives a dictionary definition of it"], "To endorse is to support."],
      ["How do characters usually show their values?", "Through their actions and choices", ["Through the font of their dialogue", "Through the chapter they appear in", "Through the length of their names"], "What characters do reveals what they care about."],
      ["Why might a story about a culture told by an insider differ from one told by an outsider?", "An insider has first-hand knowledge and their own perspective", ["Outsiders always tell the truth because they are more neutral", "Insiders aren't allowed to write about their own culture", "There is no difference, because all stories are the same"], "Perspective shapes representation."],
      ["When analysing representation, which question is most useful?", "Whose voices are heard and whose are left out?", ["How many pages long is the whole text overall?", "What colour is the cover and why was it chosen?", "Which company printed and sold the text first?"], "Representations include and exclude."],
      ["A film shows a country town only as empty and boring. Why is this a representation, not the full truth?", "The creator chose what to show and what to leave out", ["Films aren't able to show what country towns look like", "Every country town really is completely empty and boring", "The film was shot at night, so nothing could be seen"], "Every representation is selective."],
      ["Which is an example of a value?", "Loyalty to friends", ["A red car", "Chapter three", "A semicolon"], "A value is a belief about what matters."],
      ["Why read literature from diverse contexts?", "To understand how values differ and overlap across people and times", ["Because older books are always better written than modern books", "To memorise the dates of historical events for a history test", "To avoid having to think about values or beliefs of any kind"], "Diverse texts broaden perspectives."]
    ] });

  add({ id: "e8t2", unit: "Literature", code: "VC2E8LE02", icon: "🎨", title: "Literary style",
    learn: ["What a writer's style is", "Features that make up style", "Comparing styles", "Giving and backing up opinions about style"],
    html: `<h3>Style = how it's written</h3><p>A writer's <b>style</b> is their particular way of using language. Two authors could tell the same story in completely different styles.</p>
      <table class="tbtable"><tr><th>Feature</th><th>Questions to ask</th></tr><tr><td>Sentence length</td><td>Short and punchy, or long and flowing?</td></tr><tr><td>Vocabulary</td><td>Simple, formal, slangy, poetic?</td></tr><tr><td>Imagery</td><td>Lots of similes and metaphors, or plain description?</td></tr><tr><td>Narrative voice</td><td>First person? Chatty? Distant?</td></tr><tr><td>Structure</td><td>Flashbacks? Short chapters? Diary entries? Verse?</td></tr><tr><td>Humour & tone</td><td>Sarcastic, warm, dark, serious?</td></tr></table>
      <h3>Same moment, two styles</h3>${grid([box("<b>Style A</b><br><i>Rain. Cold. I ran. The door was locked.</i><br>→ tense, fast, minimal"), box("<b>Style B</b><br><i>The rain came down in silver threads, soaking through my jumper as I raced towards the door, which, of course, was locked.</i><br>→ descriptive, flowing, a little ironic")], 220)}
      <h3>Verse novels</h3><p>Some novels are written in <b>verse</b> (short poem-like sections). The white space and line breaks slow the reader down and make each word count.</p>
      <h3>Having an opinion</h3><p>You're allowed to like or dislike a style, but you must <b>explain why</b> using evidence.</p>${eg("The author's short, fragmented sentences are effective because they mirror the narrator's panic.")}
      <div class="tip">💡 Don't just say "the writing is good". Name the feature, give an example and explain its effect.</div>`,
    bank: [
      ["What is a writer's style?", "Their particular way of using language", ["The main events in the plot of the book", "The artwork and design on the book cover", "The way their handwriting looks on paper"], "Style includes vocabulary, sentence length, imagery and voice."],
      ["What effect do lots of short sentences usually create?", "Tension and a fast pace", ["A calm, slow mood", "A formal report tone", "Confusion about the plot"], "Short sentences speed things up and build tension."],
      ["Which describes a descriptive, flowing style?", "Long sentences with lots of imagery", ["Very short sentences with no adjectives", "Lists of facts", "Only dialogue"], "Flowing styles use longer sentences and rich detail."],
      ["What is a verse novel?", "A novel told in short, poem-like sections", ["A novel told mostly through illustrations", "A novel that has no main characters at all", "A play script with stage directions in it"], "Verse novels use line breaks and white space."],
      ["Which is the best opinion about style?", "The sarcastic narrator is funny because she mocks every adult rule.", ["The book is good and I think it is one of the best books I've read.", "I liked it a lot, and I would recommend it to my friends to read.", "The writing is nice and the story is interesting from the start."], "It names the feature and explains with a reason."],
      ["Which of these is part of style?", "Choice of vocabulary", ["The book's price", "The publisher's address", "The number of copies sold"], "Word choice is a key part of style."],
      ["Style A: 'Rain. Cold. I ran.' What mood does it create?", "Urgent and tense", ["Relaxed and dreamy", "Funny and silly", "Formal and scientific"], "Fragments feel rushed and tense."],
      ["Why might a writer use first-person, chatty narration?", "To make the reader feel close to the narrator", ["To make the story sound like a formal textbook", "To hide the narrator's thoughts from the reader", "To make the story feel distant and less personal"], "It feels like the narrator is talking to you."],
      ["What should a good comment on style include?", "The feature, an example, and its effect", ["Only whether you enjoyed reading it", "The author's name and where they live", "A summary of the whole plot in order"], "Feature + example + effect = analysis."],
      ["Which structural choice is a style feature?", "Telling the story through diary entries", ["Printing the book on recycled paper", "Selling the book online and in shops", "Putting a barcode on the back cover"], "How a story is organised is part of style."]
    ] });

  add({ id: "e8t3", unit: "Literature", code: "VC2E8LE03", icon: "🧭", title: "Positioning the reader",
    learn: ["What 'positioning' means", "How narration and point of view shape sympathy", "How images and word choices position us", "Thinking about social and ethical issues in texts"],
    html: `<h3>Positioning</h3><p>Writers <b>position</b> readers to feel or think a certain way about characters, ideas and issues. You might be positioned to admire a hero, distrust a villain or feel sorry for a victim.</p>
      <h3>Tools writers use</h3><table class="tbtable"><tr><th>Tool</th><th>How it positions you</th></tr>
      <tr><td>Point of view</td><td>We usually sympathise with the character whose thoughts we hear</td></tr>
      <tr><td>Word choice</td><td>'Stormed off' vs 'walked away' changes how we judge someone</td></tr>
      <tr><td>What other characters say</td><td>If everyone praises a character, we tend to trust them</td></tr>
      <tr><td>Consequences</td><td>Characters who are punished or rewarded show what the text values</td></tr>
      <tr><td>Images</td><td>Camera angles, lighting and colour (low angle = powerful, dark = threatening)</td></tr></table>
      <h3>Social and ethical positions</h3><p>Texts also position us on <b>issues</b>: fairness, bullying, the environment, refugees, loyalty versus honesty.</p>
      ${eg("A story told by a refugee child about her first day at school positions readers to understand how frightening it is, and to value kindness towards newcomers.")}
      <h3>Resisting a position</h3><p>You don't have to accept the position a text gives you. A <b>resistant reading</b> questions it: <i>Is the 'villain' really that bad? Whose side are we not hearing?</i></p>
      <div class="tip">💡 Useful phrase: "The author positions the reader to [feel / believe] ... by [technique] ..."</div>`,
    bank: [
      ["What does it mean to 'position' a reader?", "To guide them to think or feel a certain way", ["To tell them where to sit while they read", "To number the pages in the correct order", "To choose the font and layout for the text"], "Writers use techniques to shape our response."],
      ["Why do we often sympathise with the narrator?", "We see their thoughts and feelings from the inside", ["Narrators are always the heroes of every story", "Narrators always speak louder than the others", "The narrator's name is always printed on the cover"], "Access to thoughts builds sympathy."],
      ["Which phrase positions the reader to dislike a character?", "He sneered and shoved past", ["He smiled and stepped aside", "He walked past", "He nodded politely"], "'Sneered' and 'shoved' are negative."],
      ["What does a low camera angle usually suggest?", "The character is powerful or threatening", ["The character is small, weak and scared", "The scene is set late at night time", "The scene is a flashback to the past"], "Looking up at someone makes them seem big."],
      ["What is a resistant reading?", "Questioning the position the text tries to give you", ["Refusing to finish reading the text at all", "Reading the last page first to find the ending", "Reading the text aloud slowly to the class"], "It challenges the text's intended view."],
      ["If a character who lies is punished at the end, what might the text value?", "Honesty", ["Lying", "Wealth", "Speed"], "Consequences show what a text endorses."],
      ["A story is told by a refugee child. How are readers most likely positioned?", "To understand and empathise with her experience", ["To ignore her feelings and focus on the facts", "To find her story boring and hard to follow", "To blame her for the problems that she faced"], "First-hand perspective builds empathy."],
      ["What is an 'ethical' issue?", "A question about what is right or wrong", ["A question about how to spell words", "A question about the weather outside", "A question about grammar and tense"], "e.g. Should you tell the truth if it hurts a friend?"],
      ["Which word choice makes a protest sound positive?", "Students rallied peacefully for change.", ["Students rioted in the streets.", "A mob of kids caused chaos.", "Teens blocked traffic angrily."], "'Rallied peacefully' is approving."],
      ["How might dark lighting in a film scene position viewers?", "To feel that something is threatening or mysterious", ["To feel relaxed, calm and happy about the scene", "To think the scene is part of a light comedy", "To ignore the scene because it is not important"], "Darkness often suggests danger."],
      ["Which sentence correctly analyses positioning?", "The author positions us to admire Kiri by showing her helping others despite being hurt.", ["Kiri is a girl in the story who has a family, and she goes to school every day.", "I liked Kiri a lot because she was nice and I think she is a good character.", "The book has a chapter about Kiri, and that chapter is near the end of it."], "It names the effect and the technique."]
    ] });

  add({ id: "e8t4", unit: "Literature", code: "VC2E8LE05", icon: "🎙️", title: "Tone, voice and imagery",
    learn: ["Tone: the attitude of a text", "Narrative voice and person", "How tense and sentence patterns shape meaning", "Imagery and the five senses"],
    html: `<h3>Tone</h3><p><b>Tone</b> is the attitude or feeling in the writing: hopeful, sarcastic, menacing, nostalgic, playful, bitter, urgent.</p>
      <h3>Voice</h3><p><b>Voice</b> is the personality you hear in the narration. It comes from who is telling the story and how they talk.</p>
      <table class="tbtable"><tr><th>Person</th><th>Pronouns</th><th>Effect</th></tr><tr><td>First</td><td>I, we</td><td>Close, personal, but only one view</td></tr><tr><td>Second</td><td>you</td><td>Puts the reader inside the story; unusual and striking</td></tr><tr><td>Third</td><td>he, she, they</td><td>Can move between characters and see more</td></tr></table>
      <h3>Tense</h3><ul><li><b>Past tense</b>: the usual choice. Feels like a story being retold.</li><li><b>Present tense</b>: feels immediate, as if it's happening now. <i>I open the door. Something moves.</i></li><li>A shift in tense can signal a <b>flashback</b> or a change in time.</li></ul>
      <h3>Sentence patterns</h3><p><b>Repetition</b>, <b>lists</b>, <b>fragments</b> and <b>rhetorical questions</b> all change rhythm and tone.</p>${eg("She waited. And waited. And waited.  →  repetition creates frustration")}
      <h3>Imagery</h3><p><b>Imagery</b> is descriptive language that appeals to the <b>senses</b>: sight, sound, smell, taste, touch.</p>${eg("The air tasted of salt; gulls screamed above the rattling pier.")}
      <div class="tip">💡 To name a tone, use an adjective, not "good" or "sad": try <i>wistful, ominous, defiant, mocking, tender</i>.</div>`,
    bank: [
      ["What is tone?", "The attitude or feeling in a piece of writing", ["How loudly a character speaks their lines", "The number of characters in a piece of writing", "The time and place where a story is set"], "e.g. sarcastic, hopeful, menacing."],
      ["Which word best describes the tone of: 'Oh great, another Monday. My favourite.'", "sarcastic", ["joyful", "frightened", "formal"], "The speaker means the opposite of what they say."],
      ["What is the effect of present tense narration?", "It feels immediate, as if events are happening now", ["It makes the story sound old and from long ago", "It means the whole story is a flashback to the past", "It removes all tension because we know the ending"], "Present tense pulls readers into the moment."],
      ["Which pronoun shows second-person narration?", "you", ["I", "she", "they"], "Second person addresses the reader directly."],
      ["What is imagery?", "Descriptive language that appeals to the senses", ["The pictures and illustrations on the cover", "A list of facts and figures about a topic", "The title and subtitle of a book or poem"], "Sight, sound, smell, taste and touch."],
      ["Which sense does this appeal to? 'The bread smelled warm and buttery.'", "smell", ["sound", "sight", "taste only"], "'Smelled' points to the sense of smell."],
      ["What effect does repetition have in 'She waited. And waited. And waited.'?", "It shows how long and frustrating the wait was", ["It shows she's in a hurry and leaves quickly", "It's a spelling mistake the editor missed", "It introduces a new character to the story"], "Repetition stretches time."],
      ["What is one limit of first-person narration?", "We only get one character's view", ["We can't know any feelings", "It can't use dialogue", "It can't be in past tense"], "First person is personal but limited."],
      ["Which word best describes the tone of: 'The house stood silent. Its windows watched us.'", "ominous", ["cheerful", "silly", "bored"], "Silence and 'watching' windows suggest danger."],
      ["A story suddenly switches from past to present tense. What might this show?", "A change in time, or a moment becoming vivid and urgent", ["The author made a mistake that the editor didn't fix", "The story has ended and an epilogue is starting", "A completely new book has started in the same cover"], "Tense shifts are deliberate signals."],
      ["What is narrative voice?", "The personality and style of the narrator", ["The person who reads the audiobook aloud", "The loudest character in the whole story", "The way the author sounds in real life"], "It's how the narration 'sounds'."],
      ["Which is the most precise tone word?", "wistful", ["good", "sad", "okay"], "Wistful means sad and longing, which is more exact."]
    ] });

  add({ id: "e8t5", unit: "Literature", code: "VC2E8LE06", icon: "🖋️", title: "Creative writing craft",
    learn: ["Show, don't tell", "Experimenting with structure (in medias res, flashback, circular endings)", "Choosing devices for a deliberate effect", "Writing a strong opening and ending"],
    html: `<h3>Show, don't tell</h3>${grid([box("<b>Tell ✗</b><br>Leo was nervous."), box("<b>Show ✓</b><br>Leo wiped his palms on his shorts for the third time and stared at the penalty spot.")], 200)}
      <p>Showing lets readers <b>work it out</b>, which makes them feel more involved.</p>
      <h3>Play with structure</h3><table class="tbtable"><tr><th>Technique</th><th>What it does</th></tr><tr><td><b>In medias res</b></td><td>Start in the middle of the action to hook readers</td></tr><tr><td><b>Flashback</b></td><td>Jump back to reveal the past</td></tr><tr><td><b>Circular structure</b></td><td>End where you started, showing how things have changed</td></tr><tr><td><b>Twist</b></td><td>A surprise that changes how we see the story</td></tr><tr><td><b>Cliffhanger</b></td><td>End a section on an unanswered question</td></tr></table>
      <h3>Choose devices on purpose</h3><p>Every device should have a <b>job</b>.</p><ul><li><b>Personification</b> to make a setting feel alive: <i>The wind clawed at the tent.</i></li><li><b>Symbol</b> to carry an idea: a cracked phone screen for a broken friendship</li><li><b>Pathetic fallacy</b>: weather that matches a mood (storm = conflict)</li><li><b>Foreshadowing</b>: an early hint of what's coming</li></ul>
      <h3>Openings and endings</h3><p>Strong openings: dialogue, a striking image, a strange statement, action. Strong endings: a final image, a change in the character, an echo of the opening.</p>
      ${eg("Opening: \"The last time I saw the lighthouse, it was on fire.\"")}
      <div class="tip">💡 Write the first draft fast. Then revise one device at a time: is every simile doing a job?</div>`,
    bank: [
      ["What does 'show, don't tell' mean?", "Let actions and details reveal feelings instead of naming them", ["Use lots of pictures and diagrams to show what's happening", "Never use any dialogue so the story is shown through action", "Explain every feeling directly so the reader isn't confused"], "e.g. trembling hands instead of 'she was scared'."],
      ["Which sentence SHOWS anger?", "She slammed her bag down so hard the zip burst.", ["She was very angry, and she felt really mad.", "She felt very angry indeed about what happened.", "Anger was the feeling that she was feeling then."], "The action lets readers infer the anger."],
      ["What is 'in medias res'?", "Starting a story in the middle of the action", ["Ending a story with a surprising twist", "Writing the whole story as a long poem", "Telling the story in backwards order"], "It's Latin for 'in the middle of things'."],
      ["What is a circular structure?", "The story ends where it began, often showing change", ["The story has no ending, so readers decide what happens", "Every chapter in the story is exactly the same length", "The story is printed in a circle shape on the page"], "Returning to the start highlights how things have changed."],
      ["What is foreshadowing?", "An early hint of something that will happen later", ["A flashback that jumps back to an earlier time", "A shadow that is described in a lot of detail", "A summary of the main events at the very end"], "It builds anticipation."],
      ["What is pathetic fallacy?", "Weather or setting that reflects a mood", ["A character who feels sad all story", "An argument that uses false evidence", "A spelling error in a weather report"], "e.g. a storm during an argument."],
      ["Which opening uses a striking statement to hook readers?", "The day my brother sold our house, nobody told my mum.", ["Once upon a time, there was a house on a long street.", "This is a story about a house and the people in it.", "My name is Ari, I am 13, and I live in a big house."], "It raises an immediate question."],
      ["What could a cracked phone screen symbolise in a story about two friends?", "A broken or damaged friendship", ["A brand new friendship", "Good luck", "The weather"], "Symbols carry deeper ideas."],
      ["Which uses personification?", "The old house groaned in the wind.", ["The old house was big.", "The house was like a castle.", "The house was 100 years old."], "Groaning is a human action given to a house."],
      ["Why end a chapter on a cliffhanger?", "To make readers want to keep reading", ["To finish the story completely", "To explain everything", "To slow the pace right down"], "An unanswered question pulls readers on."],
      ["What should every literary device in your writing have?", "A clear purpose or effect", ["Exactly three adjectives", "A rhyme", "A footnote"], "Devices should be chosen on purpose."]
    ] });

  /* ===================== LITERACY ===================== */
  add({ id: "e8y1", unit: "Literacy", code: "VC2E8LY01 · VC2E8LY02", icon: "🎤", title: "Discussions and presentations",
    learn: ["Discussion skills: building on, supporting and challenging ideas", "Disagreeing respectfully", "Planning a structured spoken presentation", "Voice, body language and digital elements"],
    html: `<h3>Good discussions</h3><p>A discussion isn't waiting for your turn to talk. Strong speakers <b>build on</b> other people's ideas.</p>
      <table class="tbtable"><tr><th>Move</th><th>Sentence starter</th></tr><tr><td>Build on</td><td>"Adding to what Mei said..."</td></tr><tr><td>Support</td><td>"I agree, and there's more evidence in chapter 4..."</td></tr><tr><td>Challenge</td><td>"I see it differently, because..."</td></tr><tr><td>Clarify</td><td>"Do you mean that...?"</td></tr><tr><td>Summarise</td><td>"So far we've agreed that..."</td></tr></table>
      <p>Challenge the <b>idea</b>, not the <b>person</b>. "That's dumb" shuts the conversation down. "I'm not sure, because the ending suggests..." keeps it going.</p>
      <h3>Presentations</h3>${flow(["Hook", "Main points (3 is plenty)", "Evidence & examples", "Strong conclusion"])}
      ${grid([box("<b>Voice</b><br>Pace, volume, pause before key points, vary your pitch"), box("<b>Body</b><br>Eye contact, open posture, purposeful gestures"), box("<b>Digital</b><br>Slides with few words, big images, a short video clip")], 160)}
      <h3>Slides that help</h3><ul><li>Slides support you; they don't replace you</li><li>One idea per slide, a few words, big visuals</li><li>Never read your slides word for word</li></ul>
      <div class="tip">💡 A 2-second pause before your most important sentence makes everyone listen harder.</div>`,
    bank: [
      ["Which response builds on someone else's idea?", "Adding to what Jay said, the ending also shows...", ["That's wrong, and I don't think it matters.", "Can we change the topic to something else?", "Sorry, I wasn't listening. What did you say?"], "It connects to and extends the previous point."],
      ["Which is the most respectful way to disagree?", "I see it differently, because the last chapter shows...", ["That's a dumb idea and nobody else agrees with you.", "No. Just no. That's not what the book is about.", "Whatever, you're wrong, so let's move on now."], "It challenges the idea with a reason, not the person."],
      ["What is a 'clarifying' question?", "A question to check you understand what someone meant", ["A question asked to change the subject of a discussion", "A question that is asked for effect, with no answer", "A question asked to embarrass someone in the group"], "e.g. 'Do you mean that...?'"],
      ["How many main points suit a short presentation?", "About three", ["About twenty", "None", "One word per minute"], "Three clear points are easy to follow and remember."],
      ["Which is the best slide design?", "One idea, a few key words and a large image", ["Every word of your speech in small font", "Ten bullet points and three animations", "A blank slide for every point"], "Slides should support you, not replace you."],
      ["What does a pause before a key point do?", "Builds attention and emphasis", ["Shows you forgot your speech", "Makes the talk boring", "Means the talk is over"], "Silence makes the audience lean in."],
      ["Why make eye contact during a presentation?", "It connects you with the audience and shows confidence", ["It lets you check the clock at the back of the room", "It makes the audience feel nervous and uncomfortable", "It has no real effect on how the speech is received"], "Eye contact builds trust and engagement."],
      ["What is the job of a presentation hook?", "To grab attention at the start", ["To summarise at the end", "To list your sources", "To thank the audience"], "e.g. a question, surprising fact or short story."],
      ["Which phrase summarises a discussion?", "So far we've agreed that...", ["I disagree because...", "What do you mean?", "Adding to that..."], "Summarising pulls the group's ideas together."],
      ["Why shouldn't you read your slides word for word?", "The audience can read them, and you lose connection", ["Reading from slides is against the rules at school", "Slides always have mistakes, so they can't be read", "It makes the presentation far too short to count"], "Speak to the audience, not the screen."],
      ["Which is a digital element you could add to a speech?", "A short video clip", ["A semicolon", "A rhetorical question", "A metaphor"], "Multimodal presentations combine speech with media."]
    ] });

  add({ id: "e8y2", unit: "Literacy", code: "VC2E8LY05 · VC2E8LY04", icon: "🔍", title: "Perspective, bias and sources",
    learn: ["Perspective vs bias", "How language reveals a writer's point of view", "Fact vs opinion", "Checking how reliable a source is"],
    html: `<h3>Perspective</h3><p>A <b>perspective</b> is a point of view, shaped by someone's age, culture, experiences and interests. A skateboarder and a shop owner will see a new skate park differently.</p>
      <h3>Bias</h3><p><b>Bias</b> is when a text is <b>one-sided</b>: it leaves out other views or facts to favour one side.</p>
      <h3>How language reveals perspective</h3><ul><li><b>Word choice</b>: 'protesters' vs 'troublemakers' vs 'activists'</li><li><b>Selection</b>: which facts are included or left out</li><li><b>Quotes</b>: who gets interviewed, and who doesn't</li><li><b>Order</b>: what goes first gets the most attention</li><li><b>Images</b>: a flattering or unflattering photo</li></ul>
      <h3>Fact vs opinion</h3>${grid([box("<b>Fact</b><br>Can be checked. <i>The pool closes at 6 pm.</i>"), box("<b>Opinion</b><br>A belief or judgement. <i>The pool closes ridiculously early.</i>")])}
      <h3>Is this source reliable?</h3><table class="tbtable"><tr><th>Check</th><th>Ask</th></tr><tr><td>Author</td><td>Who wrote it? Are they an expert?</td></tr><tr><td>Purpose</td><td>Is it trying to inform, sell or persuade?</td></tr><tr><td>Date</td><td>Is it up to date?</td></tr><tr><td>Evidence</td><td>Does it give sources you can check?</td></tr><tr><td>Cross-check</td><td>Do other reliable sources say the same?</td></tr></table>
      <div class="tip">💡 A website selling energy drinks saying 'energy drinks boost study' is not a neutral source. Always ask who benefits.</div>`,
    bank: [
      ["What is a perspective?", "A point of view shaped by someone's experiences and interests", ["A fact that has been proven true by scientists and experts", "A type of punctuation used to show someone's thoughts", "The headline or title at the top of a newspaper article"], "Different people see the same issue differently."],
      ["What is bias?", "Presenting only one side, leaving out other views or facts", ["Using correct spelling and grammar throughout the text", "Giving balanced evidence from both sides of an issue", "Writing the whole text in the past tense consistently"], "Biased texts are one-sided."],
      ["Which is a fact?", "The library has 12,000 books.", ["The library is the best place in town.", "The library is boring.", "Everyone should love the library."], "It can be checked and proven."],
      ["Which is an opinion?", "The new uniform looks terrible.", ["The new uniform is navy blue.", "The uniform changed in 2025.", "Students wear the uniform on weekdays."], "'Terrible' is a judgement."],
      ["A headline calls protesters 'a mob'. What does this suggest about the writer's perspective?", "The writer disapproves of the protest", ["The writer supports the protest", "The writer is neutral", "The writer wasn't there"], "'Mob' has negative connotations."],
      ["Which source is MOST reliable for health facts?", "A government health department website", ["An ad for vitamins", "A random comment section", "A celebrity's social media post"], "Official expert sources are more reliable."],
      ["Why should you check a source's date?", "Information may be out of date", ["Older sources are always correct", "Dates show the author's age", "It isn't important"], "Facts and research change over time."],
      ["A news story only interviews people who support a new highway. What is this?", "Bias through selection of sources", ["Balanced and objective reporting", "A procedure explaining the highway", "Nominalisation to sound formal"], "Leaving out opposing voices makes it one-sided."],
      ["What does 'cross-checking' a source mean?", "Seeing if other reliable sources say the same thing", ["Crossing out mistakes you find in the source", "Reading the same source twice to remember it", "Checking the source for spelling and grammar"], "Agreement between sources builds confidence."],
      ["A drink company's website says its drink improves grades. What should you consider?", "The company benefits if you believe it", ["It must be true because it's online", "Companies never exaggerate", "Grades aren't real"], "Ask who benefits from the claim."],
      ["How can the ORDER of information show bias?", "The point placed first gets the most attention", ["Order never matters", "The last point is always ignored completely", "Order only matters in recipes"], "Writers lead with what they want you to notice."],
      ["Which word presents young people most positively?", "activists", ["troublemakers", "rabble", "vandals"], "'Activists' suggests purpose and commitment."]
    ] });

  add({ id: "e8y3", unit: "Literacy", code: "VC2E8LY06 · VC2E8LY07", icon: "🧠", title: "Reading closely and inferring",
    learn: ["How authors organise ideas to shape meaning", "Inference: reading between the lines", "Summarising and finding the main idea", "Evaluating a text's ideas"],
    html: `<h3>How texts are organised</h3><p>Authors arrange ideas on purpose. Common patterns:</p><table class="tbtable"><tr><th>Pattern</th><th>Signal words</th></tr><tr><td>Cause and effect</td><td>because, as a result, therefore</td></tr><tr><td>Problem and solution</td><td>the issue is, one answer is</td></tr><tr><td>Compare and contrast</td><td>similarly, whereas, on the other hand</td></tr><tr><td>Chronological</td><td>first, later, by 1900, finally</td></tr><tr><td>General to specific</td><td>overall, for example, in particular</td></tr></table>
      <h3>Inference</h3><p>An <b>inference</b> is a conclusion you reach using <b>clues in the text + what you already know</b>.</p>
      ${flow(["Clue in text", "+ what I know", "= inference"])}
      ${eg("\"Dad's keys were gone and the car's spot was empty, but his phone was still charging on the bench.\" → Dad left in a hurry.")}
      <h3>Main idea and summary</h3><ul><li>The <b>main idea</b> is the most important point, often in the first or last sentence of a paragraph</li><li>A <b>summary</b> gives the main ideas in your own words, much shorter, without your opinion</li></ul>
      <h3>Evaluating ideas</h3><p>Don't just understand a text; <b>judge</b> it. Is the argument convincing? Is evidence missing? Does it change your mind?</p>
      <div class="tip">💡 Before reading: predict. During: question. After: summarise and evaluate.</div>`,
    bank: [
      ["What is an inference?", "A conclusion based on clues in the text and what you know", ["A sentence copied word for word from the text as evidence", "A wild guess about the story with no evidence behind it", "A dictionary definition of a difficult word in the text"], "Inference = text clues + background knowledge."],
      ["'Mia's hands shook as she opened the results envelope.' What can you infer?", "Mia is nervous about her results", ["Mia is cold", "Mia has already seen her results", "Mia doesn't care about the results"], "Shaking hands plus a results envelope suggests nerves."],
      ["Which signal word shows cause and effect?", "therefore", ["similarly", "first", "for example"], "'Therefore' shows a result."],
      ["Which signal word shows contrast?", "whereas", ["because", "finally", "in addition"], "'Whereas' compares two different things."],
      ["What should a summary NOT include?", "Your personal opinion", ["The main ideas", "Your own words", "Key events"], "Summaries are neutral and brief."],
      ["Where is the main idea of a paragraph often found?", "In the first or last sentence", ["In the longest word it uses", "Next to the page number", "Only in the chapter title"], "Topic and concluding sentences often carry the main idea."],
      ["A text describes events from 1850, then 1900, then today. What structure is this?", "Chronological", ["Problem and solution", "Compare and contrast", "Random order"], "Events are in time order."],
      ["What does evaluating a text involve?", "Judging how convincing or effective its ideas are", ["Counting how many words and paragraphs it has", "Copying out the most important sentences", "Reading only the title and the first line"], "Evaluation means making a reasoned judgement."],
      ["'The dog's bowl was untouched and it lay by the door all day.' What can you infer?", "The dog is missing someone or feeling unwell", ["The dog just ate a very big meal earlier", "The dog is excited and wants to go and play", "The dog is fast asleep on the couch all day"], "Not eating and waiting by the door suggest it's sad or unwell."],
      ["A paragraph describes plastic pollution, then explains a recycling scheme. What structure is this?", "Problem and solution", ["Chronological", "Compare and contrast", "Narrative"], "It presents a problem and then a fix."],
      ["What should you do after reading to check understanding?", "Summarise the main ideas", ["Forget it quickly", "Read only the last line", "Skip the questions"], "Summarising shows you understood."]
    ] });

  add({ id: "e8y4", unit: "Literacy", code: "VC2E8LY08", icon: "📰", title: "Raising issues, reporting and arguing",
    learn: ["Opinion pieces and their structure", "News reports vs feature articles", "Persuasive techniques", "Writing to raise awareness of an issue"],
    html: `<h3>Three kinds of real-world writing</h3><table class="tbtable"><tr><th>Text</th><th>Purpose</th><th>Features</th></tr>
      <tr><td><b>News report</b></td><td>Report events</td><td>Facts, third person, past tense, quotes, most important information first</td></tr>
      <tr><td><b>Feature article</b></td><td>Explore an issue in depth</td><td>Engaging opening (often a story), interviews, some opinion, subheadings</td></tr>
      <tr><td><b>Opinion piece</b></td><td>Persuade</td><td>Clear contention, arguments with evidence, rebuttal, call to action</td></tr></table>
      <h3>Opinion piece structure</h3>${flow(["Contention", "Argument 1", "Argument 2", "Rebuttal", "Call to action"])}
      <h3>Persuasive techniques</h3><table class="tbtable"><tr><th>Technique</th><th>Example</th></tr><tr><td>Alliteration</td><td>"Safe streets, strong suburbs"</td></tr><tr><td>Facts & statistics</td><td>"72% of students skip breakfast"</td></tr><tr><td>Opinion as fact</td><td>"Everyone knows phones ruin focus"</td></tr><tr><td>Rhetorical question</td><td>"Do we really want a town without a pool?"</td></tr><tr><td>Emotive language</td><td>"Heartbroken families left stranded"</td></tr><tr><td>Expert opinion</td><td>"Professor Lee found..."</td></tr><tr><td>Triple (rule of three)</td><td>"cheaper, faster and safer"</td></tr><tr><td>Inclusive language</td><td>"We all deserve..."</td></tr><tr><td>Anecdote</td><td>A short personal story</td></tr></table>
      <h3>Rebuttal</h3><p>Show you've thought about the other side, then answer it: <i>"Some argue the pool costs too much. However, the health savings are far greater..."</i></p>
      <div class="tip">💡 Your contention should be one clear sentence. If you can't say it in one sentence, you're not sure yet.</div>`,
    bank: [
      ["What is a contention?", "The writer's main argument or position", ["A quote from an expert on the topic", "The final paragraph of the piece", "The headline at the top of the page"], "It's the point the whole piece argues."],
      ["What is a rebuttal?", "Answering an opposing argument", ["Repeating your own argument", "A list of sources", "The title of a speech"], "It shows you've considered the other side."],
      ["Which text reports events using facts and the most important information first?", "A news report", ["An opinion piece", "A poem", "A narrative"], "News reports lead with the key facts."],
      ["Which text explores an issue in depth with interviews and an engaging opening?", "A feature article", ["A recipe", "A timetable", "A dictionary entry"], "Feature articles go beyond the basic facts."],
      ["Which is a rhetorical question?", "Do we really want our kids breathing dirty air?", ["What time does the bus to the city leave today?", "Where is the closest library to the school?", "How many students are enrolled at the school?"], "It's asked for effect, not for an answer."],
      ["Which uses emotive language?", "Terrified pets were abandoned in the freezing rain.", ["Some pets were left outside when it was raining.", "A number of animals were outdoors on that day.", "The weather was cold and wet for most of the day."], "'Terrified', 'abandoned' and 'freezing' stir emotion."],
      ["What is 'the rule of three'?", "Listing three items for impact", ["Writing three paragraphs only", "Using three quotes", "Asking three questions in a row"], "e.g. 'faster, cheaper and safer'."],
      ["What is the purpose of a call to action?", "To tell the audience what to do", ["To summarise the main arguments", "To introduce the topic at the start", "To list the statistics used as evidence"], "e.g. 'Sign the petition today.'"],
      ["Which sentence presents an opinion as fact?", "Everyone knows homework is a waste of time.", ["Some students dislike homework.", "I think homework is too long.", "A survey asked students about homework."], "'Everyone knows' disguises an opinion as fact."],
      ["Why use an anecdote in a persuasive piece?", "A personal story makes the issue feel real and relatable", ["An anecdote is a type of statistic, so it proves the point", "It removes emotion so the argument sounds more objective", "It shortens the piece so readers finish it more quickly"], "Anecdotes connect with readers emotionally."],
      ["Which is the best contention for an opinion piece?", "Our school should ban single-use plastic from the canteen.", ["Plastic exists, and some of it is used in our canteen.", "There are lots of different things to say about plastic.", "Plastic is a topic that many people are talking about."], "It's one clear, arguable position."],
      ["What does a news report usually AVOID?", "The writer's personal opinion", ["Facts", "Quotes from witnesses", "The date and place"], "News reports aim to be objective."]
    ] });

  add({ id: "e8y5", unit: "Literacy", code: "VC2E8LY09", icon: "✂️", title: "Reviewing and editing",
    learn: ["Revising vs editing vs proofreading", "Improving clarity and cutting waffle", "Coherence across a whole text", "Using feedback well"],
    html: `<h3>Three stages</h3><table class="tbtable"><tr><th>Stage</th><th>Focus</th><th>Questions</th></tr>
      <tr><td><b>Revising</b></td><td>Ideas & structure</td><td>Is my argument clear? Are paragraphs in the best order? Is anything missing?</td></tr>
      <tr><td><b>Editing</b></td><td>Sentences & word choice</td><td>Are sentences clear? Any repetition or waffle? Precise words?</td></tr>
      <tr><td><b>Proofreading</b></td><td>Surface errors</td><td>Spelling, punctuation, capitals, typos</td></tr></table>
      <h3>Cut the waffle</h3>${grid([box("<b>Wordy ✗</b><br>In my personal opinion I think that it is basically true that..."), box("<b>Clear ✓</b><br>Clearly, ...")], 200)}
      <ul><li>Remove words that add nothing: <i>basically, really, very, in my opinion I think</i></li><li>Replace weak verb + adverb with a strong verb: <i>ran quickly</i> → <i>sprinted</i></li><li>Use active voice for clarity: <i>The ball was kicked by Sam</i> → <i>Sam kicked the ball</i></li></ul>
      <h3>Coherence</h3><p>A <b>coherent</b> text makes sense as a whole. Check: does every paragraph support the contention? Does the conclusion match the introduction? Do connectives guide the reader?</p>
      <h3>Using feedback</h3><p>Feedback is information, not an insult. Pick the <b>one or two</b> most important suggestions and fix those first.</p>
      <div class="tip">💡 Read your work out loud, or change the font before proofreading. Your brain stops auto-correcting what it expects to see.</div>`,
    bank: [
      ["What is the main focus of revising?", "Ideas and structure", ["Spelling only", "Font and colour", "Page numbers"], "Revising looks at the big picture."],
      ["What is the main focus of proofreading?", "Spelling, punctuation and typos", ["The order of paragraphs", "The main argument", "The title only"], "Proofreading is the final surface check."],
      ["Which is the clearest version?", "Clearly, the plan will fail.", ["In my personal opinion I think that basically the plan will probably fail.", "I really, really think the plan might basically fail.", "It is my view that, in my opinion, the plan fails."], "It cuts the waffle."],
      ["Which strong verb could replace 'walked slowly'?", "trudged", ["walked", "went", "moved"], "'Trudged' carries the slowness in one precise word."],
      ["Which sentence is in active voice?", "Sam kicked the ball.", ["The ball was kicked by Sam.", "The ball was kicked.", "A kick was made by Sam."], "In active voice, the subject does the action."],
      ["What does 'coherent' mean for a whole text?", "It makes sense and all parts support the main idea", ["It is very long and has lots of detailed sections", "It has no paragraphs, so the ideas run together", "It uses only short, simple words and sentences"], "Coherent texts hang together logically."],
      ["Your conclusion argues the opposite of your introduction. What's the problem?", "The text lacks coherence", ["The spelling is wrong", "The font is too small", "There's nothing wrong"], "The beginning and end should match."],
      ["Which word is usually waffle you can cut?", "basically", ["because", "therefore", "evidence"], "'Basically' rarely adds meaning."],
      ["What's the best way to use a lot of feedback?", "Fix the one or two most important points first", ["Ignore all of it and hand in the same draft", "Start again from nothing every single time", "Only fix the spelling errors that were marked"], "Prioritise the biggest improvements."],
      ["Why read your work aloud when editing?", "You hear clunky sentences and missing words", ["It makes the finished essay a lot longer", "Teachers require every essay to be read aloud", "It automatically fixes all of your spelling"], "Your ear catches what your eye skips."],
      ["Moving a paragraph so the strongest argument comes first is an example of...", "revising", ["proofreading", "spell-checking", "formatting"], "Changing structure is revision."]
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
  window.TB_ENG8 = { key: "eng8", year: 8, title: "Year 8 English", short: "English", icon: "📝", curriculum: "Victorian Curriculum F–10 Version 2.0 · English Level 8", chapters, units };
})();
