import type { Metadata } from "next";
import Link from "next/link";
import GuidePage from "@/components/GuidePage";

export const metadata: Metadata = {
  title: "We Buy Houses for Cash in Westerville",
  description:
    "Sell your Westerville house for cash, as-is. What the Franklin/Delaware county line means for probate, taxes and foreclosure, plus how our offer works.",
  alternates: { canonical: "/we-buy-houses-westerville" },
  openGraph: { url: "/we-buy-houses-westerville", title: "We Buy Houses in Westerville, OH for Cash | Columbus Home Buyers" },
};

const FAQS = [
  {
    q: "Do you buy houses on the Delaware County side of Westerville?",
    a: "Yes. We make cash offers on houses in both the Franklin County and Delaware County parts of Westerville. The county only changes which offices handle the paperwork, not how our offer works.",
  },
  {
    q: "Can I sell my Westerville house if it is already listed with an agent?",
    a: "We typically don't buy houses that are currently listed. If your listing has expired or you've ended it, we're happy to look at the house.",
  },
  {
    q: "Will your offer drop after you see the house?",
    a: "No. Our Price Lock Guarantee means the offer we give you doesn't go down after we walk through the house.",
  },
  {
    q: "How fast can you close on a Westerville house?",
    a: "We can close in as little as 7 days, and most of our closings happen in 7 to 14 days. You pick the date, so you can also take longer if you need it.",
  },
];

const SOURCES = [
  { label: "Westerville, Ohio (Wikipedia): counties, Uptown Westerville Historic District, schools", url: "https://en.wikipedia.org/wiki/Westerville,_Ohio" },
  { label: "Franklin County Probate Court", url: "https://probate.franklincountyohio.gov/" },
  { label: "Franklin County Probate Court: directory of Ohio probate courts (Delaware County entry)", url: "https://probate.franklincountyohio.gov/about/ohio-probate-courts" },
  { label: "Franklin County Sheriff: Real Estate Sales", url: "https://sheriff.franklincountyohio.gov/Services/Real-Estate-Sales" },
  { label: "Franklin County Auditor: Rental Registration (O.R.C. 5323.02)", url: "https://auditor.franklincountyohio.gov/Real-Estate/Rental-Registration" },
  { label: "Franklin County Treasurer: FAQs (2026 due dates, payment plans)", url: "https://treasurer.franklincountyohio.gov/About/FAQs" },
];

export default function Page() {
  return (
    <GuidePage
      slug="we-buy-houses-westerville"
      h1="We Buy Houses in Westerville, Ohio for Cash"
      answer="Yes, Columbus Home Buyers makes cash offers on Westerville houses in any condition. You get a written, no-obligation offer within 24 hours. We pay normal closing costs, charge no fees or commissions, and can close in as little as 7 days. Westerville sits in both Franklin and Delaware counties, which decides which offices handle probate, taxes and foreclosure."
      faqs={FAQS}
      sources={SOURCES}
    >
      <h2>Which county is my Westerville house in, and why does it matter?</h2>
      <p>
        Westerville is split between Franklin County and Delaware County. Your county decides which probate court, sheriff,
        auditor and treasurer you deal with.
      </p>
      <p>
        Most of the time you won&rsquo;t notice. It starts to matter when something goes wrong: a parent passes away, a tax
        bill goes unpaid, or the lender files for foreclosure. Your property tax bill names the county. So does the parcel
        record on the county auditor&rsquo;s website.
      </p>

      <div className="table-wrap">
        <table>
          <caption>Who handles what, by the county your Westerville house is in</caption>
          <thead>
            <tr>
              <th scope="col">Situation</th>
              <th scope="col">Franklin County side</th>
              <th scope="col">Delaware County side</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Estate of someone who lived there</td>
              <td><a href="https://probate.franklincountyohio.gov/" target="_blank" rel="noopener">Franklin County Probate Court</a></td>
              <td><a href="https://probate.co.delaware.oh.us/" target="_blank" rel="noopener">Delaware County Probate Court</a></td>
            </tr>
            <tr>
              <td>Foreclosure sale</td>
              <td><a href="https://sheriff.franklincountyohio.gov/Services/Real-Estate-Sales" target="_blank" rel="noopener">Franklin County Sheriff</a>, online</td>
              <td>Delaware County Sheriff</td>
            </tr>
            <tr>
              <td>Property value and tax bill</td>
              <td>Franklin County Auditor and Treasurer</td>
              <td>Delaware County Auditor and Treasurer</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>I inherited a house in Westerville. Where does probate happen?</h2>
      <p>
        Probate is usually opened in the county where the person who died lived. For a Westerville home, that means either the
        Franklin County or the Delaware County probate court.
      </p>
      <p>
        You can often get a cash offer while the estate is still open. The executor signs once the court allows it. We buy
        inherited houses as-is, so you don&rsquo;t have to fix the roof or update the kitchen first.
        Our <Link href="/sell-inherited-house-columbus">guide to selling an inherited house</Link> walks through the probate
        steps in more detail.
      </p>

      <h2>I&rsquo;m behind on my mortgage. How do Westerville foreclosures work?</h2>
      <p>
        Ohio foreclosures go through the courts, and the house is sold at a sheriff&rsquo;s sale in the county where it sits.
        You can still sell on your own before that sale date.
      </p>
      <p>
        On the Franklin County side, the sheriff holds sales online every Friday at 9:00 a.m. Properties are advertised in
        the Columbus Dispatch for three weeks, starting five weeks before the sale. On the Delaware County side, the Delaware
        County Sheriff handles the sale. If you&rsquo;ve received foreclosure papers, read our page on{" "}
        <Link href="/stop-foreclosure-columbus">facing foreclosure in Columbus</Link> and call us early. More time means more
        options.
      </p>

      <h2>Can I sell a Westerville rental with tenants still living there?</h2>
      <p>
        Yes. We buy rentals with tenants in place, so you don&rsquo;t have to wait for a lease to end or ask anyone to move.
      </p>
      <p>
        One thing to know if the house is on the Franklin County side: Ohio law (O.R.C. 5323.02) requires owners of residential
        rental property to register it with the{" "}
        <a href="https://auditor.franklincountyohio.gov/Real-Estate/Rental-Registration" target="_blank" rel="noopener">Franklin County Auditor</a>.
        The auditor&rsquo;s office says a property that isn&rsquo;t registered can be fined $150 per tax year. A new owner has
        60 days after the transfer to file. If you own a rental on the Delaware County side, ask the Delaware County Auditor how
        registration works there.
      </p>

      <h2>What if I&rsquo;m behind on property taxes?</h2>
      <p>
        Late property taxes pick up penalties and interest, and a tax lien goes with the house. We buy houses with tax liens,
        and back taxes are paid off at closing from the sale.
      </p>
      <p>
        In Franklin County, the 2026 due dates moved to March 2 for the first half and July 20 for the second half. The
        Franklin County Treasurer also offers payment plans for delinquent taxes. If you want to keep the house, call the
        treasurer first. If you&rsquo;d rather sell, we can show you what you&rsquo;d walk away with.
      </p>

      <h2>How does selling to Columbus Home Buyers work?</h2>
      <ol>
        <li><strong>Tell us about the house.</strong> Fill out the <a href="/#offer">offer form</a> or call (614) 490-1163. It takes about two minutes.</li>
        <li><strong>Get your cash offer.</strong> We review the house and send a no-obligation cash offer within 24 hours.</li>
        <li><strong>Close when you want.</strong> Accept the offer and pick your closing date. We can close in as little as 7 days.</li>
      </ol>
      <p>
        We buy as-is, pay the normal closing costs and charge no fees or commissions. Want to see the math? Here&rsquo;s{" "}
        <Link href="/how-we-calculate-cash-offers">how we calculate cash offers</Link>.
      </p>

      <h2>Should I list my Westerville house instead?</h2>
      <p>
        If the house is in good shape and you have time, listing with an agent often brings a higher price. A cash sale makes
        more sense when repairs, a deadline or a hard situation make a listing difficult.
      </p>
      <p>
        A move-in-ready house near Uptown Westerville or Otterbein University usually draws buyers on the open market. A house
        that needs a new roof, has a tenant who won&rsquo;t cooperate or is tied up in an estate is harder. The question is
        whether you want to prepare, show and wait. Our{" "}
        <Link href="/cash-buyer-vs-agent-vs-ibuyer">cash buyer vs. agent vs. iBuyer comparison</Link> lays out the trade-offs.
        And whoever you talk to, check them first with our{" "}
        <Link href="/cash-home-buyer-scams">checklist for spotting cash buyer scams</Link>.
      </p>
    </GuidePage>
  );
}
