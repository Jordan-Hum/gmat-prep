// AMF · Ethics and Professional Practice (Civil Code, Québec) exam · "Teach it back" prompts.
// Format: see the top of js/learn.js.
window.FEYNMAN = window.FEYNMAN || {};
Object.assign(window.FEYNMAN, {
  lqqlaw: [
    { p: "Explain who does what in regulating insurance of persons in Québec: the Civil Code, the Distribution Act, the AMF and the Chambre de l'assurance.",
      pts: [
        ["The Civil Code of Québec sets the rules of the insurance contract", "civil code|contract"],
        ["The Distribution Act sets the rules for representatives and firms", "distribution act|distribution|representative"],
        ["The AMF is the regulator: certificates, exams, firm registration, inspections", "amf|regulat|certificate|autorite|exam"],
        ["The Chambre de l'assurance handles ethics, continuing education and discipline", "chambre|ethic|discipline|continuing education|syndic"]
      ],
      model: "Think of it in layers. The Civil Code of Québec sets the rules of the insurance contract itself: beneficiaries, misrepresentation, the suicide clause and so on. The Act respecting the distribution of financial products and services sets the rules for the people who sell: representatives and firms. The AMF is the regulator that applies that law: it issues certificates, runs the exams, registers firms and inspects them. The Chambre de l'assurance watches over ethics: it runs continuing education, and its syndic and discipline committee deal with misconduct."
    },
    { p: "Explain why an insurance contract is an 'adhesion contract' and what that means for the client if a clause is unclear.",
      pts: [
        ["The insurer writes the contract; the client can only accept it or not, without negotiating", "insurer writes|written by|no negotiat|can't negotiate|take it or leave|accept"],
        ["If a clause is doubtful or ambiguous, it's interpreted in favour of the client", "favour|favor|ambigu|doubt|unclear"],
        ["Abusive clauses can be cancelled or reduced", "abusive|null|reduc"],
        ["Consent must be free and enlightened", "consent|free|enlighten|informed"]
      ],
      model: "An adhesion contract is one where one side writes all the terms and the other can only take it or leave it. Insurance policies are like that: the insurer drafts them, and the client can't negotiate the wording. To balance that, the Civil Code says that when a clause is unclear, it's read in the client's favour, and an abusive clause can be cancelled or reduced. The client's consent also has to be free and enlightened, which is why explaining the contract matters."
    }
  ],
  lqqcontract: [
    { p: "Explain insurable interest under Québec law, and what happens without it.",
      pts: [
        ["You have an interest in your own life and in your spouse's and children's lives", "own life|spouse|child|descendant"],
        ["Also in people who support you, employees and people whose life matters to you financially", "support|employee|staff|financial|pecuniary"],
        ["Without insurable interest, the contract is null unless the insured consents in writing", "null|void|consent|written"],
        ["It's needed when the contract is formed, and it prevents betting on someone's life", "formed|formation|start|bet|gambl|moral"]
      ],
      model: "Insurable interest means you'd suffer if the person died, so you're not just betting on their life. In Québec you have it in your own life, your spouse's, your children's (and your spouse's children's), people who support you, your employees, and anyone whose life matters to you morally or financially. Without it, the contract is null, unless the person being insured consents in writing. It only has to exist when the contract is formed."
    },
    { p: "Explain the 2-year rule for misrepresentation and the suicide clause in a Québec life policy.",
      pts: [
        ["A material misrepresentation lets the insurer annul the contract, even for an unrelated death", "material|misrepresent|annul|unrelated|hide"],
        ["After 2 years in force, it can't annul, unless there was fraud", "2 year|two year|fraud"],
        ["A suicide exclusion needs an express clause and lasts at most 2 years of uninterrupted coverage", "suicide|express|clause|uninterrupted"],
        ["Reinstatement or a coverage increase starts new 2-year periods (for the new or reinstated part)", "reinstat|increase|restart|new period"]
      ],
      model: "If a client hides or misstates something important, the insurer can annul the policy, even if the death has nothing to do with what was hidden. But once the policy has been in force for two years, the insurer can't do that anymore, unless the client committed fraud. Suicide works similarly: the insurer can exclude it only with an express clause, for at most the first two years of uninterrupted coverage. If a policy is reinstated, the periods start over, and an increase in coverage gets its own two years."
    }
  ],
  lqqbenef: [
    { p: "Explain the difference between a revocable and an irrevocable beneficiary in Québec, and who is irrevocable by default.",
      pts: [
        ["A revocable beneficiary can be changed by the policyholder at any time", "revocable+change|change|any time|anytime"],
        ["An irrevocable beneficiary must consent to changes, loans, surrenders and hypothecs", "consent|permission|agree|loan|surrender"],
        ["A married or civil union spouse named outside a will is irrevocable by default", "spouse|married|civil union|default"],
        ["Everyone else is revocable unless stated otherwise", "everyone else|others|unless|otherwise"]
      ],
      model: "A revocable beneficiary can be changed whenever the policyholder wants. An irrevocable beneficiary has rights: the policyholder needs their consent to change the designation, borrow against the policy, cash it in or use it as security. In Québec, if you name your married or civil union spouse anywhere other than in a will, they're irrevocable unless you say otherwise. Everyone else, including a de facto spouse or your children, is revocable unless you state they're irrevocable."
    },
    { p: "Explain when life insurance is protected from the policyholder's creditors in Québec.",
      pts: [
        ["When the beneficiary is the married or civil union spouse, a descendant or an ascendant", "spouse|descendant|ascendant|child|parent"],
        ["Or any irrevocable beneficiary", "irrevocable"],
        ["The protection covers the rights under the contract, including cash values (and annuities and seg funds)", "cash value|rights|annuit|seg"],
        ["Not if it was set up to defraud creditors", "fraud|defraud"]
      ],
      model: "In Québec, a life insurance contract is exempt from seizure by the policyholder's creditors when the beneficiary is the married or civil union spouse, a descendant like a child or grandchild, or an ascendant like a parent, whether the designation is revocable or not. Any irrevocable beneficiary also protects it. The protection covers the rights under the contract, including the cash value, and applies to annuities and segregated funds too. It doesn't protect a contract set up to defraud existing creditors."
    }
  ],
  lqqreg: [
    { p: "Explain the steps to become an insurance of persons representative in Québec, and how to keep the certificate.",
      pts: [
        ["Complete the required training (the LLQP, with the Québec module)", "training|course|llqp|module"],
        ["Pass the AMF exams (60% on each)", "exam|60"],
        ["Do the probationary period, then apply for the certificate", "probation|apply"],
        ["Keep it by doing 30 continuing education units every 2 years", "30|continuing|pdu|ufc|2 years|two years"]
      ],
      model: "First, take the required training: the LLQP program with the Québec Civil Code module, from an AMF-recognized provider. Then pass the AMF's exams, scoring at least 60% on each. Next comes a probationary period under supervision, and then you apply to the AMF for your certificate, which gives you the title financial security advisor. To keep it, you must complete 30 continuing education units every two years; if you fall short, the certificate can be suspended."
    },
    { p: "Explain what the FISF is and what it protects against, compared with Assuris.",
      pts: [
        ["The FISF is Québec's financial services compensation fund, run by the AMF", "fisf|compensation|fund|amf"],
        ["It covers victims of fraud, fraudulent tactics or embezzlement by a representative or firm", "fraud|embezzl|theft|steal|dishonest"],
        ["Up to $200,000 per claim", "200"],
        ["Assuris is different: it protects policyholders if an insurer fails", "assuris+insurer|insurer fails|insolven|bankrupt"]
      ],
      model: "The FISF, the Fonds d'indemnisation des services financiers, is administered by the AMF. It compensates clients who lose money because a representative or firm committed fraud, used fraudulent tactics or embezzled their money, up to $200,000 per claim. Assuris is a completely different safety net: it protects policyholders if the insurance company itself goes bankrupt."
    }
  ],
  lqqethics: [
    { p: "Explain what a representative must do before recommending a product, and why.",
      pts: [
        ["Do a needs analysis: gather enough information about the client's situation and needs", "needs analysis|analy|information|gather|situation"],
        ["Recommend only what fits the needs; if nothing fits, say so", "fit|suit|appropriate|nothing fits|say so"],
        ["Explain the product, its coverage and its exclusions", "explain|exclusion|coverage|describe"],
        ["Disclose the firm, the insurers they deal with and any conflict of interest, and keep it all in the client file", "disclos|conflict|insurer|firm|file|document"]
      ],
      model: "Before recommending anything, the representative must understand the client: their family, income, debts, existing coverage, goals and budget, which is the needs analysis. The recommendation must fit those needs, and if no product fits, the representative has to say so. They must explain how the product works, what it covers and its exclusions, and disclose which firm they work for, which insurers they deal with and any conflict of interest. Everything goes in the client file, which is the best evidence if a dispute arises."
    },
    { p: "Explain the difference between twisting and churning, and the correct way to replace a policy.",
      pts: [
        ["Twisting: misrepresenting or hiding facts to convince a client to replace a policy", "twist|misrepresent|mislead|hide|lie"],
        ["Churning: replacing policies again and again mainly to earn commissions", "churn|again|repeated|commission"],
        ["Replace only in the client's interest, after comparing both contracts", "client's interest|interest|compar"],
        ["Complete the Notice of Replacement before or with the application, and keep the old policy until the new one is in force", "notice|form|before|in force|keep"]
      ],
      model: "Twisting is persuading a client to replace a policy by misleading them, like exaggerating the new policy or hiding what they'd lose. Churning is replacing clients' policies over and over, mainly to earn new commissions. Both are forbidden. A proper replacement is done only when it's in the client's interest, after comparing both contracts, with the AMF's Notice of Replacement completed before or with the new application. The old policy stays in force until the new one is in effect."
    }
  ]
});
