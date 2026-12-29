import { siteForm, SITE_FORM_SCRIPT } from "./siteforms.mjs";
import { renderPost, hubLabel, hubOrder } from "./blog.mjs";
// All site wording and page structure lives here.
// To change a phone number, link or sentence, edit it in this file and rebuild.

export const SITE = {
  name: "Bureyko Mortgage Partners",
  url: "https://www.bureykomortgages.ca",
  email: "robin@bureykomortgages.ca",
  sherri: { name: "Sherri Bureyko", phone: "403-510-8083", tel: "+14035108083", email: "sherri@bureykomortgages.ca" },
  robin: { name: "Robin Bureyko", phone: "403-540-0629", tel: "+14035400629", email: "robin@bureykomortgages.ca" },
  applyUrl: "https://velocity.newton.ca/sso/public.php?sc=17dj8b6xmn74w",
  reviewsUrl: "https://maps.app.goo.gl/BTesNBKsJyALK5hQA",
  appUrl: "https://maapp.ca/app/robin-bureyko/download",
  photos: {
    sherri: "https://images.squarespace-cdn.com/content/68d822c1dd071007730b2263/ca5fe2fb-0475-4ac6-91d9-af79b9a8672e/Sherri+white+background+%283%29.png?content-type=image%2Fpng",
    robin: "https://images.squarespace-cdn.com/content/68d822c1dd071007730b2263/b8e80d95-2346-49a7-ae64-d4bcedf5eaa0/Robin+-+White+Background.png?content-type=image%2Fpng",
  },
  brokerageStatement:
    "Bureyko Mortgage Partners, powered by Mortgage Architects, is a member of the publicly traded DLCG group of companies. Together, our networks originate more mortgages in Canada than any individual bank, trust company, or credit union.",
  disclaimer:
    "Mortgage approvals, rates, fees and terms depend on borrower qualification, the property and lender requirements. Information on this website is general and should be discussed in the context of your circumstances.",
};

// ---------- small building blocks ----------
const arrow = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6"/></svg>`;
const ext = `target="_blank" rel="noopener"`;

export const ICON = {
  buy: `<path d="M5 19 20 7l15 12M10 15v19h20V15"/><path d="M17 34v-9h6v9" stroke="#F1A34B"/>`,
  renew: `<rect x="6" y="9" width="28" height="25" rx="3"/><path d="M6 16h28M14 5v7m12-7v7"/><path d="m15 25 4 4 7-8" stroke="#F1A34B"/>`,
  refi: `<path d="M5 19 20 7l15 12M10 15v19h20V15"/><path d="M20 20v9m-4-4 4 4 4-4" stroke="#F1A34B"/>`,
  self: `<rect x="6" y="13" width="28" height="20" rx="3"/><path d="M15 13V9a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v4M6 21h28"/><path d="M18 21v3h4v-3" stroke="#F1A34B"/>`,
  rental: `<path d="M3 21 13 13l10 8M6 19v14h14V19"/><path d="M21 15l8-6 8 6v18h-9"/><path d="M11 33v-6h4v6" stroke="#F1A34B"/>`,
  second: `<rect x="8" y="6" width="24" height="28" rx="3"/><path d="M14 14h12M14 20h12"/><path d="M14 27h6" stroke="#F1A34B"/>`,
  divorce: `<path d="M8 33V20m24 13V20"/><path d="M4 22 20 9l16 13"/><path d="M14 33c0-4 2.7-6 6-6s6 2 6 6" stroke="#F1A34B"/>`,
  reno: `<path d="M5 19 20 7l15 12M10 15v19h20V15"/><path d="m16 30 9-9m-2-2 4 4" stroke="#F1A34B"/>`,
};
const icon = (k) =>
  `<svg class="ico" viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[k]}</svg>`;

// The two illustrations from the brand files
export const ART_GUIDE = `<svg viewBox="0 0 400 530" fill="none" aria-hidden="true"><rect x="40" y="16" width="314" height="488" rx="16" fill="#fff" stroke="#306AB4" stroke-width="9"/><path d="M58 20h20v480H58c-10 0-18-8-18-18V38c0-10 8-18 18-18Z" fill="#306AB4"/><path d="M120 75h130" stroke="#F1A34B" stroke-width="14"/><path d="M126 188 205 125l80 63M145 172v104h126V172" stroke="#306AB4" stroke-width="9"/><path d="M120 345h175M120 380h175M120 414h115" stroke="#9FC0D2" stroke-width="9"/></svg>`;
export const ART_CAL = `<svg viewBox="0 0 400 530" fill="none" aria-hidden="true"><rect x="22" y="92" width="356" height="386" rx="18" fill="#fff" stroke="#306AB4" stroke-width="8"/><path d="M22 194h356M115 50v90m170-90v90" stroke="#306AB4" stroke-width="8"/><path d="m122 324 52 52 112-118" stroke="#F1A34B" stroke-width="22"/><path d="M80 430h240" stroke="#9FC0D2" stroke-width="7"/></svg>`;
export const ART_HOUSE = `<svg viewBox="0 0 540 470" fill="none" aria-hidden="true"><circle cx="430" cy="118" r="64" fill="#FFEBD1"/><path d="m168 92 12-5 12 5m40-26 12-5 12 5" stroke="#9FC0D2" stroke-width="2" stroke-linecap="round"/><path d="M12 236v118h98V236l-49-36-49 36Zm418-14v132h96V222l-48-38-48 38Z" fill="#E4EEFB" stroke="#B7CDEB" stroke-width="1.5"/><path d="M0 354h540" stroke="#D6E4F5" stroke-width="1.5"/><path d="m110 238 150-124 170 124H110Z" fill="#306AB4"/><path d="M138 220v134h244V220L260 132 138 220Z" fill="#fff" stroke="#306AB4" stroke-width="2.5"/><path d="m106 240 154-128 174 128" stroke="#193C66" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M322 152V96h28v76" fill="#fff" stroke="#306AB4" stroke-width="2.5"/><path d="M316 96h40" stroke="#193C66" stroke-width="4" stroke-linecap="round"/><path d="M166 244h56v64h-56zm132 0h56v64h-56z" fill="#EDF5FF" stroke="#306AB4" stroke-width="2.5"/><path d="M194 244v64m-28-32h56m104-32v64m-28-32h56" stroke="#306AB4" stroke-width="2"/><path d="M236 354v-98h52v98" fill="#F1A34B" stroke="#306AB4" stroke-width="2.5"/><rect x="246" y="266" width="32" height="42" rx="3" fill="#FFF5E9" stroke="#306AB4" stroke-width="1.5"/><circle cx="278" cy="326" r="3" fill="#193C66"/><path d="M228 354h68v12h-68zm-10 12h88v12h-88z" fill="#fff" stroke="#306AB4" stroke-width="2"/><path d="M240 378c-2 28 4 46 22 70m42-70c16 24 22 42 24 70" stroke="#BFD4EE" stroke-width="2.5" stroke-linecap="round"/><path d="M70 354v-58m-22 36c-28-18-16-70 16-54 8-44 48-44 48-6 34-4 34 46 2 60H48Z" fill="#D2E3F8" stroke="#9FC0D2" stroke-width="2"/><path d="M458 354v-64m-22 46c-28-12-28-50-6-62-14-40 26-56 42-22 40-14 56 42 26 62 16 20-16 38-36 22h-26Z" fill="#D2E3F8" stroke="#9FC0D2" stroke-width="2"/><path d="M20 356h160m180 0h160M60 408h90m240 0h100" stroke="#306AB4" stroke-width="2.5" stroke-linecap="round"/></svg>`;

export const ART_PHONE = `<svg viewBox="0 0 400 530" fill="none" aria-hidden="true"><rect x="96" y="20" width="208" height="490" rx="30" fill="#fff" stroke="#306AB4" stroke-width="9"/><path d="M170 50h60" stroke="#9FC0D2" stroke-width="9" stroke-linecap="round"/><path d="M130 110h70" stroke="#F1A34B" stroke-width="12"/><path d="M130 165h140M130 200h105" stroke="#9FC0D2" stroke-width="8"/><path d="M130 330V290m35 40v-65m35 65v-45m35 45v-85m35 85v-60" stroke="#306AB4" stroke-width="12" stroke-linecap="round"/><path d="M130 400h140" stroke="#9FC0D2" stroke-width="8"/><circle cx="200" cy="470" r="14" stroke="#306AB4" stroke-width="7"/></svg>`;

// ---------- services (each becomes its own page) ----------
export const SERVICES = [
  {
    slug: "first-time-home-buyer", icon: "buy", name: "First-time home buyers", short: "Buying your first home",
    card: "Budget, down payment and pre-approval, before you start house hunting.",
    title: "First-Time Home Buyer Mortgages in Calgary",
    description: "Buying your first home in Calgary? See how much down payment you need, which programs can help, what closing costs to expect, and where to start.",
    h1: "First-time home buyer mortgages in Calgary",
    tagline: "Your first home. A clear place to start.",
    intro: [
      "You can buy your first home in Calgary with as little as 5% down on a home priced at $500,000 or less. You'll also need steady income, reasonable credit and some money set aside for closing costs.",
      "You don't need to have it all figured out before you talk to us. Many first conversations are about what to work on next, and that's a good place to begin.",
    ],
    extraButton: ["Get the buyer guide", "/first-time-home-buyer-guide"],
    // Approved copy (Sherri, Dec 29, 2026); replaces the list, approach and FAQ sections, like the self-employed page.
    bodyMd: `## How much down payment do I need for a house in Calgary?

The minimum is 5% of the first $500,000, plus 10% of any amount above that, for homes under $1.5 million. Homes at $1.5 million or more need at least 20% down.

| Home price | Minimum down payment |
| --- | --- |
| $400,000 | $20,000 |
| $500,000 | $25,000 |
| $600,000 | $35,000 |
| $700,000 | $45,000 |

These are the [federal minimums](https://www.canada.ca/en/financial-consumer-agency/services/mortgages/down-payment.html). A lender may ask for more if you're self-employed or still building your credit.

## What happens if I put down less than 20%?

You'll usually need mortgage default insurance. It protects the lender, and it's what makes a smaller down payment possible.

The cost is normally added to your mortgage. For example, with 5% down on a $500,000 home, [CMHC's 4% premium](https://cmhc-schl.gc.ca/en/finance-and-investing/mortgage-loan-insurance/mortgage-loan-insurance-homeownership-programs/cmhc-purchase) on a $475,000 mortgage is $19,000. Your mortgage would then be $494,000.

First-time buyers can also choose [a payment period of up to 30 years](https://www.cmhc-schl.gc.ca/homestart) on an insured mortgage. That lowers each payment, but you'll pay more interest over time and a slightly higher insurance premium.

## Which programs can help first-time buyers in Alberta?

Most of the help is federal, and you may be able to use more than one program for the same home. Each has its own rules, so check that you qualify before you count on the money.

- **[First Home Savings Account (FHSA)](https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/first-home-savings-account.html):** save up to $8,000 a year, to a lifetime limit of $40,000. Contributions are generally tax deductible, and money used to buy a qualifying home comes out tax-free.
- **[Home Buyers' Plan](https://www.canada.ca/home-buyers-plan):** take up to $60,000 out of your RRSP for your home, then pay it back over time. You can use it along with an FHSA.
- **[First-time buyers' GST rebate](https://www.canada.ca/en/revenue-agency/news/newsroom/tax-tips/tax-tips-2026/first-time-buyers-can-save-more-on-new-homes-the-first-time-home-buyers-gst-hst-rebate-is-available-now.html):** up to $50,000 back on a newly built home. It covers all the GST on homes up to $1 million and part of it up to $1.5 million.
- **[Home buyers' amount](https://www.canada.ca/en/services/benefits/housing.html?lang=en):** claim up to $10,000 on your tax return for a tax credit in the year you buy.

## What closing costs should I plan for in Calgary?

Plan for legal fees, a home inspection, Land Titles fees, title insurance, home insurance, and your share of property tax. Alberta has no land transfer tax, which saves buyers here a lot compared with many other provinces.

Land Titles charges $50 plus $5 for every $5,000 of value, once for the home and once for the mortgage. In the $500,000 example above, that's about $1,100 in total.

See our full guide to [closing costs in Calgary](/blog/closing-costs-calgary-alberta).

## What credit score do I need?

For a mortgage insured by CMHC, [at least one buyer needs a score of 600 or higher](https://www.cmhc-schl.gc.ca/en/homestart). Lenders can set a higher bar, and a stronger score usually gives you more choice.

If your score isn't there yet, tell us early. We'll show you what is holding it back and what to work on first.

## What do we look at first?

Sherri works on the underwriting side, so she reads your file the way a lender will. We start with:

- How steady your income is, and how long you've been earning it
- Your monthly debt payments, especially car loans and credit cards
- Your credit history, including anything that needs explaining
- Where your down payment is coming from

## What should I bring to the first conversation?

Rough numbers are enough to start: your income, savings, debts and when you'd like to buy. When you're ready for a pre-approval, we'll usually ask for:

- A recent pay stub and a letter from your employer
- Your last two years of T4s and Notices of Assessment
- Bank or investment statements for the last 90 days, to show your down payment
- Photo ID

## Does a pre-approval guarantee my mortgage?

No. A pre-approval gives you a price range to shop in, but the lender still has to approve the final file and the home itself.

A pre-approval usually takes 24 hours once we have all your documents. Until you have your keys, avoid new loans, missed payments and job changes, and call us first if something has to change.

## Can I talk to someone before I find a home?

Yes, and it's the best time to do it. You'll know your price range before you fall in love with a house.
`,
    byline: "Written by Sherri Bureyko, Mortgage Professional. Last reviewed December 29, 2026.",
    contactText: "Tell us where you are today and when you'd like to buy. We'll tell you what to do first.",
  },
  {
    slug: "mortgage-renewal", icon: "renew", name: "Mortgage renewals", short: "Renewing",
    card: "Before you sign your lender's offer, let's see how it compares.",
    title: "Mortgage Renewals in Calgary",
    description: "Review your options before signing your next mortgage term. Talk to Sherri and Robin Bureyko.",
    h1: "A renewal deserves<br><em>a fresh look.</em>",
    lead: "Your life may have changed since you first arranged your mortgage. Let's review the renewal in the context of where you are now and what comes next.",
    extraButton: ["Try the renewal calculator", "/resources#renewal-calculator"],
    listTitle: "What's worth reviewing",
    list: [
      "Your renewal date and the offer from your current lender.",
      "Changes to your income, debts, property, or household plans.",
      "Rate options alongside payment flexibility and mortgage features.",
      "The cost and qualification requirements of switching or restructuring.",
    ],
    approach: "We compare the practical options and explain the trade-offs. Sometimes staying with your current lender makes sense; sometimes another structure deserves a closer look.",
    faq: [
      ["Should I send you my renewal offer?", "Yes. The offer and renewal date give us a useful starting point. We'll also ask what has changed and what you want your next mortgage term to do."],
      ["Do I have to switch lenders?", "No. We can review staying with your current lender alongside other options, taking the costs and requirements into account."],
      ["What if my renewal is still a while away?", "Use the Renewal Checkup to put the date on our radar. If you need advice sooner, call or text us directly."],
    ],
  },
  {
    slug: "refinance-home-equity", icon: "refi", name: "Refinance & home equity", short: "Refinancing",
    card: "Put your home's equity toward a goal, with the costs laid out first.",
    title: "Refinancing & Home Equity in Calgary",
    description: "Explore how your mortgage and home equity could fit your next goal. Talk to Sherri and Robin Bureyko.",
    h1: "Make a plan for<br><em>the equity in your home.</em>",
    lead: "A refinance starts with a purpose. We help you explore the options, costs, and longer-term effects before you decide how to use your equity.",
    listTitle: "What we look at together",
    list: [
      "Your current mortgage balance, terms, and any cost to break it early.",
      "Your property value and what the funds are for.",
      "Your income, debts, credit, and a payment you're comfortable with.",
      "The differences between a refinance, a home equity line of credit, and other options.",
    ],
    approach: "We connect the financing structure to your goal, whether that means improving cash flow, funding a renovation, or planning another purchase. We discuss costs and repayment alongside the amount available.",
    faq: [
      ["Is refinancing the same as renewing?", "Renewing arranges a new mortgage term. Refinancing changes the mortgage arrangement and may involve additional borrowing, qualification, and costs."],
      ["Should I choose a refinance or a HELOC?", "That depends on how you'll use the funds, your repayment plan, qualification, and lender options. We can help compare the structures."],
      ["Could there be a penalty?", "Breaking an existing mortgage before the end of its term may involve a prepayment charge. We review this and other costs as part of the comparison."],
    ],
  },
  {
    slug: "self-employed-mortgages", icon: "self", name: "Self-employed mortgages", short: "Self-employed",
    card: "Business income rarely fits on one pay stub. We know how lenders read it.",
    title: "Self-Employed Mortgages in Calgary",
    description: "Self-employed in Calgary? See how lenders look at business income, which documents to gather, and what can help if your tax return looks low.",
    h1: "Self-employed mortgages in Calgary",
    tagline: "Your income has a story. We look closely.",
    intro: [
      "Yes, you can get a mortgage when you're self-employed. Lenders usually want to see about two years in business, your tax documents, and a clear picture of what the business earns.",
      "The hard part is often your tax return. Good write-offs lower your taxes, and they also lower the income a lender sees first. We help you show the full picture before your file goes to a lender.",
    ],
    // Approved copy (Sherri, Dec 29, 2026). When a service has bodyMd, it replaces the list, approach and FAQ sections,
    // and the FAQPage data comes from its question headings.
    bodyMd: `## How do lenders work out self-employed income?

Most lenders start with the income on your tax documents, often from the last two years. How it's reviewed from there depends on how your business is set up.

**Sole proprietors and partnerships.** Some lenders can adjust your income to reflect certain write-offs. For mortgages it insures, [CMHC allows](https://www.cmhc-schl.gc.ca/en/professionals/project-funding-and-mortgage-financing/mortgage-loan-insurance/mortgage-loan-insurance-homeownership-programs/cmhc-self-employed) income to be increased by 15%, or eligible deductions to be added back.

**Incorporated owners.** Lenders look at what you pay yourself in salary or dividends. They may also ask for the company's financial statements.

## What does that look like with real numbers?

Here is a made-up example. A Calgary contractor who is a sole proprietor reports $70,000 after expenses.

| How income is reviewed | Income considered |
| --- | --- |
| Tax return only | $70,000 |
| Increased by 15% | $80,500 |
| Adding back $6,000 in capital cost allowance and $5,000 in home office costs | $81,000 |

It's the same business and the same tax return. This is an illustration only. Each lender decides which method it uses and which deductions count.

## What documents do I need?

Start with the documents that show what you earn and how long you've been in business. You don't need everything ready before you call us.

- Your last two years of Notices of Assessment and full T1 General tax returns
- Your statement of business income (form T2125), if you're a sole proprietor or partner
- Company financial statements and articles of incorporation, if you're incorporated
- Your business licence or GST returns, to show how long you've been operating
- Recent business bank statements
- Proof of your down payment and a list of your debts
- Proof that your income taxes are paid

## Can I get a mortgage with less than two years in business?

Sometimes, yes. You'll have fewer options, and the rest of your file needs to be stronger.

CMHC lists things that can help, including savings set aside, predictable earnings, related training, a good credit history, or buying a business that was already established. If you did the same work as an employee before going out on your own, tell us, because that history can matter.

## What if my tax return doesn't show what I really earn?

There may still be options. Some programs look at whether your stated income is reasonable for your type of business, instead of relying only on your tax return.

One example is [Canada Guaranty's Low Doc Advantage](https://www.canadaguaranty.ca/low-doc-advantage/). It asks for at least two years of self-employment, a minimum 10% down payment, strong credit and no income tax owing. The income you state still has to be true and make sense for your business.

## Do I need a bigger down payment if I'm self-employed?

Not always. If your tax documents support the income you need, the usual minimum down payment rules can apply. If you use a program with less income paperwork, expect to need more, often 10% or higher.

## What we check first

Sherri works on the underwriting side, so she reads your file the way a lender will. Before anything is sent, we look at:

- Whether your income went up, down or stayed level over the last two years, and why
- Whether you owe any income tax
- Which write-offs a lender might add back
- Whether your business and personal money are easy to tell apart

Robin spent close to 15 years at the Canada Revenue Agency, so tax paperwork is familiar ground for him.

## How long does it take?

Self-employed files can take longer because there is more to review. Once we have your documents, our first review usually takes 2 to 3 business days. The lender's answer usually takes another 5 to 7 business days after that.

If you plan to buy in the next year, talk to us before you file your next tax return. We can explain how the income you report may affect your mortgage, and your accountant can advise you on the tax side.

## What does it cost to work with you?

On most standard mortgages, the lender pays us, so there's no fee to you. Some alternative or private mortgages do have fees. If yours does, we'll tell you the amount in writing before you decide.
`,
    byline: "Written by Sherri Bureyko, Mortgage Professional. Last reviewed December 29, 2026.",
    contactText: "Tell us how your business is set up and what you're hoping to do. We'll tell you what we'd gather first.",
    listTitle: "Details that help shape the plan",
    list: [
      "Your business structure and how long it has been operating.",
      "Tax returns, notices of assessment, and other income documents.",
      "Your down payment or equity and existing financial commitments.",
      "Your credit profile and the property you want to finance.",
    ],
    approach: "We ask questions early, explain the documents, and work through the income story before choosing a lending approach. Requirements vary by lender and by the details of the file.",
    faq: [
      ["Can I speak to you before gathering all my documents?", "Yes. A first conversation helps us explain which documents are likely to be useful for your particular business."],
      ["Does being incorporated change the review?", "Your business structure and the way you pay yourself can affect the documents and income analysis. We review those details with you."],
      ["Are the requirements the same at every lender?", "No. We explore options based on the full file rather than assuming one approach works for every business owner."],
    ],
  },
  {
    slug: "rental-investor-mortgages", icon: "rental", name: "Rental & investment properties", short: "Rental & investment",
    card: "Financing that accounts for rental income and the properties you already own.",
    title: "Rental & Investment Property Mortgages in Calgary",
    description: "Financing conversations that consider the property and the bigger picture. Talk to Sherri and Robin Bureyko.",
    h1: "Property financing<br><em>with a wider view.</em>",
    lead: "An investment property is part of a larger financial picture. We help you think through the financing, rental income, and existing commitments together.",
    listTitle: "The full picture matters",
    list: [
      "How you'll use the property and its rental income.",
      "Your down payment, equity, and other property holdings.",
      "Existing mortgage payments, debts, and cash flow.",
      "Your plans for holding, renovating, or adding properties.",
    ],
    approach: "We discuss the financing in the context of your other commitments and longer-term goals. Lenders assess rental income and portfolios differently, so the details matter.",
    faq: [
      ["Do you review my existing properties too?", "Yes. The mortgages, rental income, and obligations on other properties may be part of the overall financing review."],
      ["Can rental income help me qualify?", "A lender may consider rental income, but how it's treated varies. We review your documents and the lender's approach."],
      ["Can we plan before I choose a property?", "Yes. A conversation about your goals and financial picture can help you prepare for the next property."],
    ],
  },
  {
    slug: "second-mortgages", icon: "second", name: "Second mortgages", short: "Second mortgages",
    card: "Short-term borrowing with a clear repayment plan, and the alternatives compared.",
    title: "Second Mortgages in Calgary",
    description: "Understand the costs, alternatives, and repayment plan before deciding. Talk to Sherri and Robin Bureyko.",
    h1: "A second mortgage<br><em>needs a clear plan.</em>",
    lead: "Secondary financing can be an option in some situations. We review the purpose, costs, and repayment plan alongside other possible routes.",
    listTitle: "Questions to answer before going ahead",
    list: [
      "Why the funds are needed and for how long.",
      "The property value, available equity, and existing financing.",
      "Interest, fees, payments, and the overall cost of borrowing.",
      "A realistic repayment or exit plan, and possible alternatives.",
    ],
    approach: "We explain the structure and explore alternatives, including refinancing or adjusting timing where it makes sense. The repayment plan deserves as much attention as access to the funds.",
    faq: [
      ["Is a second mortgage the first option to consider?", "Not always. We review alternatives and the purpose of the financing before recommending a direction."],
      ["What is an exit plan?", "It's a realistic plan for repaying or replacing the loan, including the timing and the steps needed to make that possible."],
      ["What costs should I ask about?", "Ask about the interest rate, lender and broker fees, legal costs, payments, and any charges related to repayment or renewal."],
    ],
  },
  {
    slug: "divorce-separation", icon: "divorce", name: "Separation & divorce", short: "Separation & divorce",
    card: "Keeping the home, buying out a partner, or starting fresh. Calm, practical help.",
    title: "Mortgages During Separation & Divorce in Calgary",
    description: "Steady mortgage guidance when home and life plans are changing. Talk to Sherri and Robin Bureyko.",
    h1: "Steady support through<br><em>a change in plans.</em>",
    lead: "When a relationship changes, decisions about the home can feel especially heavy. We explain the financing side and work around your next steps.",
    listTitle: "We start with the practical questions",
    list: [
      "Your goals for the property and the timing involved.",
      "Income, credit, debts, and your ability to qualify on your own.",
      "The current mortgage, property value, and relevant agreement documents.",
      "The legal and professional advice needed alongside the financing.",
    ],
    approach: "We keep the financing conversation clear and respectful. We work with the information you and your legal advisers provide, and help you understand what a mortgage option would require.",
    faq: [
      ["Can you help me explore keeping the home?", "We can review the financing requirements and possible options based on your income, credit, equity, and circumstances."],
      ["Will you tell me how assets should be divided?", "No. Property division and agreement terms require legal advice. Our role is to help with the mortgage and financing questions."],
      ["What should I bring?", "Start with your goals and timing. We'll explain the mortgage, income, property, and agreement documents relevant to your situation."],
    ],
  },
  {
    slug: "renovation-financing", icon: "reno", name: "Renovation financing", short: "Renovation financing",
    card: "Plan the money before the work starts, so funds arrive when they're needed.",
    title: "Renovation Financing in Calgary",
    description: "Connect your renovation plans with a practical funding conversation. Talk to Sherri and Robin Bureyko.",
    h1: "Start the financing plan<br><em>before the renovation.</em>",
    lead: "The right time to talk about renovation financing is while you're planning. We help connect the project, budget, and property to possible funding options.",
    listTitle: "Bring the project into focus",
    list: [
      "The scope, budget, and timing of the work.",
      "Your property value, mortgage, and available equity.",
      "Contractor estimates and any lender documentation requirements.",
      "Whether funds are needed upfront or in stages.",
    ],
    approach: "We review the project before choosing a financing route and discuss the timing of funds and lender conditions. Starting early helps identify what needs to be arranged before work begins.",
    faq: [
      ["Should I talk to you before work starts?", "Yes. Some financing approaches have requirements about the property, estimates, inspections, or release of funds. Discuss the plan first."],
      ["Could a HELOC be an option?", "It may be, depending on your equity, qualification, repayment plan, and lender requirements. We can compare it with other structures."],
      ["Do you need contractor estimates?", "They may be important for certain programs. We'll explain what the lender needs once the financing route is clearer."],
    ],
  },
];

// What a blog cover shows, for people using screen readers and for image search
const coverAlt = (p) => `Article cover: “${p.title.replace(/"/g, "&quot;")}”, a ${hubLabel(p.hub).toLowerCase()} article from Bureyko Mortgage Partners`;

// ---------- shared sections ----------
const buwrCallout = (u) => `<section class="band-tight">
  <div class="wrap">
    <a class="buwr-callout" href="${u("/break-up-with-renting/")}">
      <span class="eyebrow">Free 6-month program · January to June 2027</span>
      <strong>Break Up With Renting</strong>
      <span>For Calgarians in their 20s and 30s who want to own a home. Learn the four things every lender looks at, join live Q&amp;As, and graduate in June with your real numbers. Free, always.</span>
      <span class="more">See the program <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6"/></svg></span>
    </a>
  </div>
</section>`;

const appSection = () => `<section class="band band-mist">
  <div class="wrap">
    <article class="card res res-4" style="max-width:860px">
      ${ART_PHONE}
      <span class="eyebrow">Our mortgage app</span>
      <h2>Current rates and calculators, in your pocket.</h2>
      <p class="lead">Download the app and create an account to start exploring your mortgage options today.</p>
      <a class="btn btn-orange" href="${SITE.appUrl}" target="_blank" rel="noopener">Download the app ↗</a>
    </article>
  </div>
</section>`;

const servicesGrid = (u) => `<div class="services">
${SERVICES.map(
  (s) => `  <a class="service" href="${u("/" + s.slug)}">
    ${icon(s.icon)}
    <h3>${s.name}</h3>
    <p>${s.card}</p>
    <span class="more">Learn more ${arrow}</span>
  </a>`
).join("\n")}
</div>`;

const resourceCards = (u) => `<div class="cards-2">
  <article class="card res">
    ${ART_GUIDE}
    <h3>First-Time Homebuyer Guide</h3>
    <p>A useful starting point before your first mortgage conversation.</p>
    <a class="btn btn-orange" href="${u("/first-time-home-buyer-guide")}">Get the guide</a>
  </article>
  <article class="card res">
    ${ART_CAL}
    <h3>Mortgage Renewal Checkup</h3>
    <p>Tell us when your mortgage renews, and we'll connect when it makes sense to review your options.</p>
    <a class="btn btn-orange" href="${u("/mortgage-renewal-checkup")}">Get my renewal checkup</a>
  </article>
</div>`;

// Renewal payment calculator (Resources page). People type their own rates; we never show rates.
// The "Get my renewal options" button opens the Renewal Checkup and tags the lead with where it came from
// (renewal_calculator, plus utm_source from an ad or reel link, e.g. renewal_calculator_facebook).
const renewalCalculator = (u) => `<section class="band calc-band" id="renewal-calculator">
  <div class="wrap">
    <div class="calc">
      <div class="calc-intro stack">
        <span class="eyebrow">Renewal payment calculator</span>
        <h2>What will your payment be at renewal?</h2>
        <p class="lead">Enter your balance, your current rate and the rate your lender offered. See how your monthly payment changes before you sign anything.</p>
        <p class="fine">Don't have an offer yet? Enter the rate you expect, or any rate you'd like to test.</p>
      </div>
      <form class="calc-form" novalidate onsubmit="return false">
        <label class="field"><span>Mortgage balance at renewal</span>
          <span class="input-wrap"><span class="affix">$</span><input id="rc-balance" inputmode="numeric" autocomplete="off" placeholder="e.g. 400,000"></span></label>
        <label class="field"><span>Years left to pay it off (amortization)</span>
          <span class="input-wrap"><input id="rc-years" inputmode="numeric" value="20"><span class="affix">years</span></span></label>
        <label class="field"><span>Your current rate</span>
          <span class="input-wrap"><input id="rc-current" inputmode="decimal" placeholder="Your rate"><span class="affix">%</span></span></label>
        <label class="field"><span>Rate you've been offered at renewal</span>
          <span class="input-wrap"><input id="rc-offer" inputmode="decimal" placeholder="Offered rate"><span class="affix">%</span></span></label>
        <label class="field field-wide"><span>When does your mortgage renew?</span>
          <select id="rc-when">
            <option value="">Choose one</option>
            <option value="0-4">In the next 4 months</option>
            <option value="4-12">In 4 to 12 months</option>
            <option value="12+">More than a year away</option>
            <option value="unsure">I'm not sure</option>
          </select></label>
      </form>
      <div class="calc-result" id="rc-result" aria-live="polite">
        <p class="calc-empty" id="rc-empty">Fill in the four numbers to see your estimate.</p>
        <div class="calc-out" id="rc-out" hidden>
          <div class="calc-pay">
            <div><span>Payment at your current rate</span><strong id="rc-p1"></strong></div>
            <div><span>Payment at the offered rate</span><strong id="rc-p2"></strong></div>
          </div>
          <p class="calc-diff" id="rc-diff"></p>
          <p class="calc-when" id="rc-whenmsg" hidden></p>
          <a class="btn btn-orange" id="rc-cta" href="${u("/mortgage-renewal-checkup")}">Get my renewal options ${arrow}</a>
          <p class="fine">Estimate only, using monthly payments and semi-annual compounding. Your actual payment depends on your lender, mortgage terms and qualification.</p>
        </div>
      </div>
    </div>
  </div>
<script>
(function () {
  var $ = function (id) { return document.getElementById(id); };
  var num = function (id) { var v = parseFloat(String($(id).value).replace(/[^0-9.]/g, "")); return isFinite(v) ? v : NaN; };
  var money = function (n) { return "$" + Math.round(n).toLocaleString("en-CA"); };
  // Canadian fixed-rate mortgages compound semi-annually.
  var payment = function (bal, rate, years) {
    var n = years * 12;
    if (rate === 0) return bal / n;
    var i = Math.pow(1 + rate / 200, 1 / 6) - 1;
    return bal * i / (1 - Math.pow(1 + i, -n));
  };
  var source = "renewal_calculator";
  try {
    var utm = new URLSearchParams(location.search).get("utm_source");
    if (utm) source += "_" + utm.toLowerCase().replace(/[^a-z0-9]/g, "").slice(0, 20);
  } catch (e) {}
  var cta = $("rc-cta");
  cta.href = cta.getAttribute("href").split("?")[0] + "?source=" + source;
  var whenMsg = {
    "0-4": "You're inside the window where many lenders will hold a rate for you. Now is a good time to compare.",
    "4-12": "You have time to plan. Many lenders let you lock in a rate about four months before renewal.",
    "12+": "Put your date on our radar and we'll reach out when it's time to compare.",
    "unsure": "Your renewal date is on your lender's annual statement or online banking. We can help you find it."
  };
  function update() {
    var bal = num("rc-balance"), yrs = num("rc-years"), r1 = num("rc-current"), r2 = num("rc-offer");
    var ok = bal > 0 && yrs > 0 && yrs <= 40 && r1 >= 0 && r1 < 25 && r2 >= 0 && r2 < 25;
    $("rc-empty").hidden = ok;
    $("rc-out").hidden = !ok;
    if (!ok) return;
    var p1 = payment(bal, r1, yrs), p2 = payment(bal, r2, yrs), d = p2 - p1;
    $("rc-p1").textContent = money(p1) + "/mo";
    $("rc-p2").textContent = money(p2) + "/mo";
    var diff = $("rc-diff");
    if (Math.abs(d) < 1) {
      diff.className = "calc-diff";
      diff.textContent = "Your payment stays about the same.";
    } else if (d > 0) {
      diff.className = "calc-diff up";
      diff.innerHTML = "That's <strong>" + money(d) + " more per month</strong>, about " + money(d * 12) + " a year. Before you sign, it's worth seeing what other lenders would offer.";
    } else {
      diff.className = "calc-diff down";
      diff.innerHTML = "That's <strong>" + money(-d) + " less per month</strong>. Good news, but it's still worth checking the offer is the best one available to you.";
    }
    var w = $("rc-when").value, m = $("rc-whenmsg");
    m.hidden = !whenMsg[w];
    m.textContent = whenMsg[w] || "";
  }
  ["rc-balance", "rc-years", "rc-current", "rc-offer", "rc-when"].forEach(function (id) {
    $(id).addEventListener("input", update);
    $(id).addEventListener("change", update);
  });
  $("rc-balance").addEventListener("blur", function () {
    var v = num("rc-balance");
    if (v > 0) this.value = Math.round(v).toLocaleString("en-CA");
  });
})();
</script>
</section>`;

const reviewsStrip = () => `<div class="wrap"><div class="reviews">
  <p>Google reviews</p>
  <a class="btn btn-line" href="${SITE.reviewsUrl}" ${ext}>Read our Google reviews ↗</a>
</div></div>`;

const contactCard = (p, role = "Mortgage Professional") => `<article class="card">
  <h3>${p.name}</h3>
  <span class="role">${role}</span>
  <a class="num" href="tel:${p.tel}">${p.phone}</a>
  <a class="card-email" href="mailto:${p.email}">${p.email}</a>
  <div class="actions"><a class="btn btn-orange" href="tel:${p.tel}">Call ${p.name.split(" ")[0]}</a><a class="btn btn-line" href="sms:${p.tel}">Text ${p.name.split(" ")[0]}</a></div>
</article>`;

const contactBand = ({ id = "contact", eyebrow = "Let's start here", title = "Tell us what you have in mind.", text = "Reach out to either of us directly. You don't need to have it all figured out." } = {}) => `<section class="contact" id="${id}">
  <div class="wrap">
    <span class="eyebrow">${eyebrow}</span>
    <div class="contact-head">
      <h2>${title}</h2>
      <p>${text}</p>
    </div>
    <div class="contact-grid">
      ${contactCard(SITE.sherri)}
      ${contactCard(SITE.robin)}
    </div>
    <p class="contact-more"><span>Prefer email? <a href="mailto:${SITE.sherri.email}">${SITE.sherri.email}</a> or <a href="mailto:${SITE.robin.email}">${SITE.robin.email}</a></span><span>Ready to apply? <a href="${SITE.applyUrl}" ${ext}>Start your secure application ↗</a></span></p>
  </div>
</section>`;

// FAQPage data from a service page's Markdown body: each question heading ("...?") and the visible answer under it,
// word for word, as simple HTML (paragraphs, lists, links), which Google accepts in answers. Tables are left out.
const faqFromMd = (md) =>
  renderPost(md, (x) => SITE.url + x).split(/<h2[^>]*>/).slice(1).map((sec) => {
    const [q, rest] = sec.split("</h2>");
    if (!q.trim().endsWith("?")) return null;
    const a = rest.replace(/&#39;/g, "'").replace(/<div class="table-wrap">[\s\S]*?<\/div>/g, "").replace(/ target="_blank" rel="noopener"/g, "").replace(/\n+/g, "").trim();
    return [q.replace(/&#39;/g, "'").trim(), a];
  }).filter(Boolean);

const crumbs = (u, items) =>
  `<nav class="crumbs" aria-label="Breadcrumb"><a href="${u("/")}">Home</a>${items
    .map(([label, href]) => `<span aria-hidden="true">/</span>${href ? `<a href="${u(href)}">${label}</a>` : `<span aria-current="page">${label}</span>`}`)
    .join("")}</nav>`;

const pageHero = (u, { trail, eyebrow, h1, tagline, lead, intro, actions = "", art = "" }) => `<section class="page-hero">
  <div class="wrap">
    <div class="stack">
      ${crumbs(u, trail)}
      ${eyebrow ? `<span class="eyebrow">${eyebrow}</span>` : ""}
      <h1>${h1}</h1>
      ${tagline ? `<p class="hero-tagline">${tagline}</p>\n      ` : ""}${lead ? `<p class="lead">${lead}</p>` : ""}${intro ? `<div class="hero-intro">${intro.map((t) => `<p class="lead">${t}</p>`).join("")}</div>` : ""}
      ${actions}
    </div>
    ${art ? `<div class="art">${art}</div>` : ""}
  </div>
</section>`;

const portraits = (a) => `<div class="people" aria-label="Meet your mortgage partners">
  <div class="people-grid">
    <figure class="person">
      <div class="portrait"><img src="${a("photos/sherri.jpg")}" alt="Sherri Bureyko" width="260" height="300"></div>
      <figcaption><span class="person-name">Sherri Bureyko</span><span class="person-role">Underwriting &amp; operations experience</span></figcaption>
    </figure>
    <figure class="person">
      <div class="portrait"><img src="${a("photos/robin.jpg")}" alt="Robin Bureyko" width="260" height="300"></div>
      <figcaption><span class="person-name">Robin Bureyko</span><span class="person-role">Credit &amp; risk experience</span></figcaption>
    </figure>
  </div>
  <p class="people-caption">Two perspectives. One steady path.</p>
</div>`;

const postCards = (u, a, posts, fmtDate) =>
  posts.length
    ? `<div class="post-grid">${posts
        .map(
          (p) => `<a class="post-card" href="${u(p.route)}">
  <img class="post-card-img" src="${a("blog/" + p.slug + ".png")}" alt="${coverAlt(p)}" width="1200" height="630" loading="lazy">
  <div class="post-card-body">
    <div class="meta"><span class="tag">${hubLabel(p.hub)}</span>${p.draft ? '<span class="tag tag-draft">Draft</span>' : ""}<span>${fmtDate(p.date)}</span></div>
    <h3>${p.title}</h3>
    <p>${p.description}</p>
    <span class="more">Read the article ${arrow}</span>
  </div>
</a>`
        )
        .join("\n")}</div>`
    : `<div class="empty"><p>New articles are on the way. In the meantime, <a class="text-link" href="${u("/contact")}">ask us your question directly</a>.</p></div>`;

// Blog posts shown under "Helpful reading" on each Mortgages page (slugs from src/posts). Missing slugs are skipped.
const READING = {
  "mortgage-services": ["mortgage-broker-vs-bank-calgary", "mortgage-rates-calgary", "credit-score-mortgage-alberta"],
  "first-time-home-buyer": ["first-time-home-buyer-calgary-guide", "down-payment-mortgage-insurance-calgary", "closing-costs-calgary-alberta"],
  "mortgage-renewal": ["mortgage-renewal-calgary", "fixed-vs-variable-mortgage-calgary", "mortgage-rates-calgary"],
  "refinance-home-equity": ["refinance-home-equity-calgary", "fixed-vs-variable-mortgage-calgary", "mortgage-stress-test-explained"],
  "self-employed-mortgages": ["self-employed-mortgage-calgary", "credit-score-mortgage-alberta", "mortgage-broker-vs-bank-calgary"],
  "rental-investor-mortgages": ["mortgage-stress-test-explained", "refinance-home-equity-calgary", "mortgage-rates-calgary"],
  "second-mortgages": ["refinance-home-equity-calgary", "credit-score-mortgage-alberta"],
  "divorce-separation": ["refinance-home-equity-calgary", "mortgage-stress-test-explained", "credit-score-mortgage-alberta"],
  "renovation-financing": ["refinance-home-equity-calgary", "fixed-vs-variable-mortgage-calgary"],
};
const readingSection = (key, posts, u, a, fmtDate, mist = false) => {
  const picks = (READING[key] || []).map((s) => posts.find((p) => p.slug === s)).filter(Boolean);
  if (!picks.length) return "";
  return `<section class="band-tight${mist ? " band-mist" : ""}">
  <div class="wrap">
    <div class="reading-head"><h2>Helpful reading</h2><a class="text-link" href="${u("/blog/")}">All articles</a></div>
    <div class="mini-posts">${picks
      .map(
        (p) => `<a class="mini-post" href="${u(p.route)}">
      <img src="${a("blog/" + p.slug + ".png")}" alt="${coverAlt(p)}" width="1200" height="630" loading="lazy">
      <span class="mini-post-text"><strong>${p.title}</strong><span>${p.description}</span></span>
    </a>`
      )
      .join("")}</div>
  </div>
</section>`;
};

const jsonLd = (obj) => `<script type="application/ld+json">${JSON.stringify(obj)}</script>`;

// ---------- pages ----------
export function pages({ posts }) {
  const fmtDate = (iso) =>
    new Date(iso + "T12:00:00").toLocaleDateString("en-CA", { year: "numeric", month: "long", day: "numeric" });
  const list = [];

  // Home
  list.push({
    route: "/",
    title: "Calgary Mortgage Professionals | Bureyko Mortgage Partners",
    description: "Buying, renewing or refinancing in Calgary? Talk to Sherri and Robin Bureyko about a mortgage plan that fits where you are and where you want to go.",
    jsonld: jsonLd({
      "@context": "https://schema.org",
      "@type": "FinancialService",
      name: SITE.name,
      url: SITE.url,
      email: SITE.email,
      telephone: SITE.robin.tel,
      areaServed: ["Calgary", "Alberta"],
      parentOrganization: { "@type": "Organization", name: "Mortgage Architects" },
      employee: [
        { "@type": "Person", name: SITE.sherri.name, jobTitle: "Mortgage Professional", telephone: SITE.sherri.tel },
        { "@type": "Person", name: SITE.robin.name, jobTitle: "Mortgage Professional", telephone: SITE.robin.tel },
      ],
    }),
    body: ({ u, a }) => `
<section class="hero">
  <div class="wrap">
    <div class="hero-copy">
      <span class="eyebrow">Your steady path to home</span>
      <h1>Your mortgage.<br><em>Let's make it clear.</em></h1>
      <p class="lead">Buying a home, renewing, or refinancing? Talk to Sherri and Robin about a mortgage plan that fits where you are and where you want to go.</p>
      <div class="actions">
        <a class="btn btn-orange" href="${u("/contact")}">Start a conversation ${arrow}</a>
        <a class="btn btn-line" href="${u("/mortgage-services")}">Explore your options</a>
      </div>
      <p class="hero-note">Call, text, or email. A clear conversation is a good place to start.</p>
    </div>
    ${portraits(a)}
  </div>
</section>

<section class="band band-mist">
  <div class="wrap">
    <div class="sec-head">
      <span class="eyebrow">How we can help</span>
      <h2>Start with what you're planning.</h2>
      <p>Pick the situation closest to yours. Each page explains what lenders look at and what to have ready.</p>
    </div>
    ${servicesGrid(u)}
  </div>
</section>

<section class="band buwr-home">
  <div class="wrap">
    <div class="buwr-home-copy">
      <span class="eyebrow">Free 6-month program · January to June 2027</span>
      <h2>Break Up With Renting</h2>
      <p class="lead">For Calgarians in their 20s and 30s who rent, live with their parents or are still in school. Learn the four things every lender looks at, join live Q&amp;As, and graduate in June with your real numbers. Free, always.</p>
      <ul class="buwr-home-four" aria-label="The four sessions">
        <li><span>1</span>Credit</li><li><span>2</span>Down payment</li><li><span>3</span>Income</li><li><span>4</span>Your number</li>
      </ul>
      <div class="actions">
        <a class="btn btn-orange" href="${u("/break-up-with-renting/")}">See the program ${arrow}</a>
        <a class="btn btn-white-line" href="${u("/break-up-with-renting/login")}">Member login</a>
      </div>
    </div>
  </div>
</section>

<section class="band">
  <div class="wrap approach">
    <div class="stack">
      <span class="eyebrow">A personal partnership</span>
      <h2>You bring the questions. We'll help with the next step.</h2>
      <p>We're Sherri and Robin Bureyko. We bring underwriting, operations, credit, and risk experience to a practical conversation about your mortgage.</p>
      <p class="local">Based in Calgary. Supporting clients across Alberta.</p>
      <a class="text-link" href="${u("/about")}">Meet Sherri &amp; Robin</a>
    </div>
    <ol class="steps">
      <li class="step"><div><h3>Tell us what you're working toward.</h3><p>Share your plans, your timing, and the questions on your mind.</p></div></li>
      <li class="step"><div><h3>Get a clearer picture.</h3><p>We'll talk through your situation and explain what matters for your next mortgage decision.</p></div></li>
      <li class="step"><div><h3>Make a plan for what comes next.</h3><p>Whether you're ready to move forward or still exploring, we'll help you understand your next step.</p></div></li>
    </ol>
  </div>
</section>

<section class="band band-mist">
  <div class="wrap">
    <div class="sec-head">
      <span class="eyebrow">Free resources</span>
      <h2>Not ready to talk yet? Start here.</h2>
      <p>Two quick forms you can fill out on your own time.</p>
    </div>
    ${resourceCards(u)}
    <p style="margin-top:28px;text-align:center">Want current rates and calculators? <a class="text-link" href="${SITE.appUrl}" target="_blank" rel="noopener">Download our mortgage app ↗</a></p>
  </div>
</section>
${posts.length ? `
<section class="band">
  <div class="wrap">
    <div class="sec-head">
      <span class="eyebrow">From the blog</span>
      <h2>Mortgage insights.</h2>
      <p>Plain-language articles on buying, renewing, refinancing, and credit in Alberta. <a class="text-link" href="${u("/blog/")}">See all articles</a></p>
    </div>
    ${postCards(u, a, posts.slice(0, 3), fmtDate)}
  </div>
</section>` : ""}
${reviewsStrip()}
${contactBand()}`,
  });

  // About
  list.push({
    route: "/about",
    title: "Meet Sherri & Robin Bureyko",
    description: "Meet your Calgary mortgage partners. Sherri and Robin combine mortgage, underwriting, and credit experience with direct, personal guidance.",
    body: ({ u, a }) => `
${pageHero(u, {
  trail: [["Our team"]],
  eyebrow: "Our team",
  h1: "Two perspectives.<br><em>One steady path.</em>",
  lead: "We're Sherri and Robin Bureyko: mortgage partners, neighbours, and people who believe the financing conversation should feel clear and personal.",
  actions: `<div class="actions"><a class="btn btn-orange" href="${u("/contact")}">Talk to Sherri &amp; Robin ${arrow}</a></div>`,
})}
<section class="band">
  <div class="wrap split">
    <div class="stack">
      <h2>Good guidance starts with understanding you.</h2>
    </div>
    <div class="stack">
      <p>We bring different strengths to the same goal: helping you understand your mortgage options and move through the process with a plan. Sherri's underwriting and operations experience complements Robin's background in credit and risk.</p>
      <p>We're based in Calgary and live in McKenzie Towne. That local connection matters to us, whether we're working with a first-time buyer, supporting a homeowner's next decision, or stopping by a realtor's open house.</p>
    </div>
  </div>
</section>
<section class="band band-mist">
  <div class="wrap" style="display:grid;gap:56px">
    <article class="bio">
      <div class="portrait"><img src="${a("photos/sherri.jpg")}" alt="Sherri Bureyko" width="260" height="300" loading="lazy"></div>
      <div class="stack">
        <span class="eyebrow">Mortgage Professional</span>
        <h2>Sherri Bureyko</h2>
        <p class="lead">Sherri brings 5 years of high-volume mortgage underwriting on a team funding $125M+ a year. She has a practical eye for mortgage details and a clear, direct approach to client communication, and she helps make the paperwork, conditions, and next steps easier to understand.</p>
        <div class="actions"><a class="btn btn-orange btn-sm" href="tel:${SITE.sherri.tel}">Call ${SITE.sherri.phone}</a><a class="btn btn-line btn-sm" href="sms:${SITE.sherri.tel}">Text Sherri</a></div>
      </div>
    </article>
    <article class="bio">
      <div class="portrait"><img src="${a("photos/robin.jpg")}" alt="Robin Bureyko" width="260" height="300" loading="lazy"></div>
      <div class="stack">
        <span class="eyebrow">Mortgage Professional</span>
        <h2>Robin Bureyko</h2>
        <p class="lead">Robin brings more than 20 years of experience in credit adjudication and risk management. He looks closely at the income and credit story behind a file, helping clients understand the path forward.</p>
        <div class="actions"><a class="btn btn-orange btn-sm" href="tel:${SITE.robin.tel}">Call ${SITE.robin.phone}</a><a class="btn btn-line btn-sm" href="sms:${SITE.robin.tel}">Text Robin</a></div>
      </div>
    </article>
  </div>
</section>
<section class="band">
  <div class="wrap split">
    <h2>Clear words. A careful review. Steady support.</h2>
    <div class="stack">
      <p>We ask questions, explain the documents, and look closely at the details behind an application. Credit expertise helps us understand the story; clear communication helps you understand the plan.</p>
      <p>${SITE.brokerageStatement}</p>
    </div>
  </div>
</section>
${reviewsStrip()}
${contactBand({ title: "Let's find your next step.", text: "A clear conversation is a good place to start." })}`,
  });

  // Mortgage services hub
  list.push({
    route: "/mortgage-services",
    title: "Mortgage Services in Calgary & Alberta",
    description: "Mortgages for first-time buyers, renewals, refinancing, self-employed clients, rental properties, renovations, and changing life plans.",
    body: ({ u, a }) => `
${pageHero(u, {
  trail: [["Mortgage services"]],
  eyebrow: "Mortgage services",
  h1: "Your mortgage should fit<br><em>what comes next.</em>",
  lead: "Start with your goal. We'll help you explore the financing options, requirements, and trade-offs that matter to your situation.",
  actions: `<div class="actions"><a class="btn btn-orange" href="${u("/contact")}">Talk through your plans ${arrow}</a><a class="btn btn-line" href="${SITE.applyUrl}" ${ext}>Apply online</a></div>`,
  art: ART_HOUSE,
})}
<section class="band">
  <div class="wrap">${servicesGrid(u)}</div>
</section>
${readingSection("mortgage-services", posts, u, a, fmtDate)}
<section class="band band-mist">
  <div class="wrap approach">
    <div class="stack">
      <span class="eyebrow">How we work</span>
      <h2>A closer look. A clearer plan.</h2>
    </div>
    <ol class="steps">
      <li class="step"><div><h3>We listen.</h3><p>We start with your goals, timing, and the questions that matter to you.</p></div></li>
      <li class="step"><div><h3>We look closely.</h3><p>We review the income, credit, documents, and details behind your application.</p></div></li>
      <li class="step"><div><h3>We build a plan.</h3><p>We explain the lending options, trade-offs, and next steps in plain language.</p></div></li>
      <li class="step"><div><h3>We stay involved.</h3><p>We guide you through conditions, paperwork, and the path to closing.</p></div></li>
    </ol>
  </div>
</section>
${contactBand({ title: "Not sure where to start?", text: "Tell us what you're thinking about. We'll help you find the right next step." })}`,
  });

  // Service pages
  for (const s of SERVICES) {
    const related = SERVICES.filter((x) => x.slug !== s.slug).slice(0, 3);
    list.push({
      route: "/" + s.slug,
      title: s.title,
      description: s.description,
      jsonld: jsonLd({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: (s.bodyMd ? faqFromMd(s.bodyMd) : s.faq).map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
      }),
      body: ({ u, a }) => `
${pageHero(u, {
  trail: [["Mortgage services", "/mortgage-services"], [s.name]],
  eyebrow: s.name,
  h1: s.h1,
  tagline: s.tagline,
  lead: s.lead,
  intro: s.intro,
  actions: `<div class="actions"><a class="btn btn-orange" href="${u("/contact")}">Talk to us ${arrow}</a>${
    s.extraButton ? `<a class="btn btn-line" href="${u(s.extraButton[1])}">${s.extraButton[0]}</a>` : `<a class="btn btn-line" href="${SITE.applyUrl}" ${ext}>Apply online</a>`
  }</div>`,
  art: `<svg viewBox="0 0 40 40" fill="none" stroke="#306AB4" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[s.icon].replace(/stroke="#F1A34B"/g, 'stroke="#F1A34B" stroke-width="1.6"')}</svg>`,
})}
${s.bodyMd ? `<section class="band service-body" style="padding-top:clamp(36px,5vw,56px)">
  <div class="wrap narrow">
    <div class="prose">${renderPost(s.bodyMd, u)}</div>
    ${s.byline ? `<p class="last-reviewed">${s.byline}</p>` : ""}
  </div>
</section>` : `<section class="band">
  <div class="wrap split">
    <div class="stack">
      <h2>${s.listTitle}</h2>
      <ul class="checklist">${s.list.map((li) => `<li>${li}</li>`).join("")}</ul>
    </div>
    <div class="panel">
      <span class="eyebrow">How we approach it</span>
      <p class="lead">${s.approach}</p>
    </div>
  </div>
</section>
<section class="band band-mist">
  <div class="wrap narrow">
    <h2 style="margin-bottom:24px">Questions you may be asking</h2>
    <div class="faq">${s.faq.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join("")}</div>
  </div>
</section>`}
${s.slug === "first-time-home-buyer" ? buwrCallout(u) : ""}
${readingSection(s.slug, posts, u, a, fmtDate)}
<section class="band-tight">
  <div class="wrap">
    <h2 style="font-size:1.4rem;margin-bottom:20px">Other paths to explore</h2>
    <div class="cards">${related
      .map((r) => `<a class="card" href="${u("/" + r.slug)}">${icon(r.icon)}<h3>${r.name}</h3><p>${r.card}</p><span class="more">Learn more ${arrow}</span></a>`)
      .join("")}</div>
  </div>
</section>
${contactBand({ title: "Let's look at your situation.", text: s.contactText || "Every file has its own details. A conversation helps identify the information and options worth reviewing." })}`,
    });
  }

  // Partnerships (For REALTORS®), wording based on the October 2026 realtor one-pager
  list.push({
    route: "/partnerships",
    title: "For REALTORS®: Fewer Deals Lost to Financing",
    description: "Underwriter-level pre-approvals, a second look within 24 hours when a bank says no, and a team that stays with your buyers. Robin and Sherri Bureyko, Calgary.",
    body: ({ u, a }) => `
${pageHero(u, {
  trail: [["For realtors"]],
  eyebrow: "For REALTORS® · Calgary &amp; area",
  h1: "Fewer deals lost<br><em>to financing.</em>",
  lead: "We don't just understand mortgages. We understand credit. Between us, 25+ years of credit and underwriting experience. We read your buyer's file the way the lender will, so problems surface before the offer, not after.",
  actions: `<div class="actions"><a class="btn btn-orange" href="#one-file">Send us your toughest file ${arrow}</a><a class="btn btn-line" href="tel:${SITE.robin.tel}">Call or text ${SITE.robin.phone}</a></div>`,
  art: ART_HOUSE,
})}
<section class="band">
  <div class="wrap">
    <div class="sec-head">
      <span class="eyebrow">What you can count on</span>
      <h2>Three promises to your buyers, and to you.</h2>
      <p>We don't compete on rate or on free marketing. We lead with credit, because that's where deals fall apart.</p>
    </div>
    <ol class="promises">
      <li><span class="promise-num">01</span><h3>Underwriter-level pre-approvals</h3><p>We check income, credit, debts and documents up front, so your buyer shops in a range that funds.</p></li>
      <li><span class="promise-num">02</span><h3>A second look in 24 hours</h3><p>Bank said no? Self-employed or bruised credit? Send them to us before you let them go.</p></li>
      <li><span class="promise-num">03</span><h3>Your clients come back to you</h3><p>We stay with your buyers through renewals, and send them back to you when they're ready to move.</p></li>
    </ol>
  </div>
</section>
<section class="band band-mist">
  <div class="wrap">
    <div class="sec-head">
      <span class="eyebrow">Who you'll work with</span>
      <h2>Two people who read files the way lenders do.</h2>
      <p>You deal with us directly, from the first question to funding.</p>
    </div>
    <div class="cards-2">
      <article class="card partner">
        <div class="portrait"><img src="${a("photos/robin.jpg")}" alt="Robin Bureyko" width="260" height="300" loading="lazy"></div>
        <div class="stack" style="gap:8px">
          <h3>Robin Bureyko</h3>
          <span class="role">Mortgage Professional</span>
          <p>20+ years in credit adjudication, credit analysis and risk management.</p>
          <p class="partner-contact"><a href="tel:${SITE.robin.tel}">${SITE.robin.phone}</a><a href="mailto:robin@bureykomortgages.ca">robin@bureykomortgages.ca</a></p>
        </div>
      </article>
      <article class="card partner">
        <div class="portrait"><img src="${a("photos/sherri.jpg")}" alt="Sherri Bureyko" width="260" height="300" loading="lazy"></div>
        <div class="stack" style="gap:8px">
          <h3>Sherri Bureyko</h3>
          <span class="role">Mortgage Professional</span>
          <p>5 years of high-volume mortgage underwriting on a team funding $125M+ a year.</p>
          <p class="partner-contact"><a href="tel:${SITE.sherri.tel}">${SITE.sherri.phone}</a><a href="mailto:sherri@bureykomortgages.ca">sherri@bureykomortgages.ca</a></p>
        </div>
      </article>
    </div>
  </div>
</section>
<section class="band">
  <div class="wrap">
    <div class="sec-head">
      <span class="eyebrow">How we support your business</span>
      <h2>Here when your buyers need us.</h2>
      <p>Practical help for the way you actually work, including the evenings and weekends when deals happen.</p>
    </div>
    <div class="cards cards-4">
      <div class="card"><h3>Evenings &amp; weekends</h3><p>Offers don't wait for office hours, and neither do we. Call or text when a buyer has a question.</p></div>
      <div class="card"><h3>Open house support</h3><p>We'll join you at an open house to answer visitors' financing questions on the spot.</p></div>
      <div class="card"><h3>Listing feature sheets</h3><p>Mortgage feature sheets for your listing, showing payments at a few down payment levels. Send us the listing.</p></div>
      <div class="card"><h3>Team presentations</h3><p>Fifteen minutes at your next team meeting on what's changing in mortgages. We also host mortgage seminars for buyers in the community.</p></div>
    </div>
  </div>
</section>
<section class="band band-mist">
  <div class="wrap split">
    <div class="stack">
      <span class="eyebrow">Working together</span>
      <h2>Already have a mortgage person you like?</h2>
    </div>
    <div class="stack">
      <p class="lead"><strong>Keep them.</strong> We're the second look for the files they can't place.</p>
      <p class="lead">And if your buyer's own bank turns out to be the better fit, we'll tell them honestly. We shop many lenders, and we'd rather keep your trust than force a deal.</p>
    </div>
  </div>
</section>
<section class="contact" id="one-file">
  <div class="wrap">
    <span class="eyebrow">Try us on one file</span>
    <div class="contact-head">
      <h2>Send us your toughest file.</h2>
      <p>Within 24 hours, we'll tell you if there's a path.</p>
    </div>
    <div class="contact-grid">
      ${contactCard(SITE.robin).replace('<span class="role">Mortgage Professional</span>', '<span class="role">Mortgage Professional · Credit &amp; risk</span>')}
      ${contactCard(SITE.sherri).replace('<span class="role">Mortgage Professional</span>', '<span class="role">Mortgage Professional · Underwriting</span>')}
    </div>
    <p class="contact-more"><span>Email <a href="mailto:robin@bureykomortgages.ca?subject=A%20file%20for%20a%20second%20look">robin@bureykomortgages.ca</a> or <a href="mailto:sherri@bureykomortgages.ca?subject=A%20file%20for%20a%20second%20look">sherri@bureykomortgages.ca</a></span></p>
    <p class="note">Please don't email SINs, bank statements or ID. Tell us about the file, and we'll set up a secure way to share documents.</p>
  </div>
</section>
${reviewsStrip()}`,
  });

  // Resources
  list.push({
    route: "/resources",
    title: "Mortgage Resources & Next Steps",
    description: "Start with our First-Time Homebuyer Guide or register for a Mortgage Renewal Checkup with Sherri and Robin Bureyko.",
    body: ({ u, a }) => `
${pageHero(u, {
  trail: [["Resources"]],
  eyebrow: "Resources",
  h1: "A little clarity.<br><em>A useful head start.</em>",
  lead: "Practical places to begin, whether you're buying your first home or thinking about your next mortgage term.",
  actions: `<div class="actions"><a class="btn btn-orange" href="#renewal-calculator">Try the renewal calculator ${arrow}</a></div>`,
})}
${renewalCalculator(u)}
<section class="band band-mist">
  <div class="wrap">${resourceCards(u)}</div>
</section>
${buwrCallout(u)}
${appSection()}
${posts.length ? `<section class="band"><div class="wrap"><div class="sec-head"><span class="eyebrow">From the blog</span><h2>Recent articles.</h2><p><a class="text-link" href="${u("/blog/")}">See all articles</a></p></div>${postCards(u, a, posts.slice(0, 3), fmtDate)}</div></section>` : ""}
${contactBand({ title: "Let's find your next step.", text: "A clear conversation is a good place to start." })}`,
  });

  // Form pages
  const formPage = ({ route, title, description, eyebrow, h1, lead, steps, formKey, source, help, art }) => ({
    route, title, description,
    body: ({ u }) => `
${pageHero(u, { trail: [["Resources", "/resources"], [title]], eyebrow, h1, lead, art })}
<section class="band">
  <div class="wrap split">
    <div class="stack">
      <h2>How it works</h2>
      <ol class="steps" style="width:100%">${steps.map((s) => `<li class="step"><div><p>${s}</p></div></li>`).join("")}</ol>
      <div class="panel" style="width:100%">
        <h3>${help[0]}</h3>
        <p>${help[1]}</p>
        <div class="actions"><a class="btn btn-line btn-sm" href="tel:${SITE.sherri.tel}">Call Sherri</a><a class="btn btn-line btn-sm" href="tel:${SITE.robin.tel}">Call Robin</a></div>
      </div>
    </div>
    <div class="stack">
      ${siteForm(formKey, { source, success: formKey })}
    </div>
  </div>
</section>
${SITE_FORM_SCRIPT}
${contactBand({ title: "Prefer to talk first?", text: "We're happy to start with your questions." })}`,
  });
  list.push(formPage({
    route: "/first-time-home-buyer-guide",
    title: "First-Time Homebuyer Guide",
    description: "Buying your first home comes with questions. Request our guide and use it as a starting point for your mortgage conversation.",
    eyebrow: "Free guide",
    h1: "Your first home.<br><em>Your starting point.</em>",
    lead: "You don't need every answer before you begin. Use the guide to get oriented, then bring your questions to us.",
    steps: ["Request the guide using the form.", "Use it to prepare for your mortgage conversation.", "Call or text us when you want to talk through your own situation."],
    formKey: "guide", source: "website_ftb_guide",
    help: ["Prefer to talk first?", "We're happy to start with your questions."],
    art: ART_GUIDE,
  }));
  list.push(formPage({
    route: "/mortgage-renewal-checkup",
    title: "Mortgage Renewal Checkup",
    description: "Tell us when your mortgage renews. We'll put your timing on our radar so we can connect when it makes sense to review your options.",
    eyebrow: "Renewal checkup",
    h1: "A renewal coming up?<br><em>Let's plan ahead.</em>",
    lead: "Tell us when your mortgage renews. We'll put your timing on our radar so we can connect when it makes sense to review your options.",
    steps: ["Share the timing and details of your renewal.", "We'll review the information you provide.", "We'll connect when it's time to explore your next term."],
    formKey: "renewal", source: "website_renewal_checkup",
    help: ["Need help sooner?", "If you're considering a move, refinancing, renovations, or accessing equity, reach out now rather than waiting for renewal."],
    art: ART_CAL,
  }));

  // Contact
  list.push({
    route: "/contact",
    title: "Contact Sherri & Robin Bureyko",
    description: "Call, text, or email your Calgary mortgage partners. Talk through a home purchase, renewal, refinance, or realtor partnership.",
    body: ({ u }) => `
${pageHero(u, {
  trail: [["Contact"]],
  eyebrow: "Contact",
  h1: "Let's talk about<br><em>what comes next.</em>",
  lead: "A question, a plan, or a “where do I start?” You're welcome to reach out. We'll help you find the next step.",
})}
<section class="band">
  <div class="wrap" style="display:grid;gap:28px">
    <div class="cards-2">
      ${contactCard(SITE.sherri).replace('<span class="role">Mortgage Professional</span>', '<span class="role">Mortgage Professional · 5 years in high-volume underwriting</span>')}
      ${contactCard(SITE.robin).replace('<span class="role">Mortgage Professional</span>', '<span class="role">Mortgage Professional · 20+ years in credit and risk</span>')}
    </div>
    <div class="cards-2">
      <div class="card">
        <span class="eyebrow">Prefer email?</span>
        <h3>Tell us what you're planning and the best way to reach you.</h3>
        <p class="email-list"><span>Sherri</span><a href="mailto:${SITE.sherri.email}?subject=Mortgage%20question">${SITE.sherri.email}</a><span>Robin</span><a href="mailto:${SITE.robin.email}?subject=Mortgage%20question">${SITE.robin.email}</a></p>
      </div>
      <div class="card">
        <span class="eyebrow">Ready to apply?</span>
        <h3>Start your secure mortgage application online.</h3>
        <p>Please keep banking information, SINs, and documents out of general email or text.</p>
        <a class="btn btn-orange" href="${SITE.applyUrl}" ${ext}>Start my application ↗</a>
      </div>
    </div>
  </div>
</section>
<section class="band band-mist">
  <div class="wrap">
    <div class="sec-head">
      <span class="eyebrow">A useful first step</span>
      <h2>Not ready to talk yet?</h2>
      <p>Request the buyer guide or share your renewal timing.</p>
    </div>
    ${resourceCards(u)}
  </div>
</section>
${reviewsStrip()}`,
  });

  // Blog index (grouped by topic hub)
  const hubsInUse = [...new Set(posts.map((p) => p.hub))].sort((a, b) => hubOrder(a) - hubOrder(b) || a.localeCompare(b));
  list.push({
    route: "/blog/",
    title: "Mortgage Insights Blog",
    description: "Plain-language mortgage guides for Calgary and Alberta, written by Sherri Bureyko. Buying, renewing, refinancing, credit and more.",
    body: ({ u, a }) => `
${pageHero(u, {
  trail: [["Blog"]],
  eyebrow: "Mortgage insights",
  h1: "Clear answers to<br><em>common mortgage questions.</em>",
  lead: "Plain-language mortgage guides for Calgary and Alberta, written by Sherri Bureyko.",
  art: ART_GUIDE,
})}
${posts.length ? `<section class="band-tight" style="padding-bottom:0">
  <div class="wrap">
    <nav class="hub-nav" aria-label="Blog topics"><span>Jump to a topic:</span>${hubsInUse.map((h) => `<a href="#${h}">${hubLabel(h)}</a>`).join("")}</nav>
  </div>
</section>
${hubsInUse
  .map(
    (h) => `<section class="band-tight" id="${h}">
  <div class="wrap">
    <h2 class="hub-title">${hubLabel(h)}</h2>
    ${postCards(u, a, posts.filter((p) => p.hub === h), fmtDate)}
  </div>
</section>`
  )
  .join("\n")}` : `<section class="band"><div class="wrap">${postCards(u, a, [], fmtDate)}</div></section>`}
${contactBand({ title: "Have a question we haven't covered?", text: "Ask us directly. You don't need to have it all figured out." })}`,
  });

  // Blog posts
  for (const p of posts) {
    const canonical = SITE.url + p.route;
    const byline = ["By " + p.author, p.authorTitle, p.company].filter(Boolean).join(", ");
    list.push({
      route: p.route,
      title: p.title,
      exactTitle: p.seoTitle,
      description: p.description,
      keywords: p.keywords,
      ogType: "article",
      ogImage: "blog/" + p.slug + ".png",
      noindex: p.draft,
      jsonld: jsonLd({
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        headline: p.title,
        description: p.description,
        datePublished: p.date,
        dateModified: p.dateModified || p.lastVerified || p.date,
        image: SITE.url + "/assets/blog/" + p.slug + ".png",
        author: { "@type": "Person", name: p.author, jobTitle: p.authorTitle },
        publisher: { "@type": "Organization", name: SITE.name, logo: { "@type": "ImageObject", url: SITE.url + "/assets/bureyko-square.svg" } },
        mainEntityOfPage: canonical,
      }) + (p.video ? jsonLd({
        "@context": "https://schema.org",
        "@type": "VideoObject",
        name: p.video.name,
        description: p.video.description,
        thumbnailUrl: "https://i.ytimg.com/vi/" + p.video.id + "/maxresdefault.jpg",
        uploadDate: p.video.uploadDate,
        duration: p.video.duration,
        embedUrl: "https://www.youtube-nocookie.com/embed/" + p.video.id,
        contentUrl: "https://youtu.be/" + p.video.id,
      }) : ""),
      body: ({ u, a }) => `
<section class="page-hero post-hero">
  <div class="wrap narrow">
    <div class="stack">
      ${crumbs(u, [["Blog", "/blog/"], [hubLabel(p.hub), "/blog/#" + p.hub]])}
      <h1>${p.title}</h1>
      <p class="byline">${byline}<span aria-hidden="true"> · </span><time datetime="${p.date}">${fmtDate(p.date)}</time></p>
      <img class="post-cover" src="${a("blog/" + p.slug + ".png")}" alt="${coverAlt(p)}" width="1200" height="630">
    </div>
  </div>
</section>
<section class="band" style="padding-top:clamp(36px,5vw,56px)">
  <div class="wrap narrow">
    <article class="prose${p.fitTables ? " fit-tables" : ""}">${renderPost(p.md, u, p.video)}</article>
    ${p.lastReviewed ? `<p class="last-reviewed">Last reviewed: ${p.lastReviewed}</p>` : ""}
  </div>
</section>
${contactBand({ title: "Let's talk about your situation.", text: "Call, text, or email Sherri or Robin. You don't need to have it all figured out." })}`,
    });
  }

  // Privacy
  list.push({
    route: "/privacy",
    title: "Privacy Information",
    description: "How information is handled when you contact Bureyko Mortgage Partners or use our forms.",
    body: ({ u }) => `
${pageHero(u, { trail: [["Privacy"]], h1: "Privacy information.", lead: "How this website connects you with us and with our forms. Updated October 2026." })}
<section class="band"><div class="wrap narrow"><div class="prose">
<h2>Contacting us</h2>
<p>This website provides phone, text, and email links. Information you choose to share through those channels is handled by the relevant service and by our team to respond to your inquiry. Opening an email link prepares a message in your email app; it does not send anything automatically.</p>
<h2>Guide and renewal forms</h2>
<p>The First-Time Home Buyer Guide, Mortgage Renewal Check-Up and Break Up With Renting sign-up forms are part of this website. When you send one, your answers are emailed to Robin Bureyko and a reply is emailed to you. Sending goes through Cloudflare, which runs the small sending function, and Resend, which delivers the emails; Resend keeps a delivery record of each email for a limited time. Nothing is stored on this website or in a database, and your information is never shared or sold.</p>
<h2>Mortgage applications</h2>
<p>The "Apply" links open a secure application hosted by Velocity, the application platform used by our brokerage. Information you submit there is handled under that platform's and Mortgage Architects' privacy practices.</p>
<h2>Break Up With Renting: "Send to Robin"</h2>
<p>The Mortgage-Ready Scorecard, Monthly Budget Tracker and Debt Payoff Planner work on your own device, and nothing leaves it unless you tap "Send to Robin". When you do, the summary shown on screen (plus any details you choose to include) is emailed to Robin Bureyko and a copy is emailed to you, to help you prepare for homeownership. The Budget Tracker only ever sends totals, never individual line items. Sending goes through Cloudflare, which runs the small sending function, and Resend, which delivers the two emails. Resend keeps a delivery record of each email for a limited time; Robin's copy stays in his email inbox. Nothing is stored on this website or in a database, and your information is never shared or sold.</p>
<h2>Share information through the right channel</h2>
<p>General inquiries should be limited to your question and contact information. Use the secure application, or ask us for the right process, before sending identity documents, banking information, a SIN, or other sensitive financial records.</p>
<h2>Website data</h2>
<p>This website is hosted on GitHub Pages, a service of GitHub. Like any web host, GitHub receives basic technical information, such as your IP address, when a page loads, so it can deliver and secure the site; see <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">GitHub's privacy statement</a>. Our domain name is managed through Squarespace. Our fonts are stored on this website, so loading a page doesn't contact Google Fonts. We don't use analytics or advertising cookies. Some pages save information only in your own browser, on your device: the Break Up With Renting member login (for up to 90 days, or until you log out), what you enter in the members tools (your budget, your debts and your starting scorecard score), and the name and email you type in the "Send to Robin" box, so you don't have to type them again. We can't see this information, and clearing your browser data removes it. Pages with a video load it from YouTube (in its privacy-enhanced mode), which has its own privacy practices. If we add other tools, we'll update this page.</p>
<h2>External links</h2>
<p>Google reviews and other linked sites have their own privacy practices. Their operators control the information collected when you visit them.</p>
<h2>Questions or requests</h2>
<p>To ask about information you have shared with us, contact Robin at <a href="mailto:${SITE.email}">${SITE.email}</a> or call <a href="tel:${SITE.robin.tel}">${SITE.robin.phone}</a>. We can direct you to the relevant brokerage or service process where applicable.</p>
</div></div></section>`,
  });

  // Terms
  list.push({
    route: "/terms",
    title: "Website Disclaimer",
    description: "General information about the mortgage content and external services linked from the Bureyko Mortgage Partners website.",
    body: ({ u }) => `
${pageHero(u, { trail: [["Website disclaimer"]], h1: "Website disclaimer.", lead: "A few important details about the information and links on this site." })}
<section class="band"><div class="wrap narrow"><div class="prose">
<h2>General mortgage information</h2>
<p>This website introduces our services and provides general educational information. It is not a mortgage approval, a rate commitment, or a personalized recommendation. Speak with us about your circumstances before making a financing decision.</p>
<h2>Qualification and lender requirements</h2>
<p>${SITE.disclaimer} Lender programs and rules may change.</p>
<h2>Professional advice</h2>
<p>Our role is mortgage guidance. Legal, tax, and investment decisions should be discussed with the appropriate professional. In a separation or divorce, get independent legal advice about agreements, ownership, and property division.</p>
<h2>External services</h2>
<p>Our secure application is hosted by Velocity. Google reviews are run by Google, who control their availability, content, and terms.</p>
<h2>Brokerage relationship</h2>
<p>${SITE.brokerageStatement}</p>
<h2>Ask a question</h2>
<p>Contact Sherri or Robin for information about your situation or a service mentioned on this website.</p>
</div></div></section>`,
  });

  // 404
  list.push({
    route: "/404",
    title: "Page not found",
    description: "Find mortgage services, resources, and contact options at Bureyko Mortgage Partners.",
    noindex: true,
    body: ({ u }) => `
${pageHero(u, {
  trail: [["Page not found"]],
  h1: "Let's find<br><em>your next step.</em>",
  lead: "This page isn't available. Here are a few useful places to continue.",
  actions: `<div class="actions"><a class="btn btn-orange" href="${u("/")}">Return home</a><a class="btn btn-line" href="${u("/contact")}">Talk to us</a></div>`,
  art: ART_HOUSE,
})}
<section class="band"><div class="wrap">${resourceCards(u)}</div></section>`,
  });

  return list;
}
