import type { Metadata } from "next";
import Link from "next/link";
import GuidePage from "@/components/GuidePage";

export const metadata: Metadata = {
  title: "We Buy Houses in Lancaster, OH",
  description:
    "Sell your Lancaster, Ohio house for cash as-is. How Lancaster code enforcement and Fairfield County probate and foreclosure offices affect your sale.",
  alternates: { canonical: "/we-buy-houses-lancaster" },
  openGraph: { url: "/we-buy-houses-lancaster", title: "We Buy Houses in Lancaster, OH | Columbus Home Buyers" },
};

const FAQS = [
  {
    q: "Do you buy houses in Lancaster even though it's outside Columbus?",
    a: "Yes. Lancaster is one of the cities we serve in addition to Columbus. Call (614) 490-1163 or use the offer form and we'll send a no-obligation offer within 24 hours.",
  },
  {
    q: "Do I need to clean out the house before you buy it?",
    a: "No. We buy as-is in any condition. You don't have to make repairs or clean the house out first.",
  },
  {
    q: "Are there fees or commissions?",
    a: "No fees or commissions come out of your offer, and we pay all normal closing costs.",
  },
  {
    q: "How soon can the sale close?",
    a: "As little as 7 days. Most closings take 7 to 14, and you choose the date.",
  },
];

const SOURCES = [
  { label: "City of Lancaster, Ohio: Code Enforcement (notice periods, high grass, mowing assessments, contact, hours)", url: "https://www.lancasterohio.gov/160/Code-Enforcement" },
  { label: "City of Lancaster, Ohio: Departments (Code Enforcement department description)", url: "https://www.lancasterohio.gov/148/Departments" },
  { label: "Lancaster, Ohio (Wikipedia): Fairfield County seat, historic districts, Sherman House, Georgian Museum, Ohio Glass Museum, county fair", url: "https://en.wikipedia.org/wiki/Lancaster,_Ohio" },
  { label: "Franklin County Probate Court: directory of Ohio probate courts (Fairfield County Probate Court address and phone)", url: "https://probate.franklincountyohio.gov/about/ohio-probate-courts" },
];

export default function Page() {
  return (
    <GuidePage
      slug="we-buy-houses-lancaster"
      h1="We Buy Houses in Lancaster, Ohio for Cash"
      answer="Columbus Home Buyers buys Lancaster houses for cash in any condition, including homes with tenants, code violations, liens or estate issues. You get a no-obligation offer within 24 hours, pay no fees or commissions, and choose your closing date. Lancaster is the Fairfield County seat, so the courts and offices you may need are right in town."
      faqs={FAQS}
      sources={SOURCES}
    >
      <h2>Can I sell my Lancaster house if I got a code enforcement notice?</h2>
      <p>
        Yes. We buy Lancaster houses with open code violations, and you don&rsquo;t have to fix them before you sell.
      </p>
      <p>
        Here is how the city describes its process on its{" "}
        <a href="https://www.lancasterohio.gov/160/Code-Enforcement" target="_blank" rel="noopener">Code Enforcement page</a>:
      </p>
      <ul>
        <li>The process starts with a complaint, then an onsite inspection to decide whether there is a violation.</li>
        <li>If there is, the city mails a notice. According to the city, it gives from 3 to 30 days to repair, depending on the type of violation.</li>
        <li>After a reinspection, the city either files charges or closes the case once the problem is fixed.</li>
        <li>High grass gets a 3-day notice. If it isn&rsquo;t cut, a city contractor mows it and the cost is passed to the owner through property tax special assessments.</li>
      </ul>
      <p>
        If a house sits empty after a death or a move, or a rental isn&rsquo;t being looked after, these notices can pile up fast. Selling as-is ends them for you. Keep any notice you received, because the title company will want to see it and it shows the deadline the city set.
      </p>
      <p>
        The code enforcement office is at 104 East Main Street, Second Floor, phone 740-652-2699, open Monday to Friday, 7:30 a.m. to 4 p.m., per the city. See our guide on{" "}
        <Link href="/sell-house-code-violations-columbus">selling a house with code violations</Link>.
      </p>

      <h2>Can I sell a house I inherited in Lancaster?</h2>
      <p>
        Yes. We buy inherited houses, including ones where the estate is still open, as long as the person signing has the legal authority to sell.
      </p>
      <p>
        Lancaster is the Fairfield County seat, so the{" "}
        <a href="https://www.fairfieldcountyprobate.com/" target="_blank" rel="noopener">Fairfield County Probate Court</a>{" "}
        is in town at 224 E. Main St., phone (740) 652-7464, according to the{" "}
        <a href="https://probate.franklincountyohio.gov/about/ohio-probate-courts" target="_blank" rel="noopener">Ohio probate court directory</a>.
        If the owner lived elsewhere but owned the house here, ask the court which county handles the estate.
      </p>
      <p>
        Our guide to <Link href="/sell-inherited-house-columbus">selling an inherited house</Link> covers the steps and what can slow things down. An Ohio attorney can tell you what your estate requires, and{" "}
        <a href="https://www.ohiolegalhelp.org/" target="_blank" rel="noopener">Ohio Legal Help</a> lists free help.
      </p>

      <h2>What if I&rsquo;m behind on my mortgage or taxes on a Lancaster house?</h2>
      <p>
        You can still sell, but timing matters. If a foreclosure case has been filed, the sooner you call, the more options you have.
      </p>
      <p>
        Foreclosure sales for Fairfield County houses go through the county sheriff&rsquo;s office in Lancaster. Contact that office for its current schedule, since we can&rsquo;t promise dates for a county we don&rsquo;t run. Our guides on{" "}
        <Link href="/stop-foreclosure-columbus">stopping foreclosure</Link> and{" "}
        <Link href="/sell-house-tax-liens-columbus">selling a house with tax liens</Link> explain the choices. This is not legal advice. Talk to an Ohio attorney, or try Ohio Legal Help, before you decide.
      </p>

      <h2>Can I sell my Lancaster rental with tenants in it?</h2>
      <p>
        Yes. We buy rentals with tenants in place, so you don&rsquo;t have to wait for a lease to end.
      </p>
      <p>
        Ask the city and the Fairfield County Auditor whether any rental registration rules apply to your property. Our page on{" "}
        <Link href="/sell-rental-with-tenants-columbus">selling a rental with tenants</Link> covers leases and deposits.
      </p>

      <h2>What is Lancaster like for a seller?</h2>
      <p>
        Lancaster is an older city with real history, which can matter when a house is old and needs work.
      </p>
      <p>
        Per Wikipedia, it was founded as a village in 1800 and incorporated in 1831. It has three national historic districts and sites like the Sherman House, birthplace of General William Tecumseh Sherman, the Georgian Museum and the Ohio Glass Museum downtown. The Fairfield County Fair is held each October. Older houses are often where repairs cost the most, which is one reason sellers here choose an as-is sale. We also buy in nearby <Link href="/we-buy-houses-pickerington">Pickerington</Link>.
      </p>

      <h2>How does a cash sale to Columbus Home Buyers work?</h2>
      <ol>
        <li><strong>Tell us about your property.</strong> Use the <a href="/#offer">offer form</a> or call (614) 490-1163. It takes less than two minutes.</li>
        <li><strong>Get your cash offer.</strong> We evaluate the house and send a no-obligation offer within 24 hours.</li>
        <li><strong>Close on your timeline.</strong> Pick the date. We can close in as little as 7 days, and most closings take 7 to 14.</li>
      </ol>
      <p>
        There are no repairs, cleaning, fees or commissions, and we pay all normal closing costs. Our Price Lock Guarantee means the offer doesn&rsquo;t drop after the walkthrough. See{" "}
        <Link href="/how-we-calculate-cash-offers">how we calculate cash offers</Link>.
      </p>

      <h2>Is a cash offer the best way to sell in Lancaster?</h2>
      <p>
        Not always. A house in good shape, with time to list it, may bring more through an agent.
      </p>
      <p>
        Cash fits better when the house needs major work, the timing is tight, or you&rsquo;re dealing with an estate, tenants or code notices. Compare the options in our{" "}
        <Link href="/cash-buyer-vs-agent-vs-ibuyer">cash buyer vs. agent vs. iBuyer guide</Link>. We typically don&rsquo;t buy houses currently listed with an agent. Check any buyer against our{" "}
        <Link href="/cash-home-buyer-scams">cash buyer scam checklist</Link>.
      </p>
    </GuidePage>
  );
}
