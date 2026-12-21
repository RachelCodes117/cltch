/* Cltch Textbook: Year 11 English
   Written for Cltch. Chapters follow VCE English Units 1 and 2 (Study Design 2023–2027).
   Lessons and questions are original. */
(function () {
  const SH = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const box = (t, c) => `<div style="border:1.5px solid var(--line);border-radius:10px;padding:10px 12px;background:${c || "var(--surface-2)"}">${t}</div>`;
  const grid = (items, cols) => `<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(${cols || 150}px,1fr));gap:8px;margin:6px 0 12px">${items.join("")}</div>`;
  const flow = steps => `<div style="display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin:8px 0 12px">${steps.map((s, i) => `<span style="background:var(--accent-soft);border:1.5px solid var(--accent);border-radius:99px;padding:5px 12px;font-weight:600;font-size:13px">${s}</span>${i < steps.length - 1 ? '<span aria-hidden="true">→</span>' : ""}`).join("")}</div>`;
  const eg = t => `<div class="ex">${t}</div>`;

  const chapters = [];
  const add = c => chapters.push(c);
  /* ===================== READING AND EXPLORING TEXTS ===================== */
  add({ id: "e11r1", unit: "Reading and exploring texts", code: "VCE English Units 1 & 2 · Reading and exploring texts", icon: "📖", title: "Connecting personally with a text",
    learn: ["Active reading strategies", "Making personal connections", "Writing a personal response", "Moving from connection to analysis"],
    html: `<h3>Active reading</h3>${flow(["Predict", "Annotate", "Question", "Connect", "Reflect"])}
      <p>Keep a reading journal: note striking lines, questions, reactions and patterns (repeated images, shifts in tone).</p>
      <h3>Personal connections</h3><table class="tbtable"><tr><th>Text to self</th><td>How does this relate to my experiences and values?</td></tr><tr><th>Text to text</th><td>What other texts does it remind me of?</td></tr><tr><th>Text to world</th><td>What does it say about issues in society?</td></tr></table>
      <h3>A personal response</h3><p>Unit 1 asks you to respond personally, but still with evidence. Use 'I' where it fits, explain <b>why</b> a moment affected you, and link it to how the author created that effect.</p>
      ${eg("The narrator's silence at the dinner table resonated with me: the short, clipped dialogue made me feel the tension I've felt in my own family arguments.")}
      <div class="tip">💡 A personal response is not 'I liked it'. It explains what the text made you think or feel, and how.</div>`,
    bank: [
      ["What is a 'text to world' connection?", "Linking a text to issues in society", ["Linking a text to your own memories", "Linking a text to another novel", "Linking a text to its page count"], "It connects the text to the wider world."],
      ["Which is the strongest personal response sentence?", "The clipped dialogue made me feel the tension", ["I liked this book a lot because it was good", "This book is about a family having dinner", "Everyone should read this book at some point"], "It names an effect and the technique causing it."],
      ["What is a reading journal mainly used for?", "Recording reactions, questions and patterns", ["Copying out the whole text by hand", "Listing every spelling mistake found", "Writing the final essay in one go"], "It builds material for later writing."],
      ["Why annotate a text while reading?", "To track ideas and techniques as you read", ["To make the book look more well-used", "Because teachers check the margins", "To avoid having to reread later on"], "Annotations capture thinking in the moment."],
      ["Can a personal response use 'I'?", "Yes, as long as claims are supported", ["No, never in any VCE writing at all", "Only in the very last sentence", "Only if the teacher writes it first"], "Personal responses can be first person but still need evidence."],
      ["What should a personal response explain?", "Why a moment affected you, and how", ["The full plot from start to finish", "The author's date and place of birth", "How many chapters the text has"], "Effect + technique + reflection."],
      ["Which question best deepens a personal connection?", "Why did this moment change my view of her?", ["What page is the climax on in my copy?", "How long did the book take me to read?", "Who published the book, and when?"], "Reflection drives deeper responses."],
      ["Noticing that rain appears whenever a character grieves is noticing a…", "Pattern or motif", ["Plot hole", "Spelling error", "Chapter break"], "Patterns help build interpretations."],
      ["What is a 'text to text' connection?", "Comparing a text to another text", ["Comparing a text to your life", "Comparing a text to the news", "Comparing a text to its cover"], "e.g. similar themes in two novels."],
      ["Why might two students respond differently to the same text?", "Their experiences shape how they read", ["One of them must have misread it", "Texts only have one correct response", "They read different editions of it"], "Readers bring themselves to texts."]
    ] });

  add({ id: "e11r2", unit: "Reading and exploring texts", code: "VCE English Units 1 & 2 · Reading and exploring texts", icon: "🏗️", title: "How texts construct meaning",
    learn: ["Form and genre conventions", "Structure and narrative choices", "Language features and imagery", "Vocabulary and connotation"],
    html: `<h3>Form and genre</h3><p>A text's <b>form</b> (novel, film, play, poetry collection, memoir) and <b>genre</b> (gothic, dystopian, coming-of-age) create expectations. Authors meet them or break them on purpose.</p>
      <h3>Structure</h3><ul><li>Linear or fragmented timelines</li><li>Shifts in narrator or point of view</li><li>Where the text begins and ends</li><li>Pacing: what is lingered on and what is skipped</li></ul>
      <h3>Language features</h3><table class="tbtable"><tr><th>Imagery</th><td>sensory language that builds atmosphere</td></tr><tr><th>Symbolism and motif</th><td>objects or patterns carrying wider meaning</td></tr><tr><th>Irony</th><td>a gap between expectation and reality</td></tr><tr><th>Dialogue</th><td>reveals character and relationships</td></tr></table>
      <h3>Metalanguage</h3><p>Use precise terms (characterisation, juxtaposition, foreshadowing, tone, setting, conflict) to discuss how meaning is made.</p>
      <div class="tip">💡 Always ask: what choice did the author make, and what does it make the reader think or feel?</div>`,
    bank: [
      ["What is 'metalanguage' in English?", "Precise terms for discussing how texts work", ["Language used only in science texts", "Words spelled in an unusual way", "Slang used by characters in a text"], "e.g. juxtaposition, characterisation, tone."],
      ["A dystopian novel opens in a 'perfect' city. What convention might it be setting up to break?", "The surface perfection hiding oppression", ["A happy ending for every character", "A romance between two strangers", "A detective solving a crime"], "Dystopias often expose flawed 'ideal' societies."],
      ["What does a fragmented, non-linear structure often mirror?", "A character's confused or traumatised mind", ["The author's lack of planning or editing", "A simple, happy and peaceful childhood", "The order in which it was first printed"], "Form can reflect psychology."],
      ["What is the effect of juxtaposing a lavish party with a starving street?", "It highlights inequality through contrast", ["It makes the setting seem peaceful", "It shows both places are the same", "It hides the theme from readers"], "Contrast sharpens meaning."],
      ["Which is an example of foreshadowing?", "An early cracked mirror hints at betrayal", ["A character describes their breakfast", "The narrator lists the days of the week", "Two characters shake hands politely"], "Early details anticipate events."],
      ["What does 'tone' mean?", "The attitude conveyed by the writing", ["The volume of a character's voice", "The setting of the opening scene", "The number of narrators in a text"], "e.g. bitter, nostalgic, ironic."],
      ["Why might an author withhold a character's name?", "To make them seem universal or mysterious", ["Because they forgot to give one", "To make the book shorter to read", "Because names aren't allowed in novels"], "Anonymity can create distance or universality."],
      ["What does genre do for readers?", "It creates expectations about the text", ["It sets the price of the book", "It decides the length of chapters", "It tells you the author's age"], "Writers play with those expectations."],
      ["A story that ends where it began is using a…", "Cyclical structure", ["Linear plot", "Frame narrative", "Epistolary form"], "Circular endings suggest entrapment or renewal."],
      ["What is the best way to analyse a symbol?", "Explain what it represents and how it develops", ["List every single time it is mentioned", "Describe exactly what colour it is", "Say whether or not you like the object"], "Track its meaning across the text."]
    ] });

  add({ id: "e11r3", unit: "Reading and exploring texts", code: "VCE English Units 1 & 2 · Reading and exploring texts", icon: "🧾", title: "Writing analytical text responses",
    learn: ["Unpacking a prompt", "Writing a contention", "Structuring body paragraphs", "Embedding and analysing evidence"],
    html: `<h3>Unpack the prompt</h3><p>Identify key words, the idea being tested and any assumption you could challenge.</p>${eg("Prompt: 'The novel suggests loyalty is always rewarded.' Discuss. → Is it ALWAYS? Who is loyal, to whom, and what happens to them?")}
      <h3>Contention</h3><p>Your overall answer to the prompt, stated clearly in the introduction. A nuanced contention often agrees in part.</p>
      <h3>Body paragraphs</h3><table class="tbtable"><tr><th>Topic sentence</th><td>a sub-argument that supports your contention</td></tr><tr><th>Evidence</th><td>short, embedded quotes and key moments</td></tr><tr><th>Analysis</th><td>how the author's choices create meaning</td></tr><tr><th>Link</th><td>tie back to the prompt</td></tr></table>
      <h3>Author focus</h3><p>Keep the author present: 'Through the motif of locked doors, [author] suggests…' This shows you understand the text as a construction.</p>
      <div class="tip">💡 Use quotes of a few words woven into your own sentences, not long blocks.</div>`,
    bank: [
      ["What is a contention?", "Your overall answer to the essay prompt", ["A quote you use in the conclusion", "A summary of the text's plot", "The title of the set text"], "It drives the whole essay."],
      ["Why challenge words like 'always' in a prompt?", "Absolute claims allow a nuanced response", ["It makes the whole essay much shorter", "Markers dislike prompts with 'always'", "It avoids having to use any evidence"], "Nuance shows sophistication."],
      ["Which topic sentence is strongest?", "The author shows loyalty can trap characters", ["In chapter four, some characters are loyal", "This paragraph is about the idea of loyalty", "Loyalty is a word that appears in the book"], "It argues a clear sub-point."],
      ["How should quotes usually appear in a VCE essay?", "Short and embedded in your sentences", ["As long paragraphs on their own", "Only in the introduction", "Only at the end of each paragraph"], "Embedded quotes keep your analysis flowing."],
      ["What does 'keeping the author present' mean?", "Discussing the author's choices and intentions", ["Writing the author's name in every sentence", "Describing the author's childhood", "Including a photo of the author"], "Texts are deliberately constructed."],
      ["What should follow a piece of evidence?", "Analysis of how it creates meaning", ["Another quote straight away", "A summary of the next chapter", "A question to the reader"], "Evidence needs explanation."],
      ["Which is the weakest body paragraph approach?", "Retelling events in the order they happen", ["Arguing a sub-point with analysis", "Comparing two key moments", "Exploring a motif across the text"], "Retelling isn't analysis."],
      ["What does a nuanced contention do?", "Agrees in part and qualifies the prompt", ["Agrees completely with no exceptions", "Refuses to take any position", "Repeats the prompt word for word"], "e.g. 'Loyalty is rewarded, but only when…'"],
      ["What is the job of a conclusion?", "Draw the arguments together, without new evidence", ["Introduce a brand-new argument to finish off", "Retell the ending of the text in lots of detail", "List every single quote used in the essay again"], "It synthesises."],
      ["Which phrase shows the author's purpose?", "Through locked doors, the author suggests", ["The book has many doors in it", "Locked doors are found in houses", "I think doors are a big part of it"], "It links technique to meaning."]
    ] });

  add({ id: "e11r4", unit: "Reading and exploring texts", code: "VCE English Units 1 & 2 · Reading and exploring texts", icon: "🌐", title: "Ideas, values and contexts",
    learn: ["Themes and ideas", "Values endorsed and challenged", "Contexts of a text", "Different interpretations"],
    html: `<h3>Ideas and themes</h3><p>Ideas are what a text explores: power, identity, justice, belonging. A theme is the view the text develops about an idea: 'power corrupts those who fear losing it'.</p>
      <h3>Values</h3><p>Texts <b>endorse</b> some values (through characters who are rewarded or sympathetic) and <b>challenge</b> others (through consequences, irony or criticism).</p>
      <h3>Contexts</h3><table class="tbtable"><tr><th>Historical</th><td>when it was written or set</td></tr><tr><th>Social and cultural</th><td>beliefs, norms and power structures</td></tr><tr><th>Reader's context</th><td>how readers today may see it differently</td></tr></table>
      <h3>Interpretations</h3><p>A text can support more than one reading. Strong responses consider alternatives: 'While some readers see the ending as hopeful…'</p>
      <div class="tip">💡 Avoid sweeping claims about 'society back then'. Link context to specific moments in the text.</div>`,
    bank: [
      ["What is the difference between an idea and a theme?", "A theme is the text's view about an idea", ["They mean exactly the same thing", "An idea is longer than a theme", "A theme is always about love"], "Idea: power. Theme: power corrupts."],
      ["How do texts usually endorse a value?", "Through sympathetic characters who embody it", ["By printing it on the book's back cover", "By stating it clearly in the first line", "By repeating it word for word in every chapter"], "Values are shown, not just told."],
      ["What does a 'reader's context' refer to?", "The time and values of the person reading it", ["The place where the book was printed", "The author's personal reading list", "The order in which chapters were written"], "Modern readers may judge differently."],
      ["Which is a theme rather than an idea?", "Ambition destroys the immoral", ["Ambition", "Morality and conscience", "Power and identity"], "A theme makes a claim."],
      ["How can a text challenge a value?", "By showing its harmful consequences", ["By never mentioning it at all", "By giving it a positive title", "By printing it in bold type"], "Consequences signal criticism."],
      ["Why consider alternative interpretations?", "It shows a sophisticated understanding", ["It makes your contention unclear", "Markers ask for two separate essays", "It replaces the need for evidence"], "Acknowledging complexity strengthens arguments."],
      ["Which use of context is strongest?", "Linking the 1950s setting to a censorship scene", ["Saying 'back then, life was really hard'", "Listing major world events from the 1950s", "Describing the house the author grew up in"], "Context must illuminate the text."],
      ["What is meant by 'social context'?", "The beliefs and power structures around a text", ["The number of characters in a text", "The text's genre and its form", "The way a text is advertised to buyers"], "e.g. gender roles, class."],
      ["A text rewards a rebellious character. What might it endorse?", "Questioning unjust authority", ["Blind obedience to rules", "Staying silent about wrongs", "Avoiding any kind of change"], "Rewards signal endorsement."],
      ["What makes an interpretation convincing?", "Support from close textual evidence", ["It is the most popular opinion", "It is written in long sentences", "It agrees with the blurb on the back"], "Evidence persuades."]
    ] });

  /* ===================== CRAFTING TEXTS ===================== */
  add({ id: "e11w1", unit: "Crafting texts", code: "VCE English Units 1 & 2 · Crafting texts", icon: "🧭", title: "Mentor texts and the writing process",
    learn: ["Learning from mentor texts", "Planning and drafting", "Feedback and revision", "Editing and publishing"],
    html: `<h3>Mentor texts</h3><p>A <b>mentor text</b> is a model you study to learn a technique: an opening, a structure, a voice. Read like a writer: <i>what did they do, and how could I try it?</i></p>
      <h3>The writing process</h3>${flow(["Generate ideas", "Plan", "Draft", "Get feedback", "Revise", "Edit", "Publish"])}
      <h3>Revising vs editing</h3>${grid([box("<b>Revising</b><br>big changes: structure, ideas, voice, what to cut or add"), box("<b>Editing</b><br>small fixes: spelling, punctuation, word choice")], 200)}
      <h3>Feedback</h3><p>Ask readers specific questions ('Where did you lose interest?') and decide which suggestions serve your purpose.</p>
      <div class="tip">💡 Imitate a technique, not the content. Borrow the shape of a mentor's opening, not its story.</div>`,
    bank: [
      ["What is a mentor text?", "A model text studied to learn techniques", ["A text written by a school teacher", "A text with no grammar mistakes in it", "The first draft of your own writing"], "Read like a writer."],
      ["What is the difference between revising and editing?", "Revising reshapes ideas; editing fixes details", ["They mean exactly the same thing", "Editing happens before drafting starts", "Revising only fixes the spelling errors"], "Big picture first, then details."],
      ["Which feedback question is most useful?", "Where did you lose interest?", ["Did you like it, yes or no?", "Is it long enough for the task?", "What mark would you give it?"], "Specific questions get useful answers."],
      ["What should you borrow from a mentor text?", "A technique, like its structure", ["Its exact story and characters", "Whole sentences word for word", "The author's name and the title"], "Imitate craft, not content."],
      ["Which step usually comes first?", "Generating ideas", ["Editing", "Publishing", "Revising"], "Ideas come before planning and drafting."],
      ["Why is drafting important?", "It gets ideas down to improve them", ["It should be the final version", "It removes the need to plan", "It is only for spelling practice"], "First drafts are meant to change."],
      ["What does 'reading like a writer' mean?", "Noticing the choices that make a text work", ["Reading as fast as you possibly can", "Only reading books by famous writers", "Reading your own work aloud only"], "Focus on craft decisions."],
      ["When should you mostly fix spelling and punctuation?", "In the editing stage", ["In the idea-generation stage", "Before you start planning", "Never; it doesn't matter"], "Polish at the end."],
      ["Why not accept every piece of feedback?", "Some suggestions may not suit your purpose", ["Feedback is usually incorrect", "Changing work is against the rules", "Only teachers can give feedback"], "Judge feedback against your goals."],
      ["What might you study in a mentor text's opening?", "How it hooks the reader at once", ["How many pages the book has", "The font used on its front cover", "Its date of publication"], "Openings are a key craft skill."]
    ] });

  add({ id: "e11w2", unit: "Crafting texts", code: "VCE English Units 1 & 2 · Crafting texts", icon: "🎯", title: "Purpose, audience and context",
    learn: ["Four purposes: express, entertain, argue, inform", "Writing for a specific audience", "Register and mode", "Choosing form for context"],
    html: `<h3>Purpose</h3><table class="tbtable"><tr><th>Express</th><td>share feelings, reflections, identity</td></tr><tr><th>Entertain</th><td>engage, amuse, create suspense</td></tr><tr><th>Argue</th><td>persuade an audience to a view</td></tr><tr><th>Inform</th><td>explain or describe clearly</td></tr></table>
      <h3>Audience</h3><p>A <b>specific, situated audience</b> (e.g. 'Year 7 students starting at my school') shapes everything: vocabulary, examples, tone and length.</p>
      <h3>Register and mode</h3><p><b>Register</b> is formality. <b>Mode</b> is how it's delivered: written, spoken or multimodal. A speech uses repetition and direct address; a blog post can be conversational with headings.</p>
      ${eg("Same content, different audiences: a climate fact sheet for scientists (technical) vs a podcast for teens (casual, story-driven)")}
      <div class="tip">💡 Before you write, finish this sentence: 'I'm writing a ___ for ___ so that they ___.'</div>`,
    bank: [
      ["Which purpose fits a reflective diary entry about moving house?", "To express", ["To argue", "To inform", "To advertise"], "It shares feelings and reflections."],
      ["What is register?", "The level of formality in language", ["The list of students in a class", "The number of paragraphs used", "The genre of a piece of writing"], "e.g. formal vs casual."],
      ["What is mode?", "How a text is delivered, e.g. spoken", ["The most common word in a text", "The mood of the main character", "The font and size of the text"], "Mode affects language choices."],
      ["Why is a 'specific, situated audience' important?", "It shapes vocabulary, tone and examples", ["It decides the word limit exactly", "It means you can ignore purpose", "It removes the need for a title"], "Writing for everyone is writing for no one."],
      ["Which feature suits a spoken speech more than an essay?", "Direct address and repetition", ["Footnotes and references", "Long nested sentences", "Section headings and tables"], "Spoken texts need to be heard and remembered."],
      ["A guide for Year 7s starting high school should mainly…", "Inform in a friendly, clear register", ["Argue in a formal academic register", "Express grief in a poetic style", "Entertain with a horror story"], "Purpose and audience shape form."],
      ["Which sentence best states a writing plan?", "A speech for parents to back later start times", ["I'm writing something about school", "I'm writing it because it's homework", "I'm writing a story, probably, I think"], "It names form, audience and purpose."],
      ["What makes a blog post's register usually different from a report's?", "It's often more conversational", ["It must always be more formal", "It cannot use any images at all", "It has no audience to write for"], "Blogs build a personal connection."],
      ["Which purpose would a short story with a twist ending most likely have?", "To entertain", ["To inform", "To argue", "To instruct"], "Twists create surprise and enjoyment."],
      ["How might writing for experts differ from writing for children?", "Experts can handle technical vocabulary", ["Children need longer sentences", "Experts don't need any structure", "Children prefer formal register"], "Adjust language to the audience."]
    ] });

  add({ id: "e11w3", unit: "Crafting texts", code: "VCE English Units 1 & 2 · Crafting texts", icon: "🎨", title: "Craft techniques: voice, imagery and structure",
    learn: ["Creating a distinctive voice", "Imagery and figurative language", "Structural choices", "Sentence-level craft"],
    html: `<h3>Voice</h3><p>Voice comes from word choice, rhythm, attitude and what the speaker notices. Keep it consistent.</p>
      <h3>Imagery</h3><table class="tbtable"><tr><th>Simile</th><td>comparison using like/as</td></tr><tr><th>Metaphor</th><td>direct comparison</td></tr><tr><th>Personification</th><td>human traits given to things</td></tr><tr><th>Sensory detail</th><td>sight, sound, smell, taste, touch</td></tr></table>
      <h3>Structure</h3><ul><li>Open in the middle of action, or with a striking image</li><li>Use a recurring motif to tie the piece together</li><li>Vary paragraph length: a one-line paragraph creates emphasis</li><li>End with resonance rather than explanation</li></ul>
      <h3>Sentences</h3>${eg("Long, flowing sentences slow the pace. Short ones hit. Fragments, too.")}
      <div class="tip">💡 Cut clichés ('cold as ice', 'heart of gold'). Fresh images make writing memorable.</div>`,
    bank: [
      ["Which line uses fresh imagery rather than a cliché?", "Fog hung over the oval like wet wool", ["It was as cold as ice outside", "She had a heart of solid gold", "The night was dark and stormy"], "Original comparisons are more vivid."],
      ["What does a one-line paragraph usually create?", "Emphasis", ["Confusion", "A formal tone", "A list"], "White space draws attention."],
      ["What creates a distinctive voice?", "Word choice, rhythm and attitude", ["Using the longest words possible", "Writing in the third person only", "Avoiding any dialogue at all"], "Voice is personality on the page."],
      ["What is personification?", "Giving human traits to non-human things", ["Comparing two things using 'like'", "Repeating a sound at word starts", "Exaggerating for effect"], "e.g. 'the house groaned'."],
      ["Why might a writer use sentence fragments?", "For impact and rhythm", ["Because they're always incorrect", "To make the text seem formal", "To explain complex ideas fully"], "Deliberate fragments create emphasis."],
      ["Which ending is likely to resonate most?", "A final image that echoes the opening", ["A paragraph explaining the moral", "The character waking from a dream", "A list of what happened next"], "Images linger."],
      ["How do long, flowing sentences affect pace?", "They slow it down", ["They speed it up", "They have no effect", "They stop the reader"], "Length controls rhythm."],
      ["Which line uses sensory detail best?", "Diesel and fried onions drifted past", ["The car park was a place with cars", "It smelled bad in the car park", "There were things in the car park"], "Specific senses create atmosphere."],
      ["What does a recurring motif do in a crafted piece?", "Ties the piece together", ["Makes the piece much longer", "Replaces the need for a plot", "Confuses the reader on purpose"], "Repetition creates cohesion."],
      ["What is a metaphor?", "A comparison without 'like' or 'as'", ["A comparison using 'like' or 'as'", "A word that imitates a sound", "A question with no answer"], "e.g. 'the classroom was a zoo'."]
    ] });

  add({ id: "e11w4", unit: "Crafting texts", code: "VCE English Units 1 & 2 · Crafting texts", icon: "🗒️", title: "Writing commentaries on your choices",
    learn: ["What a commentary is", "Explaining purpose and audience", "Justifying language and structure", "Reflecting on your process"],
    html: `<h3>What it is</h3><p>A <b>commentary</b> (or writer's statement) explains the choices you made in your crafted text and why they suit your purpose, audience and context.</p>
      <h3>What to include</h3><ul><li>Your purpose, audience and form</li><li>Key language choices and their intended effects</li><li>Structural decisions</li><li>How mentor texts influenced you</li><li>What you changed during drafting and why</li></ul>
      ${eg("I opened in present tense to create immediacy for my teenage audience, borrowing the fragmented opening of my mentor text to mirror the narrator's panic.")}
      <h3>Tone</h3><p>Write analytically in first person: confident, specific and reflective. Quote short pieces of your own writing as evidence.</p>
      <div class="tip">💡 Don't summarise your story. Explain your decisions.</div>`,
    bank: [
      ["What is the main job of a commentary?", "Explaining and justifying your choices", ["Summarising the plot of your story", "Rewriting the story in a new form", "Listing spelling errors to fix later"], "Focus on decisions and effects."],
      ["Which commentary sentence is strongest?", "Present tense gave my teen audience immediacy", ["My story is about a girl at a train station", "I worked really hard on this whole story", "I think my story turned out quite good"], "It names a choice, effect and audience."],
      ["What person is a commentary usually written in?", "First person", ["Second person", "Third person only", "No person at all"], "You're discussing your own choices."],
      ["Why mention mentor texts in a commentary?", "To show how they influenced your craft", ["To prove you read many books", "To copy their stories into yours", "To avoid explaining your choices"], "Show the link between models and your writing."],
      ["What evidence can a commentary use?", "Short quotes from your own writing", ["Quotes from unrelated novels", "Statistics about book sales", "Your teacher's comments only"], "Point to the choices you're explaining."],
      ["Which is NOT usually part of a commentary?", "A full retelling of your story", ["Your purpose and audience", "Key language choices", "Changes made in drafting"], "Retelling isn't reflection."],
      ["What does reflecting on drafting show?", "How and why your writing developed", ["That your first draft was perfect", "How long you spent writing", "Which pen you used to write"], "Revision shows craft awareness."],
      ["Which word best fits the tone of a commentary?", "Analytical", ["Chatty", "Sarcastic", "Apologetic"], "Confident and specific."],
      ["Why explain structure in a commentary?", "Structural choices shape meaning too", ["Structure never affects readers", "It fills up the word count", "Markers only care about structure"], "Openings, endings and order are deliberate."],
      ["What should you link your choices to?", "Your purpose, audience and context", ["Your favourite movie", "The length of the task sheet", "Your previous year's marks"], "Choices make sense in context."]
    ] });

  /* ===================== EXPLORING ARGUMENT ===================== */
  add({ id: "e11a1", unit: "Exploring argument", code: "VCE English Units 1 & 2 · Exploring argument", icon: "🗞️", title: "Issues, contentions and arguments",
    learn: ["What makes an issue contemporary and contested", "Contention vs arguments vs evidence", "Types of evidence", "Following an issue in the media"],
    html: `<h3>The issue</h3><p>A <b>contemporary issue</b> is current, debated and has more than one reasonable side, such as whether to ban phones in schools.</p>
      <h3>Building blocks</h3><table class="tbtable"><tr><th>Contention</th><td>the writer's overall position</td></tr><tr><th>Arguments</th><td>reasons supporting the contention</td></tr><tr><th>Evidence</th><td>facts, statistics, expert opinion, anecdotes, examples</td></tr><tr><th>Rebuttal</th><td>answering the opposing view</td></tr></table>
      ${eg("Contention: phones should be banned in class. Argument: they reduce concentration. Evidence: a survey of 500 teachers.")}
      <h3>Following an issue</h3><p>Track articles, editorials, letters, cartoons and podcasts. Note who is speaking, their stake in the issue, and who their audience is.</p>
      <div class="tip">💡 Opinion pieces, editorials and letters argue. Most straight news reports aim to inform.</div>`,
    bank: [
      ["In an argument, what is the contention?", "The writer's overall position on an issue", ["A single statistic used as evidence", "The headline of a news article", "A reason that supports a view"], "Arguments support the contention."],
      ["What makes an issue 'contested'?", "Reasonable people disagree about it", ["Everyone agrees on the answer", "It was decided many years ago", "It only affects one single person"], "Debate is essential."],
      ["Which is an argument rather than evidence?", "Phones reduce students' concentration", ["A survey of 500 teachers", "A quote from a psychologist", "A statistic about test scores"], "Arguments are reasons; evidence supports them."],
      ["What is a rebuttal?", "A response that answers the opposing view", ["The writer's opening sentence", "A list of sources used", "A cartoon that accompanies an article"], "It weakens the other side."],
      ["Which text type is most likely to argue a view?", "An editorial", ["A weather report", "A train timetable", "A dictionary entry"], "Editorials state the publication's opinion."],
      ["Why note a writer's stake in an issue?", "Their interests may shape their argument", ["It shows how long they've written", "It tells you their favourite food", "It determines the article's length"], "Stakeholders may be biased."],
      ["Which is an anecdote?", "A short personal story used as evidence", ["A statistic from a government report", "A definition from a dictionary", "A graph showing a long trend"], "Anecdotes build connection."],
      ["What is expert opinion?", "Views from someone with relevant expertise", ["Views from a random social media user", "Views the writer made up", "Views that are always correct"], "It adds credibility."],
      ["Which issue is most clearly contemporary and contested?", "Whether to lower the voting age to 16", ["Whether the Earth orbits the Sun", "Whether 2 + 2 equals 4", "Whether WWII ended in 1945"], "It's current and debated."],
      ["What do arguments do for a contention?", "Provide reasons to accept it", ["Replace the need for evidence", "Summarise the opposing view", "Introduce a new issue"], "They hold the contention up."]
    ] });

  add({ id: "e11a2", unit: "Exploring argument", code: "VCE English Units 1 & 2 · Exploring argument", icon: "🔍", title: "How argument and language position audiences",
    learn: ["Persuasive language techniques", "Analysing the intended effect", "Visuals in persuasive texts", "Tone and its shifts"],
    html: `<h3>Techniques and effects</h3><table class="tbtable"><tr><th>Inclusive language</th><td>'we', 'our community': builds unity</td></tr><tr><th>Appeals</th><td>to fear, fairness, family, hip-pocket, safety, patriotism</td></tr><tr><th>Emotive language</th><td>loaded words that provoke feeling</td></tr><tr><th>Attack</th><td>discrediting opponents</td></tr><tr><th>Evidence</th><td>statistics and experts lend authority</td></tr></table>
      <h3>Analyse, don't list</h3>${flow(["Technique", "Example", "Intended effect on audience", "Link to contention"])}${eg("By describing the council's plan as 'reckless', the writer positions residents to feel alarmed and distrust the council, supporting her call to reject it.")}
      <h3>Visuals</h3><p>Photos, cartoons and graphs persuade too. Discuss what they show, how they're framed, and how they support the written argument.</p>
      <h3>Tone</h3><p>Note shifts: from outraged to hopeful, from reasonable to urgent.</p>
      <div class="tip">💡 Use 'positions', 'invites', 'encourages' and 'aims to' to describe intended effects.</div>`,
    bank: [
      ["What does 'positioning the audience' mean?", "Encouraging readers to adopt a view", ["Seating readers in a particular spot", "Placing the article on the front page", "Listing every argument evenly"], "Writers guide readers' responses."],
      ["Which is an appeal to the hip-pocket?", "This tax will cost every family $800 a year", ["We must protect our children's future", "Experts agree this is the best plan", "Our proud nation deserves better"], "It targets financial self-interest."],
      ["What is the best structure for analysing a technique?", "Technique, example, effect, link", ["Technique name only, then move on", "Example only, then a summary", "Effect only, without any quotes"], "Show how it persuades."],
      ["What effect does inclusive language usually have?", "It builds a sense of shared identity", ["It makes readers feel excluded", "It adds statistics to the argument", "It shows the writer is undecided"], "Readers feel part of the group."],
      ["Which word best describes an intended effect?", "Positions", ["Says", "Has", "Uses"], "Analytical verbs show effect."],
      ["Why might a writer attack an opponent's character?", "To make readers distrust them", ["To show both sides fairly", "To give readers new statistics", "To end the article early"], "Discrediting the source weakens their case."],
      ["How should you discuss a photo in a persuasive text?", "Explain how its framing supports the case", ["Describe the photographer's camera", "Say whether you like the colours", "Ignore it and focus on the words"], "Visuals persuade too."],
      ["What is a shift in tone?", "A change in the writer's attitude", ["A change in the text's font size", "A move from one page to another", "A change of the publication date"], "e.g. angry to hopeful."],
      ["Which phrase uses an appeal to fear?", "Soon our streets will become unsafe", ["The data shows a 4% increase", "Many residents attended the meeting", "The council meets on Tuesdays"], "It provokes anxiety about consequences."],
      ["Why do statistics persuade?", "They lend authority and seem objective", ["They are always completely accurate", "Readers can't understand them", "They make articles more emotional"], "Numbers seem factual."]
    ] });

  add({ id: "e11a3", unit: "Exploring argument", code: "VCE English Units 1 & 2 · Exploring argument", icon: "🎙️", title: "Creating a point of view presentation",
    learn: ["Choosing a contention and audience", "Structuring a persuasive speech", "Using evidence and techniques", "Delivery skills"],
    html: `<h3>Plan</h3>${flow(["Issue", "Contention", "Audience", "Arguments", "Evidence", "Rebuttal", "Call to action"])}
      <h3>Structure</h3><table class="tbtable"><tr><th>Opening</th><td>hook: an anecdote, question or striking fact, then your contention</td></tr><tr><th>Body</th><td>2–3 arguments, each with evidence; one rebuttal</td></tr><tr><th>Close</th><td>a memorable call to action</td></tr></table>
      <h3>Spoken techniques</h3><p>Rule of three, rhetorical questions, direct address, repetition and pauses work especially well aloud.</p>
      <h3>Delivery</h3><ul><li>Eye contact and confident posture</li><li>Vary pace, volume and pitch</li><li>Cue cards with key words, not full scripts</li><li>Practise to time</li></ul>
      <div class="tip">💡 Write for the ear: shorter sentences and signposts ('My second reason is…') help listeners follow.</div>`,
    bank: [
      ["What makes an effective opening for a point of view speech?", "A hook followed by a clear contention", ["A full list of every argument", "An apology for being nervous", "Reading the title of the speech"], "Grab attention, then state your view."],
      ["Why include a rebuttal?", "To show you've considered the other side", ["To change your contention midway", "To make the speech twice as long", "To confuse the audience"], "It strengthens credibility."],
      ["Why are signposts useful in a speech?", "They help listeners follow the structure", ["They make sentences much longer", "They replace the need for evidence", "They are required by law"], "Listeners can't reread."],
      ["What should cue cards contain?", "Key words and prompts", ["The full speech word for word", "Pictures only", "Nothing at all"], "So you can make eye contact."],
      ["What is a call to action?", "Telling the audience what to do next", ["The first sentence of the speech", "A question you answer yourself", "A list of your sources"], "It turns persuasion into action."],
      ["Which technique works especially well aloud?", "The rule of three", ["Footnotes", "Long parentheses", "Bullet points"], "Triples are memorable when heard."],
      ["Why vary pace and volume?", "To keep attention and emphasise points", ["To finish the speech a lot faster", "To make it harder to understand", "To avoid making any eye contact"], "Variety keeps listeners engaged."],
      ["Who should shape your examples and language?", "Your specific audience", ["Only your teacher", "Your favourite celebrity", "Nobody in particular"], "Tailor to listeners."],
      ["What is the best way to prepare delivery?", "Practise aloud and time yourself", ["Read it silently once", "Memorise only the title", "Wait until the day of the speech"], "Practice builds confidence."],
      ["Why write shorter sentences for a speech?", "They are easier for listeners to follow", ["They make you sound less confident", "They are required in every speech", "They remove the need for structure"], "Write for the ear."]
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
  window.TB_ENG11 = { key: "eng11", year: 11, title: "Year 11 English", short: "English", icon: "📝", curriculum: "VCE English Units 1 and 2 (Study Design 2023–2027)", chapters, units };
})();
