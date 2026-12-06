// AMF · Client cases for Learn mode: realistic client files that mix several chapters, like the
// scenario questions on the AMF exams. Format: see the top of js/learn.js.
window.CASES = window.CASES || [];
window.CASES.push(
  // ---------- Life Insurance ----------
  { id: "life-young-family", tr: "llqp", ex: "LIFE", t: "A young family in Laval", who: "Sophie, 32, and Karim, 34, married, two children",
    story: `<p><b>Sophie</b> (32, nurse, $72,000) and <b>Karim</b> (34, electrician, $68,000) are married and live in Laval with their children, aged 2 and 5. They have a $380,000 mortgage with 22 years left, $15,000 of car loans and $20,000 in savings.</p>
<p>Karim has group life insurance at work equal to 2 times his salary. Sophie has none. They'd like the children's university paid for if one of them dies, and a budget of about $100 a month for insurance.</p>`,
    q: [
      ["mc", "Which type of insurance best fits most of their need, given the budget?", ["Convertible term to 65, or a 20-year term", "Whole life participating for each spouse", "Universal life with level cost of insurance", "An accidental death benefit only"], "Their needs are large and temporary (mortgage, children) and the budget is limited: term covers the biggest risk at the lowest cost, and convertibility keeps permanent options open."],
      ["num", "Karim's group life insurance equals how much (in $)?", 136000, "2 × $68,000."],
      ["tf", "Karim can count on his group life insurance for as long as he needs it.", false, "Group coverage ends if he leaves the job, and the employer can change the plan; he only has a 31-day conversion right."],
      ["mc", "Sophie names Karim as beneficiary on her application without saying anything else. Under the Civil Code, the designation is:", ["Irrevocable", "Revocable", "Void", "Valid only if made by will"], "A married or civil union spouse designated outside a will is irrevocable unless the designation says it's revocable."],
      ["mc", "If both of them died, how should money for the minor children be handled?", ["Through a trust or the children's tutor", "Paid to the children, with no arrangement", "Paid to their bank to manage", "Held by the AMF until age 18"], "Minors can't receive the money themselves: it's managed by their tutor (supervised above $40,000) or by a trust set up in advance."],
      ["mc", "Which QPP benefit would the surviving spouse receive besides a monthly pension?", ["A $2,500 death benefit", "A refund of all contributions", "A $25,000 lump sum", "Nothing else"], "The QPP pays a $2,500 lump-sum death benefit, a surviving spouse's pension and orphan's pensions for children under 18."]
    ] },
  { id: "life-partners", tr: "llqp", ex: "LIFE", t: "Two partners and a bakery", who: "Luc and Nadia, equal shareholders of Boulangerie LN inc.",
    story: `<p><b>Luc</b> (45) and <b>Nadia</b> (41) each own 50% of Boulangerie LN inc., valued at <b>$800,000</b>. Nadia runs the bakery's wholesale contracts, which bring in most of the profits.</p>
<p>They have no shareholders' agreement. Luc's wife has said she'd want cash, not shares, if he died. Their accountant suggests the corporation could own the policies.</p>`,
    q: [
      ["mc", "What should Luc and Nadia put in place first?", ["A buy-sell agreement funded by life insurance", "A joint first-to-die whole life policy on both of them", "A larger line of credit at the bank", "Critical illness insurance on each owner"], "A buy-sell agreement sets the price and obligation to buy; life insurance provides the cash when a shareholder dies."],
      ["num", "Under a criss-cross arrangement, what face amount should each partner's policy on the other have (in $)?", 400000, "Each partner's share is 50% × $800,000 = $400,000."],
      ["num", "How many policies does a criss-cross arrangement need for 2 partners?", 2, "n × (n − 1) = 2 × 1 = 2."],
      ["mc", "Which coverage protects the business from losing Nadia's contracts and profits?", ["Key person insurance owned by the corporation", "A personal term policy on Nadia owned by Luc's wife", "Group life insurance for all the employees", "An overhead expense policy on Luc"], "Key person insurance: the corporation is policyholder and beneficiary, and the benefit replaces lost profits and pays for a replacement."],
      ["num", "The corporation receives a $500,000 death benefit on a policy with an ACB of $40,000. What's the CDA credit (in $)?", 460000, "CDA credit = death benefit − ACB = 500,000 − 40,000."],
      ["tf", "The corporation can deduct the premiums it pays for key person insurance.", false, "Premiums aren't deductible, but the death benefit is received tax-free."]
    ] },
  { id: "life-estate", tr: "llqp", ex: "LIFE", t: "Planning an estate in Sherbrooke", who: "Gilles, 68, and Monique, 66, retired, married",
    story: `<p><b>Gilles</b> (68) and <b>Monique</b> (66) are married and retired in Sherbrooke. They have a cottage bought for $100,000, now worth <b>$400,000</b>, and Gilles has a RRIF worth <b>$300,000</b> naming Monique.</p>
<p>They want their three children to inherit without having to sell the cottage, and they'd like to leave $50,000 to a hospital foundation. Both are in good health.</p>`,
    q: [
      ["mc", "When is the biggest tax bill likely to arrive?", ["At the second death", "At the first death", "When they both retire", "Never, since Québec has no probate tax"], "Assets roll over tax-free to the surviving spouse at the first death; the tax on the cottage gain and the RRIF arrives at the second death."],
      ["num", "If the cottage were sold for $400,000, what is the taxable capital gain (in $)?", 150000, "Gain = 400,000 − 100,000 = 300,000; 50% is taxable = 150,000."],
      ["mc", "Which policy best matches the need to pay taxes when the second spouse dies?", ["Joint last-to-die permanent insurance", "Joint first-to-die 10-year term insurance", "Two separate group life policies", "A critical illness policy for Gilles"], "Joint last-to-die pays at the second death, exactly when the tax is due, and costs less than two separate policies."],
      ["tf", "Québec charges a probate tax on the value of the estate.", false, "Québec has no probate tax; a notarial will doesn't even need probate (verification)."],
      ["mc", "What's one way to make the gift to the foundation through life insurance?", ["Name the foundation as beneficiary", "Assign the RRIF to the foundation", "Add the foundation as a joint owner", "Write a hypothec in its favour"], "Naming a charity as beneficiary gives a donation credit at death while the donor keeps control of the policy."],
      ["tf", "At Gilles's death, his RRIF can roll over to Monique without immediate tax.", true, "A RRIF can roll over tax-free to a surviving spouse."]
    ] },
  { id: "life-application", tr: "llqp", ex: "LIFE", t: "An application with problems", who: "Patrick, 39, applying for $300,000 of term insurance",
    story: `<p><b>Patrick</b> (39) applies for a <b>$300,000</b> 20-year term policy and pays the first premium with the application. He answers "no" to the question on tobacco, although he smokes a few cigarettes a week.</p>
<p>The policy is issued with a rating because of his blood pressure. Fourteen months later Patrick dies in a car accident. The insurer then learns he was a smoker.</p>`,
    q: [
      ["mc", "Why is Patrick's answer about tobacco important?", ["It's a material fact he had to declare", "It only matters for health insurance policies", "It only affects future renewals", "It doesn't, if the death is accidental"], "The client must declare every fact known to him that's likely to influence the insurer's decision; smoking clearly is."],
      ["mc", "The policy has been in force for 14 months. What can the insurer do?", ["Annul the contract for misrepresentation", "Pay in full, since the death was accidental", "Pay only 50% of the face amount", "Nothing: the contract is incontestable"], "Within 2 years, a material misrepresentation allows annulment, even if the death is unrelated to what was hidden."],
      ["num", "After how many years in force can the insurer no longer annul for misrepresentation (absent fraud)?", 2, "The 2-year rule."],
      ["mc", "The policy was issued with a rating that wasn't on the application. How is that handled at delivery?", ["Patrick signs an amendment accepting it", "The representative initials it on his behalf", "It's valid without telling the client", "It cancels the whole contract"], "A policy that differs from the application is a counter-offer: the client accepts it by signing an amendment at delivery."],
      ["num", "Suppose instead Patrick had misstated his age: he paid $800 a year but the right premium was $1,000. What is the adjusted sum insured on $300,000 (in $)?", 240000, "Sum insured × premium paid ÷ correct premium = 300,000 × 800 ÷ 1,000."],
      ["mc", "What does paying the first premium with the application usually give Patrick?", ["Temporary insurance, if its conditions are met", "Immediate full coverage, whatever happens next", "A right to skip the medical exam", "A full refund if he changes his mind within a year"], "Temporary insurance needs the first premium with the application and its conditions met (e.g. insurable at the time)."]
    ] },

  // ---------- Accident and Sickness ----------
  { id: "as-designer", tr: "llqp", ex: "AS", t: "A self-employed designer", who: "Émilie, 35, graphic designer, self-employed",
    story: `<p><b>Émilie</b> (35) is a self-employed graphic designer in Québec City. Her net business income was $84,000 last year and $96,000 the year before. She has $18,000 in savings, no group plan and no disability insurance. Her monthly expenses are about $4,200.</p>
<p>She worries about a long illness more than an accident, and wants coverage she can afford.</p>`,
    q: [
      ["num", "For underwriting, what average income would the insurer typically use (in $)?", 90000, "For self-employed clients, net income from tax returns, often averaged over 2 years: (84,000 + 96,000) ÷ 2."],
      ["num", "If the insurer's issue limit is 65% of that income, what's the most monthly coverage she can buy (in $)?", 4875, "65% × 90,000 = 58,500 a year ÷ 12 = 4,875 a month."],
      ["mc", "Which public program would pay her if she became ill and couldn't work for a year?", ["None would replace her income well", "CNESST, at 90% of her net income", "The SAAQ, at 90% of her net income", "QPIP sickness benefits"], "CNESST and SAAQ cover only work and car accidents; she's self-employed, so EI sickness only applies if she opted in, and the QPP is only for severe and permanent disabilities."],
      ["mc", "With $18,000 of savings and a tight budget, which elimination period makes most sense?", ["90 days", "0 days", "2 years", "5 years"], "A longer elimination period lowers the premium. Benefits are paid in arrears, so the first cheque comes about 120 days after the disability starts: her savings (about 4 months of expenses) can bridge that."],
      ["num", "Her full benefit is $4,000 a month. Back at work part-time, she's losing 40% of her income. What would a residual benefit pay (in $)?", 1600, "Residual = % of income lost × full benefit = 40% × 4,000."],
      ["tf", "If Émilie pays the premiums herself, her disability benefits will be tax-free.", true, "Personally paid disability insurance → tax-free benefits."]
    ] },
  { id: "as-clinic", tr: "llqp", ex: "AS", t: "A dental clinic's owners", who: "Drs. Tremblay and Roy, partners in a dental clinic",
    story: `<p><b>Dr. Tremblay</b> and <b>Dr. Roy</b> own a dental clinic 50/50. The practice is worth <b>$600,000</b>. Monthly costs include rent of $8,000, staff salaries of $22,000, utilities of $1,500, $2,000 of loan interest and $3,000 of loan principal.</p>
<p>Each partner already has personal disability insurance. They want the clinic to survive if one of them is disabled, and a way to buy out a partner who never comes back.</p>`,
    q: [
      ["num", "Which monthly amount would overhead expense insurance typically cover from the list (in $)?", 33500, "Rent 8,000 + salaries 22,000 + utilities 1,500 + interest 2,000 = 33,500; loan principal isn't covered."],
      ["mc", "Which policy funds the purchase of a permanently disabled partner's share?", ["Disability buy-out insurance", "Overhead expense insurance", "Key person life insurance", "Critical illness return of premium"], "Disability buy-out insurance funds the purchase under the buy-sell agreement."],
      ["num", "What amount of disability buy-out coverage should each partner have (in $)?", 300000, "Each partner's share = 50% × 600,000."],
      ["mc", "Why does disability buy-out insurance have a long elimination period, such as 12 to 24 months?", ["To be sure the disability is permanent", "Because Québec law requires 24 months", "To match the overhead expense policy's wait", "Because dentists recover slowly"], "The buy-out should happen only if the partner isn't coming back."],
      ["match", "Match each policy with its tax treatment.", [["Overhead expense", "Premiums deductible, benefits taxable"], ["Disability buy-out", "Premiums not deductible, benefits tax-free"], ["Personally paid disability", "Benefits tax-free"]]],
      ["tf", "Overhead expense insurance replaces the partners' own income during a disability.", false, "It pays the clinic's fixed costs; their personal disability insurance replaces their income."]
    ] },
  { id: "as-family-health", tr: "llqp", ex: "AS", t: "A family's health claims", who: "Marc and Julie, both with group health plans, two kids",
    story: `<p><b>Marc</b> (born March 15, 1985) and <b>Julie</b> (born July 2, 1983) each have a group health and dental plan at work. Their son needs $1,200 of dental work. Marc's plan has a $50 deductible, pays 80% and has a $1,000 yearly dental maximum.</p>
<p>The family is also planning a trip to Florida. Julie's father, who'll travel with them, had his blood pressure medication increased last month.</p>`,
    q: [
      ["mc", "Under which plan is the son's claim made first?", ["Marc's plan", "Julie's plan", "Whichever pays more", "Half under each"], "Birthday rule: the parent whose birthday (month and day) comes first in the year: March 15 comes before July 2. The year of birth doesn't matter."],
      ["num", "How much does Marc's plan pay on the $1,200 claim (in $)?", 920, "(1,200 − 50) × 80% = 920, under the $1,000 maximum."],
      ["tf", "Julie's plan may pay part of what Marc's plan doesn't cover, up to 100% of the cost in total.", true, "Coordination of benefits: the second plan can pay the balance, never more than 100% in total."],
      ["mc", "Why should Julie's father be careful about travel insurance for this trip?", ["His condition may not be stable", "Travel insurance excludes seniors", "RAMQ covers him fully in Florida", "Medication changes don't matter"], "A dose change is usually considered a change in condition: it may not meet the stability clause for the required period."],
      ["mc", "What should the family do first if one of them needs emergency care in Florida?", ["Call the insurer's assistance line", "Pay, then claim the full cost from RAMQ", "Go home before getting any care", "Call the AMF"], "Travel policies require (or strongly favour) calling the assistance line before treatment."],
      ["tf", "In Québec, the employer-paid portion of their group health premiums is a taxable benefit on the provincial return.", true, "Tax-free federally, but taxable in Québec."]
    ] },
  { id: "as-group-ltd", tr: "llqp", ex: "AS", t: "An employee on long-term disability", who: "Karine, 50, office manager with group STD and LTD",
    story: `<p><b>Karine</b> (50) earns $60,000 ($5,000 a month). Her employer pays all premiums for a group plan with short-term disability (15 weeks) and long-term disability paying <b>60%</b> of salary to 65, own occupation for 24 months, then any occupation. LTD benefits are reduced by QPP disability benefits.</p>
<p>After a serious back injury at home, she's been off work for 6 months. She has just been approved for a QPP disability pension of $1,200 a month.</p>`,
    q: [
      ["num", "What is Karine's LTD benefit before the offset (in $ per month)?", 3000, "60% × 5,000."],
      ["num", "After the QPP offset, what does the LTD insurer pay each month (in $)?", 1800, "3,000 − 1,200 QPP disability."],
      ["mc", "Since her employer pays the LTD premiums, her LTD benefits are:", ["Taxable", "Tax-free", "Taxable only in Québec", "Taxable only after 2 years"], "Employer-paid LTD → taxable benefits; employee-pay-all → tax-free."],
      ["mc", "What changes after 24 months of benefits?", ["She must be unable to do any suitable job", "The benefit doubles to make up for inflation", "The plan stops paying at that point", "She must go back to work part-time"], "The definition switches from own occupation to any occupation suited to her education, training and experience."],
      ["tf", "CNESST would pay her because the injury is serious.", false, "CNESST only covers work-related injuries; this happened at home."],
      ["order", "Put her benefits in the order they'd normally be paid.", ["A short waiting period (a few days)", "STD benefits for up to 15 weeks", "LTD benefits once STD ends", "LTD reduced by the QPP once approved"], "STD covers the first weeks, LTD takes over after it ends, and public benefits are offset once approved."]
    ] },

  // ---------- Segregated Funds and Annuities ----------
  { id: "seg-retiree", tr: "llqp", ex: "SEG", t: "Turning savings into income", who: "Robert, 71, widower, retiring with $250,000 in a RRIF",
    story: `<p><b>Robert</b> (71), a widower in Trois-Rivières, needs <b>$55,000</b> a year. He'll receive QPP of $14,000, OAS of $8,800 and a small pension of $12,000. He has a RRIF worth <b>$250,000</b> on January 1 and $120,000 of non-registered savings.</p>
<p>He's afraid of outliving his money and doesn't want to manage investments. His health is good.</p>`,
    q: [
      ["num", "What is Robert's yearly income gap (in $)?", 20200, "55,000 − (14,000 + 8,800 + 12,000)."],
      ["num", "His RRIF factor at 71 is 5.28%. What's his minimum withdrawal this year (in $)?", 13200, "5.28% × 250,000."],
      ["mc", "Which product best addresses his fear of outliving his money?", ["A life annuity", "A 5-year GIC ladder", "A balanced mutual fund", "A high-interest savings account"], "A life annuity removes longevity risk: payments continue for life."],
      ["num", "His $120,000 non-registered savings buy a prescribed annuity paying $15,000 a year for 10 years. How much is taxable each year (in $)?", 3000, "Total paid 150,000 − 120,000 capital = 30,000 interest ÷ 10 years."],
      ["num", "If the insurer failed, how much of a $2,500 monthly annuity payment would Assuris protect (in $)?", 2250, "The higher of $2,000 or 90%: 90% × 2,500 = 2,250."],
      ["mc", "Interest rates are low and he hesitates to annuitize everything. What could he do?", ["Ladder annuity purchases over several years", "Buy one annuity with everything he has today", "Move all his savings into equities", "Delay his OAS pension to age 75"], "Laddering spreads interest rate risk and later purchases benefit from his older age."]
    ] },
  { id: "seg-guarantees", tr: "llqp", ex: "SEG", t: "Seg fund guarantees in a falling market", who: "Linda, 60, $200,000 in a 100/100 seg fund contract",
    story: `<p><b>Linda</b> (60) deposited <b>$200,000</b> in a segregated fund contract with 100% maturity and death benefit guarantees. She's the policyholder and annuitant; her son is the revocable beneficiary.</p>
<p>A market drop has brought the value down to <b>$160,000</b>. She needs $40,000 for renovations and is thinking of withdrawing it now.</p>`,
    q: [
      ["num", "If she withdraws $40,000 now, what will her new guarantee be (in $)?", 150000, "Proportional reduction: 200,000 × (1 − 40,000 ÷ 160,000) = 150,000."],
      ["tf", "In a down market, a proportional reduction cuts the guarantee by more than the amount withdrawn.", true, "The guarantee falls by $50,000 for a $40,000 withdrawal."],
      ["num", "After the withdrawal, she dies when the contract is worth $100,000. What does her son receive (in $)?", 150000, "The greater of market value (100,000) and the death benefit guarantee (150,000)."],
      ["mc", "Years later the contract has grown to $240,000 and she resets the guarantee. What happens?", ["Guarantee of $240,000; maturity restarts", "The guarantee stays at $150,000 for good", "She receives the $240,000 in cash", "Her son's designation becomes irrevocable"], "A reset locks in the market value and usually restarts the 10-year maturity term."],
      ["mc", "Linda's son is her beneficiary. If Linda is sued, the contract is likely:", ["Exempt from seizure", "Seizable by her creditors", "Protected only up to $100,000", "Protected only if irrevocable"], "A descendant beneficiary makes the contract exempt from seizure in Québec (unless set up to defraud creditors)."],
      ["mc", "At Linda's death, how is the death benefit paid?", ["Directly to her son, outside the succession", "Into her succession, to be distributed under her will", "To the AMF, for distribution to heirs", "To her creditors first, then her son"], "With a named beneficiary, the benefit is paid directly, outside the succession."]
    ] },
  { id: "seg-lira", tr: "llqp", ex: "SEG", t: "Leaving a job with a pension", who: "André, 56, leaving his employer with a vested DB pension",
    story: `<p><b>André</b> (56) is leaving his employer after 18 years. His defined benefit pension is vested, and he plans to transfer the commuted value to a <b>LIRA</b>. He has lived with his partner Mélanie for 5 years; they aren't married and have no children.</p>
<p>He'd like to start drawing some income soon, and he's thinking of moving to Portugal in a few years.</p>`,
    q: [
      ["tf", "Under Québec law, André had to work at least 2 years before his pension vested.", false, "Vesting is immediate in Québec."],
      ["mc", "Before he can withdraw from his locked-in money, what must he do?", ["Convert the LIRA to a LIF", "Wait until he turns 65", "Ask Retraite Québec for approval", "Transfer it into his TFSA"], "Withdrawals come from a LIF (or a life annuity); a LIRA must first be converted."],
      ["mc", "Since he is 56, how much can he withdraw from a Québec LIF each year (since 2025)?", ["Any amount above the minimum", "Only up to a yearly maximum", "Nothing until he turns 65", "A one-time 50% unlocking only"], "Québec removed the LIF maximum from age 55; a minimum still applies and withdrawals are taxable."],
      ["mc", "Under Québec pension law, Mélanie is:", ["His spouse, after 3 years together", "Not a spouse, since they aren't married", "A spouse only with a child", "A spouse only after 5 years"], "A de facto spouse qualifies after 3 years of living together (1 year with a child)."],
      ["num", "If he buys a joint and survivor annuity paying $2,000 a month with the minimum survivor benefit, how much would Mélanie receive after his death (in $)?", 1200, "At least 60%: 60% × 2,000."],
      ["mc", "If he moves to Portugal, when could he unlock his locked-in money for non-residency?", ["After 2 years as a non-resident", "The day he leaves Canada for good", "Never, under Québec pension law", "After 10 years living abroad"], "Non-residency unlocking requires having been a non-resident of Canada for at least 2 years."]
    ] },
  { id: "seg-young-saver", tr: "llqp", ex: "SEG", t: "A young couple saving", who: "Amira, 28, and Sam, 30, renting in Montréal, a baby on the way",
    story: `<p><b>Amira</b> (28, earned $70,000 last year) and <b>Sam</b> (30) rent an apartment in Montréal. They've never owned a home and hope to buy one in 3 years. Amira has never contributed to an RRSP or TFSA. A baby is due this spring.</p>
<p>They want to save for the down payment, the baby's education and retirement, in that order.</p>`,
    q: [
      ["mc", "Which account fits their down payment goal best?", ["The FHSA", "A spousal RRSP", "A RESP", "A LIRA"], "The FHSA is deductible and withdrawals for a qualifying first home are tax-free."],
      ["num", "How much can Amira contribute to an FHSA in her first year (in $)?", 8000, "$8,000 a year, $40,000 lifetime."],
      ["num", "What is Amira's RRSP room from last year's income alone (in $)?", 12600, "18% × 70,000 = 12,600 (no pension adjustment)."],
      ["num", "They contribute $2,500 to the baby's RESP in a year. How much do the CESG and QESI add together (in $)?", 750, "CESG 20% = $500 + QESI 10% = $250."],
      ["mc", "Under the Home Buyers' Plan, how much could Amira withdraw from an RRSP for the home?", ["Up to $60,000", "Up to $35,000", "Up to $8,000", "Nothing as a renter"], "The HBP limit is $60,000 per first-time buyer, repaid over 15 years."],
      ["tf", "Money withdrawn from a TFSA in March can be recontributed the same month without penalty, even with no unused room.", false, "Withdrawals are added back to TFSA room on January 1 of the next year."]
    ] },

  // ---------- Ethics and Professional Practice (Civil Code) ----------
  { id: "eth-advisor-day", tr: "llqp", ex: "ETH", t: "A busy day for a new advisor", who: "Valérie, financial security advisor, first year",
    story: `<p><b>Valérie</b> just got her insurance of persons certificate. Today, a client who's in a hurry asks her to "just fill in the application and sign it for me." Another client refuses to tell her his income, but wants disability insurance.</p>
<p>An insurer is offering a bonus trip to representatives who sell its new policy this month. Valérie also wonders how long she has to keep her client files.</p>`,
    q: [
      ["mc", "What should Valérie do about the client who asks her to sign for him?", ["Refuse: the client must sign himself", "Sign it, and tell him about it later", "Sign it if he agrees over the phone", "Ask her colleague to sign it instead"], "A representative may never sign for a client or use pre-signed blank forms."],
      ["mc", "The client refuses to give his income. Valérie should:", ["Explain why it matters; note the refusal", "Sell him the largest policy available anyway", "Stop helping him immediately", "Guess his income from his job title"], "A refusal doesn't release her from her duties: she explains the consequences, does what she can and documents it."],
      ["mc", "How should Valérie handle the insurer's bonus trip?", ["Disclose it; the client's interest comes first", "Recommend that insurer's policy to every client", "Keep it quiet, since bonuses are legal", "Refuse to sell any policy this month"], "Conflicts of interest must be disclosed and can never override the client's interest."],
      ["num", "For at least how many years must client files be kept?", 5, "Client files are kept for at least 5 years."],
      ["num", "How many continuing education units (PDUs) must Valérie earn every 2 years?", 30, "30 PDUs per 2-year period."],
      ["tf", "Valérie may borrow money from a client if the client offers.", false, "A representative must never borrow from a client: it creates a conflict of interest."]
    ] },
  { id: "eth-beneficiaries", tr: "llqp", ex: "ETH", t: "Beneficiaries after a divorce", who: "Martin, 52, divorced, remarried, three children",
    story: `<p><b>Martin</b> (52) bought a $400,000 policy on his own life 15 years ago, naming his then-wife <b>Isabelle</b> as beneficiary without stating anything else. They divorced 6 years ago. He's now married to <b>Chantal</b>.</p>
<p>He'd also named his brother Paul as 50% beneficiary of another policy, with his sister Anne for the other 50%. Paul died last year.</p>`,
    q: [
      ["mc", "When Martin designated Isabelle, the designation was:", ["Irrevocable, as his married spouse", "Revocable, like any other beneficiary", "Void, because it wasn't in a will", "Valid only for the first 2 years"], "A married spouse designated outside a will is irrevocable unless stated otherwise."],
      ["mc", "What happened to Isabelle's designation when they divorced?", ["It lapsed", "It stayed irrevocable", "It became revocable", "It passed to Chantal"], "Divorce makes the designation of the spouse as beneficiary lapse."],
      ["mc", "Paul died before Martin. Unless the designation says otherwise, Paul's 50% share goes to:", ["Anne, the co-beneficiary", "Paul's children, by representation", "Paul's succession", "Martin's new wife"], "No representation: a predeceased beneficiary's share accrues to the co-beneficiaries."],
      ["mc", "If Martin names Chantal now and says nothing else, the designation is:", ["Irrevocable", "Revocable", "Void", "Revocable for 2 years"], "Same default rule: a married or civil union spouse is irrevocable unless stated otherwise."],
      ["tf", "With his three children as beneficiaries, Martin's policy would be exempt from seizure by his creditors.", true, "Descendant beneficiaries make the contract exempt from seizure."],
      ["mc", "If Martin and his only beneficiary died in the same accident and the order of death couldn't be known, the proceeds would go to:", ["Martin's succession", "The beneficiary's succession", "The insurer", "The Public Curator"], "In simultaneous deaths, the insured is deemed to have survived, so the designation fails and the proceeds go to his succession."]
    ] },
  { id: "eth-privacy", tr: "llqp", ex: "ETH", t: "A complaint and a privacy problem", who: "A firm, a lost laptop and an unhappy client",
    story: `<p>A firm's representative leaves a laptop holding client files, including medical information, on the bus. The same week, a client complains that her claim took too long and asks to see everything the firm holds about her.</p>
<p>The firm's compliance officer wants to handle both properly.</p>`,
    q: [
      ["mc", "Where must the firm report a privacy incident that presents a risk of serious injury?", ["The Commission d'accès à l'information", "The OmbudService for Life and Health Insurance", "The Fonds d'indemnisation (FISF)", "Revenu Québec's privacy office"], "Serious confidentiality incidents are reported to the CAI (and the people affected), and recorded in the incident register."],
      ["num", "Within how many days must the firm answer the client's request to see her information?", 30, "Access requests are answered within 30 days."],
      ["order", "Put the complaint steps in order.", ["Firm records it in its complaint register", "Firm examines it and answers", "Client asks to transfer the file to the AMF", "AMF offers conciliation or mediation"], "The firm's policy comes first; the AMF steps in on request."],
      ["mc", "What kind of consent is needed to collect a client's health information?", ["Express consent", "Implied consent", "No consent, if it's needed", "Verbal consent from the representative"], "Health information is sensitive: express consent is required."],
      ["mc", "If a representative had embezzled the client's premium, which fund could compensate her?", ["The FISF", "Assuris", "CDIC", "The CIPF"], "The FISF covers fraud, fraudulent tactics and embezzlement, up to $200,000 per claim."],
      ["tf", "Each firm must designate a person in charge of protecting personal information.", true, "Under Québec's privacy law, the person with the highest authority is in charge by default, and can delegate it."]
    ] },
  { id: "eth-minor", tr: "llqp", ex: "ETH", t: "A death benefit for a minor", who: "Sofia, 10, beneficiary of her late father's policy",
    story: `<p>Sofia's father has died. He named <b>Sofia</b> (10) as beneficiary of a <b>$150,000</b> policy. Her mother is alive and they live in Gatineau. The father's brother offers to "hold the money" for Sofia.</p>`,
    q: [
      ["mc", "Who normally receives the money on Sofia's behalf?", ["Her tutor, normally her mother", "Sofia herself, even at 10", "Her uncle, since he offered", "The insurer, until she turns 25"], "A minor can't receive it herself: her tutor (normally the surviving parent) administers it."],
      ["num", "Above what value (in $) of a minor's property is a tutorship council formed and the Public Curator involved?", 40000, "The threshold has been $40,000 since November 1, 2022."],
      ["num", "How many days before paying a death benefit to a minor living in Québec must the insurer notify the Public Curator?", 15, "Since November 1, 2022: 15 days' notice."],
      ["num", "At what age will Sofia receive the money herself?", 18, "Age of majority in Québec: 18."],
      ["mc", "What could her father have done to control who manages the money and when she receives it?", ["Set up a trust and name a trustee", "Name his brother as beneficiary", "Leave no beneficiary at all", "Make the policy payable to the bank"], "A trust lets the parent choose the trustee and set the ages and terms of payment."]
    ] },

  // ---------- Mixed: all four exams ----------
  { id: "all-marie-claude", tr: "llqp", ex: "ALL", t: "Marie-Claude's whole picture", who: "Marie-Claude, 44, self-employed physiotherapist, single mother",
    story: `<p><b>Marie-Claude</b> (44) is a self-employed physiotherapist in Longueuil and a single mother of two teens. She earns about $95,000 net, has a $250,000 mortgage and $60,000 in a bank RRSP, and no life or disability insurance. A former patient recently threatened to sue her.</p>
<p>She wants to protect her kids if she dies or can't work, and wonders about her savings.</p>`,
    q: [
      ["mc", "Before recommending anything, what must her representative do?", ["A needs analysis of her situation", "A quote for the cheapest term policy", "A notice of replacement", "A credit check with her bank"], "Every recommendation must be based on a needs analysis, documented in the file."],
      ["mc", "Which risk is usually the most likely and costly for someone her age?", ["A long disability from illness", "Accidental death on the road", "Losing her home and belongings to fire", "Outliving her savings right now"], "Disability is more likely than death at her age, and most disabilities come from illness."],
      ["mc", "Why might she consider moving her RRSP savings into a segregated fund RRSP?", ["Possible exemption from seizure", "Higher guaranteed returns than a bank", "To avoid all income tax on withdrawals", "To get a lower MER than at the bank"], "With her children (descendants) as beneficiaries, a seg fund contract can be exempt from seizure (unless set up to defraud existing creditors); it also allows a direct beneficiary designation in Québec."],
      ["tf", "Because a patient has already threatened to sue, moving money into an insurance contract now could be challenged.", true, "A transfer made to defraud existing creditors can be set aside."],
      ["num", "If she withdrew $20,000 from her RRSP in a single withdrawal, how much tax would be withheld in Québec (in $)?", 5800, "Over $15,000: 15% federal + 14% Québec = 29% × 20,000."],
      ["mc", "Her children are minors. For a large life insurance benefit, what helps most?", ["A trust with a trustee she chooses", "Naming the children directly, nothing else", "Naming her ex-spouse as beneficiary", "Naming her succession"], "A trust lets her choose who manages the money and when the children receive it."]
    ] },
  { id: "all-restaurant", tr: "llqp", ex: "ALL", t: "A restaurant with 12 employees", who: "Bistro Lafleur inc., owned by Hugo, 49",
    story: `<p><b>Hugo</b> (49) owns 100% of Bistro Lafleur inc. in Québec City, with <b>12 employees</b> and no group plan. The restaurant's monthly fixed costs are about $25,000. His head chef, Lina, is the reason customers come.</p>
<p>Hugo's wife works part-time at the restaurant. He wants to offer benefits and protect the business.</p>`,
    q: [
      ["mc", "Since he has 12 eligible employees and no qualifying plan, what must Hugo offer under Québec law?", ["A VRSP", "A defined benefit pension plan", "Group life insurance", "A DPSP"], "A VRSP is mandatory for employers with 10 or more eligible employees and no qualifying plan; employer contributions are optional."],
      ["mc", "Which coverage keeps the restaurant's rent and salaries paid if Hugo is disabled?", ["Overhead expense insurance", "Disability buy-out insurance", "Critical illness on Lina", "Group LTD for the staff"], "Overhead expense insurance pays fixed business costs while the owner is disabled."],
      ["mc", "Which coverage protects the business if Lina dies?", ["Key person life insurance on Lina", "A term policy on Hugo's wife", "Hugo's personal disability policy", "A seg fund in Lina's name"], "Key person insurance: the corporation owns the policy and receives the benefit to cover lost profits and replacement costs."],
      ["mc", "If Hugo sets up a group health plan, how are the employer-paid health premiums taxed for his employees?", ["Taxable in Québec, not federally", "Taxable federally, not in Québec", "Tax-free on both returns", "Taxable on both returns"], "Employer-paid health and dental premiums: tax-free federally, taxable benefit in Québec."],
      ["tf", "If Hugo's company receives a key person death benefit, it's taxable income for the corporation.", false, "Life insurance death benefits are received tax-free (and create a CDA credit)."],
      ["mc", "A group drug plan for his employees must:", ["Offer at least the RAMQ minimum coverage", "Cover only generic drugs, by law", "Be optional for every single employee", "Exclude the employees' children entirely"], "Québec group plans that include drugs must provide at least the RAMQ public plan's basic coverage."]
    ] },
  { id: "all-widow", tr: "llqp", ex: "ALL", t: "A newly widowed client", who: "Hélène, 63, whose husband Jean just died",
    story: `<p><b>Hélène</b> (63) has just lost her husband <b>Jean</b> (66). Jean had a $200,000 life policy naming Hélène, a RRIF worth $180,000 naming Hélène, and a seg fund contract naming their daughter. He also had a pension from his former employer, with a joint and survivor option.</p>
<p>A representative from another firm tells Hélène she should cancel her own whole life policy and buy a new one "to update it."</p>`,
    q: [
      ["mc", "How will Hélène receive the $200,000 life insurance?", ["Directly and tax-free, outside the succession", "Through the succession, after debts", "Taxable as income this year", "Only after the will is probated"], "A named beneficiary receives the death benefit directly, tax-free, outside the succession."],
      ["tf", "Jean's RRIF can roll over to Hélène without immediate tax.", true, "A RRIF can roll over tax-free to a surviving spouse."],
      ["mc", "What lump sum can the QPP pay after Jean's death?", ["A $2,500 death benefit", "A refund of his contributions", "His full year's pension", "Nothing to a spouse over 60"], "The QPP pays a $2,500 death benefit, plus a surviving spouse's pension."],
      ["num", "Jean's pension paid $3,000 a month with a 60% joint and survivor option. What does Hélène receive now (in $)?", 1800, "60% × 3,000."],
      ["mc", "Who receives the seg fund death benefit?", ["Their daughter, directly", "Hélène, as Jean's spouse", "Jean's succession, under his will", "The insurer keeps it"], "The named beneficiary receives it directly, outside the succession."],
      ["mc", "What must the other representative do before recommending she replace her whole life policy?", ["Compare both contracts and complete a Notice of Replacement", "Nothing, since it's her decision", "Ask the AMF's permission first", "Have her cancel the old policy right away, then apply for the new one"], "Replacement only if it's in her interest, with a full comparison and the Notice of Replacement before or with the application; the old policy stays in force until the new one is."]
    ] }
);
