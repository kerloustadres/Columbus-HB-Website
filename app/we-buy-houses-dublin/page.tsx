import type { Metadata } from "next";
import Link from "next/link";
import GuidePage from "@/components/GuidePage";

export const metadata: Metadata = {
  title: "We Buy Houses in Dublin, OH for Cash",
  description:
    "Sell your Dublin, Ohio house for cash with no repairs or fees. How Dublin code compliance, short-term rental rules and its three counties affect a sale.",
  alternates: { canonical: "/we-buy-houses-dublin" },
  openGraph: { url: "/we-buy-houses-dublin", title: "We Buy Houses in Dublin, OH for Cash | Columbus Home Buyers" },
};

const FAQS = [
  {
    q: "Do you buy expensive homes in Dublin, or only fixer-uppers?",
    a: "We make offers on houses in any condition, from dated homes that need work to well-kept ones. Every offer is written for that specific house and its condition. See how we calculate cash offers for the details.",
  },
  {
    q: "Do I have to fix anything before selling my Dublin house to you?",
    a: "No. We buy as-is. You don't have to make repairs, clean out the house or clear up open code issues first.",
  },
  {
    q: "Who pays closing costs?",
    a: "We pay all normal closing costs. There are no fees or commissions taken out of your offer.",
  },
];

const SOURCES = [
  { label: "City of Dublin: Code Compliance & Enforcement (notice periods, mowing rules, short-term rentals)", url: "https://dublinohiousa.gov/code-compliance/" },
  { label: "City of Dublin: Taxation (county auditors that collect Dublin property taxes)", url: "https://dublinohiousa.gov/taxation/" },
  { label: "Dublin, Ohio (Wikipedia): Historic Dublin, Bridge Street District, Muirfield Village, school districts", url: "https://en.wikipedia.org/wiki/Dublin,_Ohio" },
  { label: "Franklin County Probate Court: directory of Ohio probate courts", url: "https://probate.franklincountyohio.gov/about/ohio-probate-courts" },
  { label: "Franklin County Sheriff: Real Estate Sales", url: "https://sheriff.franklincountyohio.gov/Services/Real-Estate-Sales" },
  { label: "Franklin County Auditor: Rental Registration (O.R.C. 5323.02)", url: "https://auditor.franklincountyohio.gov/Real-Estate/Rental-Registration" },
];

export default function Page() {
  return (
    <GuidePage
      slug="we-buy-houses-dublin"
      h1="We Buy Houses in Dublin, Ohio for Cash"
      answer="Columbus Home Buyers buys Dublin houses for cash in any condition, including homes with tenants, code violations or estate issues. You get a no-obligation offer within 24 hours, pay no fees or commissions, and choose your closing date. Dublin spans Franklin, Delaware and Union counties, so the right county offices depend on your address."
      faqs={FAQS}
      sources={SOURCES}
    >
      <h2>Can I sell my Dublin house with a tenant in it?</h2>
      <p>
        Yes. We buy rentals with tenants in place. You don&rsquo;t need to end the lease or wait for the unit to be empty.
      </p>
      <p>
        If you&rsquo;re a landlord tired of late rent or damage, this can be the simplest exit. If the house is in the Franklin County part of Dublin, Ohio law (O.R.C. 5323.02) also requires
        rental owners to register with the{" "}
        <a href="https://auditor.franklincountyohio.gov/Real-Estate/Rental-Registration" target="_blank" rel="noopener">Franklin County Auditor</a>,
        and the auditor&rsquo;s office says unregistered rentals can be fined $150 per tax year.
      </p>

      <h2>Can I sell my house if Dublin Code Compliance sent me a notice?</h2>
      <p>
        Yes. We buy houses with open code violations, and you don&rsquo;t have to fix them before you sell.
      </p>
      <p>
        Here is how the city describes its process on its{" "}
        <a href="https://dublinohiousa.gov/code-compliance/" target="_blank" rel="noopener">Code Compliance &amp; Enforcement page</a>:
      </p>
      <ul>
        <li>Complaints come in by phone, in person, in writing or from city inspectors. Each one is investigated first.</li>
        <li>Most notice letters give 10 days to fix the problem. More time may be granted in unusual cases.</li>
        <li>Inspectors usually re-check within five business days after the deadline.</li>
        <li>If the violation is still there, the City Prosecutor can take it to Mayor&rsquo;s Court.</li>
        <li>From March 1 to October 31, inspectors check vacant and undeveloped property for grass and weeds over 6 inches. If the owner doesn&rsquo;t mow, the city hires a contractor and bills the owner.</li>
      </ul>
      <p>
        If you can&rsquo;t keep up with a vacant house or an out-of-town property, those notices add up. Selling as-is ends them.
      </p>

      <h2>What if I&rsquo;ve been renting my Dublin house short-term?</h2>
      <p>
        Dublin has strict short-term rental rules. If they no longer work for you, selling is an option, and we buy the house as-is.
      </p>
      <p>
        According to the city, short-term rental hosts must register each year before listing (a $225 fee, valid through
        December 31). Rentals are limited to two weeks per calendar year, in up to two stays of up to seven days each. Failing
        to register can bring a $250 fine for a first offense.
      </p>

      <h2>Which county handles my Dublin property?</h2>
      <p>
        The city&rsquo;s{" "}
        <a href="https://dublinohiousa.gov/taxation/" target="_blank" rel="noopener">taxation page</a> says the Franklin, Union
        and Delaware County auditors collect property taxes for Dublin. Your tax bill shows which one is yours.
      </p>
      <div className="table-wrap">
        <table>
          <caption>County offices for Dublin homeowners</caption>
          <thead>
            <tr>
              <th scope="col">County</th>
              <th scope="col">Probate court (estates)</th>
              <th scope="col">Foreclosure sales</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Franklin</td>
              <td><a href="https://probate.franklincountyohio.gov/" target="_blank" rel="noopener">Franklin County Probate Court</a></td>
              <td><a href="https://sheriff.franklincountyohio.gov/Services/Real-Estate-Sales" target="_blank" rel="noopener">Franklin County Sheriff</a>, online Fridays at 9:00 a.m.</td>
            </tr>
            <tr>
              <td>Delaware</td>
              <td><a href="https://probate.co.delaware.oh.us/" target="_blank" rel="noopener">Delaware County Probate Court</a></td>
              <td>Delaware County Sheriff</td>
            </tr>
            <tr>
              <td>Union</td>
              <td><a href="https://www.unioncountyohio.gov/probate-court-49178" target="_blank" rel="noopener">Union County Probate Court</a></td>
              <td>Union County Sheriff</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        This matters most for inherited houses and foreclosures. Our guides on{" "}
        <Link href="/sell-inherited-house-columbus">selling an inherited house</Link> and{" "}
        <Link href="/stop-foreclosure-columbus">facing foreclosure</Link> explain each process step by step.
      </p>

      <h2>How does a cash sale to Columbus Home Buyers work?</h2>
      <ol>
        <li><strong>Tell us about your property.</strong> Use the <a href="/#offer">offer form</a> or call (614) 490-1163. It takes less than two minutes.</li>
        <li><strong>Get your cash offer.</strong> We evaluate the house and send a no-obligation offer within 24 hours.</li>
        <li><strong>Close on your timeline.</strong> Pick your closing date. We can close in as little as 7 days, and most closings take 7 to 14.</li>
      </ol>
      <p>
        Our Price Lock Guarantee means the offer doesn&rsquo;t drop after we see the house. See{" "}
        <Link href="/how-we-calculate-cash-offers">how we calculate cash offers</Link> for the numbers behind it.
      </p>

      <h2>Is a cash offer right for a Dublin home?</h2>
      <p>
        Not always. A well-kept home near Historic Dublin, the Bridge Street District along the Scioto River or Muirfield Village
        may sell well through an agent if you have time to prepare and show it.
      </p>
      <p>
        A cash sale fits better when the house needs major work, the timing is tight, or you&rsquo;re dealing with a divorce,
        relocation or estate. Compare the options in our{" "}
        <Link href="/cash-buyer-vs-agent-vs-ibuyer">cash buyer vs. agent vs. iBuyer guide</Link>. We typically don&rsquo;t buy
        houses that are currently listed. Whoever you choose, vet them with our{" "}
        <Link href="/cash-home-buyer-scams">cash buyer scam checklist</Link>.
      </p>
    </GuidePage>
  );
}
