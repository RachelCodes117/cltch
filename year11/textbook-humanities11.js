/* Cltch Textbook: Year 11 Humanities
   Written for Cltch. Chapters follow VCE Legal Studies, Economics and Modern History Units 1 and 2 (core key knowledge).
   Lessons and questions are original. */
(function () {
  const SH = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const box = (t, c) => `<div style="border:1.5px solid var(--line);border-radius:10px;padding:10px 12px;background:${c || "var(--surface-2)"}">${t}</div>`;
  const grid = (items, cols) => `<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(${cols || 150}px,1fr));gap:8px;margin:6px 0 12px">${items.join("")}</div>`;
  const flow = steps => `<div style="display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin:8px 0 12px">${steps.map((s, i) => `<span style="background:var(--accent-soft);border:1.5px solid var(--accent);border-radius:99px;padding:5px 12px;font-weight:600;font-size:13px">${s}</span>${i < steps.length - 1 ? '<span aria-hidden="true">→</span>' : ""}`).join("")}</div>`;
  const eg = t => `<div class="ex">${t}</div>`;

  const chapters = [];
  const add = c => chapters.push(c);
  /* ===================== LEGAL STUDIES ===================== */
  add({ id: "h11l1", unit: "Legal Studies", code: "VCE Legal Studies Unit 1 · The presumption of innocence", icon: "🏛️", title: "Legal foundations",
    learn: ["Rules versus laws", "Sources of law: statute and common law", "Characteristics of an effective law", "Principles of justice"],
    html: `<h3>Rules and laws</h3><p>Rules apply to groups (a school, a sports club). <b>Laws</b> apply to everyone in society and are enforced by courts and police.</p>
      <h3>Sources of law</h3>${grid([box("<b>Statute law</b><br>made by parliament (Acts of Parliament)"), box("<b>Common law</b><br>made by judges through precedent when deciding cases")], 200)}
      <h3>An effective law</h3><table class="tbtable"><tr><td>reflects society's values</td></tr><tr><td>is enforceable</td></tr><tr><td>is known to the public</td></tr><tr><td>is clear and able to be understood</td></tr><tr><td>is stable</td></tr></table>
      <h3>Principles of justice</h3><table class="tbtable"><tr><th>Fairness</th><td>fair processes and a fair hearing</td></tr><tr><th>Equality</th><td>people treated equally before the law</td></tr><tr><th>Access</th><td>people can engage with the justice system and understand their rights</td></tr></table>
      <div class="tip">💡 The rule of law means everyone, including the government, is subject to the law.</div>`,
    bank: [
      ["What is the key difference between a rule and a law?", "Laws apply to everyone and are state-enforced", ["Rules are always written down somewhere", "Laws only ever apply to adults over 18", "Rules are made by parliament each year"], "Rules apply to specific groups."],
      ["Who makes statute law?", "Parliament", ["Judges", "Police", "Juries"], "Acts of Parliament."],
      ["How is common law made?", "Through judges' decisions setting precedent", ["Through votes held by the public", "Through instructions issued by police", "Through orders signed by the Governor"], "Judge-made law."],
      ["Which is a characteristic of an effective law?", "It is enforceable", ["It is secret", "It changes every week", "It only applies to some people"], "Laws must be able to be enforced."],
      ["What does the principle of 'access' mean?", "People can engage with the justice system", ["Everyone gets free legal advice", "Courts are open 24 hours a day", "Laws can be ignored if they're unfair"], "Knowing rights and being able to use the system."],
      ["What does the rule of law mean?", "Everyone, even government, is subject to law", ["Judges can make any decision they like", "Parliament itself is above the law", "Laws only apply to known criminals"], "No one is above the law."],
      ["Why should laws reflect society's values?", "So people respect and follow them", ["So judges can ignore them", "So they never change at all", "So they only affect the wealthy"], "Laws out of step with values are often broken."],
      ["Which principle of justice requires a fair hearing?", "Fairness", ["Access", "Equality", "Stability"], "Fair processes and an unbiased hearing."],
      ["What is precedent?", "A court's ruling that guides later cases", ["A law that is passed by parliament", "A punishment that is given in court", "A procedure that police must follow"], "Courts follow earlier similar decisions."],
      ["Why must laws be stable?", "So people know what is expected of them", ["So they never get reviewed", "So courts can't use them", "So penalties stay the same forever"], "Constant change causes confusion."]
    ] });

  add({ id: "h11l2", unit: "Legal Studies", code: "VCE Legal Studies Unit 1 · The presumption of innocence", icon: "⚖️", title: "Criminal law and the presumption of innocence",
    learn: ["Elements of a crime", "Burden and standard of proof", "Summary and indictable offences", "Types of crime"],
    html: `<h3>Elements of a crime</h3>${grid([box("<b>Actus reus</b><br>the guilty act"), box("<b>Mens rea</b><br>the guilty mind (intention, knowledge or recklessness)")], 180)}<p><b>Strict liability</b> offences (like speeding) don't require mens rea.</p>
      <h3>The presumption of innocence</h3><p>An accused person is innocent until proven guilty.</p><table class="tbtable"><tr><th>Burden of proof</th><td>on the prosecution</td></tr><tr><th>Standard of proof</th><td>beyond reasonable doubt</td></tr></table><p>Related rights: the right to silence and the right to a fair trial.</p>
      <h3>Offence types</h3><table class="tbtable"><tr><th>Summary</th><td>minor offences, heard in the Magistrates' Court</td></tr><tr><th>Indictable</th><td>serious offences (e.g. murder), heard in the County or Supreme Court, often with a jury</td></tr></table>
      <p>Crimes can be against the person (assault) or against property (theft, criminal damage).</p>
      <div class="tip">💡 Criminal cases are brought by the state (prosecution) against an accused.</div>`,
    bank: [
      ["What is actus reus?", "The guilty act", ["The guilty mind", "The punishment given", "The court's decision"], "The physical element of a crime."],
      ["What is mens rea?", "The guilty mind", ["The guilty act", "The victim's injury", "The police charge"], "Intention, knowledge or recklessness."],
      ["Who has the burden of proof in a criminal case?", "The prosecution", ["The accused", "The judge", "The jury"], "The state must prove guilt."],
      ["What is the standard of proof in a criminal case?", "Beyond reasonable doubt", ["On the balance of probabilities", "Absolute certainty", "Any suspicion"], "A very high standard."],
      ["Which court usually hears summary offences?", "The Magistrates' Court", ["The High Court", "The Supreme Court", "The Court of Appeal"], "Minor offences."],
      ["What is a strict liability offence?", "One that doesn't require a guilty mind", ["One that always results in jail time", "One that is heard only by a jury", "One that only adults are able to commit"], "e.g. speeding."],
      ["Which is an indictable offence?", "Murder", ["Littering", "Minor speeding", "Parking illegally"], "Serious offences are indictable."],
      ["What does the presumption of innocence protect?", "The accused from being treated as guilty early", ["Victims from ever having to testify", "Police from being sued for mistakes", "Judges from public criticism of rulings"], "Guilt must be proven."],
      ["Theft is an example of a crime against…", "Property", ["The person", "The state", "Morality"], "It involves someone's belongings."],
      ["Which right supports the presumption of innocence?", "The right to silence", ["The right to vote", "The right to own property", "The right to free travel"], "The accused doesn't have to prove innocence."]
    ] });

  add({ id: "h11l3", unit: "Legal Studies", code: "VCE Legal Studies Unit 1 · The presumption of innocence", icon: "🔒", title: "Sanctions and their purposes",
    learn: ["Purposes of sanctions", "Types of sanctions", "Factors affecting sentencing", "Evaluating sanctions"],
    html: `<h3>Purposes</h3><table class="tbtable"><tr><th>Punishment</th><td>penalise the offender</td></tr><tr><th>Deterrence</th><td>specific (this offender) and general (others)</td></tr><tr><th>Denunciation</th><td>show society's disapproval</td></tr><tr><th>Protection</th><td>keep the community safe</td></tr><tr><th>Rehabilitation</th><td>address causes and help the offender change</td></tr></table>
      <h3>Types</h3><table class="tbtable"><tr><th>Fine</th><td>a monetary penalty</td></tr><tr><th>Community correction order (CCO)</th><td>served in the community with conditions (unpaid work, treatment, curfews)</td></tr><tr><th>Imprisonment</th><td>the most serious sanction; a last resort</td></tr></table>
      <h3>Sentencing factors</h3><p>Seriousness of the crime, the offender's history, a guilty plea, remorse, and impact on the victim.</p>
      <div class="tip">💡 Evaluate a sanction by asking how well it achieves each purpose.</div>`,
    bank: [
      ["What is general deterrence?", "Discouraging the wider community from offending", ["Discouraging this one particular offender", "Helping the offender to change their life", "Protecting the privacy of the victim"], "Others see the consequences."],
      ["What is specific deterrence?", "Discouraging this offender from reoffending", ["Discouraging everyone else in society", "Expressing the community's disapproval", "Removing the offender's driver licence"], "Aimed at the individual."],
      ["What is the main aim of rehabilitation?", "Address the causes of offending", ["Make the offender suffer", "Warn the community", "Collect money for the state"], "e.g. drug treatment programs."],
      ["Which sanction is considered a last resort?", "Imprisonment", ["A fine", "A CCO", "A warning"], "It is the most serious."],
      ["What is a community correction order?", "A sanction served in the community with conditions", ["A prison sentence that is served at home", "A fine that is paid back over many years", "A police warning that is given at the scene"], "e.g. unpaid community work."],
      ["What does denunciation mean?", "Society's public disapproval of the crime", ["Helping the offender find work", "Removing the offender from society", "Paying the victim compensation"], "It condemns the behaviour."],
      ["Which purpose is best served by imprisonment?", "Protection of the community", ["Rehabilitation of every offender", "Saving money for the state", "Keeping families together"], "The offender is removed from society."],
      ["Which factor can reduce a sentence?", "An early guilty plea", ["A long criminal history", "A very serious offence", "No remorse shown"], "It saves time and spares victims."],
      ["What is a fine?", "A monetary penalty", ["Time in prison", "Unpaid community work", "A curfew order"], "Paid to the state."],
      ["Why might a fine fail to deter a wealthy offender?", "The amount may not matter much to them", ["Fines are never enforced at all", "Wealthy people can't be fined", "Fines always lead to jail"], "Impact varies by income."]
    ] });

  add({ id: "h11l4", unit: "Legal Studies", code: "VCE Legal Studies Unit 2 · Wrongs and rights", icon: "📝", title: "Civil law and negligence",
    learn: ["Purpose of civil law", "Parties, burden and standard", "Elements of negligence", "Defences"],
    html: `<h3>Civil law</h3><p>Civil law resolves disputes between individuals or organisations, aiming to restore the wronged party (not to punish).</p>
      <table class="tbtable"><tr><th>Parties</th><td>the plaintiff sues the defendant</td></tr><tr><th>Burden of proof</th><td>on the plaintiff</td></tr><tr><th>Standard of proof</th><td>on the balance of probabilities</td></tr></table>
      <h3>Negligence</h3>${flow(["Duty of care", "Breach of duty", "Causation", "Harm or loss"])}${eg("A café owner doesn't clean up a spill (breach); a customer slips and breaks a wrist (harm caused by the breach)")}
      <h3>Defences</h3><ul><li><b>Contributory negligence</b>: the plaintiff partly caused their own harm (damages reduced)</li><li><b>Voluntary assumption of risk</b>: the plaintiff knowingly accepted the risk</li></ul>
      <h3>Other civil wrongs</h3><p>Defamation (harming reputation), trespass and nuisance.</p>
      <div class="tip">💡 The same event can lead to both a criminal case and a civil case.</div>`,
    bank: [
      ["Who brings a civil case?", "The plaintiff", ["The prosecution", "The police", "The accused"], "They sue the defendant."],
      ["What is the standard of proof in a civil case?", "On the balance of probabilities", ["Beyond reasonable doubt", "Absolute certainty", "Any suspicion"], "More likely than not."],
      ["What is the first element of negligence?", "A duty of care was owed", ["The defendant had a guilty mind", "The plaintiff was badly hurt", "A crime was committed"], "Then breach, causation, harm."],
      ["What is contributory negligence?", "The plaintiff partly caused their own harm", ["The defendant meant to cause the harm", "Two defendants share all of the blame", "The police failed to act when called"], "Damages are reduced."],
      ["What is the main purpose of civil law?", "To restore the wronged party", ["To punish offenders with jail", "To protect the state from crime", "To make new statute laws"], "Remedies, not punishment."],
      ["What is defamation?", "Harming someone's reputation with false claims", ["Entering someone's land without permission", "Breaking the terms of a business contract", "Causing a car accident while driving"], "A civil wrong."],
      ["What does 'causation' mean in negligence?", "The breach caused the harm suffered", ["The defendant intended the harm", "The plaintiff caused the accident", "The harm happened by chance"], "There must be a link."],
      ["Who has the burden of proof in a civil case?", "The plaintiff", ["The defendant", "The judge", "The jury"], "They must prove their claim."],
      ["What is voluntary assumption of risk?", "The plaintiff knowingly accepted the risk", ["The defendant accepted all blame", "The risk was unknown to anyone", "The court assumes the plaintiff lied"], "A defence to negligence."],
      ["Can one event lead to both criminal and civil cases?", "Yes, they can run separately", ["No, only one type is allowed", "Only if the accused agrees", "Only in the High Court"], "e.g. an assault victim may also sue."]
    ] });

  add({ id: "h11l5", unit: "Legal Studies", code: "VCE Legal Studies Unit 2 · Wrongs and rights", icon: "🛡️", title: "Remedies and human rights",
    learn: ["Damages: compensatory, nominal, exemplary", "Injunctions", "What human rights are", "How rights are protected in Australia"],
    html: `<h3>Remedies</h3><table class="tbtable"><tr><th>Compensatory damages</th><td>money to restore the plaintiff (medical costs, lost wages, pain and suffering)</td></tr><tr><th>Nominal damages</th><td>a small sum recognising a right was infringed with little loss</td></tr><tr><th>Exemplary (punitive) damages</th><td>to punish especially bad conduct</td></tr><tr><th>Injunction</th><td>a court order to do or stop doing something</td></tr></table>
      <h3>Human rights</h3><p>Basic entitlements belonging to every person. The <b>Universal Declaration of Human Rights</b> (1948) set out a common standard.</p>
      <h3>Protection in Australia</h3><ul><li>A few rights in the Constitution (e.g. freedom of religion, s 116; trial by jury for Commonwealth indictable offences, s 80)</li><li>Statute law (e.g. anti-discrimination Acts)</li><li>Common law</li><li>Victoria's <b>Charter of Human Rights and Responsibilities</b> (2006)</li></ul>
      <div class="tip">💡 Australia has no national bill of rights, unlike the USA.</div>`,
    bank: [
      ["What are compensatory damages for?", "Restoring the plaintiff to their earlier position", ["Punishing the defendant as harshly as possible", "Recognising a right that caused no real loss", "Ordering someone to stop a harmful action"], "e.g. medical costs and lost wages."],
      ["What is an injunction?", "A court order to do or stop doing something", ["A sum of money paid to the plaintiff", "A punishment that is given to a criminal", "A law that is passed by parliament"], "e.g. stopping a publication."],
      ["When are nominal damages awarded?", "When a right was infringed with little loss", ["When the defendant acted very badly", "When the plaintiff lost a lot of money", "When a serious crime has been committed"], "A small symbolic sum."],
      ["What is the purpose of exemplary damages?", "To punish especially bad conduct", ["To repay exact medical costs", "To recognise a minor wrong", "To stop future actions"], "Also called punitive damages."],
      ["When was the Universal Declaration of Human Rights adopted?", "1948", ["1901", "1975", "2006"], "By the UN General Assembly."],
      ["Which Victorian law protects human rights?", "Charter of Human Rights and Responsibilities", ["Australian Bill of Rights and Freedoms Act", "Universal Rights and Liberties Act (Vic)", "Victorian Criminal Code and Rights Act"], "Passed in 2006."],
      ["Which right is expressly protected in the Australian Constitution?", "Freedom of religion", ["The right to free education", "The right to own a firearm", "The right to free healthcare"], "Section 116."],
      ["Does Australia have a national bill of rights?", "No", ["Yes, since 1901", "Yes, since 1967", "Only in Queensland"], "Rights are protected in other ways."],
      ["Which is a way rights are protected in Australia?", "Statute law, like anti-discrimination Acts", ["Laws written by the United Nations", "Rules made by individual schools", "Opinions shared on social media sites"], "Parliament passes protective laws."],
      ["What are human rights?", "Basic entitlements belonging to every person", ["Privileges that are only for citizens", "Rules that are made by local councils", "Rights that people must pay to receive"], "Universal and inherent."]
    ] });

  /* ===================== ECONOMICS ===================== */
  add({ id: "h11e1", unit: "Economics", code: "VCE Economics Unit 1 · Economic decision-making", icon: "🤔", title: "Scarcity, choice and opportunity cost",
    learn: ["The basic economic problem", "Opportunity cost", "Production possibility frontiers", "Economic models and assumptions"],
    html: `<h3>The basic economic problem</h3><p>Wants are unlimited but resources are scarce, so choices must be made: what to produce, how, and for whom.</p>
      <h3>Opportunity cost</h3><p>The value of the <b>next best alternative</b> given up.</p>${eg("You spend Saturday working a $120 shift instead of going to the beach: the opportunity cost is the beach day")}
      <h3>Production possibility frontier (PPF)</h3><p>Shows the maximum combinations of two goods an economy can produce with its resources. Points inside = unused resources; outside = unattainable now; the frontier shifts out with more resources or better technology.</p>
      <h3>Models</h3><p>Economists simplify reality using models and assume <b>ceteris paribus</b> ('all other things being equal').</p>
      <h3>Resources</h3><p>Land (natural), labour (human), capital (machines, tools) and enterprise.</p>
      <div class="tip">💡 Opportunity cost isn't the total of everything given up, just the single next-best option.</div>`,
    bank: [
      ["What is the basic economic problem?", "Unlimited wants but scarce resources", ["Too much money in the economy", "Not enough people to buy goods", "Prices that never change"], "Scarcity forces choices."],
      ["What is opportunity cost?", "The next best alternative given up", ["The total cost of all choices", "The price paid in dollars", "The profit made from a choice"], "One forgone option."],
      ["What does a point inside a PPF show?", "Unused or inefficiently used resources", ["Production that is unattainable", "Maximum efficient production", "A recession that has ended"], "The economy could produce more."],
      ["What shifts a PPF outward?", "Better technology or more resources", ["Higher prices for consumer goods", "A rise in the rate of unemployment", "A major natural disaster or drought"], "Capacity grows."],
      ["What does 'ceteris paribus' mean?", "All other things being equal", ["The customer is always right", "Prices always rise", "Markets never change"], "Used in economic models."],
      ["Which is an example of capital as a resource?", "A factory machine", ["A worker's time", "A river", "An entrepreneur's idea"], "Capital = man-made goods used to produce."],
      ["You choose to study instead of working a $100 shift or going to a movie (your second choice was the shift). What's the opportunity cost?", "The $100 shift", ["The movie and the shift", "The movie only", "Nothing at all"], "Only the next best alternative."],
      ["Why do economists use models?", "To simplify reality and test ideas", ["To predict the future exactly", "To replace real data", "To make economics harder"], "Models focus on key relationships."],
      ["What does a point outside the PPF represent?", "Output not currently attainable", ["Unused or idle resources", "Fully efficient production", "Lower prices for consumers"], "Not possible with current resources."],
      ["Which question must every economy answer?", "What to produce, how and for whom", ["Who should run the government", "Which sport is most popular", "Where the capital city is"], "The three economic questions."]
    ] });

  add({ id: "h11e2", unit: "Economics", code: "VCE Economics Unit 1 · Economic decision-making", icon: "📊", title: "Demand and supply",
    learn: ["The law of demand", "Factors that shift demand", "The law of supply", "Factors that shift supply"],
    html: `<h3>Demand</h3><p><b>Law of demand:</b> as price rises, quantity demanded falls (ceteris paribus). A price change moves <i>along</i> the curve.</p>
      <p><b>Demand shifts</b> with changes in income, prices of substitutes and complements, preferences, population and expectations.</p>${eg("Coffee prices rise → demand for tea (a substitute) increases")}
      <h3>Supply</h3><p><b>Law of supply:</b> as price rises, quantity supplied rises.</p>
      <p><b>Supply shifts</b> with changes in production costs, technology, the number of firms, weather and government taxes or subsidies.</p>${eg("A drought hits farms → supply of wheat decreases (shifts left)")}
      <h3>Substitutes and complements</h3>${grid([box("<b>Substitutes</b><br>used instead of each other (Coke and Pepsi)"), box("<b>Complements</b><br>used together (consoles and games)")], 180)}
      <div class="tip">💡 Price change = movement along the curve. Anything else = shift of the curve.</div>`,
    bank: [
      ["What does the law of demand state?", "As price rises, quantity demanded falls", ["As price rises, quantity demanded rises", "Demand never changes with price", "Supply always equals demand"], "Ceteris paribus."],
      ["The price of coffee rises. What happens to demand for tea?", "It increases", ["It decreases", "It stays the same", "It falls to zero"], "Tea is a substitute."],
      ["The price of games consoles falls. What happens to demand for games?", "It increases", ["It decreases", "It stays the same", "It disappears"], "They're complements."],
      ["A drought hits wheat farms. What happens to wheat supply?", "It decreases", ["It increases", "It stays the same", "It doubles"], "Supply shifts left."],
      ["What causes a movement along the demand curve?", "A change in the good's own price", ["A change in consumer income", "A change in preferences", "A change in population"], "Other factors shift the curve."],
      ["New technology cuts production costs. What happens to supply?", "It increases", ["It decreases", "It stays the same", "It becomes zero"], "Supply shifts right."],
      ["Which pair are substitutes?", "Butter and margarine", ["Cars and petrol", "Phones and chargers", "Bread and butter"], "Used instead of each other."],
      ["What does the law of supply state?", "As price rises, quantity supplied rises", ["As price rises, quantity supplied falls", "Supply never changes at any price", "Price has no effect at all on supply"], "Higher prices make production more profitable."],
      ["A popular influencer promotes a brand of sneakers. What happens to demand?", "It increases", ["It decreases", "It stays the same", "It becomes zero"], "Preferences changed."],
      ["Which factor shifts supply, not demand?", "Costs of production", ["Consumer income", "Tastes and preferences", "Prices of substitutes"], "Costs affect producers."]
    ] });

  add({ id: "h11e3", unit: "Economics", code: "VCE Economics Unit 1 · Economic decision-making", icon: "⚖️", title: "Market equilibrium and price",
    learn: ["Equilibrium price and quantity", "Shortages and surpluses", "How shifts change equilibrium", "The role of prices"],
    html: `<h3>Equilibrium</h3><p>Where quantity demanded = quantity supplied. The market 'clears' at the equilibrium price.</p>
      <h3>Out of equilibrium</h3><table class="tbtable"><tr><th>Price above equilibrium</th><td>surplus (excess supply) → prices fall</td></tr><tr><th>Price below equilibrium</th><td>shortage (excess demand) → prices rise</td></tr></table>
      <h3>Shifts</h3><table class="tbtable"><tr><th>Demand ↑</th><td>price ↑, quantity ↑</td></tr><tr><th>Demand ↓</th><td>price ↓, quantity ↓</td></tr><tr><th>Supply ↑</th><td>price ↓, quantity ↑</td></tr><tr><th>Supply ↓</th><td>price ↑, quantity ↓</td></tr></table>
      ${eg("Concert tickets underpriced → long queues and resale at higher prices (a shortage)")}
      <h3>Prices as signals</h3><p>Rising prices signal producers to make more and consumers to buy less, reallocating resources without central planning.</p>
      <div class="tip">💡 Draw a quick demand–supply diagram for every scenario. It makes the answer obvious.</div>`,
    bank: [
      ["What is market equilibrium?", "Where quantity demanded equals quantity supplied", ["Where the price is as high as it can possibly go", "Where the quantity supplied is always zero", "Where firms' profits are at their maximum"], "The market clears."],
      ["What happens when the price is above equilibrium?", "A surplus forms and prices fall", ["A shortage forms and prices rise", "Nothing changes in the market", "Demand increases sharply"], "Excess supply."],
      ["What happens when the price is below equilibrium?", "A shortage forms and prices rise", ["A surplus forms and prices fall", "Supply immediately doubles", "The market shuts down"], "Excess demand."],
      ["Demand increases. What happens to equilibrium price?", "It rises", ["It falls", "It stays the same", "It becomes zero"], "Quantity also rises."],
      ["Supply increases. What happens to equilibrium price?", "It falls", ["It rises", "It stays the same", "It doubles"], "Quantity rises."],
      ["A frost destroys much of the orange crop. What happens to orange prices?", "They rise", ["They fall", "They stay the same", "They become zero"], "Supply decreases."],
      ["Concert tickets sell out instantly and resell for more. What does this suggest?", "The original price was below equilibrium", ["The original price was above equilibrium", "There was a surplus of tickets", "Demand for the tickets was low"], "A shortage existed."],
      ["What role do prices play in a market?", "They signal producers and consumers", ["They stop all trading between firms", "They are all set by the Reserve Bank", "They never change once they're set"], "The price mechanism allocates resources."],
      ["Supply decreases. What happens to equilibrium quantity?", "It falls", ["It rises", "It stays the same", "It doubles"], "Price rises."],
      ["What is a surplus?", "Quantity supplied exceeds quantity demanded", ["Quantity demanded exceeds quantity supplied", "Prices sit exactly at the equilibrium", "Profits for firms are unusually high"], "Excess supply."]
    ] });

  add({ id: "h11e4", unit: "Economics", code: "VCE Economics Unit 1 · Economic decision-making", icon: "🧠", title: "Behavioural economics",
    learn: ["Rational choice vs real behaviour", "Bounded rationality, willpower and self-interest", "Biases like loss aversion and anchoring", "Nudges and choice architecture"],
    html: `<h3>Beyond 'rational' choices</h3><p>Traditional economics assumes people make rational, self-interested decisions. Behavioural economics studies how people actually decide.</p>
      <h3>Three limits</h3><table class="tbtable"><tr><th>Bounded rationality</th><td>limited information, time and brainpower lead to shortcuts</td></tr><tr><th>Bounded willpower</th><td>choosing short-term pleasure over long-term goals</td></tr><tr><th>Bounded self-interest</th><td>caring about fairness and others, not only ourselves</td></tr></table>
      <h3>Biases</h3><ul><li><b>Loss aversion</b>: losses hurt more than equal gains feel good</li><li><b>Anchoring</b>: relying too much on the first number seen ('was $200, now $99')</li><li><b>Default bias</b>: sticking with the pre-set option</li></ul>
      <h3>Nudges</h3><p>Small changes to how choices are presented: automatic super enrolment (opt-out), healthy food at eye level, 'most people pay on time' messages.</p>
      <div class="tip">💡 A nudge keeps all options available. It just makes one easier.</div>`,
    bank: [
      ["What is bounded rationality?", "Limited information and time lead to shortcuts", ["People always make perfectly logical decisions", "People only care about money and nothing else", "Governments make all of the choices for people"], "We can't process everything."],
      ["What is bounded willpower?", "Choosing short-term pleasure over long-term goals", ["Never being able to make any choices at all", "Always saving money rather than spending it", "Caring only about other people's wellbeing"], "e.g. skipping study for a game."],
      ["What is loss aversion?", "Losses hurt more than equal gains feel good", ["Avoiding all risky investments completely", "Preferring to lose money rather than gain it", "Ignoring past losses when making choices"], "Losing $50 feels worse than gaining $50 feels good."],
      ["A sign shows 'Was $200, now $99'. Which bias does it use?", "Anchoring", ["Loss aversion", "Default bias", "Bounded self-interest"], "The $200 sets a reference point."],
      ["What is a nudge?", "A small change to how choices are presented", ["A complete ban on unhealthy products", "A large new tax placed on a product", "A law that forces only one choice"], "Options remain available."],
      ["Automatic enrolment in a savings plan unless you opt out uses…", "Default bias", ["Anchoring", "Loss aversion", "Bounded rationality"], "People stick with the default."],
      ["Which is an example of bounded self-interest?", "Donating to charity", ["Buying the cheapest phone", "Choosing a high-paying job", "Shopping around for deals"], "Caring about others."],
      ["What does traditional economics assume about people?", "They make rational, self-interested choices", ["They always act randomly", "They never think about prices", "They always choose the dearest option"], "Behavioural economics challenges this."],
      ["Placing fruit at eye level in a canteen is an example of…", "A nudge", ["A ban", "A tax", "A subsidy"], "It makes the healthy choice easier."],
      ["Why might someone keep a gym membership they never use?", "Default bias and bounded willpower", ["It always saves them money", "Gyms are free for students", "Perfectly rational choice"], "Inertia and good intentions."]
    ] });

  add({ id: "h11e5", unit: "Economics", code: "VCE Economics Unit 2 · Economic issues and living standards", icon: "🏙️", title: "Economic activity and living standards",
    learn: ["The circular flow of income", "GDP and economic growth", "Unemployment and inflation", "Material and non-material living standards"],
    html: `<h3>Circular flow</h3><p>Households supply resources to firms and receive income; they spend it on firms' goods and services. Leakages (saving, tax, imports) and injections (investment, government spending, exports) change the flow.</p>
      <h3>Measuring activity</h3><table class="tbtable"><tr><th>GDP</th><td>market value of all final goods and services produced in a year</td></tr><tr><th>Economic growth</th><td>% change in real GDP</td></tr><tr><th>Inflation</th><td>sustained rise in general prices (CPI)</td></tr><tr><th>Unemployment rate</th><td>% of the labour force without work and looking for it</td></tr></table>
      <h3>Types of unemployment</h3><table class="tbtable"><tr><th>Cyclical</th><td>caused by a downturn in the economy</td></tr><tr><th>Structural</th><td>skills or location mismatch as industries change</td></tr><tr><th>Frictional</th><td>short-term, between jobs</td></tr><tr><th>Seasonal</th><td>regular seasonal patterns (fruit picking)</td></tr></table>
      <h3>Living standards</h3>${grid([box("<b>Material</b><br>income, goods and services"), box("<b>Non-material</b><br>health, environment, freedom, leisure, safety")], 180)}
      <div class="tip">💡 Growth can raise material living standards but may harm non-material ones, like the environment.</div>`,
    bank: [
      ["What does GDP measure?", "The value of final goods and services produced", ["The total amount of money held in banks", "The number of people who are employed", "The average price of houses in a city"], "Gross domestic product."],
      ["Which is an injection into the circular flow?", "Government spending", ["Household saving", "Taxation of income", "Spending on imports"], "It adds to spending."],
      ["Which is a leakage from the circular flow?", "Saving", ["Investment", "Exports", "Government spending"], "Money leaves the spending stream."],
      ["A car factory closes and its workers lack skills for new industries. What unemployment is this?", "Structural", ["Cyclical", "Frictional", "Seasonal"], "A skills mismatch."],
      ["Unemployment rises during a recession. What type is this?", "Cyclical", ["Structural", "Frictional", "Seasonal"], "Linked to the business cycle."],
      ["A graduate is between jobs for a few weeks. What type of unemployment?", "Frictional", ["Structural", "Cyclical", "Seasonal"], "Short-term job searching."],
      ["What does the CPI measure?", "Changes in the general price level", ["The number of jobs created", "The value of exports", "The size of the population"], "Used to measure inflation."],
      ["Which is a non-material living standard?", "Access to clean air", ["Household income", "Owning a car", "Size of a house"], "Not measured in money."],
      ["How might economic growth harm non-material living standards?", "Through more pollution and environmental damage", ["By raising the average incomes of households", "By creating many more jobs across the economy", "By improving technology used in production"], "A key trade-off."],
      ["What is economic growth?", "The percentage increase in real GDP", ["A rise in the general price level", "A fall in unemployment", "An increase in the population"], "More output over time."]
    ] });

  /* ===================== MODERN HISTORY ===================== */
  add({ id: "h11m1", unit: "Modern History", code: "VCE Modern History Unit 1 · Change and conflict", icon: "💥", title: "Empires and the First World War",
    learn: ["The world in 1900: empires and imperialism", "Long-term causes of WWI (MAIN)", "The trigger: Sarajevo, 1914", "Consequences of the war"],
    html: `<h3>The world in 1900</h3><p>European empires (Britain, France, Germany, Austria-Hungary, Russia) controlled much of the world. Rivalry for colonies, trade and prestige was intense.</p>
      <h3>Causes of WWI: MAIN</h3><table class="tbtable"><tr><th>Militarism</th><td>arms races, especially the Anglo-German naval race</td></tr><tr><th>Alliances</th><td>Triple Entente vs Triple Alliance</td></tr><tr><th>Imperialism</th><td>competition for colonies</td></tr><tr><th>Nationalism</th><td>intense national pride; Slavic nationalism in the Balkans</td></tr></table>
      <h3>The trigger</h3><p>On 28 June 1914, Archduke Franz Ferdinand of Austria-Hungary was assassinated in Sarajevo by Gavrilo Princip. Alliances turned a regional crisis into a world war.</p>
      <h3>Consequences</h3><p>Around 20 million deaths, the collapse of four empires (German, Austro-Hungarian, Russian, Ottoman), the Treaty of Versailles and the League of Nations (1920).</p>
      <div class="tip">💡 Distinguish long-term causes (conditions) from short-term triggers (events).</div>`,
    bank: [
      ["What does MAIN stand for in the causes of WWI?", "Militarism, Alliances, Imperialism, Nationalism", ["Money, Armies, Industry, Navies", "Monarchy, Agriculture, Immigration, Navies", "Markets, Allies, Invasion, Neutrality"], "Four long-term causes."],
      ["Whose assassination triggered WWI?", "Archduke Franz Ferdinand", ["Tsar Nicholas II", "Kaiser Wilhelm II", "King George V"], "Sarajevo, 28 June 1914."],
      ["Which countries made up the Triple Entente?", "Britain, France and Russia", ["Germany, Austria-Hungary and Italy", "Britain, Germany and Russia", "France, Italy and Japan"], "Opposed the Triple Alliance."],
      ["What was the Anglo-German naval race an example of?", "Militarism", ["Imperialism", "Isolationism", "Socialism"], "Building ever-larger fleets."],
      ["Which empire did NOT collapse because of WWI?", "The British Empire", ["The Russian Empire", "The Ottoman Empire", "The Austro-Hungarian Empire"], "Britain's empire survived, though weakened."],
      ["How did alliances help turn a local crisis into a world war?", "They drew allied countries into the conflict", ["They prevented any country from fighting", "They made the war end quickly", "They kept the war inside the Balkans"], "Mutual defence obligations."],
      ["What was the League of Nations?", "An international body set up to keep peace", ["A military alliance against Germany", "A trade deal between empires", "A sports competition for nations"], "Founded in 1920."],
      ["Which is a short-term trigger rather than a long-term cause?", "The assassination in Sarajevo", ["The naval arms race", "Competition for colonies", "Growing nationalism"], "A specific event."],
      ["What is imperialism?", "Extending a country's power through colonies", ["Avoiding all involvement in foreign affairs", "Sharing political power with the workers", "Electing every leader by popular vote"], "Building an empire."],
      ["Who assassinated Franz Ferdinand?", "Gavrilo Princip", ["Vladimir Lenin", "Benito Mussolini", "Leon Trotsky"], "A Bosnian Serb nationalist."]
    ] });

  add({ id: "h11m2", unit: "Modern History", code: "VCE Modern History Unit 1 · Change and conflict", icon: "🚩", title: "Revolution in Russia",
    learn: ["Russia under the Tsar", "The February and October revolutions of 1917", "Lenin and the Bolsheviks", "Stalin's USSR"],
    html: `<h3>Before 1917</h3><p>Tsar Nicholas II ruled as an autocrat over a mostly poor peasant population. Defeats in WWI, food shortages and inflation fuelled anger.</p>
      <h3>1917</h3><table class="tbtable"><tr><th>February Revolution</th><td>strikes and mutinies; the Tsar abdicates; a Provisional Government takes over</td></tr><tr><th>October Revolution</th><td>the Bolsheviks, led by Lenin, seize power promising 'Peace, Land and Bread'</td></tr></table>
      <h3>After the revolution</h3><p>A civil war (1918–21) between the Bolshevik Reds and anti-Bolshevik Whites ended in Bolshevik victory and the creation of the USSR (1922).</p>
      <h3>Stalin</h3><p>After Lenin's death in 1924, Stalin rose to power. He launched Five-Year Plans (rapid industrialisation), forced collectivisation of farms (leading to famine), and the Great Terror purges (1936–38).</p>
      <div class="tip">💡 Ideology matters: communism aimed for a classless society with collective ownership.</div>`,
    bank: [
      ["Who was the last Tsar of Russia?", "Nicholas II", ["Alexander III", "Peter the Great", "Ivan IV"], "He abdicated in 1917."],
      ["What happened in the February Revolution of 1917?", "The Tsar abdicated", ["The Bolsheviks seized power", "Stalin became leader", "Russia won WWI"], "A Provisional Government took over."],
      ["Who led the Bolsheviks in the October Revolution?", "Vladimir Lenin", ["Joseph Stalin", "Nicholas II", "Alexander Kerensky"], "October 1917."],
      ["What was the Bolshevik slogan?", "Peace, Land and Bread", ["Liberty, Equality, Fraternity", "Blood and Iron", "Workers of the World, Relax"], "It appealed to war-weary, hungry Russians."],
      ["Who fought the Russian Civil War?", "The Reds and the Whites", ["Russia and Germany", "Lenin and Stalin", "The Tsar and Britain"], "Bolsheviks vs anti-Bolsheviks."],
      ["When was the USSR created?", "1922", ["1905", "1917", "1945"], "After the civil war."],
      ["What were Stalin's Five-Year Plans?", "Programs of rapid industrialisation", ["Plans to restore the Tsar", "Treaties with Western nations", "Programs to cut army spending"], "Heavy industry was prioritised."],
      ["What did forced collectivisation lead to?", "Widespread famine", ["A huge food surplus", "Free elections", "The end of communism"], "Millions died, especially in Ukraine."],
      ["What was the Great Terror?", "Stalin's purges of perceived enemies", ["A natural disaster in Siberia", "A war with Japan", "A Tsarist uprising"], "1936–38."],
      ["What did communist ideology aim for?", "A classless society with shared ownership", ["Rule by a hereditary monarch", "Free markets with private ownership", "Government by religious leaders"], "Based on Marx's ideas."]
    ] });

  add({ id: "h11m3", unit: "Modern History", code: "VCE Modern History Unit 1 · Change and conflict", icon: "🦅", title: "Fascism and Nazism",
    learn: ["Features of fascism", "Mussolini's Italy", "Hitler's rise to power", "Life in Nazi Germany"],
    html: `<h3>Fascism</h3><p>Extreme nationalism, a single all-powerful leader, glorification of the state and military, and suppression of opposition. Opposed to communism and liberal democracy.</p>
      <h3>Italy</h3><p>Mussolini's Fascists took power after the March on Rome (1922) and turned Italy into a dictatorship.</p>
      <h3>Germany</h3><table class="tbtable"><tr><th>1919–1929</th><td>Weimar Republic struggles: Versailles resentment, hyperinflation (1923)</td></tr><tr><th>1929–1932</th><td>Depression; Nazi vote surges</td></tr><tr><th>Jan 1933</th><td>Hitler appointed Chancellor</td></tr><tr><th>Mar 1933</th><td>Enabling Act lets Hitler make laws without parliament</td></tr></table>
      <h3>Nazi rule</h3><p>Propaganda (Goebbels), the Gestapo, control of youth (Hitler Youth), persecution of Jews and other groups, and rearmament.</p>
      <div class="tip">💡 Ask why democracy failed: economic crisis, fear of communism and weak institutions all mattered.</div>`,
    bank: [
      ["Which is a feature of fascism?", "Extreme nationalism and one all-powerful leader", ["Free elections with many competing parties", "Workers collectively owning all businesses", "A strict separation of powers in government"], "Authoritarian and nationalist."],
      ["What was the March on Rome (1922)?", "Mussolini's move to seize power", ["A peace protest against WWI", "Hitler's invasion of Italy", "A strike by Italian workers"], "It led to Fascist rule."],
      ["When was Hitler appointed Chancellor?", "January 1933", ["November 1918", "October 1929", "September 1939"], "Appointed by President Hindenburg."],
      ["What did the Enabling Act (1933) allow?", "Hitler to make laws without parliament", ["Jewish Germans to become full citizens", "Free elections to continue as normal", "Germany to leave the League of Nations"], "It ended democracy."],
      ["What was hyperinflation in Weimar Germany?", "Prices rising so fast money became worthless", ["Rapid growth in the number of jobs", "A fall in the price of all goods", "A sharp rise in exports to other nations"], "1923."],
      ["Who ran Nazi propaganda?", "Joseph Goebbels", ["Hermann Göring", "Heinrich Himmler", "Rudolf Hess"], "Minister of Propaganda."],
      ["How did the Depression help the Nazis?", "Desperate voters turned to extreme parties", ["It made Germany very wealthy", "It ended the Treaty of Versailles", "It made communism more popular than ever"], "Unemployment soared."],
      ["What was the Gestapo?", "The Nazi secret police", ["A German army division", "A youth organisation", "A political party"], "It crushed opposition."],
      ["What was the purpose of the Hitler Youth?", "To indoctrinate young people", ["To train new school teachers", "To run elections in each town", "To feed the poor in the cities"], "Shaping loyalty from childhood."],
      ["Which ideology did fascists strongly oppose?", "Communism", ["Nationalism", "Militarism", "Authoritarianism"], "Fascists presented themselves as a barrier to it."]
    ] });

  add({ id: "h11m4", unit: "Modern History", code: "VCE Modern History Unit 2 · The changing world order", icon: "🧊", title: "The Cold War",
    learn: ["Origins of the Cold War", "Containment and the arms race", "Crises: Berlin, Korea, Cuba", "The end of the Cold War"],
    html: `<h3>Two superpowers</h3><p>After WWII the USA (capitalist democracy) and USSR (communist one-party state) became rivals. They never fought directly, but competed through alliances, propaganda, arms and proxy wars.</p>
      <h3>Key events</h3><table class="tbtable"><tr><th>1946</th><td>Churchill's 'Iron Curtain' speech</td></tr><tr><th>1947</th><td>Truman Doctrine: containment of communism</td></tr><tr><th>1948–49</th><td>Berlin Blockade and Airlift</td></tr><tr><th>1949</th><td>NATO formed; USSR tests an atomic bomb</td></tr><tr><th>1950–53</th><td>Korean War</td></tr><tr><th>1961</th><td>Berlin Wall built</td></tr><tr><th>Oct 1962</th><td>Cuban Missile Crisis</td></tr><tr><th>Nov 1989</th><td>Berlin Wall falls</td></tr><tr><th>Dec 1991</th><td>USSR dissolves</td></tr></table>
      <h3>Concepts</h3><p><b>Containment</b>: stopping communism spreading. <b>Domino theory</b>: if one country fell to communism, neighbours would follow. <b>MAD</b>: mutually assured destruction deterred nuclear war.</p>
      <div class="tip">💡 A proxy war is fought by others on behalf of the superpowers, like Korea and Vietnam.</div>`,
    bank: [
      ["What was the Truman Doctrine?", "A US policy of containing communism", ["A Soviet plan to rebuild Europe", "A treaty ending WWII", "A UN human rights charter"], "1947."],
      ["What was the Cuban Missile Crisis?", "A 1962 standoff over Soviet missiles in Cuba", ["A 1948 Soviet blockade of the city of Berlin", "A long war between Cuba and the United States", "The building of the Berlin Wall across the city"], "The closest the world came to nuclear war."],
      ["When did the Berlin Wall fall?", "1989", ["1961", "1945", "1991"], "November 1989."],
      ["When did the USSR dissolve?", "1991", ["1989", "1945", "1962"], "December 1991."],
      ["What is a proxy war?", "A conflict where superpowers back opposing sides", ["A war that is fought only with nuclear weapons", "A war that lasts for less than a single year", "A war that is fought entirely at sea by navies"], "e.g. Korea, Vietnam."],
      ["What is the domino theory?", "If one country fell to communism, others would follow", ["Countries should all trade freely with each other", "Wars should only be fought one at a time", "Nuclear weapons should be banned worldwide"], "Used to justify intervention."],
      ["What did MAD stand for?", "Mutually assured destruction", ["Military alliance defence", "Massive arms deployment", "Mutual aid doctrine"], "Nuclear deterrence."],
      ["Who gave the 'Iron Curtain' speech in 1946?", "Winston Churchill", ["Harry Truman", "Joseph Stalin", "John F. Kennedy"], "Describing the divide in Europe."],
      ["What was the Berlin Airlift?", "Allied flights supplying West Berlin in a blockade", ["Soviet bombing raids over West Berlin", "The evacuation of all Berliners to the West", "A peace conference held in East Berlin"], "1948–49."],
      ["Which military alliance was formed by Western nations in 1949?", "NATO", ["The Warsaw Pact", "The League of Nations", "ANZUS"], "North Atlantic Treaty Organization."]
    ] });

  add({ id: "h11m5", unit: "Modern History", code: "VCE Modern History Unit 2 · The changing world order", icon: "🌍", title: "Decolonisation and challenges to the social order",
    learn: ["Independence movements after 1945", "The Vietnam War and Australia", "Movements for civil rights and women's rights", "The end of apartheid"],
    html: `<h3>Decolonisation</h3><p>After WWII, weakened European powers lost their empires. India and Pakistan became independent in 1947 after Gandhi's non-violent campaign. Ghana (1957) was the first sub-Saharan African colony to win independence. Some independence came through war, as in Algeria (1962).</p>
      <h3>Vietnam</h3><p>Vietnamese nationalists defeated France at Dien Bien Phu (1954). The USA then fought to stop communist North Vietnam from uniting the country. Australia sent troops (combat forces from 1965), with conscription by birthday ballot. Large Moratorium protests (1970) opposed the war. Saigon fell in 1975.</p>
      <h3>Social movements</h3><ul><li>Women's liberation (1960s–70s): equal pay, reproductive rights, workplace equality</li><li>Civil rights movements in the USA and Australia</li><li>Anti-war and environmental movements</li></ul>
      <h3>South Africa</h3><p>Apartheid enforced racial segregation from 1948. After international pressure and resistance, Nelson Mandela was released in 1990 and elected president in 1994.</p>
      <div class="tip">💡 Ask who challenged the existing order, how, and how much really changed.</div>`,
    bank: [
      ["When did India gain independence?", "1947", ["1919", "1962", "1975"], "Along with Pakistan."],
      ["Which leader is known for non-violent resistance to British rule in India?", "Mahatma Gandhi", ["Nelson Mandela", "Ho Chi Minh", "Jawaharlal Nehru's father"], "Civil disobedience."],
      ["What was the significance of Dien Bien Phu (1954)?", "France was defeated in Vietnam", ["The USA invaded North Vietnam", "Australia sent its first troops", "Saigon fell to communist forces"], "It ended French rule in Indochina."],
      ["How were Australian men selected for conscription in the Vietnam era?", "A birthday ballot", ["A school exam", "Volunteers only", "Random street checks"], "Dates of birth were drawn."],
      ["What were the Moratorium marches of 1970?", "Mass protests against the Vietnam War", ["Celebrations of independence", "Marches supporting conscription", "Protests about rising prices"], "Huge crowds in Australian cities."],
      ["What was apartheid?", "Enforced racial segregation in South Africa", ["A trade agreement between African nations", "A Cold War military alliance in Africa", "An independence movement in British India"], "From 1948 to the early 1990s."],
      ["When was Nelson Mandela elected President of South Africa?", "1994", ["1948", "1962", "1990"], "He was released from prison in 1990."],
      ["Which was the first sub-Saharan African colony to gain independence?", "Ghana", ["Kenya", "Algeria", "South Africa"], "1957."],
      ["What did the women's liberation movement campaign for?", "Equal pay and equal rights", ["Lower taxes for businesses", "Ending all elections", "Stronger empires abroad"], "1960s–70s."],
      ["When did Saigon fall, ending the Vietnam War?", "1975", ["1954", "1965", "1989"], "North Vietnam united the country."]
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
  window.TB_HUM11 = { key: "hum11", year: 11, title: "Year 11 Humanities", short: "Humanities", icon: "🌏", curriculum: "VCE Legal Studies, Economics and Modern History Units 1 and 2 (core key knowledge)", chapters, units };
})();
