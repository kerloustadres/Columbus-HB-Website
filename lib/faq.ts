/** FAQ entries. The home page renders these and builds its FAQPage structured data from the same list. */
export const FAQS: { q: string; a: string }[] = [
  {
    q: "How do you come up with your cash offer?",
    a: "We start with what your Columbus house would be worth after repairs, based on recent sales of comparable homes nearby. Then we subtract the estimated cost of those repairs and our costs to resell the house. We do this homework before we make the offer, so it doesn't drop later. That's our Price Lock Guarantee.",
  },
  {
    q: "Are there any fees or commissions?",
    a: "No. When you sell your Columbus house to us, there are no agent commissions and no fees, and we pay all normal closing costs. The number on your offer is what you take home.",
  },
  {
    q: "Do I need to make repairs or clean the house?",
    a: "No. We buy houses in Columbus and Central Ohio as-is, in any condition. You don't need to fix, paint, or even clean. Take what you want and leave the rest.",
  },
  {
    q: "How fast can you close?",
    a: "We can close on a Columbus house in as little as 7 days. Most of our closings happen in 7 to 14 days. Need more time to move? You choose the closing date.",
  },
  {
    q: "Will your offer drop after you see the house?",
    a: "No. A lot of buyers start high and chip away after inspection. We don't play that game. Once we give you a number, that's the number at closing.",
  },
  {
    q: "Am I obligated to accept your offer?",
    a: "Not at all. Our offers are 100% free and no-obligation. If it doesn't work for you, no hard feelings.",
  },
  {
    q: "How can I tell if a cash home buyer is legitimate?",
    a: "Check a few basics before you sign. A real buyer has a local phone number, reviews on independent sites, and gives you a written offer you can read. Be wary of anyone who charges upfront fees, rushes you to sign, or cuts the price after an inspection. Our scam-spotting guide has a full checklist.",
  },
  {
    q: "Can you help if I'm behind on payments or facing foreclosure?",
    a: "Yes. We regularly help Columbus homeowners facing foreclosure, tax liens, and other financial pressure. Because we pay cash and close quickly, we can often move before deadlines hit. Call us as early as you can.",
  },
  {
    q: "Can I sell my house if I'm behind on property taxes or have liens?",
    a: "Yes. You can sell an Ohio house with back property taxes or liens. They are normally paid off from the sale proceeds at closing. We buy Columbus houses with tax liens as-is. If they add up to more than the sale price, the lienholders would need to accept less, or you would cover the gap.",
  },
  {
    q: "Can I sell if I owe more than the house is worth?",
    a: "Sometimes, with your lender's approval. Selling for less than the loan balance is called a short sale: the lender agrees to accept the sale price and release its lien. Lenders review each case, and approval isn't guaranteed. Ask your lender, or a HUD-approved housing counselor, whether you would still owe the difference.",
  },
  {
    q: "Do I need to go through probate to sell an inherited house in Ohio?",
    a: "Usually, yes. In Ohio, a house that was in the deceased person's name alone generally goes through probate court, and the estate's executor or administrator handles the sale. Probate isn't needed if the deed has survivorship language or the owner recorded a transfer-on-death designation affidavit. A probate attorney can confirm which applies.",
  },
  {
    q: "Do you buy houses that are listed with an agent?",
    a: "We typically don't make offers on houses that are listed with an agent. If your listing is ending or you're thinking about pulling it, reach out and we'll talk.",
  },
  {
    q: "Can you buy a rental with tenants still living there?",
    a: "Yes. We buy rental properties in Columbus and Central Ohio with tenants in place, whether you're tired of managing or dealing with difficult tenants.",
  },
];

/** FAQ as schema.org Questions; app/page.tsx puts them on the home page's WebPage/FAQPage node. */
export const faqQuestions = FAQS.map(({ q, a }) => ({
  "@type": "Question",
  name: q,
  acceptedAnswer: { "@type": "Answer", text: a },
}));
