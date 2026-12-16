import type { Metadata } from "next";
import Link from "next/link";
import GuidePage from "@/components/GuidePage";

export const metadata: Metadata = {
  title: "We Buy Houses in New Albany, OH",
  description:
    "Sell your New Albany, Ohio house for cash with no repairs, fees or commissions. How Franklin and Licking county offices and city zoning rules fit in.",
  alternates: { canonical: "/we-buy-houses-new-albany" },
  openGraph: { url: "/we-buy-houses-new-albany", title: "We Buy Houses in New Albany, OH | Columbus Home Buyers" },
};

const FAQS = [
  {
    q: "Do you buy houses in New Albany subdivisions like The Farms or Keswick?",
    a: "We make offers on houses in any condition, in any neighborhood we serve. Each offer is written for the specific house. If the neighborhood has an HOA, ask us how that is handled when you call.",
  },
  {
    q: "Do I have to fix a zoning or maintenance notice before selling?",
    a: "No. We buy as-is, so you don't have to repair, clean out or clear open notices before you sell to us.",
  },
  {
    q: "How fast can a New Albany sale close?",
    a: "We can close in as little as 7 days, and most closings take 7 to 14. You pick the date.",
  },
];

const SOURCES = [
  { label: "New Albany, Ohio (Wikipedia): mostly Franklin County with a small part in Licking County, founding, subdivisions, school district", url: "https://en.wikipedia.org/wiki/New_Albany,_Ohio" },
  { label: "City of New Albany: Zoning (zoning officer investigates property maintenance complaints; Property Maintenance Code is Chapter 1330)", url: "https://newalbanyohio.org/community-resources/zoning/" },
  { label: "City of New Albany: Permitting & Inspections (permits for roofs, decks, fences, patios)", url: "https://newalbanyohio.org/answers/permitting/" },
  { label: "Franklin County Probate Court: directory of Ohio probate courts (Franklin and Licking County courts)", url: "https://probate.franklincountyohio.gov/about/ohio-probate-courts" },
  { label: "Licking County Probate Court (what the court handles)", url: "https://www.lickingcounty.gov/depts/probate/default.htm" },
  { label: "Franklin County Sheriff: Real Estate Sales (Friday online sales, two-thirds starting bid)", url: "https://sheriff.franklincountyohio.gov/Services/Real-Estate-Sales" },
  { label: "Franklin County Auditor: Rental Registration (O.R.C. 5323.02, $150 fine)", url: "https://auditor.franklincountyohio.gov/Real-Estate/Rental-Registration" },
];

export default function Page() {
  return (
    <GuidePage
      slug="we-buy-houses-new-albany"
      h1="We Buy Houses in New Albany, Ohio for Cash"
      answer="Columbus Home Buyers buys New Albany houses for cash in any condition, including homes with tenants, open notices or estate issues. You get a no-obligation offer within 24 hours, pay no fees or commissions, and choose your closing date. New Albany is mostly in Franklin County with a small part in Licking County."
      faqs={FAQS}
      sources={SOURCES}
    >
      <h2>Is New Albany in Franklin County or Licking County?</h2>
      <p>
        Mostly Franklin County, with a small portion in Licking County, according to{" "}
        <a href="https://en.wikipedia.org/wiki/New_Albany,_Ohio" target="_blank" rel="noopener">Wikipedia</a>. Your tax bill
        and deed show which county your parcel is in, and that decides which probate court and sheriff handle it.
      </p>
      <div className="table-wrap">
        <table>
          <caption>County offices for New Albany homeowners</caption>
          <thead>
            <tr>
              <th scope="col">County</th>
              <th scope="col">Probate court (estates)</th>
              <th scope="col">Foreclosure sales</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Franklin (most of the city)</td>
              <td>
                <a href="https://probate.franklincountyohio.gov/" target="_blank" rel="noopener">Franklin County Probate Court</a>, Columbus, (614) 525-3894
              </td>
              <td>
                <a href="https://sheriff.franklincountyohio.gov/Services/Real-Estate-Sales" target="_blank" rel="noopener">Franklin County Sheriff</a>, online Fridays at 9:00 a.m.
              </td>
            </tr>
            <tr>
              <td>Licking (small portion)</td>
              <td>
                <a href="https://www.lickingcounty.gov/depts/probate/default.htm" target="_blank" rel="noopener">Licking County Probate Court</a>, 1 N. Park Pl., Newark, (740) 670-5624
              </td>
              <td>Licking County Sheriff</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        For inherited houses and foreclosures, the county matters more than the city name. See our guides to{" "}
        <Link href="/sell-inherited-house-columbus">inherited houses</Link> and{" "}
        <Link href="/stop-foreclosure-columbus">stopping foreclosure</Link>.
      </p>

      <h2>Can I sell my New Albany house if the city sent a property maintenance notice?</h2>
      <p>
        Yes. We buy houses with open notices, and you don&rsquo;t have to fix the problem before you sell.
      </p>
      <p>
        On its{" "}
        <a href="https://newalbanyohio.org/community-resources/zoning/" target="_blank" rel="noopener">zoning page</a>, the city
        says its zoning officer investigates property maintenance complaints, that the Property Maintenance Code is Chapter 1330
        of the city code, and that its stated goal is &ldquo;proactive enforcement through open communication&rdquo; to reach
        compliance. The page doesn&rsquo;t list notice deadlines or fines, so the letter you received is the thing to follow.
        You can call Community Development at 614-939-2254. If you can&rsquo;t keep up with a vacant or inherited house, see our{" "}
        <Link href="/sell-house-code-violations-columbus">code violations guide</Link>.
      </p>

      <h2>Do New Albany&rsquo;s permit and design rules affect selling an unfinished project?</h2>
      <p>
        They can. If you started a deck, fence or roof job and stopped, an unpermitted or half-done project is a common reason
        sellers feel stuck, and we can buy the house as-is.
      </p>
      <p>
        The city&rsquo;s{" "}
        <a href="https://newalbanyohio.org/answers/permitting/" target="_blank" rel="noopener">permitting page</a> says roofs,
        decks, fences and patios each need a plan review and permit. The zoning page also points to community-wide Design
        Guidelines and Requirements. If you plan to fix things before listing, check both first.
      </p>

      <h2>What if I own a rental in New Albany?</h2>
      <p>
        We buy rentals with tenants in place. For the Franklin County side, the{" "}
        <a href="https://auditor.franklincountyohio.gov/Real-Estate/Rental-Registration" target="_blank" rel="noopener">county auditor</a>{" "}
        says rental owners must register under O.R.C. 5323.02, with a $150 fine per property for each tax year if you
        don&rsquo;t file. The auditor&rsquo;s page covers Franklin County, so I can&rsquo;t say what applies to a Licking
        County parcel. Our{" "}
        <Link href="/sell-rental-with-tenants-columbus">rental guide</Link> explains selling with a lease in place.
      </p>

      <h2>What kinds of New Albany homes do sellers bring to us?</h2>
      <p>
        Per Wikipedia, New Albany was founded in 1837 and incorporated in 1856. Three roads (Dublin-Granville, U.S. 62 and Ohio
        605) split it into six roughly equal sections. Subdivisions include Asbury Ridge, Cedarbrook and Hampstead Green north of
        Dublin-Granville Road, and Brandon, The Farms and Keswick to the south. Schools are in the New Albany-Plain Local
        School District, and Market Square and Bevelhymer Park are well-known spots.
      </p>
      <p>
        Many New Albany homes are newer and well kept. Those often do well on the open market. A cash sale fits better when
        the owner is relocating fast, settling an estate, dealing with a divorce or holding a house that needs more work than
        they want to take on.
      </p>

      <h2>Can I sell a New Albany house I inherited or no longer live in?</h2>
      <p>
        Yes, if whoever signs has legal authority to sell. We buy inherited and empty houses as-is, so you don&rsquo;t have to
        clear out belongings or cut the grass first.
      </p>
      <p>
        An estate with a Franklin County address goes through the Franklin County Probate Court, and one with a Licking County
        address goes through the Licking County Probate Court. The Licking court says it handles over 200 types of cases,
        including administering estates and wills. Talk to an Ohio attorney about who can sign, and use{" "}
        <a href="https://www.ohiolegalhelp.org/" target="_blank" rel="noopener">Ohio Legal Help</a> if you need free help. For an
        empty house you are carrying from far away, see our{" "}
        <Link href="/sell-vacant-house-columbus">vacant house guide</Link>.
      </p>

      <h2>Should I fix things before selling a New Albany house?</h2>
      <p>
        Only if the repairs will clearly pay for themselves and you have the time. Many owners don&rsquo;t. A roof, HVAC or
        foundation project costs money up front and takes weeks, and a buyer&rsquo;s inspector may still ask for more.
      </p>
      <p>
        We buy as-is, so you skip the repairs, the cleaning and the showings. The tradeoff is that a cash offer reflects the
        work the house needs. We explain that on the{" "}
        <Link href="/how-we-calculate-cash-offers">cash offer page</Link>. If the house is already in good shape, ask an agent
        what it would list for and compare the two numbers.
      </p>
      <p>
        Other situations that lead New Albany owners to call include a divorce (see our{" "}
        <Link href="/sell-house-during-divorce-columbus">divorce guide</Link>), a tax lien (see the{" "}
        <Link href="/sell-house-tax-liens-columbus">tax lien guide</Link>) and fire damage (see the{" "}
        <Link href="/sell-fire-damaged-house-columbus">fire-damaged house guide</Link>).
      </p>

      <h2>How does a cash sale to Columbus Home Buyers work?</h2>
      <ol>
        <li><strong>Tell us about the house.</strong> Use the <a href="/#offer">offer form</a> or call (614) 490-1163.</li>
        <li><strong>Get your cash offer.</strong> We send a no-obligation offer within 24 hours.</li>
        <li><strong>Close when you choose.</strong> As little as 7 days, most closings take 7 to 14. We pay all normal closing costs.</li>
      </ol>
      <p>
        Our Price Lock Guarantee means the offer doesn&rsquo;t drop after the walkthrough. See{" "}
        <Link href="/how-we-calculate-cash-offers">how we calculate cash offers</Link>.
      </p>

      <h2>Should I sell my New Albany house for cash or list it?</h2>
      <p>
        If the house is in good shape and you have time, listing with an agent may net you more. Cash is for when speed,
        certainty or condition matters more. Compare them in our{" "}
        <Link href="/cash-buyer-vs-agent-vs-ibuyer">cash buyer vs. agent vs. iBuyer guide</Link>. We typically don&rsquo;t buy
        houses currently listed with an agent. Vet any buyer with the{" "}
        <Link href="/cash-home-buyer-scams">scam checklist</Link>. We also buy in nearby{" "}
        <Link href="/we-buy-houses-dublin">Dublin</Link>.
      </p>
    </GuidePage>
  );
}
