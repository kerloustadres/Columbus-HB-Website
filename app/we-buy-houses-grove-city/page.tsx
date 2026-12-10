import type { Metadata } from "next";
import Link from "next/link";
import GuidePage from "@/components/GuidePage";

export const metadata: Metadata = {
  title: "We Buy Houses for Cash in Grove City",
  description:
    "Sell your Grove City, Ohio house for cash, as-is. What to know about Franklin County taxes, sheriff sales and city code requests before you sell.",
  alternates: { canonical: "/we-buy-houses-grove-city" },
  openGraph: { url: "/we-buy-houses-grove-city", title: "We Buy Houses in Grove City, OH for Cash | Columbus Home Buyers" },
};

const FAQS = [
  {
    q: "Do you buy houses in Grove City that need a lot of work?",
    a: "Yes. We buy houses as-is in any condition, including fire damage, structural damage and long-vacant homes. You don't make any repairs.",
  },
  {
    q: "Can I sell if I owe more than the house is worth?",
    a: "Low equity is one of the situations we work with. Tell us what you owe and we'll show you the numbers honestly, even if a cash sale isn't the right fit.",
  },
  {
    q: "Do you charge any fees?",
    a: "No. There are no fees or commissions, and we pay all normal closing costs.",
  },
];

const SOURCES = [
  { label: "Grove City, Ohio (Wikipedia): located in Franklin County", url: "https://en.wikipedia.org/wiki/Grove_City,_Ohio" },
  { label: "City of Grove City: code enforcement and zoning moved to the GovWell portal (Aug. 3, 2026)", url: "https://www.grovecityohio.gov/CivicAlerts.aspx?AID=289" },
  { label: "City of Grove City: Broadway Live project information", url: "https://www.grovecityohio.gov/678/Broadway-Live-Project-Information" },
  { label: "Franklin County Treasurer: FAQs (2026 due dates, penalties, payment plans)", url: "https://treasurer.franklincountyohio.gov/About/FAQs" },
  { label: "Franklin County Sheriff: Real Estate Sales", url: "https://sheriff.franklincountyohio.gov/Services/Real-Estate-Sales" },
  { label: "Franklin County Probate Court", url: "https://probate.franklincountyohio.gov/" },
  { label: "Franklin County Auditor: Rental Registration (O.R.C. 5323.02)", url: "https://auditor.franklincountyohio.gov/Real-Estate/Rental-Registration" },
];

export default function Page() {
  return (
    <GuidePage
      slug="we-buy-houses-grove-city"
      h1="We Buy Houses in Grove City, Ohio for Cash"
      answer="Columbus Home Buyers buys houses in Grove City for cash, in any condition. You get a no-obligation written offer within 24 hours, with no fees, no commissions and normal closing costs paid by us. Grove City is in Franklin County, so its county courts, sheriff and treasurer handle estates, foreclosures and property taxes."
      faqs={FAQS}
      sources={SOURCES}
    >
      <h2>Why do Grove City homeowners sell for cash?</h2>
      <p>
        Usually because something makes a normal listing hard: repairs, a deadline, money trouble or a family change. Here are
        the situations we see and where to read more.
      </p>
      <div className="table-wrap">
        <table>
          <caption>Common reasons to sell a Grove City house for cash</caption>
          <thead>
            <tr>
              <th scope="col">Your situation</th>
              <th scope="col">What we do</th>
              <th scope="col">Read more</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Foreclosure or behind on payments</td>
              <td>Close before the sheriff&rsquo;s sale date if the timing works</td>
              <td><Link href="/stop-foreclosure-columbus">Facing foreclosure</Link></td>
            </tr>
            <tr>
              <td>Inherited house</td>
              <td>Buy as-is, during or after probate</td>
              <td><Link href="/sell-inherited-house-columbus">Selling an inherited house</Link></td>
            </tr>
            <tr>
              <td>Tax liens or back taxes</td>
              <td>Liens are paid from the sale at closing</td>
              <td>See below</td>
            </tr>
            <tr>
              <td>Rental with problem tenants</td>
              <td>Buy with tenants in place</td>
              <td>See below</td>
            </tr>
            <tr>
              <td>Fire, structural damage or code violations</td>
              <td>Buy as-is, no repairs</td>
              <td><Link href="/how-we-calculate-cash-offers">How offers are calculated</Link></td>
            </tr>
            <tr>
              <td>Divorce, relocation or financial hardship</td>
              <td>Close on the date you choose</td>
              <td><Link href="/cash-buyer-vs-agent-vs-ibuyer">Cash vs. agent vs. iBuyer</Link></td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>I&rsquo;m behind on property taxes. What happens next?</h2>
      <p>
        Unpaid taxes build penalties and interest, and the debt stays attached to the house. You can set up a payment plan with
        the county or sell and pay the taxes off at closing.
      </p>
      <p>
        Grove City is in Franklin County, so your bill comes from the{" "}
        <a href="https://treasurer.franklincountyohio.gov/About/FAQs" target="_blank" rel="noopener">Franklin County Treasurer</a>.
        For 2026, the treasurer moved the first-half due date to March 2 and the second-half date to July 20. Taxes paid after
        July 20, 2026 pick up penalty and interest, even if you never got the bill. The treasurer offers delinquent tax payment
        plans. If the plan isn&rsquo;t realistic, a cash sale can clear the balance.
      </p>

      <h2>When is the sheriff&rsquo;s sale for a Grove City foreclosure?</h2>
      <p>
        Franklin County holds sheriff&rsquo;s sales online every Friday at 9:00 a.m. Your sale date will be in the court papers
        and in the newspaper ad.
      </p>
      <p>
        According to the{" "}
        <a href="https://sheriff.franklincountyohio.gov/Services/Real-Estate-Sales" target="_blank" rel="noopener">Franklin County Sheriff</a>,
        properties are advertised in the Columbus Dispatch for three weeks in a row, starting five weeks before the sale. Sales
        aren&rsquo;t held on federal holidays. A private sale has to close before that date. Call us as soon as you know you&rsquo;re
        behind, not the week of the sale.
      </p>

      <h2>Can I sell my Grove City rental with tenants still in it?</h2>
      <p>
        Yes. We buy rentals with tenants in place, including tenants who are behind on rent.
      </p>
      <p>
        Franklin County rental owners also have a paperwork duty. Under O.R.C. 5323.02, residential rental property must be
        registered with the{" "}
        <a href="https://auditor.franklincountyohio.gov/Real-Estate/Rental-Registration" target="_blank" rel="noopener">Franklin County Auditor</a>.
        The auditor says unregistered properties can be fined $150 per tax year.
      </p>

      <h2>What if the city has a code complaint on my house?</h2>
      <p>
        We buy houses with open code issues as-is. You don&rsquo;t need to resolve the complaint before selling to us.
      </p>
      <p>
        Grove City moved its code enforcement and zoning permit requests to an online GovWell portal in August 2026. The{" "}
        <a href="https://www.grovecityohio.gov/CivicAlerts.aspx?AID=289" target="_blank" rel="noopener">city&rsquo;s announcement</a>{" "}
        says residents and contractors can submit requests, track their status and find information there. If you&rsquo;ve
        received a notice, the portal is where to check where the case stands.
      </p>

      <h2>How does selling to Columbus Home Buyers work?</h2>
      <ol>
        <li><strong>Tell us about your property.</strong> Fill out the <a href="/#offer">offer form</a> or call (614) 490-1163. It takes under two minutes.</li>
        <li><strong>Get your cash offer.</strong> We evaluate the house and send a no-obligation offer within 24 hours.</li>
        <li><strong>Close on your timeline.</strong> Choose your closing date. We can close in as little as 7 days.</li>
      </ol>
      <p>
        Our Price Lock Guarantee means the offer won&rsquo;t drop after we see the house. We typically don&rsquo;t buy homes that
        are currently listed with an agent.
      </p>

      <h2>Would I get more by listing my Grove City house?</h2>
      <p>
        Often, yes, if the house is in good shape and you can wait. A cash sale trades some price for speed, certainty and no
        repairs.
      </p>
      <p>
        Grove City&rsquo;s Town Center is changing. The city has approved support for Broadway Live, a planned mixed-use project
        with 150 apartments, a food hall and shops where Broadway meets Columbus Street. Interest in the area may help a
        well-kept listing. It doesn&rsquo;t fix a leaking roof or a foreclosure deadline. If you&rsquo;re weighing offers, check
        any buyer against our <Link href="/cash-home-buyer-scams">cash buyer scam checklist</Link>.
      </p>
    </GuidePage>
  );
}
