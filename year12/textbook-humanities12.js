/* Cltch Textbook: Year 12 Humanities
   Written for Cltch. Chapters follow VCE Legal Studies, Economics and History: Revolutions Units 3 and 4 (core content).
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
  add({ id: "h12l1", unit: "Legal Studies", code: "VCE Legal Studies Unit 3 · Rights and justice", icon: "⚖️", title: "The principles of justice and the criminal justice system",
    learn: ["Fairness, equality and access", "Burden and standard of proof", "Rights of the accused and of victims", "Courts, legal aid and community legal centres"],
    html: `<h3>Principles of justice</h3><table class="tbtable"><tr><th>Fairness</th><td>fair processes and a fair hearing</td></tr><tr><th>Equality</th><td>people are treated equally before the law, with extra help where needed</td></tr><tr><th>Access</th><td>people can understand their rights and use the justice system</td></tr></table>
      <h3>Criminal cases</h3><p>The prosecution (the State) has the <b>burden of proof</b> and must prove guilt <b>beyond reasonable doubt</b>. Offences are summary (minor, Magistrates' Court) or indictable (serious, may go to the County or Supreme Court after a committal proceeding).</p>
      <h3>Rights</h3><table class="tbtable"><tr><th>Accused</th><td>presumption of innocence, trial without unreasonable delay, trial by jury for indictable offences (if pleading not guilty)</td></tr><tr><th>Victims</th><td>to be informed of proceedings, to give a victim impact statement, to be protected from unnecessary contact with the accused</td></tr></table>
      <h3>Help</h3><p>Victoria Legal Aid (VLA) offers free legal information and funds lawyers for eligible people. Community legal centres (CLCs) give free advice, often for disadvantaged groups. The Office of Public Prosecutions prosecutes serious crimes.</p>
      <div class="tip">💡 Link every example to a principle: 'This upholds access because…'</div>`,
    bank: [
      ["Who carries the burden of proof in a criminal case?", "The prosecution", ["The accused", "The jury", "The judge"], "The State must prove guilt."],
      ["What is the standard of proof in criminal cases?", "Beyond reasonable doubt", ["On the balance of probabilities", "Beyond any possible doubt", "More likely than not"], "A high standard."],
      ["Which principle is about people understanding and using the justice system?", "Access", ["Equality", "Fairness", "Precedent"], "Includes cost and knowledge."],
      ["Which court hears most summary offences?", "Magistrates' Court", ["High Court", "County Court", "Court of Appeal"], "The lowest Victorian court."],
      ["What is a committal proceeding?", "A hearing to test if there's enough evidence for trial", ["The final sentencing hearing for an offender", "An appeal heard by the High Court of Australia", "A mediation between two parties in a dispute"], "For indictable offences."],
      ["What does Victoria Legal Aid do?", "Provides legal help and funds lawyers for eligible people", ["Prosecutes every serious criminal offence in Victoria", "Makes new laws for the state of Victoria", "Decides criminal cases in the Supreme Court"], "It supports access."],
      ["Which is a right of victims?", "Being kept informed about the case", ["Choosing the accused's sentence", "Sitting on the jury in the trial", "Deciding the verdict with the judge"], "Under the Victims' Charter."],
      ["What is an indictable offence?", "A serious offence that may go before a jury", ["A minor offence with an on-the-spot fine", "A civil dispute between two neighbours", "A breach of contract between businesses"], "e.g. murder, armed robbery."],
      ["Why does the presumption of innocence matter?", "The accused is treated as innocent until proven guilty", ["It lets police skip gathering evidence", "It guarantees the accused will be found not guilty", "It means victims can't give evidence"], "It protects against wrongful conviction."],
      ["Which principle is upheld when an interpreter is provided?", "Equality", ["Precedent", "Separation of powers", "Bicameralism"], "It levels the playing field."]
    ] });

  add({ id: "h12l2", unit: "Legal Studies", code: "VCE Legal Studies Unit 3 · Rights and justice", icon: "👩‍⚖️", title: "Criminal trials, juries and sanctions",
    learn: ["Plea negotiations", "The role of the judge, jury and parties", "Purposes of sanctions", "Fines, community correction orders and imprisonment"],
    html: `<h3>Plea negotiations</h3><p>Pre-trial discussions where the accused may plead guilty to fewer or less serious charges. They save time and spare victims a trial, but may seem lenient.</p>
      <h3>Roles at trial</h3><table class="tbtable"><tr><th>Judge</th><td>ensures a fair trial, rules on evidence, directs the jury, sentences</td></tr><tr><th>Jury (12)</th><td>decides guilty or not guilty; must be unanimous or, for many offences, a majority of 11 after at least 6 hours</td></tr><tr><th>Parties</th><td>prosecution and defence present evidence and argument</td></tr></table>
      <h3>Purposes of sanctions</h3><table class="tbtable"><tr><th>Punishment</th><td>penalise the offender</td></tr><tr><th>Deterrence</th><td>discourage the offender (specific) and others (general)</td></tr><tr><th>Denunciation</th><td>show society's disapproval</td></tr><tr><th>Protection</th><td>keep the community safe</td></tr><tr><th>Rehabilitation</th><td>address causes of offending</td></tr></table>
      <h3>Sanctions</h3><p>Fines, community correction orders (CCOs) with conditions like unpaid work, and imprisonment (the last resort). Courts weigh aggravating and mitigating factors.</p>
      <div class="tip">💡 Majority verdicts aren't allowed for murder, treason and some serious drug offences.</div>`,
    bank: [
      ["How many jurors sit on a Victorian criminal trial?", "12", ["6", "8", "15"], "Civil trials use 6."],
      ["What is a plea negotiation?", "Pre-trial talks that may lead to a guilty plea", ["A request to the High Court to hear an appeal", "A jury discussing its verdict in private", "A meeting held to set the trial's start date"], "Saves time and cost."],
      ["Which purpose of sanctions aims to discourage the wider community?", "General deterrence", ["Specific deterrence", "Rehabilitation", "Protection"], "General = others."],
      ["Which sanction is meant to be a last resort?", "Imprisonment", ["A fine", "A community correction order", "A good behaviour bond"], "The most severe."],
      ["What is the main role of the jury in a criminal trial?", "To decide whether the accused is guilty", ["To decide the sentence", "To question witnesses directly", "To rule on what evidence is allowed"], "Judges sentence."],
      ["Which purpose focuses on addressing the causes of offending?", "Rehabilitation", ["Denunciation", "Punishment", "General deterrence"], "e.g. drug treatment."],
      ["A CCO can include…", "Unpaid community work", ["A prison sentence", "A jury trial", "A lifetime licence ban only"], "Conditions tailored to the offender."],
      ["What is a mitigating factor?", "Something that may reduce a sentence", ["Something that may increase a sentence", "The verdict of the jury", "The maximum penalty set by parliament"], "e.g. remorse, guilty plea."],
      ["What does 'denunciation' mean as a purpose of sanctions?", "Showing society's disapproval of the crime", ["Removing the offender from society", "Paying the victim compensation", "Encouraging the offender to study"], "A public condemnation."],
      ["Which is a criticism of plea negotiations?", "They can seem to let offenders off lightly", ["They take longer than a trial", "They always need a jury", "They're only used for minor crimes"], "Victims may feel justice isn't done."]
    ] });

  add({ id: "h12l3", unit: "Legal Studies", code: "VCE Legal Studies Unit 3 · Rights and justice", icon: "🤝", title: "The civil justice system and remedies",
    learn: ["Burden and standard of proof in civil cases", "Consumer Affairs Victoria, VCAT and courts", "Mediation, conciliation and arbitration", "Damages, injunctions and class actions"],
    html: `<h3>Civil basics</h3><p>The <b>plaintiff</b> sues the <b>defendant</b>, and must prove the case <b>on the balance of probabilities</b>.</p>
      <h3>Dispute resolution bodies</h3><table class="tbtable"><tr><th>Consumer Affairs Victoria</th><td>free help resolving consumer and tenancy disputes</td></tr><tr><th>VCAT</th><td>a tribunal for disputes like consumer, tenancy and building matters; cheaper and less formal than courts</td></tr><tr><th>Courts</th><td>complex or high-value disputes; can make binding decisions</td></tr></table>
      <h3>Dispute resolution methods</h3><table class="tbtable"><tr><th>Mediation</th><td>a mediator helps parties reach their own agreement</td></tr><tr><th>Conciliation</th><td>a conciliator can suggest solutions</td></tr><tr><th>Arbitration</th><td>an arbitrator makes a binding decision</td></tr></table>
      <h3>Remedies</h3><table class="tbtable"><tr><th>Compensatory damages</th><td>money to restore the plaintiff's position</td></tr><tr><th>Nominal damages</th><td>a small sum to recognise a right was infringed</td></tr><tr><th>Exemplary damages</th><td>to punish especially bad conduct</td></tr><tr><th>Injunction</th><td>an order to do or stop doing something</td></tr></table>
      <p>Class actions let a group with similar claims sue together, improving access.</p>
      <div class="tip">💡 Remember who decides: mediator (no one), conciliator (suggests), arbitrator (decides).</div>`,
    bank: [
      ["What is the standard of proof in a civil case?", "On the balance of probabilities", ["Beyond reasonable doubt", "Beyond all possible doubt", "Proof by confession only"], "More likely than not."],
      ["Who brings a civil action?", "The plaintiff", ["The prosecution", "The defendant", "The jury"], "They claim a wrong was done."],
      ["In which method does a third party make a binding decision?", "Arbitration", ["Mediation", "Conciliation", "Negotiation"], "The arbitrator decides."],
      ["How does conciliation differ from mediation?", "The conciliator can suggest solutions", ["The conciliator makes a binding ruling", "Conciliation always needs a jury", "Mediation is only for criminal cases"], "More active role."],
      ["What is VCAT?", "A tribunal that resolves civil disputes", ["Victoria's highest criminal court", "A government department making laws", "A police unit for traffic offences"], "Victorian Civil and Administrative Tribunal."],
      ["What is the purpose of compensatory damages?", "To restore the plaintiff's earlier position", ["To punish the defendant very harshly", "To recognise a minor technical breach", "To stop the defendant doing something"], "Make good the loss."],
      ["What is an injunction?", "A court order to do or stop doing something", ["A sum of money paid to the plaintiff", "An appeal to a higher court", "A type of criminal sanction"], "e.g. stop building a fence."],
      ["How do class actions improve access to justice?", "A group can sue together, sharing costs", ["They speed up criminal trials", "They let one person sue many times", "They remove the need for evidence"], "Collective action."],
      ["Which body offers free help with consumer disputes?", "Consumer Affairs Victoria", ["The High Court", "The Office of Public Prosecutions", "The Court of Appeal"], "CAV."],
      ["When are exemplary damages awarded?", "To punish particularly bad conduct", ["Whenever a plaintiff wins", "Only in criminal cases", "When the loss can't be measured"], "Also called punitive damages."]
    ] });

  add({ id: "h12l4", unit: "Legal Studies", code: "VCE Legal Studies Unit 4 · The people, the law and reform", icon: "🏛️", title: "Parliament, the Constitution and the courts",
    learn: ["The Crown and the Houses of Parliament", "Division of law-making powers and section 109", "Checks on parliament: separation of powers and express rights", "Courts and law-making: precedent and statutory interpretation"],
    html: `<h3>Parliament</h3><p>Commonwealth and Victorian parliaments are <b>bicameral</b> (two houses). Bills pass both houses and receive royal assent from the Crown's representative (the Governor-General or the Governor).</p>
      <h3>Division of powers</h3><table class="tbtable"><tr><th>Exclusive</th><td>only the Commonwealth (e.g. currency, defence forces)</td></tr><tr><th>Concurrent</th><td>shared (e.g. taxation, marriage)</td></tr><tr><th>Residual</th><td>left to the states (e.g. most criminal law, education)</td></tr></table><p><b>Section 109</b>: if Commonwealth and state laws are inconsistent, the Commonwealth law prevails to the extent of the inconsistency.</p>
      <h3>Checks on parliament</h3><p>Separation of powers (legislative, executive, judicial), the High Court's role in interpreting the Constitution, and express rights such as s 80 (jury trial for Commonwealth indictable offences), s 92 (free trade between states), s 116 (freedom of religion) and s 117 (no discrimination based on state of residence).</p>
      <h3>Courts making law</h3><p>Courts make law through <b>precedent</b> (the ratio decidendi binds lower courts in the same hierarchy) and <b>statutory interpretation</b>. Parliament can override court-made law by passing legislation.</p>
      <div class="tip">💡 Obiter dicta ('things said by the way') are persuasive, not binding.</div>`,
    bank: [
      ["What does 'bicameral' mean?", "Having two houses of parliament", ["Having two premiers at once", "Having two separate courts", "Having two constitutions"], "e.g. House of Representatives and Senate."],
      ["What does section 109 of the Constitution do?", "Makes Commonwealth law prevail over inconsistent state law", ["Gives the states full control of the defence forces", "Creates the High Court as Australia's top court", "Protects freedom of religion from federal laws"], "Resolves conflicts."],
      ["Which is an exclusive Commonwealth power?", "Issuing currency", ["Criminal law", "Education", "Taxation"], "Only the Commonwealth can."],
      ["What are residual powers?", "Powers left to the states", ["Powers shared by both levels", "Powers held by the High Court", "Powers lost after a referendum"], "Not listed in the Constitution."],
      ["Which section protects freedom of religion from Commonwealth laws?", "Section 116", ["Section 80", "Section 92", "Section 109"], "An express right."],
      ["What is the ratio decidendi?", "The legal reasoning behind a decision, which can bind", ["A comment made by the way, which is not binding", "The verdict delivered by the jury", "The penalty given to the offender"], "The binding part of precedent."],
      ["How can parliament respond to a court-made law it disagrees with?", "Pass legislation to override it", ["Appeal to the Governor-General", "Fire the judges involved", "Hold a new trial itself"], "Parliament is supreme over common law."],
      ["What is the purpose of the separation of powers?", "To prevent any one body holding too much power", ["To give judges the power to make all laws", "To merge parliament and the courts", "To let police write legislation"], "A check on power."],
      ["Who gives royal assent to Victorian bills?", "The Governor", ["The Premier", "The Chief Justice", "The Prime Minister"], "The Crown's state representative."],
      ["What is statutory interpretation?", "Courts deciding what an Act means", ["Parliament writing a brand-new statute", "Police enforcing a statute on the street", "A referendum held to change a statute"], "Applying legislation to a case."]
    ] });

  add({ id: "h12l5", unit: "Legal Studies", code: "VCE Legal Studies Unit 4 · The people, the law and reform", icon: "📢", title: "Law reform and constitutional reform",
    learn: ["Reasons for law reform", "How individuals and groups influence change", "The Victorian Law Reform Commission", "Referendums and the 1967 referendum"],
    html: `<h3>Why reform the law?</h3><p>Laws must keep up with changing values, technology and circumstances, and fix laws that are unfair or ineffective.</p>
      <h3>How people influence reform</h3><table class="tbtable"><tr><th>Petitions</th><td>formal requests to parliament</td></tr><tr><th>Demonstrations</th><td>public protests raising awareness</td></tr><tr><th>Courts</th><td>test cases that highlight problems with the law</td></tr><tr><th>Media</th><td>traditional and social media spread campaigns quickly</td></tr></table>
      <h3>Law reform bodies</h3><p>The <b>Victorian Law Reform Commission (VLRC)</b> is an independent body that investigates areas of law, consults the public and recommends changes to parliament. Parliament doesn't have to follow its recommendations.</p>
      <h3>Changing the Constitution</h3><p>Under <b>section 128</b>, a referendum needs a <b>double majority</b>: a national majority of voters and a majority of voters in a majority of states (at least 4 of 6). Only 8 of 45 referendums have succeeded.</p>
      <p>The <b>1967 referendum</b> removed s 127 (so Aboriginal people were counted in the census) and changed s 51(xxvi) so the Commonwealth could make laws for Aboriginal and Torres Strait Islander peoples.</p>
      <div class="tip">💡 A referendum is the ONLY way to change the words of the Constitution.</div>`,
    bank: [
      ["What is a double majority?", "A national majority plus a majority in 4+ states", ["Two thirds of both houses of parliament", "A majority of voters in every single state", "Two separate votes held a year apart"], "Section 128."],
      ["What does the Victorian Law Reform Commission do?", "Investigates and recommends changes to the law", ["Passes new Acts of parliament for Victoria", "Hears appeals from the County Court", "Enforces laws as part of Victoria Police"], "It's independent and advisory."],
      ["Must parliament follow VLRC recommendations?", "No, they are only recommendations", ["Yes, they become law automatically", "Only if the High Court agrees", "Only if a referendum is held"], "Parliament decides."],
      ["What did the 1967 referendum change?", "Aboriginal people were counted and covered by federal law", ["All women across Australia gained the right to vote", "Australia became a republic led by a president", "The High Court became Australia's top appeal court"], "s 127 removed, s 51(xxvi) amended."],
      ["What is the only way to change the words of the Constitution?", "A referendum", ["A High Court decision", "A new Act of parliament", "A royal commission"], "Section 128."],
      ["How do demonstrations influence law reform?", "They raise awareness and pressure parliament", ["They directly change the law on the day", "They replace the need to hold elections", "They let courts write brand-new statutes"], "Visibility creates pressure."],
      ["Why can social media be powerful for law reform?", "It spreads campaigns quickly to many people", ["It is the only legal way to petition", "It guarantees parliament will act", "It removes the need for evidence"], "Reach and speed."],
      ["Approximately how many federal referendums have succeeded?", "8 of 45", ["30 of 45", "Every one held", "None at all"], "Changing the Constitution is hard."],
      ["Which is a reason laws may need reform?", "Changes in technology", ["Judges being on holiday", "A low number of petitions", "Parliament meeting too often"], "e.g. laws on drones or AI."],
      ["How can a court case lead to law reform?", "It can expose a problem for parliament to fix", ["It forces a national referendum to be held", "It automatically repeals the old Act", "It creates a brand-new state parliament"], "Test cases draw attention."]
    ] });

  /* ===================== ECONOMICS ===================== */
  add({ id: "h12e1", unit: "Economics", code: "VCE Economics Unit 3 · Australia's economic prosperity", icon: "🛒", title: "The market system and government intervention",
    learn: ["How the price mechanism allocates resources", "Demand, supply and price elasticity", "Market failure", "Government intervention"],
    html: `<h3>The price mechanism</h3><p>In a market economy, prices signal where resources should go. Shortages push prices up; surpluses push them down, moving the market to equilibrium.</p>
      <h3>Price elasticity of demand</h3><table class="tbtable"><tr><th>Elastic</th><td>quantity demanded changes a lot when price changes (many substitutes, luxuries)</td></tr><tr><th>Inelastic</th><td>quantity changes little (necessities, few substitutes, e.g. petrol)</td></tr></table>
      <h3>Market failure</h3><table class="tbtable"><tr><th>Public goods</th><td>non-excludable, non-rival (e.g. street lighting)</td></tr><tr><th>Externalities</th><td>costs or benefits to third parties (pollution, vaccination)</td></tr><tr><th>Asymmetric information</th><td>one side knows more</td></tr><tr><th>Common access resources</th><td>overused shared resources (fish stocks)</td></tr></table>
      <h3>Intervention</h3><p>Taxes on negative externalities, subsidies for positive ones, regulation and direct provision of public goods.</p>
      <div class="tip">💡 Efficiency has types: allocative (making what people want most), productive (lowest cost) and dynamic (adapting over time).</div>`,
    bank: [
      ["What happens to price when there's a shortage?", "It rises", ["It falls", "It stays fixed", "It drops to zero"], "Excess demand pushes price up."],
      ["Demand for petrol is usually…", "Price inelastic", ["Perfectly elastic", "Highly elastic", "Not affected by price"], "Few substitutes in the short run."],
      ["Which is a public good?", "Street lighting", ["A takeaway pizza", "A private car", "A concert ticket"], "Non-excludable and non-rival."],
      ["Pollution from a factory affecting nearby residents is a…", "Negative externality", ["Positive externality", "Public good", "Price ceiling"], "A cost to third parties."],
      ["What is asymmetric information?", "One party knows more than the other", ["Both parties know everything", "Prices are the same everywhere", "Goods have no substitutes"], "e.g. used car sellers."],
      ["How might government reduce a negative externality?", "Tax the activity causing it", ["Subsidise the activity", "Remove all regulations", "Lower its price"], "Makes producers bear the cost."],
      ["What is allocative efficiency?", "Producing what consumers value most", ["Producing at the lowest cost", "Adapting to change over time", "Using every resource fully"], "Resources go to their best use."],
      ["Overfishing in open oceans is an example of…", "A common access resource problem", ["A public good being provided", "A positive externality", "Perfect competition"], "Shared resources get overused."],
      ["Which factor makes demand more elastic?", "Many close substitutes", ["The good is a necessity", "It's a tiny share of income", "It's habit-forming"], "Easy to switch."],
      ["What does the price mechanism do?", "Signals how resources should be allocated", ["Sets all prices by government order", "Stops all trade from happening in markets", "Fixes the wages for every job in the country"], "Prices carry information."]
    ] });

  add({ id: "h12e2", unit: "Economics", code: "VCE Economics Unit 3 · Australia's economic prosperity", icon: "📈", title: "Aggregate demand, aggregate supply and the business cycle",
    learn: ["Aggregate demand: C + I + G + (X − M)", "Factors affecting aggregate demand", "Factors affecting aggregate supply", "The business cycle"],
    html: `<h3>Aggregate demand (AD)</h3>${eg("AD = C + I + G + (X − M): consumption, investment, government spending, net exports")}<p>Factors: interest rates, consumer and business confidence, household wealth, the exchange rate, overseas growth, government budget.</p>
      <h3>Aggregate supply (AS)</h3><p>Factors: productivity, cost of inputs (wages, energy), population and skilled migration, technology, weather and natural disasters, global supply chains.</p>
      <h3>Business cycle</h3>${flow(["Expansion", "Peak / boom", "Contraction", "Trough"])}<p>A recession is commonly defined as two consecutive quarters of negative real GDP growth.</p>
      <h3>Effects</h3><table class="tbtable"><tr><th>AD rises too fast</th><td>demand-inflation</td></tr><tr><th>AS falls</th><td>cost-inflation and lower output</td></tr></table>
      <div class="tip">💡 Interest rate rises cut AD through borrowing, spending and the exchange rate.</div>`,
    bank: [
      ["What is the AD formula?", "C + I + G + (X − M)", ["C + S + T + M", "I − S + G − T", "X + M − C − G"], "The total spending in an economy."],
      ["Which component of AD is the largest in Australia?", "Household consumption", ["Government spending", "Net exports", "Business investment"], "Around half of GDP."],
      ["Higher consumer confidence will usually…", "Increase AD", ["Decrease AD", "Reduce AS", "Have no effect"], "People spend more."],
      ["A drought reducing farm output affects…", "Aggregate supply", ["Aggregate demand only", "The cash rate directly", "Net exports only through imports"], "It's a supply-side shock."],
      ["What is a recession commonly defined as?", "Two quarters in a row of falling real GDP", ["Any rise at all in the unemployment rate", "A fall in the share market over one week", "A single year of high inflation"], "A common rule of thumb."],
      ["Demand-inflation is caused by…", "AD growing faster than AS", ["Rising import costs", "A fall in consumer spending", "Lower wages across the economy"], "Too much spending."],
      ["Which factor increases AS?", "Improved productivity", ["Higher energy prices", "A natural disaster", "Rising wage costs without productivity"], "More output from the same inputs."],
      ["What is the phase after a peak?", "Contraction", ["Expansion", "Recovery", "Trough"], "Growth slows or falls."],
      ["A depreciation of the Australian dollar tends to…", "Increase net exports and AD", ["Decrease exports and AD", "Reduce aggregate supply directly", "Lower all prices at once"], "Exports become cheaper."],
      ["Which is a cost of production affecting AS?", "Wages", ["Consumer confidence", "Household wealth", "Overseas tourism demand"], "Input costs shift AS."]
    ] });

  add({ id: "h12e3", unit: "Economics", code: "VCE Economics Unit 3 · Australia's economic prosperity", icon: "🎯", title: "Domestic macroeconomic goals",
    learn: ["Low inflation and the CPI", "Strong and sustainable economic growth", "Full employment", "How the goals affect living standards"],
    html: `<h3>The three goals</h3><table class="tbtable"><tr><th>Low inflation</th><td>the RBA targets 2–3% CPI inflation on average over time</td></tr><tr><th>Strong and sustainable growth</th><td>real GDP growth around its long-run trend, without harming future generations</td></tr><tr><th>Full employment</th><td>unemployment at its natural rate (only frictional, structural, seasonal and hard-core)</td></tr></table>
      <h3>Measuring</h3><p>Inflation is measured by the Consumer Price Index (CPI). Unemployment rate = unemployed ÷ labour force × 100. Real GDP removes the effect of inflation.</p>
      <h3>Types of unemployment</h3><table class="tbtable"><tr><th>Cyclical</th><td>from weak AD in a downturn</td></tr><tr><th>Structural</th><td>skills mismatch from changes in the economy</td></tr><tr><th>Frictional</th><td>between jobs</td></tr><tr><th>Seasonal</th><td>regular changes through the year</td></tr></table>
      <h3>Causes of inflation</h3><p>Demand-inflation, cost-inflation and inflationary expectations.</p>
      <div class="tip">💡 Full employment doesn't mean 0% unemployment: it means no cyclical unemployment.</div>`,
    bank: [
      ["What is the RBA's inflation target?", "2–3% on average over time", ["0% every year", "5–6% per year", "Below 1% at all times"], "Measured by the CPI."],
      ["What measures inflation in Australia?", "The Consumer Price Index", ["Gross Domestic Product", "The cash rate", "The unemployment rate"], "Changes in a basket of goods."],
      ["Unemployment caused by a downturn in AD is…", "Cyclical unemployment", ["Structural unemployment", "Frictional unemployment", "Seasonal unemployment"], "It follows the cycle."],
      ["A coal miner without skills for new renewable jobs faces…", "Structural unemployment", ["Cyclical unemployment", "Seasonal unemployment", "Frictional unemployment"], "A skills mismatch."],
      ["What does 'full employment' mean?", "No cyclical unemployment", ["Zero unemployment", "Everyone working full time", "Unemployment above 10%"], "Only natural unemployment remains."],
      ["Why use real GDP rather than nominal GDP?", "It removes the effect of inflation", ["It includes the black market", "It's always a larger number", "It counts only exports"], "Measures actual output."],
      ["What does 'sustainable' growth mean?", "Growth that doesn't harm future generations", ["Growth above 10% every single year", "Growth only in the mining sector", "Growth with no new business investment"], "Environmental and economic sustainability."],
      ["Rising oil prices pushing up general prices is…", "Cost-inflation", ["Demand-inflation", "Deflation", "Disinflation"], "Higher production costs."],
      ["If 600 people are unemployed in a labour force of 12 000, the unemployment rate is…", "5%", ["6%", "0.5%", "50%"], "600 ÷ 12 000 × 100."],
      ["How does high inflation harm living standards?", "It reduces purchasing power", ["It raises everyone's real income", "It lowers interest rates", "It increases international competitiveness"], "Money buys less."]
    ] });

  add({ id: "h12e4", unit: "Economics", code: "VCE Economics Unit 3 · Australia's economic prosperity", icon: "🌏", title: "Australia and the international economy",
    learn: ["Exchange rates", "The terms of trade", "The balance of payments", "International competitiveness and trade"],
    html: `<h3>Exchange rates</h3><p>The Australian dollar's value is set by demand and supply in the foreign exchange market.</p><table class="tbtable"><tr><th>Appreciation</th><td>AUD buys more foreign currency: imports cheaper, exports dearer</td></tr><tr><th>Depreciation</th><td>AUD buys less: exports cheaper, imports dearer</td></tr></table>
      <p>Factors: interest rate differentials, commodity prices, overseas growth, investor sentiment.</p>
      <h3>Terms of trade</h3>${eg("ToT index = export price index ÷ import price index × 100")}<p>Higher commodity prices usually improve Australia's terms of trade.</p>
      <h3>Balance of payments</h3><table class="tbtable"><tr><th>Current account</th><td>trade in goods and services, plus primary and secondary income</td></tr><tr><th>Capital and financial account</th><td>flows of investment and borrowing</td></tr></table>
      <h3>Competitiveness</h3><p>Australia is more internationally competitive when its goods are cheaper or better than rivals'. Productivity, inflation relative to trading partners and the exchange rate matter.</p>
      <div class="tip">💡 A depreciation helps exporters but makes imported goods more expensive for Australians.</div>`,
    bank: [
      ["What happens to Australian exports when the AUD depreciates?", "They become cheaper overseas", ["They become more expensive", "They stop entirely", "Nothing changes"], "Foreign buyers get more AUD."],
      ["Which would likely cause the AUD to appreciate?", "Rising commodity prices", ["Lower Australian interest rates", "Weak demand for exports", "Falling investor confidence"], "More demand for AUD."],
      ["How is the terms of trade index calculated?", "Export prices ÷ import prices × 100", ["Export values − import values", "Import prices ÷ export prices × 100", "Export volumes × import volumes"], "A price ratio."],
      ["Which account records trade in goods and services?", "The current account", ["The financial account", "The capital account", "The budget account"], "Part of the balance of payments."],
      ["An improvement in the terms of trade means…", "Export prices rose relative to import prices", ["Import prices rose relative to exports", "The volume of trade fell", "The AUD lost value"], "Each export buys more imports."],
      ["Higher Australian interest rates relative to overseas tend to…", "Increase demand for the AUD", ["Decrease demand for the AUD", "Lower the terms of trade", "Reduce foreign investment"], "Investors seek higher returns."],
      ["What does international competitiveness mean?", "Selling goods abroad at good prices and quality", ["Winning more international sports events", "Having the most free trade agreements", "Banning all imports to protect local firms"], "Price and quality matter."],
      ["A rise in the AUD makes overseas holidays for Australians…", "Cheaper", ["More expensive", "Illegal", "Unchanged"], "The AUD buys more foreign currency."],
      ["Which is Australia's major export category?", "Mineral resources like iron ore", ["Electronic goods like phones", "Cars and other vehicles", "Clothing and footwear"], "Commodities dominate."],
      ["What does the capital and financial account record?", "Flows of investment and borrowing", ["Exports of services like education", "Tourism spending by Australians", "Wages paid to workers in Australia"], "Investment flows."]
    ] });

  add({ id: "h12e5", unit: "Economics", code: "VCE Economics Unit 4 · Managing the economy", icon: "💰", title: "Budgetary policy",
    learn: ["The Commonwealth budget: revenue and outlays", "Budget outcomes and budget stance", "Automatic stabilisers and discretionary changes", "Strengths and weaknesses"],
    html: `<h3>The budget</h3><table class="tbtable"><tr><th>Revenue</th><td>personal income tax, company tax, GST (collected for the states), excise</td></tr><tr><th>Outlays</th><td>social security, health, education, defence, infrastructure</td></tr></table>
      <h3>Outcome vs stance</h3><table class="tbtable"><tr><th>Outcome</th><td>surplus (revenue > outlays), deficit, or balanced</td></tr><tr><th>Stance</th><td>expansionary (adds to AD), contractionary (takes from AD), or neutral</td></tr></table>
      <h3>Two parts of the budget</h3><table class="tbtable"><tr><th>Automatic stabilisers</th><td>change without new decisions: tax receipts fall and welfare payments rise in a downturn</td></tr><tr><th>Discretionary changes</th><td>deliberate decisions, like tax cuts or new spending programs</td></tr></table>
      <h3>Strengths and weaknesses</h3><p>Budgetary policy can target specific groups and regions, but faces long implementation lags and political constraints.</p>
      <div class="tip">💡 Judge the stance by the CHANGE in the budget balance, not just whether it's in surplus.</div>`,
    bank: [
      ["What is a budget deficit?", "Outlays exceed revenue", ["Revenue exceeds outlays", "Exports exceed imports", "The cash rate is negative"], "The government borrows the gap."],
      ["An expansionary budget stance…", "Adds to aggregate demand", ["Takes away from aggregate demand", "Has no effect on AD", "Always creates a surplus"], "More spending or less tax."],
      ["What are automatic stabilisers?", "Budget items that change with the cycle on their own", ["Spending decisions announced on budget night", "Interest rate changes made by the RBA", "Tariffs placed on imported goods"], "e.g. unemployment benefits."],
      ["Which is the largest source of Commonwealth revenue?", "Personal income tax", ["Company tax", "Excise on fuel", "Customs duties"], "From workers' incomes."],
      ["What happens to welfare payments automatically in a downturn?", "They rise", ["They fall", "They stop", "They stay fixed"], "More people qualify."],
      ["A new tax cut announced in the budget is a…", "Discretionary change", ["Automatic stabiliser", "Monetary policy tool", "Change in the cash rate"], "A deliberate decision."],
      ["What is a weakness of budgetary policy?", "Long implementation lags", ["It can't target specific groups", "It's decided by the RBA", "It has no effect on AD"], "Bills must pass parliament."],
      ["Who collects the GST?", "The Commonwealth, for the states", ["Local councils, for themselves", "The Reserve Bank of Australia", "Each shop, which keeps it all"], "Distributed to the states."],
      ["To fight high inflation, the budget stance should be…", "Contractionary", ["Expansionary", "Always balanced", "Irrelevant"], "Slow AD growth."],
      ["Why is budgetary policy useful for specific regions?", "Spending can be targeted at particular areas", ["It changes interest rates region by region", "It sets a different exchange rate for each region", "It's decided by each state's own courts"], "e.g. drought relief."]
    ] });

  add({ id: "h12e6", unit: "Economics", code: "VCE Economics Unit 4 · Managing the economy", icon: "🏦", title: "Monetary policy",
    learn: ["The RBA and the cash rate", "Open market operations", "The transmission mechanism", "Strengths and weaknesses of monetary policy"],
    html: `<h3>The Reserve Bank of Australia</h3><p>The RBA sets monetary policy to achieve price stability (2–3% inflation) and full employment. Its Monetary Policy Board sets a target for the <b>cash rate</b>: the interest rate on overnight loans between banks.</p>
      <h3>How the cash rate is kept on target</h3><p>Through domestic market operations: buying and selling government securities and repurchase agreements to manage the supply of funds in the banking system.</p>
      <h3>Transmission mechanism</h3><table class="tbtable"><tr><th>Savings and investment</th><td>higher rates reward saving and discourage borrowing</td></tr><tr><th>Cash flow</th><td>bigger mortgage repayments leave less to spend</td></tr><tr><th>Asset prices and wealth</th><td>house and share prices may fall</td></tr><tr><th>Exchange rate</th><td>higher rates attract funds, lifting the AUD and reducing net exports</td></tr></table>
      <h3>Stance</h3><p>Contractionary (rates above neutral) to fight inflation; expansionary (below neutral) to support growth.</p>
      <div class="tip">💡 Monetary policy is flexible and quick to change, but takes 12–18 months to have its full effect.</div>`,
    bank: [
      ["What is the cash rate?", "The interest rate on overnight loans between banks", ["The interest rate charged on credit cards", "The exchange rate for the Australian dollar", "The tax rate charged on cash income"], "The RBA's main tool."],
      ["What inflation range does monetary policy aim for?", "2–3%", ["0–1%", "4–5%", "10%"], "On average over time."],
      ["To reduce inflation, the RBA would most likely…", "Raise the cash rate", ["Lower the cash rate", "Cut income taxes", "Increase government spending"], "Contractionary policy."],
      ["How does a higher cash rate affect home buyers with variable loans?", "Repayments increase", ["Repayments decrease", "Loans are cancelled", "There's no effect at all"], "The cash flow channel."],
      ["How does a higher cash rate affect the AUD?", "It tends to appreciate", ["It tends to depreciate", "It's fixed by law", "It's unaffected"], "Higher returns attract funds."],
      ["What is a strength of monetary policy?", "It can be changed quickly and flexibly", ["It targets specific regions", "It acts instantly on inflation", "It is decided by parliament"], "Short decision lag."],
      ["What is a weakness of monetary policy?", "Long time lags before full effect", ["It can never change inflation", "It requires parliament to vote", "It only affects exports"], "12–18 months."],
      ["Which body sets the cash rate target?", "The RBA's Monetary Policy Board", ["The Federal Treasurer alone", "The High Court of Australia", "The Australian Taxation Office"], "Independent of government."],
      ["An expansionary monetary stance means rates are…", "Below the neutral rate", ["Above the neutral rate", "Exactly zero", "Set by the budget"], "Stimulating AD."],
      ["How does the RBA keep the cash rate at its target?", "Domestic market operations", ["Setting company tax rates", "Printing more coins", "Changing the GST rate"], "Managing liquidity in the system."]
    ] });

  add({ id: "h12e7", unit: "Economics", code: "VCE Economics Unit 4 · Managing the economy", icon: "🏗️", title: "Aggregate supply policies",
    learn: ["What aggregate supply policies aim to do", "The budget as an aggregate supply policy", "Skilled migration and trade liberalisation", "Market-based environmental policies"],
    html: `<h3>Purpose</h3><p>Aggregate supply policies aim to increase the economy's productive capacity over the long term, boosting productivity and international competitiveness, and allowing growth without inflation.</p>
      <h3>Examples</h3><table class="tbtable"><tr><th>Budget measures</th><td>infrastructure (roads, rail, broadband), education and training, research and development incentives</td></tr><tr><th>Skilled migration</th><td>fills skill shortages, adds to the labour force</td></tr><tr><th>Trade liberalisation</th><td>lower tariffs and free trade agreements increase competition and efficiency</td></tr><tr><th>Market-based environmental policy</th><td>prices on emissions encourage cleaner, more efficient production</td></tr></table>
      <h3>Strengths and weaknesses</h3><p>They improve long-term living standards and reduce cost pressures, but take years to work and may hurt particular industries or groups in the short term.</p>
      <div class="tip">💡 AD policies smooth the business cycle; AS policies grow the economy's capacity.</div>`,
    bank: [
      ["What do aggregate supply policies aim to increase?", "The economy's productive capacity", ["Short-term consumer spending only", "The cash rate", "Import tariffs"], "Long-term growth potential."],
      ["Which is an aggregate supply policy?", "Funding vocational training", ["Raising the cash rate", "A one-off cash handout", "Increasing tariffs"], "Improves labour productivity."],
      ["How does skilled migration help aggregate supply?", "It fills skill shortages", ["It cuts interest rates", "It reduces exports", "It raises the GST"], "More skilled workers."],
      ["What does trade liberalisation involve?", "Reducing barriers like tariffs", ["Increasing tariffs on imports", "Banning foreign investment", "Fixing the exchange rate"], "More open trade."],
      ["What is a weakness of aggregate supply policies?", "They take a long time to work", ["They can be changed overnight", "They only affect inflation", "They're set by the RBA"], "Long lags."],
      ["How does infrastructure spending raise AS?", "It cuts business costs and lifts efficiency", ["It raises the cash rate for borrowers", "It shrinks the size of the labour force", "It removes competition between firms"], "e.g. faster freight."],
      ["Why might trade liberalisation hurt some workers short-term?", "Protected industries face more competition", ["Exports become illegal for some firms", "Interest rates double almost overnight", "All prices in the economy rise at once"], "Some firms may close."],
      ["A price on carbon emissions is an example of…", "A market-based environmental policy", ["A form of monetary policy", "An automatic stabiliser in the budget", "A tariff on imported goods"], "Uses price signals."],
      ["How do AS policies help achieve low inflation?", "They reduce cost pressures and raise capacity", ["They increase demand very quickly", "They raise wages without any limit", "They depreciate the Australian dollar"], "Growth without inflation."],
      ["How do AS policies differ from AD policies?", "They target long-term capacity, not the cycle", ["They are set only by the Reserve Bank", "They act within a few weeks of starting", "They always involve changing interest rates"], "Long-run focus."]
    ] });

  /* ===================== HISTORY: REVOLUTIONS ===================== */
  add({ id: "h12r1", unit: "History: Revolutions", code: "VCE History: Revolutions · French Revolution, causes (1774–1789)", icon: "🇫🇷", title: "The French Revolution: causes",
    learn: ["The Old Regime and the three estates", "Enlightenment ideas", "Financial crisis and the Estates-General", "From the Tennis Court Oath to the August Decrees"],
    html: `<h3>The Old Regime</h3><table class="tbtable"><tr><th>First Estate</th><td>clergy: privileges, exempt from most taxes</td></tr><tr><th>Second Estate</th><td>nobility: privileges, feudal dues</td></tr><tr><th>Third Estate</th><td>everyone else (about 97%): bore the tax burden</td></tr></table>
      <h3>Ideas</h3><p>Enlightenment thinkers challenged absolute monarchy: Rousseau (general will), Montesquieu (separation of powers), Voltaire (criticism of the Church).</p>
      <h3>Crisis</h3><p>Louis XVI (king from 1774) inherited debt, worsened by supporting the American War of Independence. Reforms by Calonne failed when the Assembly of Notables (1787) refused new taxes. Poor harvests in 1788 pushed bread prices up.</p>
      <h3>1789</h3>${flow(["Estates-General (May)", "National Assembly (17 June)", "Tennis Court Oath (20 June)", "Fall of the Bastille (14 July)", "Great Fear", "August Decrees (4 Aug)"])}
      <div class="tip">💡 Explain causes as an interplay of ideas, leaders, movements and events, not a single cause.</div>`,
    bank: [
      ["Which estate bore most of the tax burden in pre-revolutionary France?", "The Third Estate", ["The First Estate", "The Second Estate", "The royal family"], "Commoners paid most taxes."],
      ["Which war worsened France's debt crisis?", "The American War of Independence", ["The Napoleonic Wars in Europe", "The Crimean War against Russia", "The First World War in Europe"], "France backed the American colonists."],
      ["What was the Tennis Court Oath?", "A vow not to disband until France had a constitution", ["A promise to restore all of the king's power", "An agreement to end all feudal dues at once", "A peace treaty signed between France and Austria"], "20 June 1789."],
      ["When did the fall of the Bastille occur?", "14 July 1789", ["4 August 1789", "21 January 1793", "5 May 1789"], "Now France's national day."],
      ["Which thinker argued for a separation of powers?", "Montesquieu", ["Rousseau", "Voltaire", "Robespierre"], "The Spirit of the Laws."],
      ["What did the August Decrees of 1789 do?", "Abolished feudal privileges", ["Executed the king", "Declared war on Austria", "Created the Directory"], "The night of 4 August."],
      ["What was the Great Fear?", "Rural panic and peasant attacks on manors in 1789", ["The Reign of Terror led by Robespierre in 1793–94", "The king's fear of the Estates-General meeting", "A terrible famine that struck France in 1795"], "Rumours of an aristocratic plot."],
      ["Who became king of France in 1774?", "Louis XVI", ["Louis XIV", "Louis XV", "Napoleon"], "The start of the timeframe."],
      ["What did the Third Estate declare itself on 17 June 1789?", "The National Assembly", ["The Committee of Public Safety", "The Jacobin Club", "The Estates-General"], "Claiming to represent the nation."],
      ["Why did the Assembly of Notables matter?", "It refused tax reforms, deepening the crisis", ["It approved all of Calonne's reforms", "It abolished the monarchy", "It wrote the Declaration of Rights"], "1787."]
    ] });

  add({ id: "h12r2", unit: "History: Revolutions", code: "VCE History: Revolutions · French Revolution, consequences (1789–1795)", icon: "🗡️", title: "The French Revolution: consequences",
    learn: ["The Declaration of the Rights of Man and of the Citizen", "Challenges: Church, king and war", "The Republic and the Terror", "Thermidor and the new regime"],
    html: `<h3>Creating a new society</h3><p>The <b>Declaration of the Rights of Man and of the Citizen</b> (August 1789) proclaimed liberty, equality before the law and popular sovereignty.</p>
      <h3>Challenges</h3><table class="tbtable"><tr><th>October Days (1789)</th><td>women marched on Versailles; the royal family moved to Paris</td></tr><tr><th>Civil Constitution of the Clergy (1790)</th><td>divided Catholics from the revolution</td></tr><tr><th>Flight to Varennes (1791)</th><td>the king's attempt to escape destroyed trust</td></tr><tr><th>War (from 1792)</th><td>with Austria and Prussia, then much of Europe</td></tr></table>
      <h3>Radicalisation</h3>${flow(["Monarchy overthrown (Aug 1792)", "Republic declared (Sept 1792)", "Louis XVI executed (Jan 1793)", "Committee of Public Safety", "The Terror (1793–94)"])}
      <p>The sans-culottes pressured the Convention. Robespierre and the Committee used terror against 'enemies of the revolution', including in the Vendée revolt.</p>
      <h3>Thermidor</h3><p>Robespierre was overthrown and executed in July 1794. The Constitution of 1795 created the Directory.</p>
      <div class="tip">💡 Ask: how far did the revolution achieve its ideals of liberty, equality and fraternity?</div>`,
    bank: [
      ["What did the Declaration of the Rights of Man proclaim?", "Liberty and equality before the law", ["The divine right of kings to rule", "The end of all taxation in France", "A return to the old feudal dues"], "August 1789."],
      ["What was the Flight to Varennes?", "The royal family's failed escape attempt", ["A peasant march on the city of Paris", "A major battle against Austrian troops", "The arrest of Robespierre by his rivals"], "June 1791."],
      ["Why was the Civil Constitution of the Clergy divisive?", "It made clergy swear loyalty to the state", ["It abolished the monarchy in France", "It cut the price of bread in Paris", "It ended the war against Austria"], "Many Catholics opposed it."],
      ["When was Louis XVI executed?", "January 1793", ["July 1789", "August 1792", "July 1794"], "After a trial by the Convention."],
      ["Which body led the Terror?", "The Committee of Public Safety", ["The Estates-General", "The Directory", "The Assembly of Notables"], "Robespierre was its leading figure."],
      ["Who were the sans-culottes?", "Radical urban workers of Paris", ["Wealthy nobles who fled France", "Priests loyal to the Pope", "Foreign soldiers in France"], "Named for their long trousers."],
      ["What was the Vendée?", "A region that rose in counter-revolt", ["A popular revolutionary newspaper", "A royal palace outside Paris", "A hated tax on salt in France"], "Brutally repressed."],
      ["What happened at Thermidor (July 1794)?", "Robespierre was overthrown and executed", ["The Bastille prison was stormed", "The king was crowned once again", "The Estates-General met for the first time"], "The end of the Terror."],
      ["What government was created by the 1795 constitution?", "The Directory", ["The Consulate", "The National Assembly", "The Commune"], "Five directors."],
      ["What happened during the October Days of 1789?", "Women marched on Versailles; the king moved to Paris", ["The king and queen fled to Austria for safety", "The Reign of Terror began across France", "France declared war on Britain and Spain"], "Popular pressure."]
    ] });

  add({ id: "h12r3", unit: "History: Revolutions", code: "VCE History: Revolutions · Russian Revolution, causes (1896–October 1917)", icon: "🇷🇺", title: "The Russian Revolution: causes",
    learn: ["Tsarist autocracy under Nicholas II", "1905: Bloody Sunday and the October Manifesto", "War and the February Revolution", "Dual power and the October Revolution"],
    html: `<h3>Autocracy</h3><p>Nicholas II (crowned 1896) believed in absolute rule. Peasants lived in poverty; rapid industrialisation created harsh conditions for workers. Revolutionary groups included the Socialist Revolutionaries and the Social Democrats, who split into Bolsheviks (Lenin) and Mensheviks in 1903.</p>
      <h3>1905</h3>${flow(["Defeat by Japan", "Bloody Sunday (Jan 1905)", "Strikes and mutinies", "October Manifesto", "Duma created"])}<p>The tsar later weakened the Duma's power, and Stolypin used repression alongside land reform.</p>
      <h3>1917</h3><table class="tbtable"><tr><th>War</th><td>huge losses, food shortages; the tsar took personal command; Rasputin's influence discredited the court</td></tr><tr><th>February</th><td>strikes and mutiny in Petrograd; Nicholas abdicated</td></tr><tr><th>Dual power</th><td>Provisional Government alongside the Petrograd Soviet</td></tr><tr><th>April Theses</th><td>Lenin: 'Peace, land, bread' and 'All power to the soviets'</td></tr><tr><th>July Days and Kornilov affair</th><td>Bolsheviks suppressed, then revived when they helped defend Petrograd</td></tr><tr><th>October</th><td>the Military Revolutionary Committee, organised by Trotsky, seized power</td></tr></table>
      <div class="tip">💡 Russia used the old calendar in 1917: the 'October' revolution was in November by our calendar.</div>`,
    bank: [
      ["What happened on Bloody Sunday in January 1905?", "Troops fired on peaceful marchers in St Petersburg", ["Tsar Nicholas II abdicated from the throne", "The Bolsheviks seized power in Petrograd", "Russia declared war on Germany and Austria"], "It shattered faith in the tsar."],
      ["What did the October Manifesto promise?", "An elected Duma and civil rights", ["Free land for all of the peasants", "An end to the monarchy in Russia", "An immediate peace with Germany"], "A concession in 1905."],
      ["Who led the Bolsheviks?", "Lenin", ["Kerensky", "Kornilov", "Witte"], "From the 1903 split."],
      ["What was 'dual power' in 1917?", "The Provisional Government sharing power with the Soviet", ["The tsar ruling alongside an elected State Duma", "Lenin and Stalin ruling the country jointly", "Russia's wartime alliance with Britain and France"], "Neither could rule alone."],
      ["Which slogan came from Lenin's April Theses?", "Peace, land, bread", ["Liberty, equality, fraternity", "Workers of the world, unite", "War until victory"], "It appealed to war-weary Russians."],
      ["Who organised the Military Revolutionary Committee in October 1917?", "Trotsky", ["Kerensky", "Rasputin", "Nicholas II"], "It carried out the seizure of power."],
      ["Why did the Kornilov affair help the Bolsheviks?", "They gained credibility defending Petrograd", ["Kornilov joined the Bolshevik party", "It ended Russia's role in the war", "It restored the tsar to power"], "Bolsheviks were armed and released."],
      ["Why did the First World War weaken the tsar?", "Military defeats and shortages blamed on him", ["Russia won the war quickly and easily", "The war made most peasants much richer", "The war greatly reduced the army's size"], "He took personal command in 1915."],
      ["What happened in the February Revolution of 1917?", "Nicholas II abdicated after strikes and mutiny", ["The Bolsheviks stormed the Winter Palace", "The Duma was abolished for good", "Lenin was exiled to Siberia"], "The end of the Romanovs' rule."],
      ["What defeat in 1904–05 damaged the tsar's prestige?", "The Russo-Japanese War", ["The Crimean War", "The Battle of Tannenberg", "The Napoleonic Wars"], "A shock loss to Japan."]
    ] });

  add({ id: "h12r4", unit: "History: Revolutions", code: "VCE History: Revolutions · Russian Revolution, consequences (October 1917–1927)", icon: "☭", title: "The Russian Revolution: consequences",
    learn: ["Early Bolshevik decrees and consolidating power", "Brest-Litovsk and the Civil War", "War Communism, Kronstadt and the NEP", "Lenin's death and Stalin's rise"],
    html: `<h3>Consolidating power</h3><table class="tbtable"><tr><th>Decrees on Peace and Land (Oct 1917)</th><td>fulfilled key promises</td></tr><tr><th>Sovnarkom</th><td>the new Council of People's Commissars, led by Lenin</td></tr><tr><th>Cheka (Dec 1917)</th><td>secret police under Dzerzhinsky</td></tr><tr><th>Constituent Assembly (Jan 1918)</th><td>dissolved after one day when the Bolsheviks lacked a majority</td></tr></table>
      <h3>War and survival</h3><p>The Treaty of Brest-Litovsk (March 1918) ended war with Germany at a huge cost in land. The Civil War (1918–21) pitted the Reds against the Whites; Trotsky built the Red Army. <b>War Communism</b> requisitioned grain and nationalised industry; the Red Terror targeted opponents.</p>
      <h3>Retreat</h3><p>After the Kronstadt sailors' revolt (1921), Lenin introduced the <b>New Economic Policy</b>, allowing small-scale private trade. A ban on factions was imposed the same year.</p>
      <h3>After Lenin</h3><p>The USSR was formed in 1922. Lenin died in January 1924. Stalin, as General Secretary, outmanoeuvred Trotsky, who was expelled from the party in 1927.</p>
      <div class="tip">💡 Compare the revolution's promises (peace, land, bread, power to soviets) with what the new society delivered.</div>`,
    bank: [
      ["What was the Cheka?", "The Bolshevik secret police", ["The new elected parliament", "The Red Army's cavalry wing", "A type of peasant commune"], "Founded December 1917."],
      ["What happened to the Constituent Assembly in January 1918?", "The Bolsheviks dissolved it", ["It elected Lenin as tsar", "It voted to join the war", "It became the Duma"], "They lacked a majority."],
      ["What did the Treaty of Brest-Litovsk do?", "Ended Russia's war with Germany at a high cost", ["Started the Russian Civil War in 1918", "Created the USSR as a new federal state", "Introduced the New Economic Policy"], "March 1918."],
      ["Who built and led the Red Army?", "Trotsky", ["Stalin", "Kerensky", "Kolchak"], "Commissar for War."],
      ["What was War Communism?", "Grain requisitioning and state control of industry", ["Allowing private trade to return to Russia", "Holding elections to the Constituent Assembly", "Making peace with all neighbouring countries"], "During the Civil War."],
      ["Which event pushed Lenin to introduce the NEP?", "The Kronstadt rebellion", ["The death of Trotsky", "Bloody Sunday", "The Kornilov affair"], "Sailors once loyal to the Bolsheviks rebelled."],
      ["What did the New Economic Policy allow?", "Small-scale private trade", ["The return of the tsar", "Multi-party elections", "Full collectivisation"], "A 'temporary retreat'."],
      ["When did Lenin die?", "January 1924", ["October 1917", "March 1921", "December 1927"], "Leading to a power struggle."],
      ["What role helped Stalin build his power base?", "General Secretary of the party", ["People's Commissar for War", "Head of the Cheka secret police", "President of the State Duma"], "He controlled appointments."],
      ["What happened to Trotsky in 1927?", "He was expelled from the party", ["He became leader of the USSR", "He signed Brest-Litovsk", "He founded the Cheka"], "Stalin had won the struggle."]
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
  window.TB_HUM12 = { key: "hum12", year: 12, title: "Year 12 Humanities", short: "Humanities", icon: "🌏", curriculum: "VCE Legal Studies, Economics and History: Revolutions Units 3 and 4 (core content)", chapters, units };
})();
