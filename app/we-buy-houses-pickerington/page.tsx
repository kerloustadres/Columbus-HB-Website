import type { Metadata } from "next";
import Link from "next/link";
import GuidePage from "@/components/GuidePage";

export const metadata: Metadata = {
  title: "We Buy Houses in Pickerington, OH",
  description:
    "Sell your Pickerington, Ohio house for cash as-is. See how Fairfield and Franklin county offices, rentals, foreclosure and probate affect a Pickerington sale.",
  alternates: { canonical: "/we-buy-houses-pickerington" },
  openGraph: { url: "/we-buy-houses-pickerington", title: "We Buy Houses in Pickerington, OH | Columbus Home Buyers" },
};

const FAQS = [
  {
    q: "Do you buy houses in the Franklin County side of Pickerington too?",
    a: "Yes. We buy in Pickerington whichever county the house is in. Only the county offices you deal with change, not how we buy.",
  },
  {
    q: "Do I have to clean out or repair the house before you make an offer?",
    a: "No. We buy as-is in any condition. You don't have to make repairs or clean the house out first.",
  },
  {
    q: "What does it cost me to sell to Columbus Home Buyers?",
    a: "There are no fees or commissions, and we pay all normal closing costs. The offer we give you is what you work from.",
  },
  {
    q: "Can I pick my closing date?",
    a: "Yes. You choose the date. We can close in as little as 7 days, and most closings take 7 to 14.",
  },
];

const SOURCES = [
  { label: "Pickerington, Ohio (Wikipedia): Fairfield and Franklin counties, Olde Pickerington Village, history, parks, school district", url: "https://en.wikipedia.org/wiki/Pickerington,_Ohio" },
  { label: "Franklin County Probate Court: directory of Ohio probate courts (Fairfield County Probate Court address and phone)", url: "https://probate.franklincountyohio.gov/about/ohio-probate-courts" },
  { label: "Franklin County Sheriff: Real Estate Sales (schedule, online bidding, starting bids, payment terms)", url: "https://sheriff.franklincountyohio.gov/Services/Real-Estate-Sales" },
  { label: "Franklin County Auditor: Rental Registration (O.R.C. 5323.02, $150 fine per tax year)", url: "https://auditor.franklincountyohio.gov/Real-Estate/Rental-Registration" },
];

export default function Page() {
  return (
    <GuidePage
      slug="we-buy-houses-pickerington"
      h1="We Buy Houses in Pickerington, Ohio for Cash"
      answer="Columbus Home Buyers buys Pickerington houses for cash in any condition, including homes with tenants, code violations or estate issues. You get a no-obligation offer within 24 hours, pay no fees or commissions, and choose your closing date. Pickerington sits in both Fairfield and Franklin counties, so the county offices that apply depend on your address."
      faqs={FAQS}
      sources={SOURCES}
    >
      <h2>Which county is my Pickerington house in?</h2>
      <p>
        Pickerington is in two counties, Fairfield and Franklin, according to{" "}
        <a href="https://en.wikipedia.org/wiki/Pickerington,_Ohio" target="_blank" rel="noopener">Wikipedia</a>. Your property tax bill shows which one your parcel belongs to.
      </p>
      <p>
        That matters when something official is involved, like a foreclosure sale, an estate or a rental registration. Each county has its own offices.
      </p>
      <div className="table-wrap">
        <table>
          <caption>County offices for Pickerington homeowners</caption>
          <thead>
            <tr>
              <th scope="col">County</th>
              <th scope="col">Probate court (estates)</th>
              <th scope="col">Foreclosure sales</th>
              <th scope="col">Rental registration</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Fairfield</td>
              <td><a href="https://www.fairfieldcountyprobate.com/" target="_blank" rel="noopener">Fairfield County Probate Court</a>, 224 E. Main St., Lancaster, (740) 652-7464</td>
              <td>Fairfield County Sheriff&rsquo;s Office</td>
              <td>Ask the Fairfield County Auditor</td>
            </tr>
            <tr>
              <td>Franklin</td>
              <td><a href="https://probate.franklincountyohio.gov/" target="_blank" rel="noopener">Franklin County Probate Court</a></td>
              <td><a href="https://sheriff.franklincountyohio.gov/Services/Real-Estate-Sales" target="_blank" rel="noopener">Franklin County Sheriff</a>, online Fridays at 9:00 a.m.</td>
              <td><a href="https://auditor.franklincountyohio.gov/Real-Estate/Rental-Registration" target="_blank" rel="noopener">Franklin County Auditor</a></td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>Can I sell a Pickerington house I inherited?</h2>
      <p>
        Yes, if the person handling the estate has the legal authority to sell. We buy inherited houses, including ones where the estate is still open.
      </p>
      <p>
        Estates are handled by the probate court in the county where the person lived or owned the property. The Fairfield County Probate Court is at 224 E. Main St. in Lancaster, per the{" "}
        <a href="https://probate.franklincountyohio.gov/about/ohio-probate-courts" target="_blank" rel="noopener">Ohio probate court directory</a>.
        Our guide to <Link href="/sell-inherited-house-columbus">selling an inherited house</Link> walks through who can sign, what the court has to approve and how long it can take. An Ohio attorney can tell you what applies to your estate, and{" "}
        <a href="https://www.ohiolegalhelp.org/" target="_blank" rel="noopener">Ohio Legal Help</a> lists free help if cost is a worry.
      </p>

      <h2>Can I sell my Pickerington rental with tenants in it?</h2>
      <p>
        Yes. We buy rentals with tenants in place, so you don&rsquo;t need to wait for a lease to end or the unit to empty.
      </p>
      <p>
        If your rental is on the Franklin County side, Ohio law (O.R.C. 5323.02) requires owners to register with the{" "}
        <a href="https://auditor.franklincountyohio.gov/Real-Estate/Rental-Registration" target="_blank" rel="noopener">Franklin County Auditor</a>.
        The auditor&rsquo;s page says failing to file or update the information carries a $150 fine per property for each tax year. Owners who live outside Ohio have to name an in-state contact. If your house is on the Fairfield side, ask the Fairfield County Auditor what applies to you. Our page on{" "}
        <Link href="/sell-rental-with-tenants-columbus">selling a rental with tenants</Link> covers the lease and deposit side.
      </p>

      <h2>What if my Pickerington house has code violations?</h2>
      <p>
        You can still sell it. We buy houses with open code violations, and you don&rsquo;t have to fix them first.
      </p>
      <p>
        If the city sent you a notice, keep the paper. It lists what the city wants fixed and by when, and the buyer or title company will ask to see it. If you&rsquo;re unsure what a notice means for a sale, call the city and ask what happens to an open case when ownership changes. Our guide on{" "}
        <Link href="/sell-house-code-violations-columbus">selling a house with code violations</Link> explains how we handle them, and{" "}
        <Link href="/sell-vacant-house-columbus">selling a vacant house</Link> may help if the place has been empty for a while.
      </p>

      <h2>Can I sell my Pickerington house if it&rsquo;s in foreclosure?</h2>
      <p>
        Yes, as long as there&rsquo;s time before the sheriff sale. Selling before the sale date can keep a foreclosure sale from happening.
      </p>
      <p>
        If your house is in Franklin County, the sheriff&rsquo;s office says{" "}
        <a href="https://sheriff.franklincountyohio.gov/Services/Real-Estate-Sales" target="_blank" rel="noopener">real estate sales</a> are held every Friday at 9:00 a.m., mostly online through Realauction. Bidding starts at two-thirds of the appraised value unless a court orders otherwise, and the balance is due thirty days after the sale is confirmed. For a Fairfield County house, contact the Fairfield County Sheriff&rsquo;s Office for its schedule.
      </p>
      <p>
        Read <Link href="/stop-foreclosure-columbus">our foreclosure guide</Link> for the options besides selling. Talk to an Ohio attorney before you decide, because some options have deadlines.
      </p>

      <h2>What kinds of Pickerington homes do sellers call us about?</h2>
      <p>
        Mostly houses that are hard to sell the usual way: a dated home that needs work, a rental with a bad tenant, or a house left by a family member. Pickerington itself is a mix of old and new.
      </p>
      <p>
        Wikipedia says the city began in 1815 as Jacksonville and took its present name in 1827. Its City Hall is in Olde Pickerington Village, and the city is home to Pickerington Ponds Metro Park and the AMA Motorcycle Hall of Fame near Interstate 70. Kids attend the Pickerington Local School District.
      </p>
      <p>
        We make an offer on any of these, whatever the condition. For a look at what goes into the number, see{" "}
        <Link href="/how-we-calculate-cash-offers">how we calculate cash offers</Link>.
      </p>

      <h2>How does a cash sale to Columbus Home Buyers work?</h2>
      <ol>
        <li><strong>Tell us about your property.</strong> Use the <a href="/#offer">offer form</a> or call (614) 490-1163. It takes less than two minutes.</li>
        <li><strong>Get your cash offer.</strong> We evaluate the house and send a no-obligation offer within 24 hours.</li>
        <li><strong>Close on your timeline.</strong> Pick the date. We can close in as little as 7 days, and most closings take 7 to 14.</li>
      </ol>
      <p>
        There are no repairs, cleaning, fees or commissions, and we pay all normal closing costs. Our Price Lock Guarantee means the offer doesn&rsquo;t drop after the walkthrough.
      </p>

      <h2>Is a cash offer right for a Pickerington home?</h2>
      <p>
        Not always. If your house is in good shape and you can wait a few months, listing with an agent may bring a higher price.
      </p>
      <p>
        A cash sale fits better when the house needs work, the timing is tight, or you&rsquo;re dealing with an estate, tenants or foreclosure. Compare the options in our{" "}
        <Link href="/cash-buyer-vs-agent-vs-ibuyer">cash buyer vs. agent vs. iBuyer guide</Link>. We typically don&rsquo;t buy houses that are currently listed with an agent. Whoever you choose, check them against our{" "}
        <Link href="/cash-home-buyer-scams">cash buyer scam checklist</Link>. Nearby, we also buy in <Link href="/we-buy-houses-lancaster">Lancaster</Link>, the Fairfield County seat.
      </p>
    </GuidePage>
  );
}
