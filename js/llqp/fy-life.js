// AMF · Life Insurance exam · "Teach it back" prompts (Feynman Technique) for Learn mode.
// Format: see the top of js/learn.js. Each key point lists word stems the app looks for in the
// explanation ("|" = or, "+" = all of these); the learner can always correct the ticks.
window.FEYNMAN = window.FEYNMAN || {};
Object.assign(window.FEYNMAN, {
  lqintro: [
    { p: "Explain to a friend how an insurer can promise $500,000 if you die, when you only pay a few hundred dollars a year.",
      pts: [
        ["Many people pay premiums into a common pool", "pool|many people|lots of people|group|everyone pays|thousands"],
        ["Only a few of them die each year, and the law of large numbers makes that predictable", "few|small number|law of large|predict|statistic|average"],
        ["Mortality tables give the chance of dying at each age, so the premium depends on age and health", "mortality|table|age|health|risk|odds|chance|probab"],
        ["Premiums also earn interest, and cover expenses (mortality + interest + expenses)", "interest|invest|expense|cost|profit"]
      ],
      model: "Insurance works by pooling. Thousands of people each pay a premium, but only a small, predictable number of them die each year. Mortality tables tell the insurer how likely someone your age and health is to die, so each person pays their fair share of the expected claims. The insurer also invests the premiums and earns interest, and adds a bit for its costs. Your few hundred dollars, together with everyone else's, pays the claims of the few who die."
    },
    { p: "Explain the roles of the policyholder, the insured, the beneficiary and the subrogated policyholder, using a couple as an example.",
      pts: [
        ["The policyholder owns the contract and controls it (pays, names beneficiaries, makes changes)", "policyholder+own|owner|controls|pays the premium|makes changes|rights"],
        ["The insured is the person whose life is covered: the benefit is paid when they die", "insured|whose life|life is covered|life covered|person covered|life insured"],
        ["The beneficiary receives the money", "beneficiar+receiv|beneficiar+money|beneficiar+paid|gets the money|receives"],
        ["The subrogated policyholder takes over ownership if the policyholder dies before the insured", "subrogat|takes over|take over|replace|successor"]
      ],
      model: "Say Julie buys a policy on her husband Marc's life. Julie is the policyholder: she owns the contract, pays for it and decides things like who the beneficiary is. Marc is the insured: the money is paid when he dies. The beneficiary is whoever receives the money, say Julie herself. If Julie names their daughter as subrogated policyholder and Julie dies first, the daughter becomes the new owner, and the policy stays in force on Marc's life."
    }
  ],
  lqterm: [
    { p: "Explain why term insurance is so cheap for a healthy 30-year-old, and why it can get expensive later.",
      pts: [
        ["Term only pays if death happens during the term, and there's no cash value", "only pays|during the term|within the term|no cash|no savings|pure protection|expire"],
        ["A young person is unlikely to die during the term, so the risk (and premium) is low", "young|unlikely|low risk|small chance|rarely|probab"],
        ["At renewal the premium is recalculated at the new, older age, so it jumps", "renew+age|renewal|older|attained age|goes up|increase|jump"],
        ["Most term policies end without paying, which keeps costs low", "most+end|expires worthless|nothing back|never pay|outlive|survive"]
      ],
      model: "Term insurance is pure protection: it pays only if you die during the term, say 20 years, and it builds no savings. A healthy 30-year-old is very unlikely to die in the next 20 years, so the insurer charges little, and most policies end without ever paying a claim. The catch is renewal: when the term ends, the new premium is based on your older age, so it can jump a lot, especially after 50."
    },
    { p: "Explain the renewable and convertible features of term insurance, and why they matter if your health gets worse.",
      pts: [
        ["Renewable: you can keep the coverage for another term without new medical evidence", "renew"],
        ["Renewal premiums are based on the age reached, so they're higher", "attained age|higher|older|age reached|goes up|increase"],
        ["Convertible: you can switch to permanent insurance without evidence of insurability, before a deadline", "convert|switch|change to permanent|permanent"],
        ["Both protect you because no new medical is needed, even if you became sick", "no medical|without medical|no evidence|without evidence|no proof|sick|health|insurab"]
      ],
      model: "Renewable means that when your term ends, you can keep the coverage for another term without a new medical exam; you just pay a higher premium based on your new age. Convertible means you can switch the term policy to a permanent one, like whole life, without proving you're healthy, as long as you do it before the deadline in the contract. These features matter most if you get sick: you couldn't qualify for a new policy, but you can still keep or convert the one you have."
    }
  ],
  lqwhole: [
    { p: "Explain how a whole life policy with a level premium builds a cash value.",
      pts: [
        ["The premium stays the same for life, even though the risk of dying rises with age", "level|same|doesn't change|never changes|fixed|stays"],
        ["Early on you pay more than the cost of the risk; the extra builds a reserve", "more than|overpay|extra|reserve|early"],
        ["That reserve pays for the higher cost in old age", "later|old age|older|higher cost|pays for"],
        ["The policyholder can use the cash value: surrender, borrow, or non-forfeiture options", "cash value|surrender|borrow|loan|cash surrender|non-forfeiture"]
      ],
      model: "With whole life, you pay the same premium every year for life, even though your chance of dying goes up every year. So in the early years you pay more than your risk really costs, and the insurer sets that extra aside as a reserve. Later, when you're old and the real cost is high, the reserve makes up the difference. Part of that reserve belongs to you as the cash value: you can borrow against it, cash it in by surrendering the policy, or use it to keep coverage if you stop paying."
    },
    { p: "Explain what dividends are in a participating policy, and two ways a client can use them.",
      pts: [
        ["Dividends come from better-than-expected experience (investments, mortality, expenses)", "investment|mortality|expense|experience|better than|profit"],
        ["They're not guaranteed", "not guaranteed|aren't guaranteed|no guarantee|can change|may vary"],
        ["They're a return of part of the premium (overcharge)", "return of premium|return of part|refund|overcharg|part of the premium|part of what you paid|give back|gives some|back as"],
        ["Options include cash, reducing premiums, leaving them on deposit, paid-up additions or term additions", "cash|reduce|premium reduction|deposit|paid-up|paid up|addition"]
      ],
      model: "A participating policy charges a bit more than needed, and when the insurer does better than expected on its investments, claims or expenses, it gives some of that back as dividends. They're not guaranteed: they depend on results. Because they're a return of part of what you paid, they're mostly tax-free. You can take them in cash, use them to lower your premium, leave them on deposit to earn interest, or buy paid-up additions that increase the coverage."
    }
  ],
  lqul: [
    { p: "Explain how a universal life policy works, as if to someone who only knows term insurance.",
      pts: [
        ["It combines life insurance with a savings or investment account", "account|savings|invest|fund"],
        ["Each month, the cost of insurance and fees come out of the account", "cost of insurance|coi|fees|deduct|taken out|come out|month"],
        ["Premiums are flexible, but if the account runs out, the policy lapses", "flexible|lapse|runs out|empty|terminat|ends"],
        ["The policyholder chooses the investments and bears the risk", "choose|chooses|risk|returns|bears"]
      ],
      model: "Think of universal life as term insurance with a savings account attached. Your deposits go into an account, and every month the insurer takes out the cost of the insurance and its fees. Whatever's left is invested in options you choose, and grows tax-sheltered. You can pay more or less, which is flexible, but you carry the investment risk: if returns are poor or you pay too little and the account runs dry, the policy lapses."
    },
    { p: "Compare the yearly renewable term (YRT) cost of insurance with the level cost of insurance in a universal life policy.",
      pts: [
        ["YRT cost starts low and rises every year with age", "yrt+low|starts low|cheap early|rises|increas|every year|goes up"],
        ["YRT can become very expensive in old age, which risks a lapse", "expensive|old|lapse|later"],
        ["Level cost is higher at first but stays the same", "level+higher|higher at first|stays the same|predictable|same|pay more|never goes up|never rises|early years"],
        ["Level cost suits someone who plans to keep the policy for life", "lifetime|for life|long term|keep|permanent"]
      ],
      model: "With YRT, the monthly cost of insurance is based on your age each year, so it starts cheap and keeps rising. In old age it can get very expensive and drain the account, which can make the policy lapse. With level cost of insurance, you pay more in the early years, but the cost never goes up. Level cost suits someone who wants to keep the policy for life; YRT can suit someone who needs low costs now and plans to deposit more."
    }
  ],
  lqriders: [
    { p: "Explain the waiver of premium rider and who should consider it.",
      pts: [
        ["If the insured becomes totally disabled, the insurer pays the premiums", "disab"],
        ["There's a waiting period first, and premiums paid during it are refunded", "waiting|refund|months"],
        ["Coverage usually stops around age 65", "65|age limit|stops"],
        ["It keeps the policy in force when the client can't work, so it suits people who rely on their income", "keep|in force|can't work|cannot work|lose|income|lapse"]
      ],
      model: "The waiver of premium rider says: if you become totally disabled and can't work, the insurer will pay your premiums for you. After a waiting period, often 6 months, the waiver starts, and premiums you paid during the wait are usually refunded. It typically covers disabilities that start before about age 65. It suits anyone whose ability to pay depends on their work income, so their life insurance doesn't lapse just when they're most vulnerable."
    },
    { p: "Explain the guaranteed insurability option (GIO), and why an accidental death benefit can't replace basic coverage.",
      pts: [
        ["GIO lets you buy more coverage later without proving your health", "without+evidence|without+medical|no medical|no evidence|no proof|without proving|guarantee"],
        ["Only at set option dates or life events (marriage, birth); unused options are lost", "option date|marriage|birth|event|lapse|lose|lost|unused"],
        ["An accidental death benefit pays only if death is caused by an accident", "only+accident|accident"],
        ["Most deaths come from illness, so basic coverage is still needed", "illness|disease|sick|most deaths|cancer|heart|not a substitute|replace"]
      ],
      model: "The GIO lets you add coverage later, at set dates or after events like getting married or having a child, without proving you're still healthy. If you skip an option, it's gone. An accidental death benefit is different: it pays extra only if you die from an accident, and it has exclusions. Since most people die from illnesses like cancer or heart disease, an accident-only benefit can never replace basic life insurance."
    }
  ],
  lqgroup: [
    { p: "Explain to an employee why their group life insurance at work usually isn't enough on its own.",
      pts: [
        ["The amount is usually a formula (like 1 or 2 times salary), often less than the real need", "formula|times salary|salary|small|too low|less than|not enough"],
        ["It ends when you leave the job, so it isn't portable", "leave|quit|job|portable|ends|lose it"],
        ["The employer can change or cancel the plan", "employer+change|change|cancel|employer"],
        ["Conversion is possible but limited (31 days, maximum amount); individual coverage is the base", "conver|31|individual|own policy"]
      ],
      model: "Group life is a great benefit, but it's usually just a multiple of your salary, like twice your pay, which is often far below what your family would need. It also belongs to the job: if you leave, retire or are laid off, it ends. And the employer can change the plan. You can convert it to an individual policy within 31 days without a medical, but only up to a limit and at your age then. That's why a personal policy should be the foundation, with group coverage on top."
    },
    { p: "Explain how the tax works when an employer pays for group life insurance in Québec.",
      pts: [
        ["Employer-paid premiums are a taxable benefit for the employee", "taxable benefit|taxable|added to income|income"],
        ["Québec adds a 9% tax on group insurance premiums, which is included", "9%|9 %|premium tax|quebec tax"],
        ["The death benefit itself is tax-free for the beneficiary", "death benefit+tax-free|tax free|tax-free|not taxed|no tax"],
        ["The employee doesn't pay the premium but pays a little income tax on its value", "pays tax|little tax|value|on paper|their tax"]
      ],
      model: "If your employer pays your group life premiums, the value of those premiums, plus Québec's 9% tax on group insurance premiums, is added to your income as a taxable benefit. So you don't pay for the coverage directly, but you pay a little income tax on its value. The good news: when you die, the death benefit paid to your beneficiary is completely tax-free."
    }
  ],
  lqtax: [
    { p: "Explain what's taxed and what isn't over the life of a personal whole life policy: the premiums, the growth, the death benefit and a surrender.",
      pts: [
        ["Premiums on a personal policy aren't tax-deductible", "not deductible|can't deduct|no deduction|not tax deductible|after tax"],
        ["Growth inside an exempt policy isn't taxed each year", "exempt|grow|growth|tax-deferred|tax deferred|shelter"],
        ["The death benefit is tax-free for the beneficiary", "death benefit+tax-free|death+tax free|death+not taxed|death+no tax"],
        ["Surrendering creates a taxable policy gain: cash value minus ACB", "surrender|policy gain|acb|adjusted cost|cash value minus|gain"]
      ],
      model: "When you buy a personal policy, you pay the premiums with after-tax money: no deduction. While you hold it, the cash value of an exempt policy grows without yearly tax. If you die, your beneficiary gets the death benefit tax-free. But if you cash the policy in, the amount you receive above your adjusted cost basis, the ACB (roughly what you paid in, minus the cost of the insurance), is a policy gain, taxed as ordinary income."
    },
    { p: "Explain why a joint last-to-die policy is often used to pay taxes at death for a couple.",
      pts: [
        ["Assets can roll over to a surviving spouse without tax at the first death", "rollover|roll over|spouse|first death|no tax at the first"],
        ["The big tax bill (capital gains, the RRSP/RRIF) comes at the second death", "second death|both die|second|capital gain|rrsp|rrif"],
        ["Last-to-die pays when the second person dies, exactly when the tax is due", "last-to-die|last to die|pays at the second|when the second|both"],
        ["It's cheaper than insuring each person separately", "cheaper|less expensive|lower premium|cost less|costs less|less than two|two separate"]
      ],
      model: "When the first spouse dies, most assets, like the RRSP and the cottage, can pass to the survivor without tax. The tax bill only arrives when the second spouse dies: capital gains on the cottage, and the whole RRSP or RRIF counts as income. A joint last-to-die policy pays when the second person dies, exactly when the heirs need cash for the taxes, and it costs less than two separate policies."
    }
  ],
  lqbiz: [
    { p: "Explain to two business partners why they should fund their buy-sell agreement with life insurance.",
      pts: [
        ["When a partner dies, the agreement sets how the survivors buy the deceased's share", "agreement|buy the share|buy out|buy-sell|purchase"],
        ["The insurance provides the cash to pay for it", "cash|fund|money|pay for|insurance pays"],
        ["The family gets paid fairly and quickly for the share", "family|heirs|spouse|fair|value"],
        ["The surviving partners keep control of the business", "control|keep the business|survivor|run the business|ownership"]
      ],
      model: "If one of you dies, the buy-sell agreement says the other buys the deceased's share at a price set by a formula. But who has that much cash on hand? Life insurance on each partner provides the money at exactly the right moment. The family of the partner who died gets fair value in cash instead of a stake in a business they can't run, and the surviving partner keeps full control."
    },
    { p: "Explain key person insurance to a small business owner.",
      pts: [
        ["The business insures someone whose death would hurt profits", "key|important|profit|crucial|essential"],
        ["The business is the policyholder, pays the premiums, and is the beneficiary", "business+policyholder|business+beneficiar|business owns|owns the policy|receives the money|company owns|company pays|corporation"],
        ["Premiums aren't deductible, but the benefit is tax-free", "not deductible|tax-free|tax free"],
        ["The money covers lost profits and the cost of finding a replacement", "replace|hire|lost profit|recruit|train|loss"]
      ],
      model: "Key person insurance protects the business from losing someone it depends on, like a top salesperson or the founder. The business owns the policy, pays the premiums and receives the money. Premiums usually aren't tax-deductible, but the death benefit is tax-free. If that person dies, the business uses the money to survive lost sales and to recruit and train a replacement."
    }
  ],
  lqunder: [
    { p: "Explain the client's duty to disclose on an application, and what happens if they hide something.",
      pts: [
        ["The client must declare every fact they know that could influence the insurer's decision", "declare|disclose|tell|facts|material|influence"],
        ["Hiding or misstating something lets the insurer cancel the contract or reduce the benefit", "cancel|null|annul|reduce|refuse|deny|not pay"],
        ["After 2 years in force, the insurer can't contest it, unless there was fraud", "2 years|two years|incontest"],
        ["Fraud can be raised at any time", "fraud"]
      ],
      model: "When you apply, you must tell the insurer every fact you know that could affect its decision, like a heart condition or a dangerous hobby. If you hide something or answer falsely, the insurer can cancel the contract, even after a death, or reduce what it pays. Once the policy has been in force for two years, the insurer can no longer contest it for a misrepresentation, unless it was fraud: then there's no time limit."
    },
    { p: "Explain the main risk classes in underwriting and how a 'rated' policy works.",
      pts: [
        ["Preferred and standard: normal or better health, normal price", "preferred|standard|normal"],
        ["Substandard (rated): higher risk, higher premium", "substandard|rated|extra|higher premium"],
        ["Table ratings for health, flat extras for jobs or hobbies", "table|flat extra|per 1,000|occupation|hobb|job"],
        ["Postponed or declined when the risk is too high or uncertain", "postpone|decline|refuse"]
      ],
      model: "Underwriters sort applicants into classes. Preferred and standard are people in normal or better health, who pay normal rates. If someone is a higher risk, the policy is rated (substandard): for health problems, the premium goes up by table ratings, often 25% per table; for a risky job or hobby, like private flying, the insurer adds a flat extra per $1,000 of coverage. If the risk is too high or unclear, for example right after surgery, the application is postponed or declined."
    }
  ],
  lqneeds: [
    { p: "Explain, step by step, how a capital needs analysis works for a family.",
      pts: [
        ["Add up lump-sum needs at death: final expenses, debts, emergency fund, education", "debt|final|funeral|emergency|education|mortgage|lump"],
        ["Find the yearly income gap the survivors would face", "income gap|gap|income|replace"],
        ["Turn that gap into capital (present value of an annuity, or gap ÷ rate)", "present value|capital|annuity|divide|rate|invest"],
        ["Subtract existing resources: savings, group insurance, QPP", "subtract|minus|existing|savings|group|qpp|resources"]
      ],
      model: "A capital needs analysis asks: if this person died today, how much money would the family need? First, add the lump sums: funeral and final expenses, debts like the mortgage, an emergency fund and education. Second, find the yearly income gap: what the family needs minus what's still coming in, like the survivor's salary and QPP benefits. Third, convert that gap into capital, the amount that invested could pay it. Finally, subtract what already exists, like savings and group insurance. What's left is the insurance needed."
    },
    { p: "Explain the difference between the human life value method and a capital needs analysis.",
      pts: [
        ["Human life value = present value of the person's future contributions to the family", "human life|future|earnings|contribut|present value"],
        ["It measures the economic value lost, not what the family actually needs", "economic|value|lost|not need|doesn't look"],
        ["A capital needs analysis starts from the family's real needs and resources", "needs|personal|family|real|actual"],
        ["CNA is the most personalized; rules of thumb ignore needs", "personal|tailor|most accurate|rule of thumb|times income"]
      ],
      model: "The human life value method asks what this person is worth economically: the present value of all the income they would have contributed to the family until retirement. A capital needs analysis instead starts from the family: what they'd actually need, minus what they already have. HLV measures what's lost; CNA measures what's needed. CNA is the most personalized, and both beat rules of thumb like '10 times your salary', which ignore the family's situation."
    }
  ],
  lqrec: [
    { p: "Explain how to decide between term and permanent life insurance for a client.",
      pts: [
        ["Match the product to how long the need lasts", "how long|length|duration|match|lasts"],
        ["Temporary needs (mortgage, children at home) → term", "temporary|mortgage|children|kids|term"],
        ["Permanent needs (final expenses, taxes at death, estate) → permanent insurance", "permanent|whole|tax|estate|final|funeral|lifetime"],
        ["Consider the budget: cover the biggest risk first, often with convertible term", "budget|afford|convertible|biggest|first"]
      ],
      model: "Start with how long the need lasts. A need that ends, like paying off the mortgage or supporting kids until they're adults, fits term insurance. A need that lasts until death, like funeral costs, taxes when the second spouse dies or leaving an estate, fits permanent insurance. Then look at the budget: if money is tight, first cover the biggest risk with term, ideally convertible, so the client can switch part of it to permanent later."
    },
    { p: "Explain why replacing an existing life insurance policy can hurt the client, and what the representative must do.",
      pts: [
        ["A new policy restarts the 2-year contestability and suicide periods", "2 year|two year|contest|suicide|restart"],
        ["The client may pay more (older age, health changes) or lose features and values", "older|age|health|more expensive|cost|lose|cash value|features"],
        ["The representative must compare both policies and complete the Notice of Replacement before or with the application", "compare|comparison|notice|form"],
        ["Keep the old policy in force until the new one is accepted, and replace only in the client's interest", "keep|in force|until|interest|accepted"]
      ],
      model: "Replacing a policy isn't automatically good for the client. The new contract restarts the two-year contestability and suicide clauses, the client is older and maybe less healthy so premiums can be higher, and they might give up cash values or valuable features. In Québec the representative must compare both contracts, complete the Notice of Replacement before or with the application, and replace only if it's really in the client's interest. The old policy must stay in force until the new one is in effect."
    }
  ],
  lqcontract: [
    { p: "Explain the grace period and reinstatement to a client who forgot to pay a premium.",
      pts: [
        ["The grace period keeps the policy in force for about 30 days after the due date", "grace|30|thirty|days|still covered|in force"],
        ["If the insured dies during the grace period, the benefit is paid minus the unpaid premium", "die|death|minus|deduct|unpaid"],
        ["After that, the policy lapses", "lapse|ends|terminat|cancel"],
        ["It can be reinstated within 2 years, with proof of insurability and the missed premiums", "reinstat|2 years|two years|proof|evidence|back premium|missed"]
      ],
      model: "Missing a payment doesn't end your coverage right away. There's a grace period, usually 30 days: you're still covered, and if you died during it, the insurer would pay the benefit minus the premium owed. If you still haven't paid by the end, the policy lapses. You can usually ask to reinstate it within two years, by proving you're still insurable and paying the missed premiums with interest."
    },
    { p: "Explain the difference between an absolute assignment and a hypothec of a life insurance policy.",
      pts: [
        ["An absolute assignment transfers ownership of the policy to someone else", "transfer|ownership|new owner|gives away|assign"],
        ["A hypothec uses the policy as security (collateral) for a debt", "hypothec|security|collateral|guarantee|loan|debt"],
        ["With a hypothec, the lender is paid first and the rest goes to the beneficiary", "lender+paid|paid first|rest|remainder|balance"],
        ["The insurer must be notified, and an irrevocable beneficiary must consent", "notif|insurer|irrevocable|consent"]
      ],
      model: "An absolute assignment gives the policy away: the new person becomes the owner with all the rights. A hypothec doesn't change the owner: it uses the policy as collateral for a loan, so if the insured dies, the lender is paid what it's owed first and the rest goes to the beneficiary. Either way, the insurer must be notified, and if there's an irrevocable beneficiary, they must consent."
    }
  ]
});
