// AMF (LLQP, Civil Code version) · Life Insurance module · Chapter 7: Taxation of Life Insurance.
window.NOTES = window.NOTES || {}; window.QB_HARD = window.QB_HARD || {}; window.GLOSSARY = window.GLOSSARY || []; window.DRILLS = window.DRILLS || {};

window.NOTES.lqtax = `
<p class="syl">AMF · Life Insurance exam · Chapter 7 of 12 · Taxation of Life Insurance</p>
<p>Taxation is one of the most calculation-heavy parts of the Life exam. The same federal Income Tax Act rules apply in Québec (Québec's Taxation Act mirrors them for provincial tax), but the <b>estate</b> side is different: Québec has no probate tax, and the Civil Code decides what's protected from creditors. This chapter covers what's taxable and what isn't, the adjusted cost base and policy gains (surrenders, withdrawals, loans), dividends, transfers of ownership, the taxes due at death, and how beneficiary designations work in a Québec estate plan.</p>

<h3>1. The basic rules <span class="hot">Highly tested</span></h3>
<ul>
  <li><b>Premiums</b> for life insurance an individual owns on their own life (or a family member's) are <b>not tax-deductible</b>.
    <ul>
      <li><b>Exception:</b> when a lender requires the policy as collateral for a business or investment loan, part of the premium (the lesser of the premium and the net cost of pure insurance) can be deductible.</li>
      <li>Premiums paid on a policy given to a <b>registered charity</b> (which owns the policy and is its beneficiary) give a <b>donation tax credit</b>.</li>
    </ul></li>
  <li><b>Death benefits</b> are received <b>tax-free</b> by the beneficiary, whether a named person, a trust or the succession, and whatever the amount. That includes the account value paid by a universal life policy.</li>
  <li><b>Growth inside an exempt policy</b> (most individual policies) isn't taxed each year. Tax arises only when there's a <b>disposition</b>: surrender, partial withdrawal, a policy loan above the adjusted cost base, a sale or transfer, or maturity.</li>
  <li>A <b>non-exempt</b> policy, where the savings exceed what the tax rules allow for the insurance, is taxed on its growth <b>every year</b> (annual accrual). Insurers manage deposits to keep policies exempt.</li>
  <li>A <b>policy gain</b> is taxed as <b>regular income</b> (100%), not as a capital gain. The insurer reports it on a T5 slip (and RL-3 in Québec).</li>
</ul>

<h3>2. Adjusted cost base and policy gains <span class="hot">Highly tested</span></h3>
<p>The <b>adjusted cost base</b> (ACB) is roughly what the policyholder has invested in the policy for tax purposes. It:</p>
<ul>
  <li><b>increases</b> with the premiums paid;</li>
  <li><b>decreases</b> by the <b>net cost of pure insurance</b> (NCPI), a tax measure of the yearly cost of the insurance protection;</li>
  <li><b>decreases</b> by policy dividends paid in cash, and by policy loans and withdrawals (to the extent of their ACB portion).</li>
</ul>
<p>Because the NCPI rises with age, the ACB of a long-held policy often falls to <b>zero</b>, and then any value taken out is fully taxable.</p>
<table>
  <tr><th>Transaction</th><th>Taxable amount</th></tr>
  <tr><td><b>Full surrender</b></td><td>Cash surrender value − ACB</td></tr>
  <tr><td><b>Partial withdrawal</b></td><td>Withdrawal × (CSV − ACB) ÷ CSV</td></tr>
  <tr><td><b>Policy loan</b></td><td>The part of the loan above the ACB (repaying it later gives a deduction for what was taxed)</td></tr>
</table>
<div class="calc"><b>Surrender.</b> Ines surrenders her whole life policy for $45,000; the ACB is $28,000.<br>
Policy gain = 45,000 − 28,000 = <b>$17,000</b>, taxed as income. At a 40% marginal rate: 17,000 × 0.40 = $6,800 of tax.<br><br>
<b>Withdrawal.</b> UL account $50,000, ACB $20,000, withdrawal $10,000.<br>
Taxable = 10,000 × (50,000 − 20,000) ÷ 50,000 = <b>$6,000</b>; the other $4,000 reduces the ACB.<br><br>
<b>Loan.</b> A $30,000 policy loan when the ACB is $22,000: <b>$8,000</b> is taxable; the ACB falls to zero.</div>

<h3>3. Dividends on participating policies</h3>
<ul>
  <li><b>Cash dividends</b> reduce the ACB, and are taxable only once their total <b>exceeds the ACB</b>.</li>
  <li><b>Premium reduction</b> lowers the premiums paid, and therefore the ACB.</li>
  <li><b>Paid-up additions</b>: no tax when bought; they become part of the exempt policy.</li>
  <li><b>Accumulation on deposit</b>: the dividend itself is treated like cash, and the <b>interest earned is taxable every year</b>.</li>
</ul>

<h3>4. Transfers of ownership <span class="hot">Highly tested</span></h3>
<p>Transferring a policy to someone else is a disposition: the old policyholder may have a policy gain, and the new one takes over a new ACB. There are two important <b>tax-free rollovers</b> (the transfer is deemed to take place at the <b>ACB</b>, so there's no gain):</p>
<ul>
  <li><b>To a child</b>: a policyholder transfers a policy on the life of their <b>child</b> (or grandchild) to that child, for no consideration. Example: a father transfers the policy he owns on his 30-year-old son's life to the son.</li>
  <li><b>To a spouse</b>: a transfer to a spouse (or common-law partner) during life, or to the surviving spouse at the policyholder's death, rolls over at the ACB unless the parties elect otherwise.</li>
</ul>
<p>Other transfers (for example a parent transferring a policy on <b>their own</b> life to an adult child, or a sale of a policy to a company) are dispositions at the policy's value. A gain is taxable to the person transferring it.</p>
<p>The death of the <b>insured</b> isn't a disposition of the policy: the death benefit is simply tax-free.</p>
<div class="trap"><b>Common mistake:</b> confusing whose life is insured. The child rollover requires that the <b>child (or the child's child) be the insured</b> under the policy that's transferred to them.</div>

<h3>5. Taxes at death: why estates need insurance <span class="hot">Highly tested</span></h3>
<p>Canada has no estate or inheritance tax, but a person's <b>final tax return</b> (federal and Québec) often creates a large bill:</p>
<ul>
  <li><b>Deemed disposition</b> of capital property (a cottage, shares, investments) at fair market value at death. Half of the capital gain is taxable (the 50% <b>inclusion rate</b>). The <b>principal residence</b> exemption shelters the gain on one home.</li>
  <li><b>RRSPs and RRIFs</b>: the full value is included in income on the final return, unless they pass to a <b>surviving spouse</b> (rollover) or a financially dependent child or grandchild.</li>
  <li><b>Spousal rollover</b>: property left to a spouse (or a spousal trust) passes at cost; the tax is deferred until the surviving spouse's death. That's why the big tax bill usually comes at the <b>second death</b>, and why <b>joint last-to-die</b> insurance is often used to pay it.</li>
</ul>
<div class="calc"><b>Cottage example.</b> A widow's cottage cost $200,000 and is worth $700,000 at her death. Her marginal tax rate is 50%.<br>
Capital gain = 700,000 − 200,000 = 500,000<br>
Taxable capital gain = 500,000 × 50% = 250,000<br>
Tax ≈ 250,000 × 50% = <b>$125,000</b>. Without cash, the heirs might have to sell the cottage to pay it.<br><br>
<b>RRIF example.</b> A widower dies with a $400,000 RRIF and no spouse or dependent child. The full <b>$400,000</b> is income on his final return. At about 50%, that's roughly $200,000 of tax, paid by the succession, while the RRIF itself goes to the heirs.</div>

<h3>6. Beneficiaries, the succession and creditors in Québec <span class="hot">Highly tested</span></h3>
<table>
  <tr><th></th><th>Named beneficiary</th><th>The succession (estate) as beneficiary</th></tr>
  <tr><td>Part of the succession?</td><td><b>No</b>: paid directly</td><td>Yes: distributed by the will (or intestacy)</td></tr>
  <tr><td>Speed</td><td>Fast (insurer pays within 30 days of proof)</td><td>Waits for the liquidation</td></tr>
  <tr><td>Succession's creditors</td><td>Can't reach the proceeds</td><td>Paid first, before the heirs</td></tr>
  <tr><td>Use</td><td>Income for the family, gifts to specific people</td><td>Paying the estate's debts and taxes, funding trusts in the will</td></tr>
</table>
<ul>
  <li><b>No probate tax in Québec.</b> Unlike Ontario or British Columbia, Québec doesn't charge a fee based on the estate's value. A <b>notarial will</b> needs no probate at all; holograph and witnessed wills are verified by the court or a notary for a modest fixed cost. So in Québec the reasons to name a beneficiary are <b>speed, confidentiality and creditor protection</b>, not avoiding probate fees.</li>
  <li><b>Protection from the policyholder's creditors</b> (Civil Code): the policy, including its cash value, is <b>exempt from seizure</b> if the beneficiary is the policyholder's or insured's <b>married or civil union spouse, descendant or ascendant</b>, or if the designation is <b>irrevocable</b>. A common law province instead protects the "family class" (spouse, child, grandchild, parent) or irrevocable beneficiaries.</li>
  <li><b>RRSPs, RRIFs and TFSAs in Québec</b>: a beneficiary can be designated directly in the plan <b>only when it's an insurance contract</b> (an annuity or segregated fund issued by an insurer). For a plan held at a bank, trust company or investment dealer, the beneficiary must be named <b>in the will</b>. This is another reason Québec clients use insurance products for registered savings.</li>
  <li><b>Minor beneficiaries</b>: the money goes to the child's <b>tutor</b>, supervised by the Public Curator above $40,000, and the child gets full control at 18. Naming a <b>trust</b> (in the will or by a separate deed) lets the client choose the administrator and the age of distribution.</li>
</ul>
<div class="ex"><b>Planning case:</b> Robert, 68, a widower, has a $400,000 RRIF, a cottage with a $500,000 gain, and two children. His estate will owe about $325,000 of tax at his death. A $325,000 term-100 policy payable to his <b>succession</b> gives the liquidator the cash to pay the tax, so the children can keep the cottage. A separate policy naming the children directly would reach them faster and be protected from his creditors, but it wouldn't pay the estate's tax unless they chose to.</div>

<div class="key"><b>Chapter 7 checklist</b>
<ul>
  <li>Premiums on personal policies aren't deductible (exceptions: collateral for a business loan, charity-owned policy). <b>Death benefits are tax-free.</b></li>
  <li>Exempt policies grow tax-deferred; tax on <b>dispositions</b>; a policy gain is <b>income</b> (T5/RL-3).</li>
  <li>ACB: + premiums − NCPI − cash dividends − loans/withdrawals. Surrender gain = CSV − ACB; withdrawal: × (CSV − ACB)/CSV; loan above the ACB is taxable.</li>
  <li>Cash dividends taxable only beyond the ACB; interest on dividends on deposit taxable yearly.</li>
  <li>Rollovers at ACB: policy on a <b>child's</b> life to that child; any policy to a <b>spouse</b>.</li>
  <li>At death: capital gains (50% inclusion), the full RRSP/RRIF unless it rolls to a spouse; the second death triggers the tax → joint last-to-die.</li>
  <li>Québec: <b>no probate tax</b>; creditor protection via spouse/descendant/ascendant or irrevocable; registered plans name beneficiaries directly only in <b>insurance contracts</b>; use a trust for minors.</li>
</ul></div>
`;

window.QB_HARD.lqtax = [
  ["How is a life insurance death benefit taxed when paid to a named beneficiary?",
    ["It's tax-free", "It's taxed as income", "It's taxed as a capital gain", "Half of it is taxable"],
    "Death benefits are received tax-free by the beneficiary.", "r"],
  ["Premiums for a life insurance policy that an individual owns on her own life are:",
    ["Not tax-deductible", "Fully tax-deductible", "Deductible up to $5,000", "Deductible if she has dependants"],
    "Personal life insurance premiums aren't deductible.", "r"],
  ["Ines surrenders her whole life policy for its $45,000 cash surrender value. The policy's ACB is $28,000. Her taxable policy gain is:",
    ["$17,000", "$8,500", "$45,000", "$28,000"],
    "Policy gain = 45,000 − 28,000 = $17,000, taxed as income. It isn't a capital gain, so it isn't halved.", "c"],
  ["A UL policy has an account value of $50,000 and an ACB of $20,000. The owner withdraws $10,000. The taxable portion is:",
    ["$6,000", "$10,000", "$4,000", "$0"],
    "A withdrawal uses a proportional share of the ACB: 10,000/50,000 × 20,000 = 4,000. Gain = 10,000 − 4,000 = $6,000.", "c"],
  ["A policyowner takes a $30,000 policy loan when the policy's ACB is $22,000. How much of the loan is taxable?",
    ["$8,000", "$30,000", "$22,000", "$0"],
    "A policy loan is a disposition to the extent it exceeds the ACB: 30,000 − 22,000 = $8,000.", "c"],
  ["A taxable policy gain on surrendering a life insurance policy is taxed as:",
    ["Regular income", "A capital gain", "An eligible dividend", "A tax-free return of capital"],
    "Policy gains are fully included in income; they don't get capital gains treatment.", "r"],
  ["Policy dividends paid in cash on a participating policy are taxable:",
    ["Only once they exceed the ACB", "In full when received", "Never, under any circumstances", "Only if used to buy additions"],
    "Cash dividends reduce the ACB and are taxable only after the ACB reaches zero.", "r"],
  ["A father owns a policy on his 30-year-old son's life and transfers ownership to his son. How is the transfer taxed?",
    ["Tax-free rollover at the ACB", "Gain on the full cash value", "Taxed as a gift to the son", "Taxed as a capital gain"],
    "A transfer to a child who is the life insured can roll over at the ACB, so no gain arises.", "s"],
  ["A widow's cottage was bought for $200,000 and is worth $700,000 at her death. With a 50% marginal tax rate, the tax on the gain is closest to:",
    ["$125,000", "$250,000", "$350,000", "$62,500"],
    "Capital gain 500,000 × 50% inclusion = 250,000 taxable; × 50% rate = $125,000.", "c"],
  ["A widower dies with a $400,000 RRIF that goes to his succession. How is the RRIF treated on his final tax return?",
    ["The full $400,000 is taxable income", "Only half is taxable", "It's tax-free to the succession", "It's taxed only when the heirs cash it"],
    "With no spouse or dependent child to roll it to, the whole RRIF is income in the year of death.", "s"],
  ["In Québec, naming a beneficiary instead of the succession on a life insurance policy most likely:",
    ["Keeps the proceeds out of the succession", "Makes the proceeds taxable", "Exposes them to the succession's creditors", "Delays the payment of proceeds"],
    "Proceeds paid to a named beneficiary don't form part of the succession: they're paid quickly and the succession's creditors can't reach them.", "r"],
  ["In Québec, a policy's cash value is protected from the policyholder's creditors, even with a revocable designation, if the beneficiary is the policyholder's:",
    ["Married spouse", "Succession", "Business partner", "Close friend"],
    "Under the Civil Code, a married or civil union spouse, descendant or ascendant beneficiary (or any irrevocable beneficiary) makes the contract exempt from seizure.", "r"],
  ["A policyholder wants to change her beneficiary, but her current beneficiary was designated irrevocably. What does she need?",
    ["The beneficiary's written consent", "The insurer's approval only", "A court order in all of the cases", "Nothing: owners decide alone"],
    "An irrevocable beneficiary must consent to a change of beneficiary and to other changes such as loans or surrenders.", "s"],
  ["A Québec client names his 8-year-old daughter as beneficiary of a $300,000 policy. What should the representative recommend?",
    ["Naming a trust for her instead", "Naming her school as co-beneficiary", "Making her the policyholder", "Nothing; minors can receive proceeds"],
    "Otherwise the money goes to her tutor (supervised by the Public Curator above $40,000) and becomes hers at 18. A trust lets him choose who manages it and until what age; naming a 'trustee' on a form without a trust isn't enough in Québec.", "s"],
];

window.GLOSSARY.push(
  ["Adjusted cost base (policy)", "Roughly premiums paid minus the net cost of pure insurance and amounts already received.", "lqtax"],
  ["Policy gain", "Proceeds of a disposition (surrender, withdrawal, loan) minus the ACB; taxed as income.", "lqtax"],
  ["Deemed disposition at death", "Capital property is treated as sold at fair market value at death; 50% of gains are taxable.", "lqtax"],
  ["Family-class beneficiary", "Spouse, child, grandchild or parent of the life insured; gives creditor protection in common law provinces.", "lqtax"],
  ["Irrevocable beneficiary", "Beneficiary whose consent is needed for changes to the policy.", "lqtax"]
);

window.QB_HARD.lqtax.push(
  ["A Québec client holds her RRIF at her bank and wants her daughter to receive it directly at her death. How must she name the daughter?",
    ["In her will", "On the bank's beneficiary form", "By notarial letter to the bank", "By telling the bank's advisor"],
    "In Québec, a direct beneficiary designation in a registered plan is possible only in an insurance contract; for a bank-held plan, the beneficiary must be named in the will.", "s"],
  ["Why is avoiding probate fees NOT usually the main reason to name a beneficiary on a life policy in Québec?",
    ["Québec has no value-based probate tax", "Québec taxes all death benefits at 50%", "Insurers must always pay the succession", "Probate fees are paid by the insurer"],
    "Québec charges no value-based probate fee; the advantages are speed, confidentiality and creditor protection.", "r"],
  ["A father transfers the policy he owns on his OWN life to his adult son. Compared with transferring a policy on the son's life to the son, this transfer is:",
    ["A disposition that may create a gain", "A tax-free rollover at its ACB value", "Exempt because the son is family", "Taxed only when the father dies"],
    "The child rollover applies only when the child (or grandchild) is the insured. Otherwise the transfer is a disposition at the policy's value.", "s"]
);

window.DRILLS.lqtax = [
  { t: "What's taxed and what isn't",
    teach: `<ul><li><b>Premiums</b> on personal life insurance: <b>not deductible</b> (exceptions: collateral required by a lender for a business loan; charity-owned policy → donation credit).</li>
<li><b>Death benefit</b>: <b>tax-free</b> to any beneficiary.</li>
<li><b>Exempt</b> policy: growth taxed only on a <b>disposition</b> (surrender, withdrawal, loan above ACB, transfer, maturity). <b>Non-exempt</b>: taxed yearly.</li>
<li>Policy gain = <b>regular income</b> (T5 / RL-3), not a capital gain.</li></ul>`,
    q: [
      ["tf", "A $1,000,000 death benefit paid to a named beneficiary is taxable income to her.", false, "Death benefits are tax-free."],
      ["mc", "Premiums on a policy an individual owns on her own life are:", ["Not tax-deductible", "Fully deductible", "Deductible up to $5,000", "Deductible with dependants"], "Personal life insurance premiums aren't deductible."],
      ["fill", "A policy gain is taxed as regular ___, not as a capital gain.", "income", ["dividends", "interest-free", "savings"], "100% taxable as income."],
      ["mc", "Which event is NOT a disposition of the policy?", ["The insured's death", "A full surrender", "A loan above the ACB", "A partial withdrawal"], "The death benefit is tax-free; it's not a disposition."],
      ["tf", "Growth inside an exempt policy is taxed every year.", false, "It's tax-deferred until a disposition; non-exempt policies are taxed yearly."],
      ["mc", "Premiums on a policy owned by and payable to a registered charity give the donor:", ["A donation tax credit", "A full deduction", "A taxable benefit to the donor", "Nothing at all"], "The charity owns the policy; premiums are gifts."],
    ] },
  { t: "ACB and policy gains",
    teach: `<ul><li><b>ACB</b> = + premiums − <b>NCPI</b> − cash dividends − loans/withdrawals (ACB part). Often falls to <b>zero</b> over time.</li>
<li><b>Surrender</b>: CSV − ACB.</li>
<li><b>Withdrawal</b>: withdrawal × (CSV − ACB) ÷ CSV.</li>
<li><b>Loan</b>: the part above the ACB is taxable (repayment later deductible).</li></ul>`,
    q: [
      ["num", "Surrender value $45,000, ACB $28,000. Taxable policy gain (in $)?", 17000, "45,000 − 28,000."],
      ["num", "Account $50,000, ACB $20,000, withdrawal $10,000. Taxable portion (in $)?", 6000, "10,000 × 30,000 ÷ 50,000."],
      ["num", "Policy loan $30,000, ACB $22,000. Taxable amount (in $)?", 8000, "The part above the ACB."],
      ["num", "Gain of $17,000 at a 40% marginal rate. Tax (in $)?", 6800, "17,000 × 0.40."],
      ["fill", "The ACB is reduced each year by the net cost of pure ___.", "insurance", ["interest", "investment", "income"], "NCPI rises with age."],
      ["tf", "Once the ACB reaches zero, any cash taken out of the policy is fully taxable.", true, "There's no cost left to recover."],
      ["match", "Does it raise or lower the ACB?", [["Premiums paid", "Raises it"], ["Net cost of pure insurance", "Lowers it"], ["Cash dividends", "Lowers it"], ["Withdrawals", "Lowers it"]]],
    ] },
  { t: "Dividends and transfers",
    teach: `<ul><li><b>Cash dividends</b>: reduce ACB; taxable only <b>beyond the ACB</b>. <b>PUAs</b>: no tax. <b>On deposit</b>: interest taxable yearly.</li>
<li>Transfers are dispositions, except <b>rollovers at ACB</b>: a policy on a <b>child's</b> (or grandchild's) life to that child; any policy to a <b>spouse</b> (during life or at death).</li>
<li>Policy on the parent's <b>own</b> life to a child → a disposition (gain possible).</li></ul>`,
    q: [
      ["mc", "A father transfers the policy he owns on his 30-year-old son's life to the son. Tax result:", ["Rollover at the ACB", "Gain on the full value", "Taxed as a gift", "Capital gain"], "Child rollover: the child is the insured."],
      ["mc", "Cash dividends on a par policy are taxable:", ["Beyond the ACB only", "In full when received", "Never", "Only if used for PUAs"], "They first reduce the ACB."],
      ["tf", "A father transferring a policy on his own life to his adult son is a tax-free rollover.", false, "The rollover requires the child to be the insured; this is a disposition."],
      ["fill", "A transfer of a policy to a spouse rolls over at the ___.", "ACB|adjusted cost base", ["market value", "face amount", "CSV"], "Unless the spouses elect otherwise."],
      ["tf", "Interest on dividends left on deposit is taxable each year.", true, "The insurer issues a slip for the interest."],
      ["match", "Taxable now?", [["Dividends buying paid-up additions", "No"], ["Interest on dividends on deposit", "Yes"], ["Cash dividends below the ACB", "No"], ["Cash dividends beyond the ACB", "Yes"]]],
    ] },
  { t: "Taxes at death",
    teach: `<ul><li><b>Deemed disposition</b> of capital property at death; <b>50%</b> of capital gains taxable; principal residence exempt.</li>
<li><b>RRSP/RRIF</b>: full value is income on the final return, unless it rolls to a <b>spouse</b> (or dependent child/grandchild).</li>
<li>Spousal rollover defers tax to the <b>second death</b> → <b>joint last-to-die</b> to pay it.</li>
<li>Cottage: gain × 50% × marginal rate.</li></ul>`,
    q: [
      ["num", "Cottage cost $200,000, worth $700,000 at death, 50% marginal rate. Tax (in $)?", 125000, "500,000 × 50% × 50%."],
      ["num", "Widower's $400,000 RRIF goes to his succession (no spouse or dependants). Amount included in income (in $)?", 400000, "The full value is income on the final return."],
      ["tf", "Canada charges a separate estate tax on large inheritances.", false, "There's no estate tax, but the final income tax return can be large."],
      ["mc", "Why is joint last-to-die often used to pay taxes at death?", ["Tax comes at the second death", "It's tax-deductible", "It pays at the first death", "It avoids the final tax return"], "Spousal rollovers defer tax to the second death."],
      ["fill", "Only ___% of a capital gain is included in income.", "50", ["25", "67", "100"], "The 50% inclusion rate."],
      ["tf", "An RRSP left to a surviving spouse can roll over without tax at the first death.", true, "The tax is deferred to the spouse."],
    ] },
  { t: "Beneficiaries and creditors in Québec",
    teach: `<ul><li>Named beneficiary: <b>outside the succession</b>, fast, safe from the succession's creditors. Succession: pays debts and taxes, funds will trusts.</li>
<li>Québec has <b>no probate tax</b>; notarial wills need no probate.</li>
<li>Exempt from seizure: beneficiary is <b>spouse (married/civil union), descendant, ascendant</b>, or <b>irrevocable</b>.</li>
<li>RRSP/RRIF/TFSA: direct designation only in <b>insurance contracts</b>; otherwise in the <b>will</b>.</li>
<li>Minor beneficiary → tutor + Public Curator above $40,000; use a <b>trust</b> to control.</li></ul>`,
    q: [
      ["mc", "A Québec client's RRIF is at her bank. To leave it to her daughter, she must name her:", ["In her will", "On the bank form", "By letter", "Verbally"], "Direct designations in registered plans are possible only in insurance contracts."],
      ["tf", "In Québec, naming a beneficiary is mainly about avoiding probate fees.", false, "Québec has no value-based probate fee; speed, confidentiality and creditor protection matter."],
      ["match", "Is the policy exempt from seizure (revocable designation)?", [["Beneficiary: the policyholder's son", "Yes"], ["Beneficiary: the succession", "No"], ["Beneficiary: a business partner", "No"], ["Beneficiary: the policyholder's mother", "Yes"]]],
      ["mc", "A client names his 8-year-old daughter as beneficiary. Best advice:", ["Name a trust for her instead", "Name her school too", "Make her the policyholder now", "Nothing; it's fine"], "Otherwise the money goes to her tutor and is hers at 18."],
      ["fill", "Proceeds payable to the ___ are available to pay its debts and taxes.", "succession|estate", ["beneficiary", "tutor", "insurer"], "That's when naming the succession is useful."],
      ["tf", "A notarial will needs no probate in Québec.", true, "Holograph and witnessed wills must be verified."],
    ] },
];

window.GLOSSARY.push(
  ["Adjusted cost base (ACB) of a policy", "Premiums paid minus the net cost of pure insurance, cash dividends and amounts withdrawn or borrowed; the gain on disposition is value minus ACB.", "lqtax"],
  ["Policy gain", "Amount received on a disposition of a policy above its ACB; taxed as regular income.", "lqtax"],
  ["Child rollover", "Tax-free transfer, at the ACB, of a policy on a child's (or grandchild's) life to that child.", "lqtax"],
  ["Registered plan beneficiary (Québec)", "Direct designation in an RRSP, RRIF or TFSA is possible only in an insurance contract; otherwise the beneficiary must be named in the will.", "lqtax"]
);
