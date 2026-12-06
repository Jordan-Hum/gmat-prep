// AMF · Accident and Sickness Insurance exam · "Teach it back" prompts (Feynman Technique).
// Format: see the top of js/learn.js.
window.FEYNMAN = window.FEYNMAN || {};
Object.assign(window.FEYNMAN, {
  lqasprot: [
    { p: "Explain to a friend in Québec why they might need disability insurance even though there are public programs.",
      pts: [
        ["Losing your income is the biggest financial risk; most disabilities come from illness, not accidents", "income|illness|sick|disease|most disab|biggest"],
        ["CNESST and SAAQ pay well, but only for work accidents and car accidents", "cnesst|saaq|work accident|car accident|only for|workplace"],
        ["EI sickness only lasts a short time (26 weeks, about 55%)", "ei|employment insurance|26|55|short"],
        ["QPP disability is only for severe and permanent disabilities, and the amount is modest", "qpp|severe|permanent|small|modest"]
      ],
      model: "Your ability to earn an income is your biggest asset, and most long disabilities come from illnesses like cancer, back problems or depression, not accidents. Québec's public programs leave big gaps: CNESST pays only if you're hurt at work and the SAAQ only after a car accident. EI sickness benefits last at most 26 weeks at about 55% of your pay, and the QPP disability pension is only for severe and permanent disabilities, and it's modest. Private disability insurance fills those gaps."
    },
    { p: "Explain what RAMQ covers and what it leaves out, so a client sees why health insurance matters.",
      pts: [
        ["RAMQ covers hospital care and doctors' services", "hospital|doctor|physician"],
        ["It doesn't cover regular adult dental, paramedical care (physio, psychologist) or adult vision", "dental|dentist|physio|psycholog|paramedical|vision|glasses"],
        ["Drug insurance is mandatory: a group plan if you have access to one, otherwise RAMQ's plan", "drug|prescription|mandatory|medication|group plan"],
        ["Costs outside Québec and extras like private rooms and ambulances are mostly not covered", "outside|travel|ambulance|private room|equipment"]
      ],
      model: "RAMQ pays for medically necessary hospital care and doctors' visits. But adults pay themselves for the dentist, physio, massage therapy, psychologists and glasses, and for things like ambulances, private rooms and medical equipment. Drug coverage is mandatory in Québec: if you can join a group plan at work, you must; if not, you're in RAMQ's drug plan, which still has a deductible and coinsurance. And outside Québec, RAMQ pays very little. Private health insurance covers those gaps."
    }
  ],
  lqdi: [
    { p: "Explain the difference between 'own occupation' and 'any occupation' definitions of disability, with an example.",
      pts: [
        ["Own occupation: disabled if you can't do your own job, even if you can do another", "own occ|own job|your job|own profession|usual job|your occupation"],
        ["Any occupation: disabled only if you can't do any job suited to your education, training and experience", "any occ|any job|any work|education|training|experience"],
        ["Own occupation is the most generous and the most expensive", "generous|expensive|best|costs more|more expensive"],
        ["Many policies use own occupation for the first 24 months, then any occupation", "24|two years|2 years|split|then any|switch"]
      ],
      model: "Take a dentist who injures her hand. Under 'own occupation', she's disabled because she can't practise dentistry, even if she could teach; the policy pays. Under 'any occupation', she's disabled only if she can't do any job that fits her education, training and experience, so if she could teach, it might not pay. Own occupation is the most generous and costs the most. Many policies are split: own occupation for the first 24 months, then any occupation."
    },
    { p: "Explain how the elimination period and the benefit period affect a disability policy's premium, and why insurers limit benefits to about 60–70% of income.",
      pts: [
        ["Elimination period = the waiting time before benefits start; longer wait → lower premium", "elimination|waiting|wait"],
        ["Benefit period = how long benefits last; longer (to 65) → higher premium", "benefit period|how long|65|longer"],
        ["Benefits are capped at a share of income (all sources) so people aren't better off disabled", "cap|limit|60|70|better off|moral hazard|incentive|issue limit"],
        ["The client needs savings or sick leave to cover the waiting period", "savings|sick leave|emergency|cover the wait|bridge"]
      ],
      model: "The elimination period is how long you wait after becoming disabled before benefits start, often 90 days: the longer the wait, the cheaper the policy, but you need savings or sick leave to get through it. The benefit period is how long the benefits last, like 2 years, 5 years or to age 65: the longer, the pricier, and to 65 is usually recommended. Insurers cap total coverage from all sources at about 60–70% of gross income so nobody is better off disabled than working; that would tempt people not to go back."
    }
  ],
  lqciltc: [
    { p: "Explain to a client how critical illness insurance differs from disability insurance.",
      pts: [
        ["Critical illness pays a lump sum when you're diagnosed with a covered illness", "lump sum|lump-sum|one payment|diagnos"],
        ["You must survive a waiting period (usually 30 days)", "30|survive|survival"],
        ["It pays even if you keep working; disability pays only while you can't work", "even if|keep working|still work|can't work|unable to work|disability"],
        ["The money can be used for anything (treatment, adapting the home, replacing a spouse's income)", "anything|any purpose|whatever|treatment|home|spend"]
      ],
      model: "Critical illness insurance pays one tax-free lump sum when you're diagnosed with a covered condition, like cancer, a heart attack or a stroke, as long as you survive about 30 days. It doesn't matter whether you can work: you get the money even if you go back to work the next month, and you can spend it on anything, like private treatment, renovations or letting your spouse take time off. Disability insurance is different: it replaces income monthly, and only while you're unable to work."
    },
    { p: "Explain what triggers long-term care insurance benefits, and the difference between reimbursement and income plans.",
      pts: [
        ["Benefits start when you can't do 2 of the 6 activities of daily living, or have a cognitive impairment", "2 of 6|two of|activities of daily|adl|bathing|dressing|cognitive|alzheimer|dementia"],
        ["Examples of activities: bathing, dressing, eating, toileting, continence, transferring", "bathing|dressing|eating|toilet|continence|transfer"],
        ["Reimbursement plans repay actual care costs up to a maximum", "reimburs|actual cost|receipts|repay"],
        ["Income plans pay the full amount regardless of costs", "income plan|full amount|regardless|no matter"]
      ],
      model: "Long-term care insurance pays when you need help with daily life: usually when you can't do at least 2 of the 6 activities of daily living (bathing, dressing, eating, using the toilet, continence and moving from bed to chair) or when you have a cognitive impairment like Alzheimer's. A reimbursement plan repays your actual care costs up to a daily or monthly maximum, with receipts. An income plan pays the full amount no matter what you spend. Inflation protection matters because care costs keep rising."
    }
  ],
  lqhealth: [
    { p: "Explain how a health insurance claim is calculated with a deductible, coinsurance and a maximum, using an example.",
      pts: [
        ["First subtract the deductible from the eligible expenses", "deductible|subtract|minus"],
        ["Then the plan pays its coinsurance percentage (e.g. 80%) of the rest", "coinsurance|80|percent|%|of the rest"],
        ["Then the payment is capped at the plan maximum", "maximum|cap|limit"],
        ["The client pays the deductible and their share", "client pays|you pay|their share|out of pocket"]
      ],
      model: "Say you have $1,000 of eligible physio bills, a $100 deductible, 80% coinsurance and a $500 yearly maximum. First take off the deductible: $1,000 − $100 = $900. Then the plan pays 80% of that: $720. Finally, apply the maximum: the plan pays only $500. You pay the rest out of your own pocket."
    },
    { p: "Explain why a Québec resident should buy travel insurance, and what the 'stability clause' means.",
      pts: [
        ["RAMQ pays very little for care outside Québec, and costs (especially in the U.S.) can be huge", "ramq|outside|little|united states|u.s.|america|expensive|huge|thousands"],
        ["Travel insurance covers emergency care abroad; call the assistance line first", "emergency|abroad|assistance|call"],
        ["A pre-existing condition must be stable for a set period before departure", "stable|stability|pre-existing|condition"],
        ["Any change (new medication, dose change, new symptoms) makes it not stable, and answers on the questionnaire must be accurate", "dose|medication|change|symptom|questionnaire|accurate|honest"]
      ],
      model: "Outside Québec, RAMQ reimburses only a small part of emergency costs, and in the U.S. a few days in hospital can cost tens of thousands of dollars. Travel insurance covers those emergencies, and you should call the insurer's assistance line before getting care. The stability clause means a pre-existing condition is covered only if it was stable for a set period before you left: no new diagnosis, no new symptoms, and no change in medication or dose. Answer the medical questionnaire accurately, or the insurer may refuse the claim."
    }
  ],
  lqasbiz: [
    { p: "Explain overhead expense insurance to a self-employed dentist: what it pays, and what it doesn't.",
      pts: [
        ["It pays the business's fixed costs while the owner is disabled (rent, staff, utilities, loan interest)", "rent|staff|salar|utilit|fixed|overhead|lease|interest"],
        ["It doesn't pay the owner's own income, inventory or loan principal", "not+income|owner's pay|own salary|inventory|principal|personal"],
        ["Short elimination period and a limited benefit period (12–24 months)", "short|12|24|months|elimination"],
        ["Premiums are deductible and benefits are taxable", "deductible|taxable"]
      ],
      model: "If you're disabled, your clinic's bills keep coming: rent, your staff's salaries, utilities, loan interest. Overhead expense insurance pays those fixed costs so the practice survives until you return, usually after a short wait and for 12 to 24 months. It doesn't replace your own income (that's what personal disability insurance is for), and it doesn't pay for inventory or loan principal. Because it's a business expense, the premiums are deductible and the benefits are taxable."
    },
    { p: "Explain disability buy-out insurance for two business partners.",
      pts: [
        ["It funds the purchase of a partner's share if they become permanently disabled", "buy|purchase|share|permanent"],
        ["It follows a buy-sell agreement, and the definitions must match", "agreement|buy-sell|definition|match"],
        ["There's a long elimination period (12–24 months) to be sure the disability is permanent", "12|24|long|elimination|wait"],
        ["It pays a lump sum or instalments; premiums aren't deductible and benefits are tax-free", "lump|instalment|installment|not deductible|tax-free|tax free"]
      ],
      model: "If one partner becomes permanently disabled, the business needs to buy that partner's share, and the disabled partner needs the money. Disability buy-out insurance funds that purchase, following the buy-sell agreement; the policy's definition of disability must match the agreement's. Because it has to be sure the disability is permanent, the wait is long, usually 12 to 24 months. Then it pays a lump sum or instalments. Premiums aren't deductible, and the benefit is tax-free."
    }
  ],
  lqasprofile: [
    { p: "Explain how to work out how much disability coverage a client needs, and the most they can buy.",
      pts: [
        ["Need = monthly expenses minus after-tax income that continues during a disability", "expense|minus|continu|after-tax|after tax|need"],
        ["Count existing coverage (group LTD, which is taxable if employer-paid) and public plans", "existing|group|ltd|taxable|employer|public|qpp"],
        ["The maximum is the insurer's issue limit (e.g. 65% of gross from all sources) minus existing coverage", "issue limit|65|maximum|minus existing|all sources|gross"],
        ["Self-employed: use net income from tax returns, often averaged over 2 years", "self-employed|self employed|net|tax return|2 year|average"]
      ],
      model: "Start with what the client spends each month, then subtract the after-tax income that would keep coming in if they were disabled, like a spouse's pay, rental income or a group plan (remembering employer-paid LTD benefits are taxable). The difference is the need. The most they can buy is the insurer's issue limit, say 65% of gross income from all sources, minus any coverage they already have. For a self-employed client, income means net business income from their tax returns, often averaged over two years."
    },
    { p: "Explain to a client with a tight budget how to get the most important disability protection for less.",
      pts: [
        ["Disability coverage comes first, since income is the biggest risk", "first|priorit|most important|biggest"],
        ["Choose a longer elimination period to cut the premium (if savings can cover the wait)", "longer elimination|longer wait|elimination|waiting period|90|120"],
        ["Keep the benefit period to 65 if possible, because long disabilities are the costly ones", "65|benefit period|long disab"],
        ["Document what the client chose and anything they refused", "document|write|refus|note|file"]
      ],
      model: "Protecting income comes first. To lower the cost, lengthen the waiting period, say from 30 to 90 or 120 days, if the client has savings or sick leave to cover it. Try not to shorten the benefit period: a disability lasting years is the one that ruins a family, so to age 65 is worth keeping. Riders can wait. And write down in the file what the client chose, and any coverage they declined against your advice."
    }
  ],
  lqascontract: [
    { p: "Explain the 2-year incontestability rule for an accident and sickness policy in Québec, including its exceptions.",
      pts: [
        ["If the policy has been in force 2 years, the insurer can't cancel it for a misrepresentation", "2 year|two year|in force|incontest"],
        ["Except fraud", "fraud"],
        ["Except a disability that began in the first 2 years", "disability+first|began|started|first two|first 2"],
        ["Before 2 years, a material misrepresentation can lead to annulment", "material|misrepresent|annul|cancel|null"]
      ],
      model: "During the first two years, if the insurer finds that the client hid or misstated something important on the application, it can annul the policy. Once the policy has been in force for two years, it can no longer do that, with two exceptions: fraud, which can always be raised, and a disability that started during those first two years; that one can still be contested even if the claim comes later."
    },
    { p: "Explain what a client can do if their disability claim is refused in Québec.",
      pts: [
        ["Ask the insurer to review it under its internal complaint or appeal process", "internal|appeal|review|insurer|complain"],
        ["Then ask for the file to be transferred to the AMF, which can offer conciliation or mediation", "amf|transfer|concil|mediat"],
        ["The OLHI (ombudservice) is another option", "olhi|ombud"],
        ["Courts are the last resort, within the 3-year prescription", "court|3 year|three year|prescri|sue|lawsuit"]
      ],
      model: "First, the client should ask the insurer to review the decision through its internal complaint process, sending any new medical evidence. If they're still not satisfied, they can ask for the complaint file to be transferred to the AMF, which can offer free conciliation or mediation, or they can go to the OLHI, the life and health insurance ombudservice. The last resort is court, and the client must act within the three-year prescription period."
    }
  ],
  lqasgroup: [
    { p: "Explain the coordination of benefits when both spouses have health insurance at work, including the birthday rule for children.",
      pts: [
        ["Each person claims first under their own plan", "own plan|their own|first under|own first"],
        ["The rest can be claimed under the spouse's plan", "spouse|second|rest|remaining|balance"],
        ["Children: first under the plan of the parent whose birthday (month and day) comes first in the year", "birthday|month and day|earlier in the year|first in the year"],
        ["Together the plans never pay more than 100% of the cost", "100|never more|not more than|total"]
      ],
      model: "When both spouses have group health plans, each spouse claims first under their own plan, then sends the unpaid part to the other spouse's plan. For the children, you start with the plan of the parent whose birthday comes first in the calendar year, looking only at the month and day, not the year of birth. Together, the two plans can pay up to 100% of the expense, never more."
    },
    { p: "Explain how group insurance benefits are taxed in Québec, compared with the federal rules.",
      pts: [
        ["Employer-paid health and dental premiums are tax-free federally but a taxable benefit in Québec", "health|dental|quebec|taxable in quebec|federal"],
        ["Employer-paid group life, AD&D and critical illness premiums are taxable benefits", "life|ad&d|critical|taxable benefit"],
        ["If the employer pays LTD premiums, the disability benefits are taxable", "ltd|disability+taxable|employer-paid ltd|employer paid ltd"],
        ["If employees pay all the LTD premiums, the benefits are tax-free", "employee-pay-all|employee pays|employees pay|tax-free|tax free"]
      ],
      model: "For health and dental plans, the premiums your employer pays aren't taxed federally, but Québec treats them as a taxable benefit on your provincial return. Employer-paid premiums for group life, AD&D and critical illness are taxable benefits on both. Disability is about who pays: if the employer pays the LTD premiums, the benefits you receive are taxable; if employees pay all the premiums themselves, the benefits are tax-free."
    }
  ]
});
