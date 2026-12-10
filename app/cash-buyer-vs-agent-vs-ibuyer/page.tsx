import type { Metadata } from "next";
import Link from "next/link";
import GuidePage from "@/components/GuidePage";

export const metadata: Metadata = {
  title: "Cash Buyer vs. Agent vs. iBuyer",
  description:
    "Selling a Columbus house? Compare a local cash buyer, listing with an agent, and iBuyers like Opendoor and Offerpad on price, fees, repairs and timing.",
  alternates: { canonical: "/cash-buyer-vs-agent-vs-ibuyer" },
  openGraph: { url: "/cash-buyer-vs-agent-vs-ibuyer", title: "Cash Buyer vs. Agent vs. iBuyer | Columbus Home Buyers" },
};

const faqs = [
  {
    q: "Which option gets the highest price for a house in Columbus?",
    a: "For a move-in-ready house, listing with an agent usually brings the highest sale price and often the highest net. A cash buyer or iBuyer trades some price for speed, certainty and fewer costs.",
  },
  {
    q: "Do Opendoor and Offerpad buy houses in Columbus, Ohio?",
    a: "Both list Columbus as a market on their websites. Offerpad's Columbus market includes cities such as Westerville, Dublin, Hilliard, Grove City and Lancaster. Opendoor says eligibility depends on the location and the home.",
  },
  {
    q: "How much do iBuyers charge?",
    a: "Offerpad says it charges a 5% service fee plus about 1% in closing costs. Opendoor says its fee varies by market and property and shows it as a dollar amount on each offer. Both also adjust for repairs.",
  },
  {
    q: "What is the difference between a local cash buyer and an iBuyer?",
    a: "An iBuyer is a large company that makes algorithm-driven offers, mostly on homes in decent condition, and charges a service fee. A local cash buyer usually buys in any condition and may charge no fee, but the offer is typically lower than a retail price.",
  },
];

const sources = [
  { label: "Opendoor: Sell your house in Columbus, OH", url: "https://www.opendoor.com/sell/columbus_oh" },
  { label: "Opendoor Help Center: What's included in my Opendoor offer?", url: "https://help.opendoor.com/selling/understanding-your-offer/whats-in-your-offer" },
  { label: "Opendoor: How selling to Opendoor compares to a traditional home sale", url: "https://www.opendoor.com/articles/how-selling-to-opendoor-compares-to-a-traditional-home-sale" },
  { label: "Offerpad: Locations (Columbus market)", url: "https://www.offerpad.com/locations" },
  { label: "Offerpad: How much will it cost to sell my home? (February 12, 2026)", url: "https://www.offerpad.com/articles/costs-to-sell-home/" },
  { label: "Redfin: Buyer's agent commissions, Q3 2025 (published December 8, 2025)", url: "https://redfin.com/news/commissions-q3-2025/" },
  { label: "Redfin: Closing costs for sellers", url: "https://www.redfin.com/blog/closing-costs/" },
  { label: "HousingWire: ICE Mortgage Monitor, average purchase loan time to close (March 2026)", url: "https://www.housingwire.com/articles/ice-delinquencies-fha-stress/" },
];

export default function Page() {
  return (
    <GuidePage
      slug="cash-buyer-vs-agent-vs-ibuyer"
      h1="Cash buyer vs. agent vs. iBuyer: which is best for selling your Columbus house?"
      answer="Listing with an agent usually gets the most money for a move-in-ready house, but it takes longer and costs commissions, repairs and closing costs. iBuyers like Opendoor and Offerpad are faster but charge a fee and deduct repairs. A local cash buyer is usually fastest and takes any condition, in exchange for a lower price."
      faqs={faqs}
      sources={sources}
    >
      <p>
        There are three common ways to sell a house in Columbus. You can list it with a real estate agent, sell it to an
        iBuyer such as Opendoor or Offerpad, or sell it to a local cash buyer like us. Each one is the right choice for some
        sellers and the wrong choice for others. Here is an honest comparison.
      </p>

      <h2>How do the three options compare side by side?</h2>
      <p>
        The short version: an agent usually wins on price, a local cash buyer wins on speed and condition, and an iBuyer sits
        in between.
      </p>
      <div className="table-wrap">
        <table>
          <caption>Selling a Columbus house three ways</caption>
          <thead>
            <tr>
              <th scope="col"></th>
              <th scope="col">Listing with an agent</th>
              <th scope="col">iBuyer (Opendoor, Offerpad)</th>
              <th scope="col">Local cash buyer</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Price</th>
              <td>Usually the highest, set by the open market</td>
              <td>Based on market value, then minus a service fee and repairs</td>
              <td>Usually the lowest, because the buyer covers repairs, holding and resale</td>
            </tr>
            <tr>
              <th scope="row">Fees</th>
              <td>Commissions (negotiable) plus about 1% to 3% in seller closing costs</td>
              <td>Offerpad: 5% service fee plus about 1% closing costs. Opendoor: varies, shown on the offer</td>
              <td>Varies by buyer. We charge no fees or commissions and pay normal closing costs</td>
            </tr>
            <tr>
              <th scope="row">Repairs</th>
              <td>Pre-listing prep, plus repairs buyers ask for after inspection</td>
              <td>Deducted from the offer after an assessment or inspection</td>
              <td>None. We buy as-is</td>
            </tr>
            <tr>
              <th scope="row">Timeline</th>
              <td>Time on market, then about 37 days on average to close a purchase loan</td>
              <td>Opendoor: close 21 to 60 days out. Offerpad: 15 to 60 days</td>
              <td>We can close in as little as 7 days; most close in 7 to 14. You pick the date</td>
            </tr>
            <tr>
              <th scope="row">Certainty</th>
              <td>Lower. Inspection, appraisal and financing can delay or end a deal</td>
              <td>Middle. Offer can be adjusted after the home assessment</td>
              <td>Depends on the buyer. Our Price Lock Guarantee means our offer doesn&rsquo;t drop after we see the house</td>
            </tr>
            <tr>
              <th scope="row">Showings</th>
              <td>Yes, plus open houses</td>
              <td>No public showings; a walkthrough or assessment</td>
              <td>No showings</td>
            </tr>
            <tr>
              <th scope="row">Condition accepted</th>
              <td>Any, but rough houses sell for less and to fewer buyers</td>
              <td>Condition can affect eligibility and the offer</td>
              <td>Any condition</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Fee and timeline figures for iBuyers come from Opendoor&rsquo;s and Offerpad&rsquo;s own pages and can change. Check
        their current terms before you decide.
      </p>

      <h2>When is listing with an agent the best choice?</h2>
      <p>
        When your house is in good shape and you have a few months, listing usually nets the most money. That is true for
        most move-in-ready homes in Columbus and its suburbs.
      </p>
      <p>
        You will pay for it in time and costs. Commissions are negotiable. Redfin found the average buyer&rsquo;s agent
        commission was 2.42% in the third quarter of 2025, and the listing agent is paid on top of that. Redfin puts seller
        closing costs at about 1% to 3% of the price, before agent pay. Once you accept an offer, the average purchase loan
        took 36.8 days to close in March 2026, according to ICE data reported by HousingWire.
      </p>
      <p>Listing is usually the right call if:</p>
      <ul>
        <li>The house needs little or no work</li>
        <li>You can keep it clean and leave for showings</li>
        <li>You are not facing a deadline such as a foreclosure sale or a move date</li>
        <li>You can carry the mortgage, taxes and utilities while it sells</li>
      </ul>

      <h2>How do iBuyers like Opendoor and Offerpad work in Columbus?</h2>
      <p>
        An iBuyer makes an offer online, assesses the home, deducts repairs, charges a service fee and buys the house
        directly. Both Opendoor and Offerpad list Columbus as a market they serve.
      </p>
      <p>
        <strong>Offerpad</strong> lists a Columbus market that covers many central Ohio cities, including Columbus, Dublin,
        Westerville, Hilliard, Grove City, Gahanna, Reynoldsburg, Pickerington, Delaware and Lancaster. Its own cost guide
        describes &ldquo;a 5% service fee plus approximately 1% in closing costs&rdquo; and says sellers can close in as few
        as 15 days or up to 60. If inspections find needed repairs, Offerpad says the most common option is a credit
        adjustment.
      </p>
      <p>
        <strong>Opendoor</strong> says it does not publish a fixed fee percentage. Its fee varies by market and property and
        appears as a dollar amount on each offer, with closing costs and a condition adjustment for repairs listed
        separately. Its Columbus page shows an illustrative $335,000 sale with $16,040 in Opendoor fees and says sellers can
        choose a first closing date 21 to 60 days after accepting. It also says availability depends on the location and the
        home, and that the home&rsquo;s condition may affect eligibility and the offer.
      </p>
      <p>
        An iBuyer tends to fit sellers with a newer, well-kept house who want a firm sale date and no showings, and who are
        fine paying a fee for that.
      </p>

      <h2>When does a local cash buyer make the most sense?</h2>
      <p>
        When the house needs real work, when you need to sell fast, or when the situation makes a traditional sale hard. A
        local cash buyer buys as-is and skips financing, so there is less that can go wrong.
      </p>
      <p>Common examples:</p>
      <ul>
        <li>The house needs a roof, foundation work, a full cleanout or has fire damage</li>
        <li>You inherited it and do not want to manage repairs from a distance (see our <Link href="/sell-inherited-house-columbus">inherited house guide</Link>)</li>
        <li>You are behind on payments and a sale date is coming (see <Link href="/stop-foreclosure-columbus">facing foreclosure in Columbus</Link>)</li>
        <li>It is a rental with tenants who will not leave or cooperate with showings</li>
        <li>You are relocating, divorcing or simply want a fixed date and no showings</li>
      </ul>
      <p>
        The trade-off is price. A cash buyer pays for repairs, holding and resale out of the offer, so it will be below
        retail. Our guide on <Link href="/how-we-calculate-cash-offers">how a cash offer is calculated</Link> shows how to
        compare a cash offer with what you would take home from a listing.
      </p>

      <h2>What does Columbus Home Buyers offer?</h2>
      <p>
        A written, no-obligation cash offer within 24 hours, with no fees or commissions, and we pay all normal closing
        costs. We buy as-is and can close in as little as 7 days.
      </p>
      <p>
        Most of our closings take 7 to 14 days, and you pick the closing date. Our Price Lock Guarantee means the offer does
        not drop after we see the house. We buy in 16 cities across Franklin, Delaware and Fairfield counties, and we buy
        rentals with tenants in place. We typically do not make offers on houses that are currently listed with an agent.
      </p>

      <h2>How should you decide?</h2>
      <p>
        Get real numbers from more than one route and compare what you would take home, not the headline price.
      </p>
      <ol>
        <li>Ask a local agent for a realistic sale price, the commission and a list of repairs they would make before listing.</li>
        <li>If your house is in good shape, request iBuyer offers and read the fee, closing costs and repair adjustment lines.</li>
        <li>Request a cash offer and ask whether the price can change after an inspection.</li>
        <li>Subtract every cost from each number, then weigh the result against how much time and hassle each one involves.</li>
      </ol>
      <p>
        Whoever you talk to, vet them first. Our checklist on <Link href="/cash-home-buyer-scams">spotting a cash home buyer
        scam</Link> covers what to ask.
      </p>
    </GuidePage>
  );
}
