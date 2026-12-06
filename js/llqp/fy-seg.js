// AMF · Segregated Funds and Annuities exam · "Teach it back" prompts (Feynman Technique).
// Format: see the top of js/learn.js.
window.FEYNMAN = window.FEYNMAN || {};
Object.assign(window.FEYNMAN, {
  lqinvest: [
    { p: "Explain the difference between market risk and business risk, and what diversification can and can't do.",
      pts: [
        ["Business (specific) risk affects one company", "business risk|specific|one company|single company|company"],
        ["Market (systematic) risk affects the whole market", "market risk|systematic|whole market|entire market|economy|everything"],
        ["Diversifying across many companies reduces business risk", "diversif+reduc|spread|many companies|different companies"],
        ["Diversification can't remove market risk", "can't|cannot|doesn't remove|not remove|still|remains|stays|doesn't help|won't help"]
      ],
      model: "Business risk is the risk that one company does badly, like a product flop or a scandal. Market risk is the risk that the whole market falls, say in a recession, dragging almost everything down. If you spread your money across many companies, one company's problems barely matter, so diversification shrinks business risk. But when the entire market drops, owning more stocks doesn't help: market risk stays."
    },
    { p: "Explain how interest, dividends and capital gains are taxed differently in a non-registered account.",
      pts: [
        ["Interest is fully taxable every year, even if not paid out", "interest+fully|interest+100|interest+every year|interest+accru"],
        ["Eligible Canadian dividends get the dividend tax credit, so they're taxed less than interest", "dividend+credit|dividend+less|gross-up|gross up"],
        ["Only half of a capital gain is taxable, and only when you sell", "half|50|capital gain|sell|realiz"],
        ["Capital losses can only offset capital gains (back 3 years, forward indefinitely)", "loss|offset|carry|3 years|forward"]
      ],
      model: "Interest, like GIC interest, is the most heavily taxed: 100% of it counts as income every year as it builds up, even if you don't receive it until maturity. Dividends from Canadian companies get a dividend tax credit, so they're taxed less. Capital gains are the friendliest: only half the gain is taxable, and only when you sell. If you sell at a loss, you can use it only against capital gains, going back three years or forward forever."
    }
  ],
  lqseg: [
    { p: "Explain how a segregated fund's maturity and death benefit guarantees work, with numbers.",
      pts: [
        ["The maturity guarantee protects at least 75% of deposits after at least 10 years", "75|10 years|ten years|maturity"],
        ["The death benefit guarantee pays at least 75% to 100% of deposits if the annuitant dies", "death|annuitant|100"],
        ["If the market value is below the guarantee, the insurer pays a top-up", "top-up|top up|tops up|tops it up|makes up|difference|brings it up|insurer pays"],
        ["If the market value is higher, you get the market value", "market value+higher|higher|greater|whichever|floor|grew|simply get"]
      ],
      model: "Say you deposit $100,000 in a seg fund with a 75% maturity guarantee and a 100% death benefit guarantee. If after 10 years the fund is worth only $68,000, the insurer tops it up to $75,000. If you die before maturity and it's worth $90,000, your beneficiary gets $100,000. If the fund grew to $150,000, you'd simply get the $150,000: the guarantee is a floor, not a ceiling."
    },
    { p: "Explain why a Québec dentist might choose segregated funds over mutual funds.",
      pts: [
        ["With a spouse, descendant or ascendant (or irrevocable) beneficiary, the contract can be exempt from seizure by creditors", "seiz|creditor|lawsuit|sued|protect"],
        ["Not if it's set up to defraud existing creditors", "fraud|already sued|existing creditor|cheat|already had"],
        ["The death benefit goes directly to the beneficiary, outside the succession", "outside the succession|directly|beneficiar|succession|will"],
        ["Guarantees protect capital, at the cost of a higher MER", "guarantee|mer|cost|fee|expensive"]
      ],
      model: "A dentist can be sued by patients. If she holds segregated funds and names her spouse, child or parent as beneficiary (or anyone irrevocably), the contract is generally exempt from seizure by her creditors, unless she set it up to cheat creditors she already had. At her death, the money goes straight to her beneficiary, outside the succession, quickly and privately. She also gets maturity and death guarantees. The trade-off is a higher MER than a mutual fund."
    }
  ],
  lqann: [
    { p: "Explain to a 65-year-old what a life annuity is, and why the payment would be higher if they waited until 75.",
      pts: [
        ["A life annuity turns a lump sum into payments for as long as you live", "lump sum|for life|as long as you live|lifetime|until you die|payments"],
        ["It removes the risk of outliving your money (longevity risk)", "outlive|longevity|run out|never run"],
        ["Buying older means fewer expected payments, so each payment is higher", "older|fewer|shorter|less time|higher"],
        ["Higher interest rates and fewer guarantees also raise the payment", "interest|guarantee|rate"]
      ],
      model: "A life annuity is a deal with an insurer: you hand over a lump sum, and it pays you a set amount every month for as long as you live, so you can never run out of money. At 75, the insurer expects to pay you for fewer years than at 65, so the same lump sum buys a bigger monthly payment. Payments are also higher when interest rates are high and when you choose fewer guarantees."
    },
    { p: "Explain how payments from a non-registered prescribed annuity are taxed, with an example.",
      pts: [
        ["Each payment is partly a tax-free return of your own capital", "return of capital|capital|tax-free|tax free|your own money"],
        ["The rest is interest, which is taxable", "interest|taxable"],
        ["A prescribed annuity spreads the interest evenly, so the taxable amount is the same every year", "evenly|same|level|spread"],
        ["Example: total paid − capital = total interest, divided by the years", "divid|÷|per year|total|minus"]
      ],
      model: "If you buy a $100,000 non-registered prescribed annuity paying $12,000 a year for 10 years, you'll receive $120,000 in total. $100,000 of that is just your own money coming back, which isn't taxed. The other $20,000 is interest. A prescribed annuity spreads that interest evenly: $2,000 is taxable each year, and the other $10,000 of each payment is tax-free. That defers tax compared with taxing more interest in the early years."
    }
  ],
  lqprofile: [
    { p: "Explain how starting the QPP pension early or late changes the amount, with an example.",
      pts: [
        ["You can start between 60 and 72; 65 is the normal age", "60|72|65"],
        ["Starting early cuts the pension, by up to 0.6% per month before 65", "0.6|early|reduc|less"],
        ["Starting late raises it by 0.7% per month after 65", "0.7|late|later|increas|more"],
        ["Example: $1,000 at 65 → $640 at 60, $1,420 at 70, $1,588 at 72", "640|1,420|1420|1,588|1588"]
      ],
      model: "The QPP retirement pension normally starts at 65, but you can start it anytime from 60 to 72. Start early and it's reduced by up to 0.6% for each month before 65; wait and it grows by 0.7% for each month after 65. So a $1,000 pension at 65 becomes about $640 if you start at 60, $1,420 at 70, and $1,588 at 72. Waiting pays off if you're healthy and can live on other savings meanwhile."
    },
    { p: "Explain the difference between an RRSP and a TFSA to someone choosing where to save.",
      pts: [
        ["RRSP contributions are deductible; withdrawals are taxable", "rrsp+deduct|deductible|rrsp+taxable|withdraw+taxable"],
        ["TFSA contributions aren't deductible; withdrawals are tax-free", "tfsa+tax-free|tfsa+tax free|not deductible|tax-free"],
        ["Both let investments grow without yearly tax", "grow|growth|shelter|no tax on growth"],
        ["TFSA withdrawals are added back to room the next year; RRSPs must mature by the end of the year you turn 71", "next year|room|71|convert|rrif"]
      ],
      model: "With an RRSP, you get a tax deduction now, the money grows untaxed, and everything you take out later is taxed as income; it's best when your tax rate will be lower in retirement. With a TFSA, there's no deduction, but the money grows untaxed and every withdrawal is tax-free, for any reason. TFSA withdrawals are added back to your room on January 1 of the next year. An RRSP has to be converted to a RRIF or annuity, or cashed in, by the end of the year you turn 71."
    }
  ],
  lqsegrec: [
    { p: "Explain to a client how to build a retirement income plan using the 'income gap' approach.",
      pts: [
        ["Start with what you'll spend in retirement", "spend|expense|budget|need"],
        ["Subtract guaranteed income: QPP, OAS and pensions", "qpp|oas|pension|guaranteed income|subtract"],
        ["The difference is the income gap", "gap|difference"],
        ["Cover essential expenses with guaranteed income (annuities, GLWB), and the rest from a RRIF or investments", "essential|annuit|glwb|guarantee|rrif|invest|discretion"]
      ],
      model: "First, estimate what you'll spend each year in retirement. Then subtract the income you're sure of: the QPP, OAS and any workplace pension. What's left is your income gap. A good rule is to cover your essential expenses with income that can't run out, like a life annuity or a guaranteed withdrawal benefit, and use a RRIF or other investments for the extras, like travel."
    },
    { p: "Explain how borrowing to invest (leverage) magnifies both gains and losses, with an example.",
      pts: [
        ["You invest your own money plus borrowed money", "borrow|loan"],
        ["The loan has to be repaid (with interest) no matter what the investments do", "repaid|repay|interest|owe|no matter"],
        ["A drop is magnified on your own money (e.g. a 20% fall becomes a 60% loss)", "60|magnif|bigger|larger|amplif"],
        ["Only suitable for long horizons, high risk tolerance and stable income; risks must be disclosed", "suitab|stable income|long|tolerance|disclos"]
      ],
      model: "Say you invest $50,000 of your own money and borrow $100,000, for $150,000 in total. If the investments fall 20% to $120,000, you still owe the full $100,000, so your own stake drops from $50,000 to $20,000: a 60% loss. If they rise 20%, your stake grows to $80,000, a 60% gain, before interest. Leverage cuts both ways, so it only suits people with stable income to pay the loan, a long horizon and high risk tolerance, and the risks must be disclosed in writing."
    }
  ],
  lqsegcontract: [
    { p: "Explain what happens to a seg fund contract when the policyholder dies, compared with when the annuitant dies.",
      pts: [
        ["The death benefit is paid only when the annuitant dies", "annuitant+die|annuitant+death|only when the annuitant"],
        ["If the policyholder (not the annuitant) dies, no death benefit is paid: the contract continues", "continu|no death benefit|keeps going|stays"],
        ["Ownership passes to the subrogated policyholder or the policyholder's succession", "subrogat|succession|new owner"],
        ["A successor annuitant keeps the contract going when the annuitant dies", "successor annuitant|successor"]
      ],
      model: "In a seg fund contract, the death benefit is tied to the annuitant's life. If the annuitant dies, the beneficiary gets the death benefit (unless a successor annuitant was named, in which case the contract simply continues on that person's life). If the policyholder dies but the annuitant is still alive, nothing is paid out: the contract goes on, and ownership passes to the subrogated policyholder, or failing one, to the policyholder's succession."
    },
    { p: "Explain the Québec rule about naming a married spouse as beneficiary, and why a representative should ask about it.",
      pts: [
        ["A married or civil union spouse named outside a will is irrevocable by default", "irrevocable|default|automatically"],
        ["Unless the designation says it's revocable", "unless|revocable|say|state|specif"],
        ["With an irrevocable beneficiary, the policyholder needs their consent for changes, withdrawals, surrenders or hypothecs", "consent|permission|agree|withdraw|surrender|change"],
        ["So the representative should ask the client what they want and write it down", "ask|explain|write|document|choose"]
      ],
      model: "In Québec, if you name your married or civil union spouse as beneficiary anywhere other than in a will, the designation is automatically irrevocable, unless you write that it's revocable. Irrevocable means you need your spouse's consent to change the beneficiary, make withdrawals, surrender the contract or use it as security. Many clients don't know this, so the representative should explain it, ask whether they want the designation revocable, and record the choice."
    }
  ],
  lqanncontract: [
    { p: "Explain the rules for buying an annuity with locked-in pension money (a LIRA) when the client has a spouse.",
      pts: [
        ["Locked-in money must buy a life annuity, not a term-certain annuity", "life annuity|for life|not term|term-certain"],
        ["With a spouse, it must be a joint and survivor annuity", "joint|survivor"],
        ["The survivor must get at least 60%", "60"],
        ["Unless the spouse waives it in writing; a de facto spouse counts after 3 years (1 with a child)", "waive|waiver|renounc|de facto|3 years|three years"]
      ],
      model: "Money in a LIRA comes from a pension plan, so the law makes sure it provides income for life: it can only buy a life annuity, not one that stops after a fixed number of years. If the client has a spouse, the annuity must be joint and survivor, paying the surviving spouse at least 60% after the first death, unless the spouse signs a written waiver. Under Québec pension law, a de facto spouse counts after living together 3 years, or 1 year if they have a child."
    },
    { p: "Explain the difference between an insurer's guaranteed interest annuity (GIA) and a bank GIC.",
      pts: [
        ["Both pay a guaranteed rate for a set term", "guaranteed rate|set term|fixed rate|both"],
        ["A GIA can name a beneficiary and pays outside the succession", "beneficiar|outside the succession|succession"],
        ["A GIA may be exempt from seizure with a family or irrevocable beneficiary", "seiz|creditor"],
        ["A GIA is protected by Assuris; a GIC by CDIC (or Québec deposit insurance at a caisse)", "assuris|cdic|deposit insurance"]
      ],
      model: "A GIA and a GIC both lock in an interest rate for a set term. The difference is the wrapper: a GIA is an insurance contract, so you can name a beneficiary and the money goes straight to them, outside the succession, and with a spouse, child, parent or irrevocable beneficiary it can be protected from creditors. If the issuer fails, a GIA is protected by Assuris, while a bank GIC is covered by CDIC, or Québec's deposit insurance at a caisse."
    }
  ],
  lqgrouppen: [
    { p: "Explain the difference between a defined benefit and a defined contribution pension plan.",
      pts: [
        ["Defined benefit: the pension is set by a formula (e.g. 2% × years × salary)", "formula|2%|years of service|salary|benefit is defined|set by"],
        ["The employer bears the investment risk in a DB plan", "employer+risk|employer bears|employer takes"],
        ["Defined contribution: the contributions are set; the pension depends on the account's growth", "contribution|account|grow|depends"],
        ["The employee bears the investment risk in a DC plan", "employee+risk|employee bears|you bear|member bears|you carry|carry the risk|employee carries"]
      ],
      model: "In a defined benefit plan, your pension is promised by a formula, like 2% of your best average salary for each year worked, so 25 years at $80,000 gives $40,000 a year. The employer must fund that promise, so it carries the investment risk. In a defined contribution plan, what's fixed is what goes in, say 5% from you and 5% from your employer; your pension depends on how the account grows and on annuity rates when you retire, so you carry the risk."
    },
    { p: "Explain what a pension adjustment (PA) is and how it affects RRSP room, with an example.",
      pts: [
        ["The PA measures the value of the year's pension savings", "value|pension savings|measure"],
        ["It reduces next year's RRSP room", "reduc|rrsp room|less room"],
        ["DC plan: PA = total contributions", "dc|contribution"],
        ["DB plan: PA = 9 × the pension earned − $600", "9 ×|9 x|nine|600"]
      ],
      model: "The pension adjustment makes things fair between people with and without a workplace pension. It measures how much you saved through your pension this year and reduces next year's RRSP room by that amount. In a DC plan, it's simply all the contributions: 5% + 5% of $80,000 = $8,000. In a DB plan, it's 9 times the pension you earned that year minus $600: earning $1,600 of pension gives 9 × 1,600 − 600 = $13,800."
    }
  ]
});
