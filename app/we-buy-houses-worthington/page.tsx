import type { Metadata } from "next";
import Link from "next/link";
import GuidePage from "@/components/GuidePage";

export const metadata: Metadata = {
  title: "We Buy Houses in Worthington, OH",
  description:
    "Sell your Worthington, Ohio house for cash with no repairs, fees or commissions. Franklin County rental registration, probate and sheriff sale basics.",
  alternates: { canonical: "/we-buy-houses-worthington" },
  openGraph: { url: "/we-buy-houses-worthington", title: "We Buy Houses in Worthington, OH | Columbus Home Buyers" },
};

const FAQS = [
  {
    q: "Do you buy older Worthington homes that need updating?",
    a: "Yes. We make offers on houses in any condition, including older homes with dated kitchens, original systems or deferred maintenance. You don't have to repair or clean anything first.",
  },
  {
    q: "I live out of state. Can I sell my Worthington house without coming back?",
    a: "Often, yes. You can start with the offer form or a phone call, and you choose the closing date. Whether you need to sign in person depends on the closing arrangements, so ask us when you call.",
  },
  {
    q: "Will the offer change after you walk through the house?",
    a: "No. Our Price Lock Guarantee means the offer doesn't drop after the walkthrough.",
  },
  {
    q: "Do you buy a Worthington house that is currently listed with an agent?",
    a: "We typically don't buy houses that are currently listed with an agent. If the listing has expired or you cancel it, we are glad to look at the house.",
  },
];

const SOURCES = [
  { label: "Worthington, Ohio (Wikipedia): Franklin County location, founding in 1802-1803, historic buildings, enclave with Riverlea", url: "https://en.wikipedia.org/wiki/Worthington,_Ohio" },
  { label: "Franklin County Auditor: Rental Registration (O.R.C. 5323.02, $150 fine per property per tax year)", url: "https://auditor.franklincountyohio.gov/Real-Estate/Rental-Registration" },
  { label: "Franklin County Sheriff: Real Estate Sales (Friday online sales, two-thirds starting bid, buyer beware)", url: "https://sheriff.franklincountyohio.gov/Services/Real-Estate-Sales" },
  { label: "Franklin County Probate Court: directory of Ohio probate courts (Franklin County court address and phone)", url: "https://probate.franklincountyohio.gov/about/ohio-probate-courts" },
];

export default function Page() {
  return (
    <GuidePage
      slug="we-buy-houses-worthington"
      h1="We Buy Houses in Worthington, Ohio for Cash"
      answer="Columbus Home Buyers buys Worthington houses for cash in any condition, including homes with tenants, code issues or an estate to settle. You get a no-obligation offer within 24 hours, pay no repairs, fees or commissions, and pick your closing date. Worthington is entirely in Franklin County, so one set of county offices applies."
      faqs={FAQS}
      sources={SOURCES}
    >
      <h2>Which county offices apply if I sell my Worthington house?</h2>
      <p>
        Franklin County, and only Franklin County. According to{" "}
        <a href="https://en.wikipedia.org/wiki/Worthington,_Ohio" target="_blank" rel="noopener">Wikipedia</a>, Worthington is a
        northern suburb of Columbus that is almost entirely surrounded by Columbus and forms an enclave with Riverlea. That keeps
        things simple compared with cities that straddle county lines.
      </p>
      <div className="table-wrap">
        <table>
          <caption>Franklin County offices for Worthington homeowners</caption>
          <thead>
            <tr>
              <th scope="col">Situation</th>
              <th scope="col">Office</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Inherited house or estate</td>
              <td>
                <a href="https://probate.franklincountyohio.gov/" target="_blank" rel="noopener">Franklin County Probate Court</a>, 373 S. High St., 22nd Floor, Columbus, (614) 525-3894
              </td>
            </tr>
            <tr>
              <td>Foreclosure sale</td>
              <td>
                <a href="https://sheriff.franklincountyohio.gov/Services/Real-Estate-Sales" target="_blank" rel="noopener">Franklin County Sheriff</a>, Real Estate Sales
              </td>
            </tr>
            <tr>
              <td>Rental registration</td>
              <td>
                <a href="https://auditor.franklincountyohio.gov/Real-Estate/Rental-Registration" target="_blank" rel="noopener">Franklin County Auditor</a>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>Can I sell my Worthington house if it was left to me?</h2>
      <p>
        Yes, as long as the estate has the legal authority to sell. We buy inherited houses as-is, so you don&rsquo;t need to
        clean out the contents or fix anything first.
      </p>
      <p>
        Worthington estates go through the Franklin County Probate Court. Whether you can sell right away depends on who is named
        as executor or administrator and what the court has approved. Our{" "}
        <Link href="/sell-inherited-house-columbus">inherited house guide</Link> walks through the steps. This is general
        information, not legal advice. For anything unclear, talk to an Ohio attorney, and{" "}
        <a href="https://www.ohiolegalhelp.org/" target="_blank" rel="noopener">Ohio Legal Help</a> can point you to free help.
      </p>

      <h2>Can I sell my Worthington rental with a tenant in it?</h2>
      <p>
        Yes. We buy rentals with tenants in place, so you don&rsquo;t have to wait for the lease to end or the unit to empty.
      </p>
      <p>
        Franklin County landlords also have a registration duty. The{" "}
        <a href="https://auditor.franklincountyohio.gov/Real-Estate/Rental-Registration" target="_blank" rel="noopener">county auditor</a>{" "}
        says owners of residential rental property must file under O.R.C. 5323.02, and that failing to file or update the
        information carries a fine of $150 per property for each tax year. Out-of-state owners must also name an in-state
        management contact or file an Ohio statutory agent. See our guide to{" "}
        <Link href="/sell-rental-with-tenants-columbus">selling a rental with tenants</Link>.
      </p>

      <h2>What if my Worthington house has code problems or needs major work?</h2>
      <p>
        We still buy it. Peeling paint, old systems, deferred repairs and open code violations don&rsquo;t stop us from making
        an offer, and you don&rsquo;t have to fix anything before closing.
      </p>
      <p>
        Deadlines and fines depend on the violation, so if you have a letter from the city, call the number on it to confirm yours. Our{" "}
        <Link href="/sell-house-code-violations-columbus">code violations guide</Link> covers how selling with an open notice
        generally works.
      </p>

      <h2>What happens if my Worthington house is headed to a sheriff sale?</h2>
      <p>
        You can still sell before the sale date, and doing so usually protects your credit better than letting the sale happen.
        Talk to a lawyer early and move fast.
      </p>
      <p>
        According to the{" "}
        <a href="https://sheriff.franklincountyohio.gov/Services/Real-Estate-Sales" target="_blank" rel="noopener">Franklin County Sheriff</a>,
        sales are held every Friday at 9:00 a.m., online by default. Bids start at two-thirds of the appraised value unless a
        court directs otherwise, and every sale is &ldquo;Buyer Beware.&rdquo; Properties are open for bidding at least seven
        days before the sale. Read{" "}
        <Link href="/stop-foreclosure-columbus">our foreclosure guide</Link> for the options before the sale and the role a
        cash sale can play.
      </p>

      <h2>What is Worthington like, and does that change how I should sell?</h2>
      <p>
        It can. Worthington is one of the older communities around Columbus. Per Wikipedia, the Scioto Company bought about
        16,000 acres here in 1802 and the first settler arrived in 1803. Landmarks include the Aurora Buttles House (built 1818),
        the Louis Noble House (1863) and a building at 679-681 High Street described as the oldest commercial building in
        continuous use in the state.
      </p>
      <p>
        A move-in-ready home close to those older streets may sell well on the open market. A house with a failing roof,
        outdated wiring or years of deferred work is where a cash sale tends to make more sense, because you skip repairs, showings
        and a buyer&rsquo;s inspection renegotiation.
      </p>

      <h2>Should I fix things before selling a Worthington house?</h2>
      <p>
        Only if the repairs will clearly pay for themselves and you have the time and cash to do them. For many owners they
        won&rsquo;t. A new roof or furnace costs money up front, takes weeks to schedule, and a buyer&rsquo;s inspector may
        still ask for more.
      </p>
      <p>
        With us, you skip that. We buy as-is, so the cost and the waiting come off your plate. The tradeoff is that a cash
        offer accounts for the work the house needs, which is why we explain our math on the{" "}
        <Link href="/how-we-calculate-cash-offers">cash offer page</Link>. If the house is already in good shape, ask an agent
        what it would list for and compare.
      </p>
      <p>
        Other situations that bring Worthington owners to us include a divorce where the house has to be sold quickly (see our{" "}
        <Link href="/sell-house-during-divorce-columbus">divorce guide</Link>), a tax lien or unpaid taxes (see the{" "}
        <Link href="/sell-house-tax-liens-columbus">tax lien guide</Link>), and a house left empty after a move or a death (see the{" "}
        <Link href="/sell-vacant-house-columbus">vacant house guide</Link>).
      </p>

      <h2>How does a cash sale to Columbus Home Buyers work?</h2>
      <ol>
        <li><strong>Tell us about the house.</strong> Use the <a href="/#offer">offer form</a> or call (614) 490-1163. We&rsquo;re open 7 days, 8am to 8pm.</li>
        <li><strong>Get your cash offer.</strong> We send a no-obligation offer within 24 hours.</li>
        <li><strong>Close when you choose.</strong> We can close in as little as 7 days, and most closings take 7 to 14. We pay all normal closing costs, with no fees or commissions.</li>
      </ol>
      <p>
        See <Link href="/how-we-calculate-cash-offers">how we calculate cash offers</Link> for the reasoning behind a number.
      </p>

      <h2>Is a cash sale the right choice for my Worthington home?</h2>
      <p>
        Not always. If the house is in good shape and you can wait a few months, a listing with an agent may bring a higher
        price. A cash sale fits when speed, condition or a hard situation matters more than the top dollar.
      </p>
      <p>
        Compare the routes in our{" "}
        <Link href="/cash-buyer-vs-agent-vs-ibuyer">cash buyer vs. agent vs. iBuyer guide</Link>, and check any buyer,
        including us, against the{" "}
        <Link href="/cash-home-buyer-scams">cash buyer scam checklist</Link>. Nearby, we also buy in{" "}
        <Link href="/we-buy-houses-dublin">Dublin</Link>.
      </p>
    </GuidePage>
  );
}
