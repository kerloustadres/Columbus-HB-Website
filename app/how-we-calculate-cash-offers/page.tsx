import type { Metadata } from "next";
import Link from "next/link";
import GuidePage from "@/components/GuidePage";

export const metadata: Metadata = {
  title: "How a Cash Offer Is Calculated",
  description:
    "How cash home buyers price a house: after-repair value, repairs, holding and resale costs, profit, and how a cash sale compares with listing in Columbus.",
  alternates: { canonical: "/how-we-calculate-cash-offers" },
  openGraph: { url: "/how-we-calculate-cash-offers", title: "How a Cash Offer Is Calculated | Columbus Home Buyers" },
};

const faqs = [
  {
    q: "Do all cash buyers use the 70% rule?",
    a: "No. The 70% rule is a rule of thumb that house flippers use to screen deals. Many buyers use their own numbers, and the percentage changes with the market, the house and the buyer's costs.",
  },
  {
    q: "Why is a cash offer lower than what my house might list for?",
    a: "A cash buyer takes on the repairs, the holding costs, the cost of selling again and the risk that the numbers are wrong. Those costs come out of the price. In return, you skip repairs, showings, commissions and lender delays.",
  },
  {
    q: "What does Columbus Home Buyers look at when making an offer?",
    a: "We look at your home's location, its condition, recent comparable sales nearby, and what it will cost to repair. You get a no-obligation cash offer within 24 hours.",
  },
  {
    q: "Will your offer drop after you see the house?",
    a: "No. That is our Price Lock Guarantee. We do our homework first, and the number we give you is the number you get at closing.",
  },
  {
    q: "Who pays closing costs on a cash sale to Columbus Home Buyers?",
    a: "We do. We pay all normal closing costs and charge no fees or commissions.",
  },
];

const sources = [
  { label: "BiggerPockets: The 70% rule for house flipping", url: "https://www.biggerpockets.com/blog/2014/02/14/70-rule-bible/" },
  { label: "Redfin: Buyer's agent commissions, Q3 2025 (published December 8, 2025)", url: "https://redfin.com/news/commissions-q3-2025/" },
  { label: "Redfin: Closing costs for sellers", url: "https://www.redfin.com/blog/closing-costs/" },
  { label: "Opendoor: How selling to Opendoor compares to a traditional home sale", url: "https://www.opendoor.com/articles/how-selling-to-opendoor-compares-to-a-traditional-home-sale" },
  { label: "HousingWire: ICE Mortgage Monitor, average purchase loan time to close (March 2026)", url: "https://www.housingwire.com/articles/ice-delinquencies-fha-stress/" },
];

export default function Page() {
  return (
    <GuidePage
      slug="how-we-calculate-cash-offers"
      h1="How is a cash offer on a house calculated?"
      answer="Most cash buyers start with what the house would sell for after repairs, based on nearby sales. They subtract the repair cost, the costs of holding and reselling the house, and their profit. What's left is the offer. That is why a cash offer is lower than a retail price, and why you pay no repairs, commissions or closing costs."
      faqs={faqs}
      sources={sources}
    >
      <p>
        If you have gotten a cash offer on a Columbus house and wondered where the number came from, this guide walks through
        it. We cover the method most investors use, what our own offers are based on, and how to compare a cash offer with
        what you might net from listing.
      </p>

      <h2>What is after-repair value, and why do cash buyers start there?</h2>
      <p>
        After-repair value (ARV) is what the house would likely sell for once it is fixed up. Buyers estimate it from recent
        sales of similar homes nearby, often called comparable sales or &ldquo;comps.&rdquo;
      </p>
      <p>
        A buyer looks for homes close by with similar size, age, bedrooms and lot. Sales from the last few months count most.
        In Columbus, a few streets can change the value a lot, so location matters as much as square footage. A house in
        Clintonville and one with the same floor plan in another part of Franklin County can have very different ARVs.
      </p>

      <h2>What gets subtracted from the after-repair value?</h2>
      <p>
        Four things come out of the ARV: repairs, holding costs, the cost of selling again, and the buyer&rsquo;s profit. The
        offer is what remains.
      </p>
      <ol>
        <li>
          <strong>Repairs.</strong> Roof, furnace, plumbing, electrical, foundation, flooring, paint, cleanout. Buyers walk
          the house or use photos and a description to build a budget, and many add a cushion for surprises.
        </li>
        <li>
          <strong>Holding costs.</strong> While the work gets done, the buyer pays property taxes, insurance, utilities and
          often loan interest. A longer project means higher holding costs.
        </li>
        <li>
          <strong>Resale costs.</strong> When the buyer sells the finished house, they usually pay agent commissions and
          closing costs like any other seller.
        </li>
        <li>
          <strong>Profit and risk.</strong> Buyers build in a margin because estimates can be wrong. Hidden damage, a slow
          market or a lower sale price all come out of that margin.
        </li>
      </ol>

      <h2>What is the 70% rule?</h2>
      <p>
        The 70% rule is an industry rule of thumb for house flippers: pay no more than 70% of the after-repair value, minus
        the repairs. The other 30% is meant to cover holding costs, resale costs and profit.
      </p>
      <p>
        BiggerPockets, a large real estate investor community, calls it &ldquo;more of a guideline, not a hard-and-fast
        rule&rdquo; and says the percentage varies with local markets, exit strategy and housing type. Not every buyer uses
        it. Some pay more in pricier markets or when their own costs are lower. Some pay less.
      </p>
      <p>Here is how the rule of thumb works on round, made-up numbers:</p>
      <div className="table-wrap">
        <table>
          <caption>Hypothetical example of the 70% rule (not an offer from Columbus Home Buyers)</caption>
          <thead>
            <tr><th scope="col">Step</th><th scope="col">Amount</th></tr>
          </thead>
          <tbody>
            <tr><th scope="row">After-repair value</th><td>$200,000</td></tr>
            <tr><th scope="row">70% of after-repair value</th><td>$140,000</td></tr>
            <tr><th scope="row">Minus estimated repairs</th><td>&minus;$30,000</td></tr>
            <tr><th scope="row">Maximum price under the rule</th><td>$110,000</td></tr>
          </tbody>
        </table>
      </div>

      <h2>What does a Columbus Home Buyers offer consider?</h2>
      <p>
        We look at four things: your home&rsquo;s location, its condition, recent comparable sales nearby, and what it will
        cost to repair. You get a written, no-obligation cash offer within 24 hours.
      </p>
      <p>
        We buy as-is, so you do not fix, paint or clean anything. There are no fees or commissions, and we pay all normal
        closing costs. We can close in as little as 7 days, and most of our closings take 7 to 14 days. You choose the
        closing date. We buy across 16 cities in Franklin, Delaware and Fairfield counties, including rentals with tenants
        still in place.
      </p>

      <h2>How does the Price Lock Guarantee work?</h2>
      <p>
        Our offer does not drop after we see the house. We do our homework first, and the number we give you is the number
        you get at closing.
      </p>
      <p>
        This matters because some buyers quote high to get a contract signed, then send someone to inspect the house and
        chip away at the price. If you are comparing offers, ask every buyer in writing whether their price can change after
        an inspection. Our guide to <Link href="/cash-home-buyer-scams">spotting a cash home buyer scam</Link> covers
        that and other warning signs.
      </p>

      <h2>Why is a cash offer below what the house might list for?</h2>
      <p>
        Because the buyer takes on the costs and risks you would otherwise carry. The fair comparison is not offer versus
        list price. It is what you take home from each.
      </p>
      <p>When you list, several costs come out of the sale price before you see a dollar:</p>
      <ul>
        <li>
          <strong>Agent commissions.</strong> Commissions are negotiable. Redfin found the average buyer&rsquo;s agent
          commission was 2.42% in the third quarter of 2025, and the listing agent is paid on top of that. Opendoor&rsquo;s
          selling guide says sellers still commonly cover 5% to 6% in total.
        </li>
        <li>
          <strong>Seller closing costs.</strong> Redfin puts these at about 1% to 3% of the sale price, before agent pay.
        </li>
        <li>
          <strong>Repairs and prep.</strong> Opendoor&rsquo;s guide estimates pre-listing repairs at $2,000 to $10,000 or
          more, depending on condition, plus any repairs a buyer asks for after inspection.
        </li>
        <li>
          <strong>Holding time.</strong> You keep paying the mortgage, taxes, insurance and utilities while the house is on
          the market and in escrow. Once under contract, the average purchase loan took 36.8 days to close in March 2026,
          according to ICE data.
        </li>
      </ul>

      <h2>What would you net from listing versus a cash sale?</h2>
      <p>
        Add up the costs of listing and subtract them from the expected sale price. The result is the cash offer you would
        need to come out even.
      </p>
      <p>
        The table below uses round, hypothetical numbers for a dated but livable house. It is not one of our deals and not
        an offer. Your own numbers will differ, and both columns leave out your mortgage payoff because you pay that either
        way.
      </p>
      <div className="table-wrap">
        <table>
          <caption>Hypothetical example: what a seller might net from listing vs. a cash sale</caption>
          <thead>
            <tr>
              <th scope="col">Item</th>
              <th scope="col">Listing with an agent</th>
              <th scope="col">Cash sale (no fees, buyer pays closing costs)</th>
            </tr>
          </thead>
          <tbody>
            <tr><th scope="row">Sale price</th><td>$200,000</td><td>The cash offer</td></tr>
            <tr><th scope="row">Agent commissions (assumed 5%)</th><td>&minus;$10,000</td><td>$0</td></tr>
            <tr><th scope="row">Seller closing costs (assumed 2%)</th><td>&minus;$4,000</td><td>$0</td></tr>
            <tr><th scope="row">Repairs and prep before listing (assumed)</th><td>&minus;$8,000</td><td>$0</td></tr>
            <tr><th scope="row">Holding costs, 3 months at $1,500 (assumed)</th><td>&minus;$4,500</td><td>Usually less, on a shorter timeline</td></tr>
            <tr><th scope="row">What you take home</th><td>$173,500</td><td>The full offer amount</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        In this example, a cash offer of $173,500 leaves you with the same money as a $200,000 listing. A lower cash offer
        nets less, and a higher one nets more. The listing column also assumes the house sells at full price and the buyer
        does not ask for repairs or credits. If either happens, the listing nets less.
      </p>

      <h2>When does listing make more sense?</h2>
      <p>
        If your house is in good shape, you have time, and you can handle showings, listing with an agent will often put more
        money in your pocket.
      </p>
      <p>
        A cash sale tends to fit when the house needs work, when time matters, or when the situation is complicated: an
        inherited house, a rental with tenants, or a looming deadline. We wrote separate guides on{" "}
        <Link href="/sell-inherited-house-columbus">selling an inherited house in Columbus</Link> and{" "}
        <Link href="/stop-foreclosure-columbus">facing foreclosure in Columbus</Link>. For a full side-by-side of all three
        routes, read <Link href="/cash-buyer-vs-agent-vs-ibuyer">cash buyer vs. agent vs. iBuyer</Link>.
      </p>
      <p>
        The simplest test is to get both numbers. Ask an agent for a realistic sale price and a list of what you would pay,
        then <a href="/#offer">request our cash offer</a> and compare what you would take home.
      </p>
    </GuidePage>
  );
}
