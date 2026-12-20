/* Cltch Textbook: Year 10 English
   Written for Cltch. Chapters follow the Victorian Curriculum F–10 Version 2.0, English Level 10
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
  add({ id: "e10l1", unit: "Language", code: "VC2E10LA01", icon: "🤝", title: "Language that includes, excludes and empowers",
    learn: ["Inclusive and exclusive language", "How word choice positions groups", "Language that empowers or disempowers", "Respectful, accurate terms"],
    html: `<h3>Words draw lines</h3><p>Language can pull people in or push them out. Writers and speakers make choices that <b>include</b> or <b>exclude</b>, and <b>empower</b> or <b>disempower</b>.</p>
      ${grid([box("<b>Inclusive</b><br>'we', 'our community', gender-neutral terms (firefighter, chairperson), plain language anyone can follow"), box("<b>Exclusive</b><br>in-group slang or jargon, 'us vs them', labels that reduce people to one trait")], 200)}
      <h3>Empowering vs disempowering</h3><p>Compare: 'people <b>living with</b> disability' (puts the person first) and 'the disabled' (defines them by one thing). Or 'students <b>achieved</b> change' (active, they had power) and 'change was <b>given to</b> students' (passive, they had none).</p>
      <h3>Who gets to speak?</h3><p>Ask whose voices are quoted, whose are summarised, and whose are missing. A news story that quotes only police about a protest gives the protesters no power in the text.</p>
      <div class="tip">💡 In analysis: "The repeated 'we' positions the audience as part of the movement, empowering them to act."</div>`,
    bank: [
      ["Which phrase is the most inclusive?", "Welcome, everyone, to our school assembly", ["Welcome, guys, to the school assembly today", "Welcome to the seniors who really matter", "Welcome, ladies and gentlemen of the school"], "'Everyone' and 'our' include the whole audience without assumptions about gender or year."],
      ["What does 'person-first language' do?", "It names the person before a condition or trait", ["It always puts the speaker's name first", "It uses only first-person pronouns", "It lists people in alphabetical order"], "e.g. 'a person with diabetes' rather than 'a diabetic'."],
      ["A speaker says 'us locals' and 'those blow-ins'. What effect does this have?", "It creates an in-group and pushes others out", ["It makes everyone feel equally welcome", "It shows the speaker is being neutral", "It explains a technical term to listeners"], "'Us vs them' language excludes the people labelled 'them'."],
      ["Which sentence gives the students the most power?", "Students forced the council to rethink the plan", ["The plan was rethought after some complaints", "The council chose to rethink its own plan", "Changes to the plan were made by officials"], "Students are the active subject doing the action."],
      ["Why might heavy jargon exclude an audience?", "Listeners without the specialist knowledge get lost", ["Jargon always makes the text far too short", "Jargon is only ever used in fiction texts", "Jargon makes every single reader feel included"], "Technical terms can shut out people who don't share them."],
      ["Which term is gender-neutral?", "Police officer", ["Policeman", "Policewoman", "Lady cop"], "Gender-neutral job titles don't assume who does the job."],
      ["A news report quotes three government ministers and no residents. What does this suggest?", "Residents' views are silenced in the report", ["The report is perfectly balanced overall", "Residents agreed with all the ministers", "Ministers wrote the report themselves"], "Whose voices appear, and whose don't, shapes power in a text."],
      ["What does it mean for language to 'disempower' someone?", "It positions them as weak, passive or voiceless", ["It explains their views clearly and fairly", "It quotes them directly at the start", "It describes them with neutral, exact words"], "Disempowering language takes agency away."],
      ["Which word choice is most respectful when describing people seeking safety in Australia?", "People seeking asylum", ["Illegals arriving by boat", "Queue-jumpers", "Boat people flooding in"], "Neutral, accurate terms avoid loaded labels."],
      ["How does the pronoun 'we' work in a persuasive speech?", "It makes the audience feel part of a shared group", ["It shows that only the speaker holds the view", "It keeps the speaker apart from the listeners", "It signals the speech is about the past only"], "Inclusive pronouns build solidarity."],
      ["Which phrase reduces a person to a single trait?", "The old man in Room 4", ["Mr Chen, who is staying in Room 4", "Our guest in Room 4, Mr Chen", "Mr Chen, a retired engineer, in Room 4"], "Labelling by one trait (age) ignores the whole person."]
    ] });

  add({ id: "e10l2", unit: "Language", code: "VC2E10LA02", icon: "🎚️", title: "Evaluative language: open and subtle",
    learn: ["Overt and subtle evaluation", "Connotation and loaded words", "Modality: how certain a writer sounds", "Spotting a writer's values"],
    html: `<h3>Every word has a lean</h3><p><b>Evaluative language</b> shows judgement. Sometimes it's obvious: 'a <b>disgraceful</b> decision'. Sometimes it's hidden in word choice: the council '<b>splurged</b>' $2 million vs '<b>invested</b>' $2 million.</p>
      ${grid([box("<b>Overt</b><br>clear opinion words: brilliant, shameful, I believe, clearly wrong"), box("<b>Subtle</b><br>connotations, what's left out, which facts come first, quotation marks used as 'scare quotes'")], 200)}
      <h3>Modality</h3><table class="tbtable"><tr><th>High</th><td>must, will, certainly, always, undeniably</td></tr><tr><th>Medium</th><td>should, probably, likely, usually</td></tr><tr><th>Low</th><td>might, could, possibly, perhaps</td></tr></table>
      <p>High modality sounds confident and authoritative. Low modality sounds cautious or open-minded.</p>
      <h3>Reading for values</h3><p>Ask: what does this writer praise, what do they criticise, and what do they take for granted?</p>
      <div class="tip">💡 Write about the effect: "The verb 'splurged' implies reckless waste, subtly positioning readers against the council."</div>`,
    bank: [
      ["Which verb subtly suggests the spending was wasteful?", "The council splurged $2 million on signs", ["The council spent $2 million on signs", "The council invested $2 million in signs", "The council allocated $2 million to signs"], "'Splurged' has connotations of reckless spending."],
      ["Which sentence uses the highest modality?", "We must act on this immediately", ["We could act on this at some stage", "We might want to act on this", "Perhaps we should think about acting"], "'Must' and 'immediately' express certainty and urgency."],
      ["What is 'subtle' evaluation?", "Judgement hidden in word choice or emphasis", ["Opinion words such as 'terrible' or 'great'", "A clear statement starting with 'I think'", "A list of facts with no word choices at all"], "Subtle evaluation persuades without seeming to."],
      ["A report calls protesters a 'mob' rather than a 'crowd'. What is the effect?", "It suggests they are dangerous and disorderly", ["It shows the report is completely neutral", "It tells readers exactly how many came", "It makes the protest seem peaceful and calm"], "'Mob' carries negative connotations."],
      ["What do 'scare quotes' do, as in: the 'experts' disagreed?", "They hint the writer doubts the word's truth", ["They show a direct quote from a real expert", "They mark a word as a technical term only", "They show the word is spelled unusually"], "Scare quotes signal irony or doubt."],
      ["Which sentence uses low modality?", "This plan might reduce traffic", ["This plan will reduce traffic", "This plan must reduce traffic", "This plan certainly reduces traffic"], "'Might' expresses possibility, not certainty."],
      ["Why might a writer choose medium modality like 'should' or 'probably'?", "To sound reasonable rather than extreme", ["To make the claim sound totally certain", "To show they have no opinion at all", "To avoid using any evaluative language"], "Medium modality can make an argument seem balanced and credible."],
      ["Which word has the most positive connotation?", "Thrifty", ["Stingy", "Cheap", "Tight-fisted"], "All describe careful spending, but 'thrifty' sounds like a virtue."],
      ["A writer lists a politician's mistakes first and their achievements last. What is this?", "Subtle evaluation through ordering", ["Overt evaluation through opinion words", "A neutral, balanced structure", "A spelling and grammar choice"], "What comes first frames how readers judge the rest."],
      ["What question best reveals a writer's values?", "What does this writer praise and what do they criticise?", ["How many paragraphs does this writer use in total?", "What font and layout has this writer chosen?", "How long are this writer's sentences overall?"], "Praise and criticism show what a writer values."],
      ["Which phrase is overt evaluation?", "This is a shameful betrayal of voters", ["The vote was held on Tuesday", "Turnout was 62 per cent this year", "The result was announced at 9 pm"], "'Shameful betrayal' openly judges."]
    ] });

  add({ id: "e10l3", unit: "Language", code: "VC2E10LA03 · VC2E10LA04", icon: "🧱", title: "Text structure, purpose and cohesion",
    learn: ["How structure serves purpose", "Conventions of common text types", "Sequencing ideas deliberately", "Cohesive devices that link ideas"],
    html: `<h3>Structure follows purpose</h3><table class="tbtable"><tr><th>Purpose</th><th>Typical structure</th></tr><tr><td>Persuade</td><td>contention → arguments (strongest first or last) → rebuttal → call to action</td></tr><tr><td>Explain</td><td>phenomenon → causes / steps in order → consequences</td></tr><tr><td>Analyse</td><td>thesis → body paragraphs (one idea each) → conclusion</td></tr><tr><td>Narrate</td><td>orientation → complication → climax → resolution (or a deliberate twist on this)</td></tr></table>
      <h3>Sequencing choices</h3><p>Writers choose order on purpose: chronological, cause and effect, problem and solution, general to specific, or least to most important.</p>
      <h3>Cohesion</h3><p>Cohesive devices tie a text together so readers can follow it.</p>
      ${grid([box("<b>Connectives</b><br>however, consequently, furthermore, in contrast"), box("<b>Reference</b><br>pronouns and 'this', 'these', 'such' pointing back"), box("<b>Lexical chains</b><br>related words repeated through a text: storm, thunder, flood, debris")], 160)}
      <div class="tip">💡 Ask why a structure was chosen: "Opening with the victim's story before the statistics makes readers care before they analyse."</div>`,
    bank: [
      ["Why might a persuasive writer place their strongest argument last?", "So it stays fresh in the reader's mind", ["Because the rules say it must go there", "So readers skip over it more quickly", "Because weak arguments are more memorable"], "Ending strong leaves a lasting impression."],
      ["Which connective signals a contrast?", "In contrast", ["Furthermore", "Consequently", "For example"], "'In contrast' introduces an opposing idea."],
      ["What is a lexical chain?", "A set of related words running through a text", ["A list of every word that is spelled wrong", "A chain of sentences that all start the same", "The order of the paragraphs in an essay"], "e.g. storm, thunder, flood, debris build a cohesive picture."],
      ["Which structure best suits explaining how a volcano erupts?", "Causes and steps in time order, then effects", ["A contention, then a rebuttal, then a call to action", "A complication followed by a twist ending", "Random facts grouped under one heading"], "Explanations follow cause-and-effect or time order."],
      ["In 'Plastic clogs our oceans. This problem is growing', what does 'This' do?", "It refers back to the previous idea for cohesion", ["It introduces a completely new topic", "It shows the writer's level of certainty", "It acts as the subject of the first sentence"], "Reference words link sentences together."],
      ["A feature article opens with one family's story before giving statistics. Why?", "To make readers care before they analyse", ["Because statistics must always come last", "To hide the statistics from careful readers", "Because stories are more accurate than data"], "A personal opening builds empathy."],
      ["What is the purpose of a rebuttal in a persuasive text?", "To answer and weaken an opposing argument", ["To summarise the writer's own arguments", "To introduce the topic for the first time", "To thank the audience for listening"], "Rebuttals show the writer has considered the other side."],
      ["Which connective shows a result?", "Consequently", ["Similarly", "Meanwhile", "Nevertheless"], "'Consequently' means 'as a result'."],
      ["A short story starts at the end and then jumps back in time. What is this structure called?", "A non-linear structure", ["A chronological structure", "A problem–solution structure", "A compare–contrast structure"], "Non-linear structures create intrigue."],
      ["Why do analytical essays put one main idea in each body paragraph?", "So the argument is clear and easy to follow", ["So the essay reaches the word limit faster", "So every paragraph can use the same quote", "So the conclusion can introduce new ideas"], "One idea per paragraph supports clarity and cohesion."],
      ["Which sequence is 'least to most important'?", "Small cost savings, better health, saving lives", ["Saving lives, better health, small cost savings", "Better health, saving lives, small cost savings", "Saving lives, small cost savings, better health"], "Building to the most important point creates a climax."]
    ] });

  add({ id: "e10l4", unit: "Language", code: "VC2E10LA05 · VC2E10LA06", icon: "🧬", title: "Syntax, sentences and style",
    learn: ["Simple, compound and complex sentences", "Active and passive voice", "Nominalisation", "How syntax shapes meaning and style"],
    html: `<h3>Sentence types</h3><table class="tbtable"><tr><th>Simple</th><td>one independent clause: <i>The bell rang.</i></td></tr><tr><th>Compound</th><td>two independent clauses joined: <i>The bell rang, and we ran.</i></td></tr><tr><th>Complex</th><td>independent + dependent clause: <i>When the bell rang, we ran.</i></td></tr></table>
      <h3>Active and passive</h3>${grid([box("<b>Active</b><br>The company dumped waste. (clear who did it)"), box("<b>Passive</b><br>Waste was dumped. (the doer can disappear)")], 180)}
      <p>The passive voice can hide responsibility. That's why it's common in official statements: 'Mistakes were made.'</p>
      <h3>Nominalisation</h3><p>Turning verbs or adjectives into nouns makes writing sound formal and abstract: <i>decide → decision, fail → failure, important → importance</i>.</p>${eg("We decided to close the pool → The decision was made to close the pool")}
      <h3>Syntax and style</h3><p>Word order shapes emphasis. <i>Never had she felt so alone</i> (inverted) is more dramatic than <i>She had never felt so alone</i>.</p>
      <div class="tip">💡 Evaluate, don't just identify: say whether a structure works and why.</div>`,
    bank: [
      ["Which sentence is complex?", "Although it rained, the match continued", ["The match continued in the rain today", "It rained, and the match continued", "It rained. The match continued anyway."], "It has a dependent clause ('Although it rained') and an independent clause."],
      ["Which sentence is in the passive voice?", "The window was broken", ["Sam broke the window", "Sam is breaking a window", "Sam will break the window"], "The subject receives the action and the doer isn't named."],
      ["Why might an official statement say 'Mistakes were made'?", "The passive voice hides who made them", ["The active voice is never used formally", "It names exactly who is responsible", "It makes the statement much more emotional"], "Passive constructions can avoid blame."],
      ["What is nominalisation?", "Turning a verb or adjective into a noun", ["Giving a character a new name", "Turning a noun into a pronoun", "Using a name to address a reader"], "e.g. 'fail' → 'failure'."],
      ["Which is the nominalised version of 'The prices rose quickly'?", "The rapid rise in prices", ["The prices quickly rose up", "Prices were rising quickly", "Quickly, the prices rose"], "'Rise' becomes a noun phrase."],
      ["What effect does nominalisation usually have?", "It makes writing sound formal and abstract", ["It makes writing sound chatty and casual", "It adds lots of exclamation marks", "It turns statements into questions"], "It's common in academic and official writing."],
      ["Which sentence uses inversion for dramatic effect?", "Never had the town seen such a storm", ["The town had never seen such a storm", "Such a storm the town had seen before", "The town saw a storm that night"], "Moving 'Never' to the front reverses normal word order."],
      ["Which sentence is compound?", "The lights flickered, and the room fell silent", ["When the lights flickered, the room fell silent", "The lights flickered in the silent room", "Flickering, the lights silenced the room"], "Two independent clauses joined by 'and'."],
      ["How does the active voice help a persuasive writer blame someone?", "It names the doer as the subject of the verb", ["It removes the doer from the sentence", "It makes every sentence much longer", "It turns verbs into abstract nouns"], "'The company dumped waste' puts the company front and centre."],
      ["A writer uses a string of short simple sentences in an action scene. What is the likely effect?", "A fast, tense pace", ["A slow, dreamy mood", "A formal, academic tone", "A calm and reflective feel"], "Short sentences speed up reading."],
      ["Which sentence front-loads the key idea for clarity?", "Sleep is vital for teenagers' learning", ["For teenagers, and for their learning, sleep matters", "When it comes to learning, for teens, sleep", "In many ways, and for many reasons, sleep matters"], "The main idea comes first, stated plainly."]
    ] });

  add({ id: "e10l5", unit: "Language", code: "VC2E10LA07", icon: "🎬", title: "Images, film and sound in representation",
    learn: ["Camera shots and angles", "Framing, colour and lighting", "Diegetic and non-diegetic sound", "Evaluating how visuals represent people and ideas"],
    html: `<h3>Shots and angles</h3><table class="tbtable"><tr><th>Close-up</th><td>emotion, detail, intimacy</td></tr><tr><th>Long shot</th><td>setting, isolation, scale</td></tr><tr><th>Low angle</th><td>subject looks powerful or threatening</td></tr><tr><th>High angle</th><td>subject looks small, weak or vulnerable</td></tr></table>
      <h3>Framing, colour and light</h3><ul><li><b>Salience</b>: what draws the eye first (size, brightness, position).</li><li><b>Colour</b>: warm tones feel safe or passionate; cool tones feel calm, cold or sad.</li><li><b>Lighting</b>: low-key (dark, high contrast) creates mystery or menace; high-key (bright, even) feels open and cheerful.</li></ul>
      <h3>Sound</h3>${grid([box("<b>Diegetic</b><br>sounds in the story world: dialogue, footsteps, a car radio"), box("<b>Non-diegetic</b><br>sounds only the audience hears: soundtrack, voice-over")], 180)}
      <h3>Representation</h3><p>Visual choices shape how a group is represented. A documentary that always films one community in high-angle shots, in grey light, may represent them as powerless.</p>
      <div class="tip">💡 Name the technique, describe what you see, then explain how it positions the viewer.</div>`,
    bank: [
      ["What does a low-angle shot usually suggest about a character?", "They are powerful or threatening", ["They are small and vulnerable", "They are far away from the camera", "They are about to leave the scene"], "Looking up at someone makes them seem dominant."],
      ["What is non-diegetic sound?", "Sound only the audience hears, like a soundtrack", ["Sound that characters hear inside the story", "Silence used at a tense moment in a film", "The dialogue spoken between two characters"], "Characters can't hear the background score."],
      ["Which shot best shows a character's isolation in a vast desert?", "An extreme long shot", ["An extreme close-up", "A low-angle close-up", "A two-shot of two characters"], "A tiny figure in a huge landscape conveys isolation."],
      ["What does 'salience' mean in a visual text?", "The element that draws the eye first", ["The total number of colours used", "The text written under an image", "The camera's distance from the subject"], "Size, brightness and placement create salience."],
      ["A thriller uses dark scenes with strong shadows. What is this lighting called?", "Low-key lighting", ["High-key lighting", "Natural lighting", "Even, flat lighting"], "Low-key lighting creates mystery and menace."],
      ["Footsteps a character hears behind her are an example of…", "Diegetic sound", ["Non-diegetic sound", "A voice-over", "A sound bridge to a new scene"], "The sound exists in the story world."],
      ["Why might an ad use warm, golden colours around a family dinner?", "To suggest comfort, warmth and togetherness", ["To make the scene seem cold and lonely", "To show the dinner is in the far future", "To make the food seem unhealthy"], "Warm tones evoke safety and connection."],
      ["What does a close-up most often reveal?", "A character's emotions", ["The whole setting of the scene", "The time period of the story", "How far away the characters are"], "Close-ups focus on faces and fine detail."],
      ["A news report always shows one suburb in grey, high-angle shots. What representation might this create?", "That the suburb is bleak and powerless", ["That the suburb is lively and confident", "That the suburb is wealthy and growing", "That the report is completely neutral"], "Visual choices shape how a group is seen."],
      ["What is a high-angle shot?", "The camera looks down on the subject", ["The camera looks up at the subject", "The camera is tilted on its side", "The camera moves along with the subject"], "Looking down can make a subject seem weak."],
      ["Why might a film suddenly cut all sound during a crisis?", "Silence heightens shock and tension", ["The sound recording simply failed", "Silence always signals a happy ending", "It shows the scene is a flashback"], "Removing sound makes viewers focus intensely."]
    ] });

  add({ id: "e10l6", unit: "Language", code: "VC2E10LA08", icon: "🔬", title: "Precise and technical vocabulary",
    learn: ["Choosing the most precise word", "Technical and subject-specific terms", "Register and audience", "Greek and Latin roots"],
    html: `<h3>Precision</h3><p>Vague words ('good', 'bad', 'thing', 'stuff', 'a lot') weaken writing. Precise words carry exact meaning.</p>${eg("The speech was good → The speech was compelling / informative / moving")}
      <h3>Technical vocabulary</h3><p>Each subject has its own terms. In English analysis: <i>connotation, juxtaposition, characterisation, motif, tone, syntax</i>. Use them accurately to sound authoritative.</p>
      <h3>Register</h3><table class="tbtable"><tr><th>Formal</th><td>essays, reports, speeches to officials: 'consequently', 'demonstrates'</td></tr><tr><th>Informal</th><td>texts to friends, casual blogs: 'so', 'shows', contractions</td></tr></table>
      <h3>Roots</h3><table class="tbtable"><tr><th>bene</th><td>good</td><td>benefit, benevolent</td></tr><tr><th>mal</th><td>bad</td><td>malicious, malfunction</td></tr><tr><th>chron</th><td>time</td><td>chronological, chronic</td></tr><tr><th>graph</th><td>write</td><td>biography, graphic</td></tr><tr><th>dict</th><td>say</td><td>contradict, predict</td></tr></table>
      <div class="tip">💡 Replace 'shows' with a more precise verb: suggests, reveals, emphasises, exposes, critiques, celebrates.</div>`,
    bank: [
      ["Which is the most precise replacement for 'good' in 'a good argument'?", "Persuasive", ["Nice", "Okay", "Fine"], "'Persuasive' says exactly how the argument is good."],
      ["What does the root 'mal' mean, as in 'malicious'?", "Bad", ["Good", "Time", "Write"], "'Mal' means bad or ill."],
      ["What does 'juxtaposition' mean?", "Placing two contrasting things side by side", ["Repeating a sound at the start of words", "Exaggerating something for effect", "Giving human traits to objects"], "Juxtaposition highlights contrast."],
      ["Which verb most precisely suggests a text criticises something sharply?", "Condemns", ["Mentions", "Shows", "Has"], "'Condemns' conveys strong disapproval."],
      ["Which sentence suits a formal register?", "The data demonstrates a significant increase", ["The numbers show it went up heaps", "Basically, it's gone up a lot, right?", "So yeah, the data's way higher now"], "Formal register avoids slang and contractions."],
      ["What does 'chronological' mean?", "Arranged in time order", ["Arranged from best to worst", "Arranged in alphabetical order", "Arranged by size, largest first"], "'Chron' means time."],
      ["What is a 'motif' in literature?", "A recurring image, symbol or idea", ["The main character of a story", "The place where a story is set", "The last line of a poem"], "Motifs repeat to build meaning."],
      ["Which word means 'well-meaning and kind'?", "Benevolent", ["Malevolent", "Belligerent", "Indifferent"], "'Bene' means good."],
      ["Why use technical vocabulary in an essay?", "It makes analysis exact and authoritative", ["It makes the essay longer for marks", "It confuses the marker on purpose", "It replaces the need for evidence"], "Accurate terms show understanding."],
      ["Which word is most precise for a character who changes their mind often?", "Fickle", ["Weird", "Different", "Bad"], "'Fickle' names exactly that trait."],
      ["What does 'contradict' literally mean, from its roots?", "Speak against", ["Write again", "Look forward", "Carry across"], "'Contra' = against, 'dict' = say."]
    ] });

  add({ id: "e10l7", unit: "Language", code: "VC2E10LA09", icon: "❗", title: "Punctuation for meaning and effect",
    learn: ["Semicolons and colons", "Dashes and parentheses", "Ellipses", "Punctuation choices for style and emphasis"],
    html: `<h3>The big five</h3><table class="tbtable"><tr><th>Semicolon ;</th><td>joins two closely related complete sentences: <i>The storm passed; the damage remained.</i></td></tr><tr><th>Colon :</th><td>introduces a list, explanation or reveal: <i>She had one goal: survival.</i></td></tr><tr><th>Dash —</th><td>adds emphasis or an abrupt interruption: <i>He opened the door — and froze.</i></td></tr><tr><th>Parentheses ( )</th><td>add a quieter aside: <i>The test (worth 40%) is on Friday.</i></td></tr><tr><th>Ellipsis …</th><td>shows a trailing off, hesitation or omitted words</td></tr></table>
      <h3>Choosing for effect</h3><p>Dashes shout; parentheses whisper. A colon creates a pause before a reveal. A semicolon shows balance between two ideas.</p>
      <h3>Quoting</h3><p>Use an ellipsis [ … ] for words removed from a quote and square brackets for words you add: <i>'[The narrator] … never looked back.'</i></p>
      <div class="tip">💡 Don't use a semicolon before a part that couldn't stand alone as a sentence.</div>`,
    bank: [
      ["Which sentence uses a semicolon correctly?", "The bus was late; we missed the start", ["The bus was late; and so we were late", "The bus; was late and we missed it", "Because the bus was late; we missed it"], "Both sides are complete, related sentences."],
      ["What does a colon do in 'She had one goal: survival'?", "It introduces a reveal or explanation", ["It joins two equally weighted lists", "It shows that words have been left out", "It marks the end of a question"], "The colon builds a pause before the key word."],
      ["Which punctuation creates the most dramatic interruption?", "A dash", ["Parentheses", "A comma", "A full stop inside brackets"], "Dashes draw attention; parentheses play things down."],
      ["Why use parentheses in 'The test (worth 40%) is on Friday'?", "To add extra information as a quiet aside", ["To show the information is the main point", "To show that words were removed", "To mark a direct quotation"], "Parentheses de-emphasise extra details."],
      ["What does an ellipsis in dialogue usually show?", "Hesitation or trailing off", ["A loud, angry shout", "A list of three items", "The start of a new paragraph"], "e.g. 'I just… I don't know.'"],
      ["When quoting, what do square brackets show?", "Words you've added or changed for clarity", ["Words the author wrote in bold type", "Words you've removed from the quote", "Words that are spelled incorrectly"], "e.g. '[She] refused to leave.'"],
      ["Which sentence uses a colon correctly?", "Pack three things: water, a hat and a map", ["Pack: water, a hat and a map for the trip", "Pack three: things water, a hat and a map", "Pack three things water: a hat and a map"], "The colon follows a complete clause and introduces the list."],
      ["What effect does 'He opened the door — and froze' create?", "A sudden pause that builds shock", ["A calm, flowing rhythm", "A formal, academic tone", "A list of separate actions"], "The dash forces a dramatic beat."],
      ["Why might a writer choose a semicolon over a full stop?", "To show two ideas are closely linked", ["To make the sentence a question", "To show the second idea is less true", "To introduce a long list of examples"], "Semicolons balance related ideas."],
      ["Which is an incorrect use of a semicolon?", "Because it was cold; we stayed in", ["It was cold; we stayed in", "It was cold; therefore, we stayed in", "It was late; the shops had closed"], "'Because it was cold' can't stand alone."],
      ["In a quote, what does '…' in the middle show?", "Some of the original words have been left out", ["The speaker was shouting the words loudly", "The quote was made up by the essay writer", "The writer strongly disagrees with the quote"], "An ellipsis marks an omission."]
    ] });
  /* ===================== LITERATURE ===================== */
  add({ id: "e10t1", unit: "Literature", code: "VC2E10LE01", icon: "🗺️", title: "Representing people, groups and places in context",
    learn: ["Context of production and reception", "How texts represent groups and places", "Stereotypes and counter-narratives", "First Nations and diverse voices in literature"],
    html: `<h3>Two contexts</h3>${grid([box("<b>Context of production</b><br>when, where and why the text was written; the author's world and values"), box("<b>Context of reception</b><br>when, where and by whom it is read; today's readers may see it very differently")], 200)}
      <h3>Representation</h3><p>A <b>representation</b> is a constructed version of people, groups or places, never the whole truth. Writers select details, give some characters voice and silence others.</p>
      <h3>Stereotypes and counter-narratives</h3><p>A <b>stereotype</b> reduces a group to a simple, fixed image. A <b>counter-narrative</b> tells the story from a perspective that challenges the dominant version, such as First Nations authors writing about colonisation from their own peoples' point of view.</p>
      <h3>Questions to ask</h3><ul><li>Who is represented, and how?</li><li>Whose perspective is centred? Who is missing?</li><li>How might the author's context have shaped this?</li><li>How do readers today respond differently?</li></ul>
      <div class="tip">💡 "Written in the 1950s, the novel represents the outback as empty land, a view later First Nations writers have powerfully challenged."</div>`,
    bank: [
      ["What is the 'context of production'?", "When, where and why a text was written", ["The shop and city where a reader bought the book", "The number of copies the book has sold so far", "The order in which the chapters were written"], "It includes the author's world and values."],
      ["What is the 'context of reception'?", "The situation in which a text is read and interpreted", ["The author's childhood and their early life", "The location of the book's publishing company", "The genre and the format that the text belongs to"], "Different readers in different times read texts differently."],
      ["What is a counter-narrative?", "A story that challenges the dominant version of events", ["A story that is told entirely backwards in time", "A story that is written by two authors at once", "A story that has no characters or no setting"], "Counter-narratives give voice to perspectives that were silenced."],
      ["Why are representations never the 'whole truth'?", "Writers select and shape which details to include", ["Writers are never allowed to use real places", "Readers always forget parts of what they read", "Every text must include a made-up character"], "Representation involves choices."],
      ["A novel shows every character from one country as lazy. What is this?", "A stereotype", ["A counter-narrative", "A motif", "An allusion"], "It reduces a group to one fixed trait."],
      ["Why might a modern reader react differently to a 1930s novel than its first readers did?", "Social values and attitudes have changed since then", ["The words in the book have changed over time", "Modern readers can't understand older English", "The book's plot is different in new editions"], "Context of reception shapes interpretation."],
      ["What question helps uncover whose perspective is missing from a text?", "Whose voices are silenced or left out?", ["How many chapters does the book have?", "What colour is the book's cover?", "How long did it take to write?"], "Absences can be as revealing as what's included."],
      ["A First Nations author retells first contact from her people's perspective. What is she offering?", "A counter-narrative to colonial accounts", ["A stereotype of colonial settlers", "A purely chronological timeline", "A technical report on history"], "It challenges the dominant colonial story."],
      ["How might an author's context shape a text?", "Their era's values can shape characters and themes", ["It decides the font the book is printed in", "It controls how readers feel decades later", "It has no effect on what they write about"], "Writers are shaped by their world."],
      ["What does it mean to 'centre' a perspective in a text?", "To make that viewpoint the main focus", ["To place the title in the middle of a page", "To balance every viewpoint exactly equally", "To remove all perspectives from a text"], "The centred perspective is the one readers see through."],
      ["Which sentence best analyses representation?", "The hostile city mirrors the narrator's isolation", ["The story is set in a big city with lots of tall buildings", "I like the city in the story because it is so busy", "The city in the story has a lot of people living there"], "It links a representation to meaning."]
    ] });

  add({ id: "e10t2", unit: "Literature", code: "VC2E10LE02", icon: "🔎", title: "Interpreting literature and considering other views",
    learn: ["Forming your own interpretation", "Using evidence to justify a reading", "Critical lenses: feminist, historical, postcolonial", "Weighing other interpretations"],
    html: `<h3>Your reading, justified</h3><p>An <b>interpretation</b> is an argued view of what a text means. It must be supported by evidence and explained clearly. Two readers can disagree and both be valid if both are well supported.</p>
      ${flow(["Claim", "Evidence (quote/detail)", "Analysis of technique", "Link to meaning"])}
      <h3>Critical lenses</h3><table class="tbtable"><tr><th>Feminist</th><td>How are women and gender roles represented? Who has power?</td></tr><tr><th>Historical</th><td>How does the text reflect its time?</td></tr><tr><th>Postcolonial</th><td>How are colonisers and colonised peoples represented?</td></tr><tr><th>Class (Marxist)</th><td>How do money and social class shape characters' lives?</td></tr></table>
      <h3>Considering other views</h3><p>Strong responses acknowledge alternatives: 'While some readers see the ending as hopeful, the final image of the locked gate suggests…'</p>
      <div class="tip">💡 Use tentative language for interpretations: 'suggests', 'could be read as', 'perhaps'.</div>`,
    bank: [
      ["What makes an interpretation valid?", "It is supported by evidence from the text", ["It matches the teacher's view exactly", "It is the first idea that comes to mind", "It uses the most difficult words possible"], "Evidence and reasoning make an interpretation convincing."],
      ["What does a feminist lens focus on?", "How gender roles and power are represented", ["How the setting reflects the weather", "How many characters are in the story", "How the author earns money from books"], "It examines representations of women and gender."],
      ["Which sentence acknowledges another interpretation?", "While some read the ending as hopeful, the locked gate suggests despair", ["The ending is hopeful, and that is the only way anyone can read it", "The ending of the book comes on the very last page of the story", "I think the ending is good because it is happy for everybody"], "It weighs an alternative before arguing."],
      ["Why use tentative language like 'suggests' in an interpretation?", "Interpretations are arguments, not facts", ["It makes the essay sound unsure and weak", "Teachers ban strong verbs in essays", "It hides the writer's real opinion"], "It shows awareness that other readings exist."],
      ["What does a postcolonial lens examine?", "How colonisers and colonised peoples are represented", ["How a story uses colour imagery throughout", "How the characters speak to each other in dialogue", "How the chapters are numbered and given titles"], "It looks at power and colonisation."],
      ["What is the correct order for a well-supported point?", "Claim, evidence, analysis, link to meaning", ["Evidence, conclusion, claim, title", "Analysis, claim, title, evidence", "Link, title, evidence, claim"], "This sequence builds a convincing argument."],
      ["A class lens would most likely ask…", "How money and social status shape characters' choices", ["How the poet uses rhyme and rhythm in each stanza", "Which character in the story is the funniest", "Where the author was born and went to school"], "It focuses on economic and social power."],
      ["Two students interpret the same poem differently. Can both be right?", "Yes, if both are well supported by evidence", ["No, a poem has only one correct meaning", "Only if they use the same quotes exactly", "Only if the poet agrees with both of them"], "Literature often supports multiple readings."],
      ["What is the weakest evidence for an interpretation?", "A summary of the plot with no analysis", ["A short, relevant quote with analysis", "A specific detail linked to a technique", "An image or symbol explained in context"], "Plot summary doesn't show how meaning is made."],
      ["What does a historical lens consider?", "How a text reflects the period it was written in", ["How the book might one day be made into a film", "How long each chapter of the book is", "How much the book costs to buy in a shop today"], "Context shapes meaning."],
      ["Which is an interpretation rather than a fact?", "The storm symbolises the family's inner conflict", ["The story is set in a small coastal town", "The novel is divided into twenty-two chapters", "The main character's name is Tess Morgan"], "Symbolic meaning is argued, not simply stated."]
    ] });

  add({ id: "e10t3", unit: "Literature", code: "VC2E10LE03", icon: "⚖️", title: "Social, moral and ethical positions in texts",
    learn: ["Moral dilemmas in literature", "The author's stance and the reader's position", "How texts invite judgement", "Discussing ethical issues in a response"],
    html: `<h3>Texts take positions</h3><p>Literature explores questions like justice, loyalty, freedom and responsibility. Writers rarely state a moral outright; they invite readers to judge through how characters are shown and what happens to them.</p>
      <h3>Moral dilemmas</h3><p>A <b>dilemma</b> is a choice between two difficult options: telling the truth and hurting a friend, or lying to protect them. How a character chooses reveals their values.</p>
      <h3>How readers are positioned</h3><ul><li><b>Sympathy</b>: we see a character's thoughts and struggles.</li><li><b>Consequences</b>: what happens after a choice signals approval or criticism.</li><li><b>Contrast</b>: a foil character highlights another's values.</li><li><b>Narrative voice</b>: whose view we see events through.</li></ul>
      <h3>Writing about ethics</h3><p>Discuss the issue, explain how the text presents it, and evaluate whether the text endorses or challenges a view.</p>
      <div class="tip">💡 "By punishing the greedy landlord and rewarding the tenant's kindness, the narrative endorses compassion over profit."</div>`,
    bank: [
      ["What is a moral dilemma?", "A choice between two difficult options", ["A problem with one obvious answer", "A plot twist at the very end", "A conflict between two settings"], "Dilemmas test characters' values."],
      ["How do writers usually show their moral position?", "Through how characters are shown and what happens to them", ["By writing the moral clearly in the book's title", "By listing all the rules at the end of the book", "By telling readers exactly what to think in a preface"], "Positions are usually implied."],
      ["What is a 'foil' character?", "A character whose contrast highlights another's traits", ["A character who appears only once in the story", "A character who narrates the whole story", "A character who has no flaws or weaknesses at all"], "Foils sharpen contrasts in values."],
      ["A selfish character ends up alone and regretful. What does this suggest about the text's position?", "It criticises selfishness", ["It celebrates selfishness", "It has no view on selfishness", "It shows selfishness is rewarded"], "Consequences signal judgement."],
      ["What does 'endorse' mean in literary analysis?", "To support or approve of a view", ["To reject or criticise a view", "To summarise the plot briefly", "To describe the setting in detail"], "A text can endorse or challenge values."],
      ["Why do readers often sympathise with a first-person narrator?", "They have access to the narrator's thoughts and feelings", ["The first-person narrator is always the hero", "First-person stories are always based on true events", "The narrator always tells readers the complete truth"], "Inner access builds empathy."],
      ["Which sentence evaluates a text's ethical position?", "The novel challenges the idea that loyalty is always good", ["The novel has a main character who is called Jun", "The novel is about two brothers who live in Perth", "The novel's cover is dark blue with silver lettering"], "It identifies what the text questions."],
      ["A story shows a character stealing medicine for a sick sibling. What ethical issue is explored?", "Whether breaking the law can be justified", ["Whether medicine should be cheaper", "Whether siblings get along well", "Whether pharmacies open late"], "It's a classic dilemma about rules and need."],
      ["How can a text challenge a social norm?", "By showing the norm causing harm or injustice", ["By ignoring the norm completely", "By repeating the norm without comment", "By setting the story in the future"], "Showing consequences invites questioning."],
      ["What should you avoid when writing about a text's morals?", "Stating your opinion with no textual evidence", ["Linking your ideas to specific, relevant quotes", "Explaining the author's techniques and effects", "Considering other possible readings of the text"], "Claims need support."],
      ["Which character choice best reveals values?", "A difficult decision under pressure", ["Their favourite food", "The colour of their clothes", "Where they went to school"], "Choices under pressure reveal priorities."]
    ] });

  add({ id: "e10t4", unit: "Literature", code: "VC2E10LE04", icon: "🧵", title: "Structure, devices and intertextuality",
    learn: ["Non-linear and frame narratives", "Literary devices that shape interpretation", "Intertextuality: allusion, parody, pastiche", "Analysing how structure creates meaning"],
    html: `<h3>Structure</h3><table class="tbtable"><tr><th>Linear</th><td>events in time order</td></tr><tr><th>Non-linear</th><td>flashbacks, flash-forwards or fragments</td></tr><tr><th>Frame narrative</th><td>a story told inside another story</td></tr><tr><th>Cyclical</th><td>ends where it began, suggesting nothing has changed (or everything has)</td></tr></table>
      <h3>Devices</h3><p>Foreshadowing, irony (dramatic, situational, verbal), symbolism, motif, juxtaposition and pathetic fallacy all shape how we read.</p>
      <h3>Intertextuality</h3><p>Texts talk to other texts.</p>${grid([box("<b>Allusion</b><br>a brief reference to another text, myth or event"), box("<b>Parody</b><br>imitates a text to mock it"), box("<b>Pastiche</b><br>imitates a style as a tribute")], 160)}
      <p>Calling a long, hard journey an 'odyssey' alludes to Homer's ancient epic and lends it a sense of epic struggle.</p>
      <div class="tip">💡 Always ask why: "The cyclical structure, ending at the same bus stop, suggests the narrator is trapped."</div>`,
    bank: [
      ["What is a frame narrative?", "A story told within another story", ["A story told only through pictures", "A story with no clear ending", "A story set inside a picture frame"], "The outer story frames the inner one."],
      ["What might a cyclical structure suggest?", "That a character is trapped or nothing has changed", ["That the story doesn't have any clear setting", "That the author simply ran out of new ideas", "That the whole story is told in the future"], "Returning to the start can signal entrapment or renewal."],
      ["What is intertextuality?", "When a text refers to or draws on another text", ["When a text has more than one author", "When a text is translated into another language", "When a text has pictures in it"], "Texts build meaning through connections."],
      ["What is the difference between parody and pastiche?", "Parody mocks; pastiche pays tribute", ["Parody is always a poem; pastiche is a novel", "Parody is true; pastiche is fictional", "They mean exactly the same thing"], "Both imitate, with different purposes."],
      ["Calling a difficult trip an 'odyssey' is an example of…", "Allusion", ["Onomatopoeia", "Alliteration", "Hyperbole"], "It refers to Homer's epic."],
      ["What is dramatic irony?", "The audience knows something a character doesn't", ["A character says the opposite of what they mean", "An event is the opposite of what's expected", "A joke told by the narrator to readers"], "It creates tension and suspense."],
      ["Why might an author use a flashback?", "To reveal past events that explain the present", ["To make the story much shorter and quicker to read", "To avoid having to describe the setting at all", "To show readers that the story has no real plot"], "Flashbacks add backstory and depth."],
      ["What is foreshadowing?", "Hints about what will happen later", ["A description of shadows and light", "A summary of events at the end", "A character's memory of the past"], "It builds anticipation."],
      ["A storm breaks just as two characters argue. What device is this?", "Pathetic fallacy", ["Dramatic irony", "Allusion", "Parody"], "Weather reflects human emotion."],
      ["Situational irony is when…", "The outcome is the opposite of what's expected", ["A character tells a deliberate lie to another", "Two different characters share the same name", "The weather matches a character's mood exactly"], "e.g. a fire station burns down."],
      ["Which analysis best explains a structural choice?", "Opening with the funeral casts a shadow over every happy scene", ["The story has a clear beginning, a middle and an end", "The book is divided into three parts of similar length", "The chapters are quite short and easy to read quickly"], "It explains the effect of structure on meaning."]
    ] });

  add({ id: "e10t5", unit: "Literature", code: "VC2E10LE05", icon: "🎙️", title: "Voice in literature",
    learn: ["Narrative voice and point of view", "Unreliable narrators", "Persona and voice in poetry", "How voice evokes emotion"],
    html: `<h3>Point of view</h3><table class="tbtable"><tr><th>First person</th><td>I, me: intimate but limited and possibly biased</td></tr><tr><th>Second person</th><td>you: draws the reader directly into the experience</td></tr><tr><th>Third limited</th><td>he/she/they, inside one character's mind</td></tr><tr><th>Third omniscient</th><td>an all-knowing narrator who sees every mind</td></tr></table>
      <h3>Voice</h3><p><b>Voice</b> is the personality you hear in the writing, created by word choice, rhythm, humour, formality and what the narrator notices.</p>
      <h3>Unreliable narrators</h3><p>An <b>unreliable narrator</b> can't be fully trusted, perhaps because they're young, lying, biased or confused. Readers piece together the truth from gaps and contradictions.</p>
      <h3>Persona</h3><p>In poetry, the speaker is a <b>persona</b>, not necessarily the poet. A poet might write as a soldier, a tree or a mother.</p>
      <div class="tip">💡 Analyse how voice creates emotion: "The narrator's flat, matter-of-fact voice makes the tragedy more chilling."</div>`,
    bank: [
      ["What is an unreliable narrator?", "A narrator whose account can't be fully trusted", ["A narrator who appears only at the end", "A narrator who knows every character's thoughts", "A narrator who speaks directly to readers"], "Readers must read between the lines."],
      ["What does a third-person omniscient narrator know?", "The thoughts and feelings of all characters", ["Only the thoughts of the main character", "Only what can be seen from the outside", "Nothing at all beyond the present moment"], "Omniscient means all-knowing."],
      ["Why might a writer use second person ('you')?", "To pull the reader directly into the experience", ["To make the story sound cold and much more distant", "To show readers that the narrator is lying", "To describe the setting in much more detail"], "'You' makes readers feel involved."],
      ["In poetry, what is a persona?", "A speaker who is not necessarily the poet", ["The poet's real name and birthplace", "The title of the poem", "A rhyme at the end of each line"], "Poets often write as someone else."],
      ["What creates a narrator's 'voice'?", "Word choice, rhythm, humour and what they notice", ["The length of the book's chapters and its parts", "The number of characters who appear in the story", "The publisher's choice of font and page layout"], "Voice is personality on the page."],
      ["A child narrator describes adults' arguments without understanding them. What effect can this have?", "Readers grasp more than the narrator, which adds poignancy", ["Readers learn nothing at all about the adults' lives", "It makes the whole story seem cheerful and light", "It removes all of the emotion from the scene"], "The gap between narrator and reader creates meaning."],
      ["What is a limitation of first-person narration?", "Readers see only what that one narrator knows", ["Readers can see every character's thoughts", "It can't include any dialogue", "It must be written in the past tense"], "It's intimate but limited."],
      ["How might a flat, emotionless voice affect a tragic scene?", "It can make the tragedy feel more chilling", ["It makes the scene seem funny", "It shows nothing bad happened", "It always means the narrator is lying"], "Understatement can intensify emotion."],
      ["Which clue suggests a narrator is unreliable?", "Their story contradicts what other characters say", ["They describe the weather in a lot of detail", "They use the past tense all the way through", "They have a long and unusual full name"], "Contradictions undermine trust."],
      ["What does 'third-person limited' mean?", "The narrator stays close to one character's mind", ["The narrator knows everything about everyone", "The narrator is a character speaking as 'I'", "The narrator addresses the reader as 'you'"], "It stays close to one mind."],
      ["Why might an author switch narrators between chapters?", "To show events from multiple perspectives", ["To make the book more confusing to read", "To avoid writing any dialogue", "Because one narrator isn't allowed"], "Multiple voices build a fuller picture."]
    ] });

  add({ id: "e10t6", unit: "Literature", code: "VC2E10LE06", icon: "✍️", title: "Crafting texts with a sustained voice",
    learn: ["Planning a creative piece", "Sustaining voice and tone", "Choosing structure and devices", "Writer's statements explaining choices"],
    html: `<h3>Plan first</h3>${flow(["Purpose & audience", "Voice & point of view", "Structure", "Key image or motif", "Draft → revise"])}
      <h3>Sustaining voice</h3><p>Keep the narrator's vocabulary, attitude and rhythm consistent. A sarcastic teen narrator shouldn't suddenly sound like a textbook.</p>
      <h3>Show, don't tell</h3>${eg("Tell: She was nervous. &nbsp;→&nbsp; Show: She twisted the ring on her finger until her knuckle went white.")}
      <h3>Deliberate choices</h3><ul><li>Open in the middle of action (<i>in medias res</i>) to hook readers.</li><li>Use a recurring motif to tie the piece together.</li><li>End with an image, not an explanation.</li></ul>
      <h3>Writer's statement</h3><p>Explain your choices: 'I used present tense to create immediacy and a recurring image of a locked door to symbolise the character's isolation.'</p>
      <div class="tip">💡 Read your draft aloud. Anything that doesn't sound like your narrator, cut or change.</div>`,
    bank: [
      ["What does 'sustained voice' mean?", "The narrator's style stays consistent throughout", ["The story is told by many different narrators", "The story is very long and has many chapters", "The narrator speaks loudly in every scene"], "Consistency makes a voice convincing."],
      ["Which line shows rather than tells fear?", "His breath came short as the footsteps stopped outside", ["He was very scared of what might be outside", "He felt fear because he was very afraid", "He was frightened and nervous and really scared"], "Physical detail lets readers infer emotion."],
      ["What is 'in medias res'?", "Starting a story in the middle of the action", ["Ending a story with a clear moral lesson", "Telling a story in completely reverse order", "Introducing every character before any action"], "It hooks readers immediately."],
      ["Why use a recurring motif in a creative piece?", "To tie the piece together and build meaning", ["To make the piece longer for the word count", "To confuse the reader on purpose", "To replace the need for any real plot"], "Repetition creates cohesion and symbolism."],
      ["What should a writer's statement explain?", "Why you made key choices and their intended effects", ["A summary of every single event in the story", "How long the piece took you to write overall", "Which parts of the piece you found boring"], "It shows deliberate craft."],
      ["Which ending is likely to be most powerful?", "A final image that echoes the opening", ["A sentence explaining the story's moral", "The character waking up from a dream", "A list of what happened to everyone"], "Images resonate more than explanations."],
      ["Why might you write in present tense?", "To create a sense of immediacy", ["To make events seem long ago", "Because past tense is incorrect", "To avoid using any dialogue"], "Present tense feels like it's happening now."],
      ["A sarcastic teenage narrator suddenly says 'This occurrence was most perplexing.' What's the problem?", "The voice is inconsistent", ["The sentence is too short", "It uses the wrong tense", "It has a spelling error"], "The formal phrasing breaks the established voice."],
      ["What is the best first step when planning a creative piece?", "Decide on purpose, audience and voice", ["Write the title in large letters", "Count how many words you'll need", "Pick a font for your final copy"], "These choices shape everything else."],
      ["How can a writer build tension?", "Delay information and use short sentences at key moments", ["Explain everything clearly in the opening lines", "Use only long, flowing sentences all the way through", "Describe the weather in every single paragraph"], "Withholding and pacing create suspense."],
      ["Which is the strongest opening line?", "The day the river turned red, nobody went to school", ["This is a story about a river and a little town", "Once upon a time there was a very small town", "Hello, my name is Ava and I'm fifteen years old"], "It raises questions that hook readers."]
    ] });
  /* ===================== LITERACY ===================== */
  add({ id: "e10y1", unit: "Literacy", code: "VC2E10LY01 · VC2E10LY07", icon: "💬", title: "Comprehending and discussing complex ideas",
    learn: ["Inferring meaning from clues", "Summarising abstract ideas", "Comprehension strategies for difficult texts", "Discussing texts respectfully and critically"],
    html: `<h3>Reading difficult texts</h3>${flow(["Preview headings", "Read for the gist", "Reread tricky parts", "Question the text", "Summarise"])}
      <h3>Inference</h3><p>An <b>inference</b> is a conclusion drawn from clues the writer gives, not something stated outright.</p>${eg("'She left the untouched plate and her phone on the table' → she left in a hurry, or was upset")}
      <h3>Abstract ideas</h3><p>Abstract ideas (justice, identity, belonging) can't be touched. Pin them down by linking them to concrete examples from the text.</p>
      <h3>Discussion skills</h3><ul><li>Build on others: 'Adding to Mia's point…'</li><li>Disagree respectfully: 'I see it differently, because…'</li><li>Support with evidence: 'On page 42, the narrator says…'</li><li>Ask probing questions: 'What makes you think that?'</li></ul>
      <div class="tip">💡 A good summary keeps the main idea and drops the examples. Aim for about one sentence per paragraph of the original.</div>`,
    bank: [
      ["What is an inference?", "A conclusion drawn from clues in the text", ["A fact stated directly by the writer", "A quote copied word for word", "A summary of the whole text"], "Inferences read between the lines."],
      ["A character won't make eye contact and keeps checking the door. What can you infer?", "They are anxious or hiding something", ["They are relaxed and very happy", "They are bored with the conversation", "They have forgotten where they are"], "Behaviour clues suggest emotion."],
      ["Which is a respectful way to disagree in a discussion?", "I see it differently, because the ending suggests…", ["That's wrong, and honestly it makes no sense at all", "Whatever, you never understand any of the books", "No. Next point, please, from someone else instead"], "Respectful disagreement gives reasons."],
      ["What is the best strategy when a paragraph is confusing?", "Reread it slowly and break it into parts", ["Skip it and never return to it", "Read the next chapter instead", "Guess its meaning from the title only"], "Rereading in chunks builds understanding."],
      ["What should a good summary leave out?", "Minor details and examples", ["The main idea of the text", "The writer's key argument", "The overall purpose of the text"], "Summaries keep the essentials."],
      ["How can you make an abstract idea like 'belonging' clearer in an essay?", "Link it to specific moments in the text", ["Repeat the word many times", "Use a longer word that means the same", "Avoid mentioning it at all"], "Concrete examples ground abstract ideas."],
      ["Which question best deepens a class discussion?", "What makes you think the narrator is lying?", ["Did everyone finish the book on time?", "What page are we on right now?", "Who is the author of this book?"], "Probing questions push thinking further."],
      ["Which sentence builds on another person's idea?", "Adding to Sam's point, the setting reflects her isolation", ["I didn't really listen to what Sam just said about it", "Sam is wrong, so I'll start the whole point over again", "My point is totally separate from what Sam said before"], "Building on ideas develops discussion."],
      ["What does 'reading for the gist' mean?", "Getting the overall main idea first", ["Memorising every single word", "Finding all the spelling errors", "Counting the number of paragraphs"], "Gist first, detail later."],
      ["A news article says the minister 'finally' admitted the error. What can you infer about the writer's view?", "They think the admission came too late", ["They think the minister was very quick", "They have no opinion on the matter", "They support the minister fully"], "'Finally' implies a delay."],
      ["Why question a text as you read?", "It keeps you actively thinking about meaning and bias", ["It slows you down without any real benefit", "It means you must disagree with the writer", "It replaces the need to finish reading the text"], "Active readers engage critically."]
    ] });

  add({ id: "e10y2", unit: "Literacy", code: "VC2E10LY04 · VC2E10LY05", icon: "📰", title: "Representations, values and attitudes in texts",
    learn: ["How media texts represent people and events", "Bias, omission and framing", "Explicit and implicit values", "Analysing persuasive and news texts"],
    html: `<h3>Every text is constructed</h3><p>News stories, ads and opinion pieces all <b>represent</b> people and events from a particular angle.</p>
      <h3>Tools of representation</h3><table class="tbtable"><tr><th>Selection</th><td>which facts and voices are included</td></tr><tr><th>Omission</th><td>what's left out</td></tr><tr><th>Framing</th><td>the angle: 'tax relief' vs 'tax cuts for the rich'</td></tr><tr><th>Headlines and images</th><td>what readers see first sets the tone</td></tr></table>
      <h3>Values and attitudes</h3>${grid([box("<b>Explicit</b><br>openly stated: 'We believe every child deserves…'"), box("<b>Implicit</b><br>suggested by word choice, images, emphasis and assumptions")], 200)}
      <h3>Bias</h3><p><b>Bias</b> is a one-sided slant. Look for loaded language, missing perspectives and selective statistics.</p>
      <div class="tip">💡 Ask: whose interests does this text serve?</div>`,
    bank: [
      ["What is 'framing' in a news story?", "Presenting an issue from a particular angle", ["Putting a news photo inside a coloured border", "Writing the whole story in narrow columns", "Printing the date clearly at the top"], "Framing shapes how readers understand an issue."],
      ["Calling a policy 'tax relief' rather than 'tax cuts' frames it as…", "A good thing that eases a burden", ["A neutral technical change", "A dangerous and harmful policy", "A policy no one understands"], "'Relief' implies taxes are a burden."],
      ["What is an implicit value?", "A value suggested rather than openly stated", ["A value written in the headline", "A value the writer rejects strongly", "A value that has no meaning"], "Implicit values hide in choices and assumptions."],
      ["What does 'omission' mean in media analysis?", "Leaving out certain facts or voices", ["Adding extra photos to a story", "Repeating the headline at the end", "Using quotes from many experts"], "What's missing shapes meaning too."],
      ["A car ad shows the car alone on an empty mountain road. What value does it suggest?", "Freedom and adventure", ["Safety in heavy city traffic", "Saving money on fuel", "Family dinners at home"], "Images carry implied values."],
      ["Which question best reveals bias?", "Which perspectives are missing from this story?", ["How many words are in this whole article?", "What day was this article first published?", "Is the headline written in capital letters?"], "Missing perspectives signal bias."],
      ["What is an explicit attitude?", "One that is clearly and openly stated", ["One hidden in the choice of images", "One that the writer doesn't hold", "One suggested by the font used"], "Explicit means stated outright."],
      ["A story about a strike quotes only the company boss. What might readers conclude?", "The report is likely biased towards the company", ["The workers all agreed with the boss", "The report is fully balanced and neutral", "The strike never actually happened at all"], "One-sided sourcing suggests bias."],
      ["Why are headlines powerful?", "They set the tone before readers see the details", ["They contain every single fact in the story", "They are always neutral and completely factual", "They are written by the readers of the paper"], "First impressions shape interpretation."],
      ["What does 'selective statistics' mean?", "Choosing only the numbers that support one side", ["Using lots of different numbers in one graph", "Rounding all numbers to the nearest ten", "Writing every number out in words instead"], "Statistics can mislead by omission."],
      ["Which question asks whose interests a text serves?", "Who benefits if readers believe this?", ["What colour is the main image?", "How long is the opening paragraph?", "Where was the photo taken?"], "Following the benefit reveals purpose."]
    ] });

  add({ id: "e10y3", unit: "Literacy", code: "VC2E10LY06", icon: "🏗️", title: "Analytical and comparative essays",
    learn: ["Writing a sharp thesis", "TEEL body paragraphs", "Embedding quotes", "Structuring a comparative essay"],
    html: `<h3>The thesis</h3><p>A <b>thesis</b> is your argument in one or two sentences. It should be arguable, specific and answer the question.</p>${eg("Weak: The novel is about family. &nbsp;→&nbsp; Strong: The novel suggests family loyalty can become a trap when it demands silence about wrongdoing.")}
      <h3>TEEL paragraphs</h3><table class="tbtable"><tr><th>T</th><td>Topic sentence: the paragraph's point</td></tr><tr><th>E</th><td>Explanation of the idea</td></tr><tr><th>E</th><td>Evidence: embedded quote or detail, then analysis of technique</td></tr><tr><th>L</th><td>Link back to the thesis or question</td></tr></table>
      <h3>Embedding quotes</h3>${eg("The narrator calls the town 'a cage with no bars', suggesting her entrapment is psychological.")}
      <h3>Comparative essays</h3>${grid([box("<b>Block</b><br>all of text A, then all of text B: simple but less comparative"), box("<b>Point by point</b><br>each paragraph compares both texts on one idea: stronger")], 200)}<p>Comparison connectives: <i>similarly, likewise, whereas, in contrast, conversely</i>.</p>
      <div class="tip">💡 Every paragraph should argue, not retell. If a sentence just summarises plot, cut it or analyse it.</div>`,
    bank: [
      ["Which is the strongest thesis?", "The play suggests ambition corrupts when it ignores loyalty", ["The play is about a man and his great ambition to be king", "In this essay I will talk about the whole play and its themes", "The play was written a long, long time ago in England"], "It's specific and arguable."],
      ["What does the 'L' in TEEL stand for?", "Link back to the thesis or question", ["List all the techniques used", "Length of the paragraph", "Last quote from the text"], "Linking keeps the argument focused."],
      ["Which sentence embeds a quote smoothly?", "The narrator calls the town 'a cage with no bars', revealing her entrapment", ["Quote: 'a cage with no bars'. This shows lots of things about her.", "'A cage with no bars.' That is a quote from the book about the town.", "The book says a quote about a cage, which is a good quote to use."], "The quote sits inside the writer's own sentence."],
      ["Why is a point-by-point structure stronger for comparison?", "Each paragraph directly compares both texts", ["It lets you avoid writing a conclusion", "It means you only discuss one text", "It needs fewer quotes overall"], "It keeps comparison constant."],
      ["Which connective signals a contrast between two texts?", "Whereas", ["Similarly", "Likewise", "Furthermore"], "'Whereas' introduces a difference."],
      ["What should a topic sentence do?", "State the paragraph's main point clearly", ["Retell what happens in the chapter", "Give the page number of the quote", "Thank the reader for reading"], "It sets up the argument."],
      ["What is the main problem with plot retelling in an essay?", "It describes events without arguing anything", ["It makes the essay too short to mark", "It always contains spelling mistakes", "It uses too many technical terms"], "Analysis explains how and why."],
      ["What makes a thesis 'arguable'?", "Someone could reasonably disagree with it", ["It's a fact that no one could ever dispute", "It simply repeats the essay question", "It's the full title of the text being studied"], "Arguable claims need defending."],
      ["Which word is a comparison connective showing similarity?", "Likewise", ["Conversely", "However", "Whereas"], "'Likewise' links similar ideas."],
      ["After a quote, what should come next in a body paragraph?", "Analysis of the technique and its effect", ["Another quote straight away, with no comment", "A summary of the whole text from the start", "The conclusion of the whole essay"], "Evidence must be explained."],
      ["What is a block structure in a comparative essay?", "Discussing all of one text, then all of the other", ["Comparing both texts within every single paragraph", "Writing the essay in short blocks of dialogue", "Using only one quote from each of the texts"], "Simple, but less integrated."]
    ] });

  add({ id: "e10y4", unit: "Literacy", code: "VC2E10LY02 · VC2E10LY08", icon: "🎤", title: "Speeches and texts on challenging issues",
    learn: ["Ethos, pathos and logos", "Rhetorical devices", "Formality and delivery", "Writing about complex issues responsibly"],
    html: `<h3>Three appeals</h3><table class="tbtable"><tr><th>Ethos</th><td>credibility: 'As a nurse for twenty years…'</td></tr><tr><th>Pathos</th><td>emotion: stories, vivid images, emotive words</td></tr><tr><th>Logos</th><td>logic: facts, statistics, reasoning</td></tr></table>
      <h3>Rhetorical devices</h3><ul><li><b>Rule of three</b>: 'We came, we listened, we acted.'</li><li><b>Rhetorical question</b>: 'How many more warnings do we need?'</li><li><b>Anaphora</b>: repeating words at the start of clauses.</li><li><b>Direct address</b>: 'You have the power to change this.'</li></ul>
      <h3>Delivery</h3><p>Match formality to audience. Use pauses for emphasis, vary pace and volume, make eye contact, and use slides or props that support rather than distract.</p>
      <h3>Challenging issues</h3><p>When writing about issues like climate change, mental health or inequality: research carefully, acknowledge complexity, avoid stereotypes, and offer constructive solutions.</p>
      <div class="tip">💡 End a speech with a clear call to action so the audience knows what to do next.</div>`,
    bank: [
      ["Which appeal does 'As a doctor with 20 years' experience…' use?", "Ethos", ["Pathos", "Logos", "Kairos"], "It builds credibility."],
      ["Which is an example of logos?", "Studies show a 30% drop in injuries", ["Imagine your own child in that hospital bed", "Trust me, I've worked here for years", "This is a heartbreaking tragedy for all"], "Facts and data appeal to logic."],
      ["What is anaphora?", "Repeating words at the start of successive clauses", ["Asking a question that has no answer", "Using three examples in a row for rhythm", "Exaggerating something for dramatic effect"], "e.g. 'We will… We will… We will…'"],
      ["Why use a rhetorical question in a speech?", "To make the audience think and agree", ["To get the audience to call out answers", "To show the speaker is confused", "To fill time until the end"], "It engages listeners."],
      ["What is the purpose of a call to action?", "To tell the audience what to do next", ["To summarise every point made earlier", "To introduce the speaker's name", "To thank the organisers of the event"], "It turns persuasion into action."],
      ["Which line uses pathos most strongly?", "She waited three days in the cold for help that never came", ["The report has 48 pages of detailed findings and tables", "Funding increased by 4% in the last financial year", "The committee meets every Tuesday at 10 am in Room 3"], "A vivid human story stirs emotion."],
      ["What does 'match formality to audience' mean?", "Adjust your language to suit who is listening", ["Always use the most formal words possible", "Always speak casually to seem friendly", "Speak the same way to every audience"], "Register should fit the context."],
      ["Why pause before a key point in a speech?", "To build anticipation and emphasis", ["To check your notes for the next page", "To let the audience leave early", "To show you've forgotten the speech"], "Silence focuses attention."],
      ["When writing about a sensitive issue, what should you do?", "Acknowledge its complexity and avoid stereotypes", ["Use as many shocking images as you can", "Present only one side as the whole truth", "Make jokes to lighten up the whole topic"], "Responsible writing respects people affected."],
      ["What is the 'rule of three'?", "Grouping ideas in threes for rhythm and impact", ["Speaking for no more than three minutes", "Using three quotes per paragraph", "Repeating the same word three times only"], "Triples are memorable."],
      ["Which slide design best supports a speech?", "A single strong image with a few key words", ["Full paragraphs copied from the speech", "Lots of animations on every line", "Tiny text with many statistics"], "Slides should support, not compete."]
    ] });

  add({ id: "e10y5", unit: "Literacy", code: "VC2E10LY03 · VC2E10LY09", icon: "🛠️", title: "Spelling, editing and reflecting on writing",
    learn: ["Tricky spelling patterns", "Non-standard spelling for effect", "Editing for clarity and concision", "Giving and using feedback"],
    html: `<h3>Tricky spellings</h3><table class="tbtable"><tr><th>affect / effect</th><td>affect is usually a verb; effect is usually a noun</td></tr><tr><th>its / it's</th><td>its = belonging to it; it's = it is</td></tr><tr><th>-ible / -able</th><td>visible, possible / readable, comfortable</td></tr><tr><th>double letters</th><td>accommodate, necessary, occurrence, embarrass</td></tr></table>
      <h3>Non-standard spelling on purpose</h3><p>Writers bend spelling to capture accent, dialect or a character's voice ('gonna', 'nothin''). Use it deliberately and consistently.</p>
      <h3>Editing</h3>${flow(["Structure", "Paragraphs", "Sentences", "Words", "Spelling & punctuation"])}<p>Cut repetition and filler ('very', 'really', 'in order to'), fix ambiguity, check every quote.</p>${eg("In order to make sure that we are able to win → To win")}
      <h3>Reflection</h3><p>After feedback, ask: what worked, what didn't, and what will I do differently next time?</p>
      <div class="tip">💡 Edit in separate passes. You'll miss spelling errors if you're also rethinking your argument.</div>`,
    bank: [
      ["Which sentence uses 'affect' and 'effect' correctly?", "The drought will affect crops, and the effect will be severe", ["The drought will effect crops, and the affect will be severe", "The drought will affect crops, and the affect will be severe", "The drought will effect crops, and the effect will be severe"], "Affect (verb), effect (noun)."],
      ["Which is spelled correctly?", "Accommodate", ["Acommodate", "Accomodate", "Acomodate"], "Two c's and two m's."],
      ["Which sentence uses 'its' correctly?", "The team lost its final match", ["The team lost it's final match", "Its going to rain later today", "The dog wagged it's tail happily"], "'Its' shows possession."],
      ["Why might an author write 'I ain't goin' nowhere'?", "To capture a character's voice or dialect", ["Because the author can't spell", "To make the book look more formal", "To confuse readers on purpose"], "Non-standard spelling can be deliberate."],
      ["Which is the most concise version?", "To win, we must train harder", ["In order to make sure we win, we must really train harder", "So that we are able to win, we need to train very hard", "For the purpose of winning, harder training must happen"], "Concise writing cuts filler."],
      ["What should you check first when editing?", "The overall structure and argument", ["The spelling of every word", "The size of the margins", "The font of the title"], "Fix big-picture issues before small ones."],
      ["Which word is spelled correctly?", "Necessary", ["Neccessary", "Necesary", "Neccesary"], "One c, two s's."],
      ["Why edit in separate passes?", "It's easier to catch different kinds of errors", ["It makes the text a lot longer overall", "It means you never have to reread anything", "It's required by most spell-checking tools"], "Focus on one thing at a time."],
      ["Which is the best reflection after feedback?", "My quotes were strong, but I need to analyse them more", ["The teacher just didn't understand what I meant", "It was fine and I wouldn't change anything", "I'll try to do better next time, I guess"], "Specific reflection guides improvement."],
      ["Which word correctly ends in '-ible'?", "Visible", ["Readible", "Comfortible", "Washible"], "Visible; the others take '-able'."],
      ["What makes a sentence ambiguous?", "It can be read in more than one way", ["It contains at least one very long word", "It uses a semicolon in the middle", "It is written entirely in the past tense"], "e.g. 'I saw the man with the telescope.'"]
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
  window.TB_ENG10 = { key: "eng10", year: 10, title: "Year 10 English", short: "English", icon: "📝", curriculum: "Victorian Curriculum F–10 Version 2.0 · English Level 10", chapters, units };
})();
