// AMF (LLQP, Civil Code version) · Life Insurance module · Chapter 10: Assessing the Client's Situation.
window.NOTES = window.NOTES || {}; window.QB_HARD = window.QB_HARD || {}; window.GLOSSARY = window.GLOSSARY || []; window.DRILLS = window.DRILLS || {};

window.NOTES.lqneeds = `
<p class="syl">AMF · Life Insurance exam · Chapter 10 of 12 · Assessing the Client's Situation and Needs</p>
<p>The Distribution Act requires a <b>needs analysis</b> before any recommendation, and the Life exam tests it with cases and calculations. This chapter covers what to collect from the client, the public and work benefits a Québec family can count on when someone dies, the three ways to estimate the amount of insurance (rule of thumb, human life value, capital needs analysis), and a full capital needs analysis with BA II Plus keystrokes.</p>

<h3>1. Fact-finding: knowing your client <span class="hot">Highly tested</span></h3>
<table>
  <tr><th>Area</th><th>What to collect</th></tr>
  <tr><td><b>Personal and family</b></td><td>Ages, health, <b>civil status</b> (married, civil union or de facto: it changes beneficiary, succession and family patrimony rules in Québec), children and other dependants (ages, special needs), previous unions and support obligations</td></tr>
  <tr><td><b>Income and expenses</b></td><td>Gross and after-tax income of both spouses, job security, the family budget, savings capacity</td></tr>
  <tr><td><b>Assets</b></td><td>Cash, non-registered investments, RRSP/RRIF, TFSA, RESP, pension plans, home and other real estate, business interests</td></tr>
  <tr><td><b>Liabilities</b></td><td>Mortgage, car loans, lines of credit, credit cards, business loans and personal guarantees</td></tr>
  <tr><td><b>Existing coverage</b></td><td>Individual policies (amounts, types, beneficiaries), <b>group</b> coverage at work, <b>creditor</b> insurance, accident and sickness coverage</td></tr>
  <tr><td><b>Public plans</b></td><td>Québec Pension Plan contributions and status; possible SAAQ or CNESST coverage</td></tr>
  <tr><td><b>Goals and wishes</b></td><td>Income for the family, mortgage paid off, children's education, charitable gifts, equal inheritances, keeping the cottage or the business</td></tr>
  <tr><td><b>Estate</b></td><td>Will (notarial or not), protection mandate, marriage contract or matrimonial regime, liquidator, trusts</td></tr>
  <tr><td><b>Attitudes</b></td><td>Budget for premiums, risk tolerance, preferences (temporary vs permanent)</td></tr>
</table>
<p>Collect both <b>quantitative</b> facts (numbers) and <b>qualitative</b> ones (goals, values, concerns). Document everything, including any information the client refuses to give and the effect of that refusal on your advice.</p>

<h3>2. Benefits a Québec family receives at a death <span class="hot">Highly tested</span></h3>
<p>The <b>Québec Pension Plan</b> (QPP, administered by <b>Retraite Québec</b>) replaces the Canada Pension Plan for people who worked in Québec. If the deceased contributed long enough, it pays:</p>
<table>
  <tr><th>QPP benefit</th><th>Form</th><th>2026 amount (maximum)</th></tr>
  <tr><td><b>Death benefit</b></td><td>One-time <b>lump sum</b> (taxable), to the person who paid the funeral or to the heirs</td><td><b>$2,500</b></td></tr>
  <tr><td><b>Surviving spouse's pension</b></td><td><b>Monthly</b>, for life; depends on the survivor's age and whether they have dependent children</td><td>Under 45, no child: about $720; under 45 with a dependent child: about $1,130; 45 to 64: about $1,174; 65 or over: about $881</td></tr>
  <tr><td><b>Orphan's pension</b></td><td><b>Monthly</b>, for each child under 18</td><td>About <b>$308</b> per child</td></tr>
</table>
<ul>
  <li>For the QPP, a "spouse" includes a <b>de facto spouse</b> who lived with the deceased for <b>3 years</b> (or <b>1 year</b> with a child together). Public plans define spouses differently from the Civil Code.</li>
  <li><b>SAAQ</b>: if the death results from a car accident in Québec, the no-fault public plan pays indemnities to the surviving spouse and dependants, whoever was at fault.</li>
  <li><b>CNESST</b>: if the death results from a work accident or occupational disease, indemnities are paid to the survivors.</li>
  <li><b>Employer plans</b>: group life, AD&amp;D, survivor income benefits, and the survivor benefit or refund under a <b>registered pension plan</b>.</li>
  <li><b>Registered plans</b>: RRSP/RRIF balances (taxable at death unless they roll over to the spouse or a dependent child), TFSA (tax-free).</li>
</ul>
<p>These benefits <b>reduce</b> the insurance needed, but they're usually far from enough. The QPP survivor's pension replaces only a small part of a lost salary.</p>

<h3>3. Three ways to estimate the amount <span class="hot">Highly tested</span></h3>
<table>
  <tr><th>Method</th><th>How it works</th><th>Strengths and weaknesses</th></tr>
  <tr><td><b>Rule of thumb</b></td><td>A multiple of income, e.g. <b>10 times salary</b></td><td>Quick, but <b>ignores the client's actual needs</b>: debts, assets, dependants and goals</td></tr>
  <tr><td><b>Human life value</b> (HLV)</td><td>The <b>present value</b> of the earnings the person would have contributed to the family until retirement (after taxes and their own consumption)</td><td>Measures the economic value of a life; good for justifying large amounts; doesn't look at what the family actually needs</td></tr>
  <tr><td><b>Capital needs analysis</b> (CNA)</td><td>Adds the family's <b>lump-sum needs</b> and the capital needed to fund the <b>income gap</b>, then subtracts <b>existing resources</b></td><td>The most <b>personalized</b> and most used; depends on assumptions (return, inflation, duration)</td></tr>
</table>
<div class="calc"><b>Human life value example.</b> Sam earns $90,000. After taxes and his own consumption, 65% goes to his family, for 30 more years. Discount rate 4%.<br>
Contribution = 90,000 × 0.65 = 58,500 a year.<br>
BA II Plus: 30 [N], 4 [I/Y], 58,500 [PMT], 0 [FV], [CPT] [PV] → about <b>$1,011,584</b>.</div>

<h3>4. Capital needs analysis, step by step <span class="hot">Highly tested</span></h3>
<p><b>Step 1: lump-sum (immediate) needs at death.</b></p>
<ul>
  <li><b>Final expenses</b>: funeral, notary and liquidation costs, the last illness.</li>
  <li><b>Taxes</b> on the final return (capital gains, RRSP/RRIF not rolling to a spouse).</li>
  <li><b>Debts</b> to pay off: the mortgage (if the family wants it gone), loans, credit cards.</li>
  <li>An <b>emergency fund</b> for the transition.</li>
  <li><b>Education fund</b> for the children.</li>
  <li>Other goals: charitable gifts, equalizing inheritances.</li>
</ul>
<div class="calc"><b>Example.</b> Final expenses $20,000 + mortgage $300,000 + other debts $15,000 + emergency fund $20,000 + education $100,000 = <b>$455,000</b>.</div>
<p><b>Step 2: the income gap.</b> Decide how much the family needs each year (after tax), often 60% to 80% of the family's current after-tax income, since one fewer person lives on it and the mortgage may be paid off. Subtract the income that continues: the survivor's earnings, the QPP surviving spouse's and orphan's pensions, any survivor pension. What's left is the <b>income gap</b>.</p>
<div class="calc">Family needs $60,000 a year; the surviving spouse earns $25,000 after tax → <b>income gap = $35,000 a year</b>.</div>
<p><b>Step 3: capital needed to fund the gap.</b></p>
<ul>
  <li><b>Capital liquidation</b> (an annuity): the capital and its returns are used up over a set period, for example until the youngest child is 25 or until the spouse's retirement. Uses a present value calculation.</li>
  <li><b>Capital retention</b> (a perpetuity): only the investment income is spent, so the capital stays intact for the heirs. Capital = gap ÷ rate. It needs <b>much more</b> capital.</li>
</ul>
<p>Use a <b>real (inflation-adjusted) rate of return</b>, so the income keeps its purchasing power: real rate = (1 + nominal) ÷ (1 + inflation) − 1. For example (1.05 ÷ 1.02) − 1 = <b>2.94%</b> (simple subtraction, 3%, is a common approximation).</p>
<div class="calc"><b>Liquidation</b>, gap $35,000 a year for 20 years at a 3% real return, end-of-year payments:<br>
20 [N], 3 [I/Y], 35,000 [PMT], 0 [FV], [CPT] [PV] → about <b>$520,712</b>.<br>
With payments at the <b>beginning</b> of each year (BGN mode: [2ND] [PMT] [2ND] [ENTER]): about $536,333.<br><br>
<b>Retention</b> at 3%: 35,000 ÷ 0.03 = <b>$1,166,667</b>.</div>
<p><b>Step 4: subtract existing resources and coverage.</b> Count what's available at death, <b>after tax</b>:</p>
<ul>
  <li>savings and non-registered investments;</li>
  <li>RRSPs (after the tax due if they don't roll to the spouse);</li>
  <li>TFSAs;</li>
  <li>existing individual life insurance;</li>
  <li>group life (with caution, since it can disappear with the job);</li>
  <li>the QPP death benefit.</li>
</ul>
<div class="calc"><b>Putting it together.</b> Lump-sum needs $455,000 + income capital $520,712 = total needs <b>$975,712</b>.<br>
Existing resources: savings $25,000 + RRSP $40,000 + group life $180,000 = $245,000.<br>
Additional insurance needed = 975,712 − 245,000 = <b>$730,712</b> (round to about $750,000).</div>

<h3>5. Situations that change the analysis</h3>
<ul>
  <li><b>A spouse who stays home</b> earns no salary, but replacing their work (child care, household, transport) costs real money. Their death creates a need too.</li>
  <li><b>Single parents</b>: there's no surviving spouse's income. Plan for a guardian/tutor and a trust for the children.</li>
  <li><b>Blended families</b> and support obligations from a previous union: designations must reflect them, and in Québec a married spouse named outside a will is irrevocable by default.</li>
  <li><b>A dependant with a disability</b>: needs may last for life. Consider a trust and an RDSP.</li>
  <li><b>Business owners</b>: add key person, buy-sell and loan needs (Chapter 8).</li>
  <li><b>Permanent needs</b> (final expenses, taxes at death, gifts) call for permanent insurance; <b>temporary needs</b> (income while children are young, the mortgage) call for term.</li>
</ul>
<p>Review the analysis at every life event: marriage or a new union, a birth, a home purchase, a new job or loss of group coverage, a separation or divorce, a business change, retirement.</p>

<div class="key"><b>Chapter 10 checklist</b>
<ul>
  <li>Fact-find: family and <b>civil status</b>, income, assets, debts, <b>existing coverage</b> (incl. group and creditor), public plans, goals, estate documents, budget. Document refusals.</li>
  <li><b>QPP</b>: death benefit <b>$2,500</b> lump sum; surviving spouse's pension (monthly, depends on age and children); orphan's pension (~$308 a month per child under 18). De facto spouses count for the QPP. Also SAAQ, CNESST, employer plans.</li>
  <li>Rule of thumb (ignores needs) vs <b>HLV</b> (PV of contributions) vs <b>CNA</b> (most personalized).</li>
  <li>CNA = lump-sum needs + capital for the <b>income gap</b> − existing resources.</li>
  <li>Liquidation = PV of an annuity; retention = gap ÷ rate (more capital). Use a <b>real</b> rate: (1 + r) ÷ (1 + i) − 1.</li>
  <li>Count RRSPs after tax and group coverage with caution; a stay-at-home spouse has an insurable need.</li>
</ul></div>
`;

window.QB_HARD.lqneeds = [
  ["When gathering facts for a life insurance needs analysis, which item is most important to record about the client's existing coverage?",
    ["Group life through work", "The insurer's credit rating", "The agent who sold it", "Its policy number only"],
    "All existing coverage, including group life, reduces the additional insurance needed (though group coverage can end with the job).", "r"],
  ["Which method calculates the present value of the earnings a person would have contributed to the family until retirement?",
    ["Human life value", "Capital needs analysis", "Rule of thumb", "Capital retention"],
    "HLV measures the economic value of future contributions; CNA measures actual needs.", "r"],
  ["Which approach gives the most personalized estimate of how much life insurance a family needs?",
    ["Capital needs analysis", "Ten times annual salary", "Human life value", "Matching the mortgage balance"],
    "CNA adds up the family's actual lump-sum and income needs and subtracts existing resources.", "r"],
  ["Sam's family would need final expenses of $20,000, a $300,000 mortgage paid off, $15,000 of other debts, a $20,000 emergency fund and a $100,000 education fund. His immediate needs total:",
    ["$455,000", "$435,000", "$355,000", "$475,000"],
    "20,000 + 300,000 + 15,000 + 20,000 + 100,000 = $455,000.", "c"],
  ["A family needs $60,000 a year after tax, and the surviving spouse's after-tax income is $25,000. The income gap to be funded is:",
    ["$35,000 a year", "$60,000 a year", "$85,000 a year", "$25,000 a year"],
    "Income gap = need − income still received = 60,000 − 25,000 = $35,000.", "c"],
  ["An income gap of $35,000 a year must be funded for 20 years. Using a 3% real return and end-of-year payments, the capital needed is closest to:",
    ["$520,712", "$700,000", "$1,166,667", "$536,333"],
    "N = 20, I/Y = 3, PMT = 35,000, FV = 0 → PV ≈ $520,712. $536,333 assumes start-of-year payments; $700,000 ignores investment returns.", "c"],
  ["Using the capital retention approach, how much capital is needed to provide $35,000 a year at a 3% return?",
    ["$1,166,667", "$520,712", "$105,000", "$700,000"],
    "Capital retention keeps the capital intact: 35,000 ÷ 0.03 = $1,166,667.", "c"],
  ["Compared with capital liquidation, the capital retention approach:",
    ["Requires more capital", "Requires less capital", "Ignores investment returns", "Always uses nominal rates"],
    "Retention uses only investment income and never touches the capital, so it needs a much larger sum.", "r"],
  ["A client's total capital required is $975,712. He has $25,000 of savings, a $40,000 RRSP and $180,000 of group life. The additional insurance needed is closest to:",
    ["$730,712", "$795,712", "$910,712", "$975,712"],
    "Existing resources total $245,000; 975,712 − 245,000 = $730,712.", "c"],
  ["Investments are expected to earn 5% and inflation is expected to be 2%. The real rate of return used in a needs analysis is closest to:",
    ["2.94%", "3.00%", "7.10%", "2.50%"],
    "(1.05 ÷ 1.02) − 1 = 2.94%. Simple subtraction gives about 3%.", "c"],
  ["Which Québec Pension Plan benefit is a one-time lump sum paid on the death of an eligible contributor?",
    ["The death benefit", "The surviving spouse's pension", "The orphan's pension", "Old Age Security"],
    "The QPP death benefit ($2,500) is a single lump sum; the surviving spouse's and orphan's pensions are monthly.", "r"],
  ["A main weakness of using a rule of thumb such as \"10 times salary\" is that it:",
    ["Ignores the client's actual needs", "Always overstates the real need", "Requires complex calculations", "Can't include group coverage"],
    "A multiple of income doesn't consider debts, assets, dependants or goals.", "r"],
  ["When counting a client's RRSP as a resource available at death in a needs analysis, the agent should consider that:",
    ["It may be taxable at death", "It's always paid tax-free", "It can't be counted at all", "It doubles with a rollover"],
    "Unless rolled over to a spouse or dependent child, an RRSP is taxable at death, reducing what's available.", "r"],
  ["Sam earns $90,000; after taxes and his own consumption he contributes 65% to his family, for 30 more years. At 4%, his human life value is closest to:",
    ["$1,011,584", "$1,556,283", "$1,755,000", "$658,000"],
    "Contribution = 58,500 a year; PV of 30 payments at 4% ≈ $1,011,584. $1,556,283 uses his full salary.", "c"],
];

window.GLOSSARY.push(
  ["Capital needs analysis (CNA)", "Immediate needs + capitalized income gap − existing resources = insurance needed.", "lqneeds"],
  ["Human life value (HLV)", "Present value of the earnings a person would contribute to the family.", "lqneeds"],
  ["Capital retention vs liquidation", "Living off investment income only vs drawing the capital down over a set period.", "lqneeds"],
  ["Income gap", "Family's income need minus income still received after a death.", "lqneeds"]
);

window.QB_HARD.lqneeds.push(
  ["Hugo and Marie have lived together for four years without marrying. Hugo, a QPP contributor, dies. For the Québec Pension Plan, Marie:",
    ["Can get the surviving spouse's pension", "Can't qualify, as they weren't married", "Can qualify only with a notarial contract", "Receives only the death benefit's half"],
    "Public plans define spouses differently from the Civil Code: the QPP recognizes a de facto spouse after 3 years of living together (1 year with a child).", "s"],
  ["Which cost is an insurable need created by the death of a spouse who stays at home with young children?",
    ["Child care and housework", "Lost employment income", "Group life premiums owed", "Lost QPP contributions"],
    "Replacing the work a stay-at-home spouse does (child care, household tasks) costs money, even without a salary.", "s"],
  ["Using capital retention, how much capital provides an income gap of $40,000 a year at a 4% real return?",
    ["$1,000,000", "$543,613", "$160,000", "$1,040,000"],
    "Retention keeps the capital intact: 40,000 ÷ 0.04 = 1,000,000.", "c"]
);

window.DRILLS.lqneeds = [
  { t: "Fact-finding",
    teach: `<ul><li><b>Family</b>: ages, health, <b>civil status</b> (married/civil union/de facto changes Québec rules), dependants, prior unions.</li>
<li><b>Income/expenses</b>, <b>assets</b> (incl. RRSP, TFSA, pensions, business), <b>debts</b>.</li>
<li><b>Existing coverage</b>: individual, <b>group</b>, <b>creditor</b>, A&amp;S.</li>
<li><b>Public plans</b> (QPP, SAAQ, CNESST), <b>goals</b>, <b>estate</b> documents, budget, attitudes.</li>
<li>Quantitative + qualitative; document refusals.</li></ul>`,
    q: [
      ["mc", "Which existing coverage is most important to record?", ["Group life at work", "The insurer's credit rating", "The agent who sold it", "Its policy number only"], "All coverage, including group, reduces the additional need."],
      ["tf", "In Québec, whether a client is married or in a de facto union changes the legal consequences for beneficiaries and succession.", true, "Irrevocability, seizure, intestacy and family patrimony depend on it."],
      ["match", "Quantitative or qualitative?", [["Mortgage balance", "Quantitative"], ["Wish to keep the cottage in the family", "Qualitative"], ["Group life amount", "Quantitative"], ["Concern about a child's future", "Qualitative"]]],
      ["fill", "Information a client refuses to give should be ___ in the file.", "documented|noted", ["ignored", "guessed", "deleted"], "With its effect on your advice."],
      ["tf", "Creditor insurance on the mortgage should be ignored in the needs analysis.", false, "It's existing coverage that affects the debt need."],
      ["mc", "Which estate document matters most in the fact-find?", ["The will", "The car registration", "The lease of the office", "The last pay stub"], "The will (and protection mandate) shape the estate plan."],
    ] },
  { t: "QPP and other benefits at death",
    teach: `<ul><li><b>QPP</b> (Retraite Québec), 2026 maximums: <b>death benefit $2,500</b> (lump sum, taxable); <b>surviving spouse's pension</b> monthly (≈$720 under 45 no child; ≈$1,130 under 45 with child; ≈$1,174 at 45–64; ≈$881 at 65+); <b>orphan's pension ≈$308/month</b> per child under 18.</li>
<li>QPP "spouse" includes a <b>de facto spouse</b> after <b>3 years</b> (1 year with a child).</li>
<li><b>SAAQ</b> (car accident), <b>CNESST</b> (work accident), employer group life and pension survivor benefits, RRSP/RRIF (taxable unless rollover), TFSA.</li></ul>`,
    q: [
      ["num", "What is the QPP death benefit (in $)?", 2500, "A one-time lump sum."],
      ["mc", "Which QPP benefit is a one-time lump sum?", ["The death benefit", "The surviving spouse's pension", "The orphan's pension", "The retirement pension"], "The others are monthly."],
      ["num", "About how much is the QPP orphan's pension per child per month in 2026 (in $, nearest dollar)?", 308, "About $307.81 a month per child under 18.", 2],
      ["tf", "A de facto spouse can receive the QPP surviving spouse's pension after 3 years of living together.", true, "Or 1 year with a child together."],
      ["match", "Which body pays?", [["Death in a car accident", "SAAQ"], ["Death from a work accident", "CNESST"], ["QPP survivor benefits", "Retraite Québec"], ["Group life at work", "The group insurer"]]],
      ["tf", "QPP survivor benefits are usually enough to replace a lost salary.", false, "They replace only a small part of a salary."],
    ] },
  { t: "Three ways to estimate the amount",
    teach: `<ul><li><b>Rule of thumb</b> (e.g. 10× salary): quick but <b>ignores actual needs</b>.</li>
<li><b>Human life value</b>: <b>PV of future contributions</b> to the family (after tax and own consumption) until retirement.</li>
<li><b>Capital needs analysis</b>: lump-sum needs + income gap capital − existing resources; <b>most personalized</b>.</li></ul>
<p>HLV: Sam, $90,000 × 65% = $58,500 for 30 years at 4% → PV ≈ $1,011,584.</p>`,
    q: [
      ["mc", "Which method gives the most personalized estimate?", ["Capital needs analysis", "Ten times salary", "Human life value", "Matching the mortgage balance"], "CNA uses the family's actual needs and resources."],
      ["mc", "Which method calculates the PV of future earnings contributed to the family?", ["Human life value", "Capital needs analysis", "Rule of thumb", "Capital retention"], "HLV measures economic value."],
      ["num", "Sam contributes $58,500 a year for 30 years; 4% rate. HLV (in $, nearest dollar)?", 1011584, "N=30, I/Y=4, PMT=58,500, FV=0 → PV.", 5],
      ["tf", "A rule of thumb like 10 times salary considers the family's debts and assets.", false, "It ignores them."],
      ["match", "Match the method with its weakness.", [["Rule of thumb", "Ignores actual needs"], ["Human life value", "Doesn't look at what the family needs"], ["Capital needs analysis", "Depends on assumptions"]]],
      ["fill", "HLV uses the ___ value of future contributions.", "present", ["future", "face", "market"], "Discounted to today."],
    ] },
  { t: "Capital needs analysis",
    teach: `<ol><li><b>Lump-sum needs</b>: final expenses, taxes, debts, emergency fund, education, gifts.</li>
<li><b>Income gap</b> = family's annual need − continuing income (survivor's earnings, QPP pensions).</li>
<li><b>Capital for the gap</b>: <b>liquidation</b> (PV of annuity) or <b>retention</b> (gap ÷ rate; more capital). Use a <b>real rate</b>: (1+r)/(1+i) − 1.</li>
<li><b>Subtract</b> existing resources (after tax): savings, RRSP after tax, TFSA, life insurance (group with caution), QPP death benefit.</li></ol>`,
    q: [
      ["num", "Final $20,000 + mortgage $300,000 + debts $15,000 + emergency $20,000 + education $100,000. Lump-sum needs (in $)?", 455000, "Add them up."],
      ["num", "Family needs $60,000/yr; survivor earns $25,000. Income gap (in $/yr)?", 35000, "60,000 − 25,000."],
      ["num", "Gap $35,000/yr for 20 years at 3%, end-of-year. Capital (in $, nearest dollar)?", 520712, "N=20, I/Y=3, PMT=35,000 → PV.", 5],
      ["num", "Gap $35,000/yr, capital retention at 3%. Capital (in $, nearest dollar)?", 1166667, "35,000 ÷ 0.03.", 2],
      ["num", "Total needs $975,712; resources $245,000. Additional insurance (in $)?", 730712, "975,712 − 245,000."],
      ["num", "Nominal return 5%, inflation 2%. Real rate (in %, 2 decimals)?", 2.94, "(1.05 ÷ 1.02) − 1.", 0.01],
      ["mc", "Compared with liquidation, capital retention:", ["Requires more capital", "Requires less capital", "Ignores returns", "Uses nominal rates"], "Only income is spent; capital stays intact."],
      ["tf", "An RRSP should be counted at its full pre-tax value as a resource at death.", false, "Unless it rolls over, tax is due at death."],
    ] },
  { t: "Special situations and reviews",
    teach: `<ul><li><b>Stay-at-home spouse</b>: replacing child care and household work is a real need.</li>
<li><b>Single parent</b>: no survivor income; plan a tutor and a <b>trust</b>.</li>
<li><b>Blended families</b>: designations must reflect support obligations; married spouse irrevocable by default.</li>
<li><b>Dependant with a disability</b>: lifelong need; trust, RDSP.</li>
<li>Permanent needs → permanent insurance; temporary → term.</li>
<li>Review at life events: union, birth, home, job/group change, separation, business change, retirement.</li></ul>`,
    q: [
      ["mc", "A stay-at-home parent's death creates a need for:", ["Child care and housework", "Lost employment income", "Group life premiums owed", "Lost QPP contributions"], "Their work has a replacement cost."],
      ["match", "Temporary or permanent need?", [["Income until kids are 25", "Temporary"], ["Final expenses", "Permanent"], ["Mortgage", "Temporary"], ["Charitable gift at death", "Permanent"]]],
      ["tf", "Losing group coverage after a job change is a reason to review the needs analysis.", true, "Existing coverage changed."],
      ["fill", "For a dependant with a lifelong disability, a ___ named as beneficiary can manage the money.", "trust", ["tutor", "syndic", "bank"], "Often combined with an RDSP."],
      ["mc", "Which event is LEAST likely to call for a needs review?", ["Changing phone providers", "Birth of a second child", "Buying a first home", "A divorce or separation"], "Life events change needs; a phone plan doesn't."],
      ["tf", "A single parent's analysis should include a plan for who will care for the children and manage the money.", true, "Tutor and trust planning."],
    ] },
];

window.GLOSSARY.push(
  ["QPP death benefit", "Québec Pension Plan one-time lump sum of $2,500 (2026) paid on the death of an eligible contributor.", "lqneeds"],
  ["QPP surviving spouse's pension", "Monthly QPP pension to the surviving spouse (married, civil union or de facto after 3 years, or 1 year with a child); amount depends on age and dependent children.", "lqneeds"],
  ["Income gap", "Family's annual income need minus the income that continues after a death; funded by capital.", "lqneeds"]
);
