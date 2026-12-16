import type { Metadata } from "next";
import Link from "next/link";
import GuidePage from "@/components/GuidePage";

export const metadata: Metadata = {
  title: "We Buy Houses in Delaware, OH",
  description:
    "Sell your Delaware, Ohio house for cash with no repairs, fees or commissions. Delaware County probate, sheriff sales and city code enforcement explained.",
  alternates: { canonical: "/we-buy-houses-delaware" },
  openGraph: { url: "/we-buy-houses-delaware", title: "We Buy Houses in Delaware, OH | Columbus Home Buyers" },
};

const FAQS = [
  {
    q: "Is this about Delaware, Ohio or Delaware County?",
    a: "Both. We buy houses in the city of Delaware, which is the Delaware County seat, and we can also talk to owners elsewhere in the county. Call (614) 490-1163 with the address.",
  },
  {
    q: "I own a rental near Ohio Wesleyan. Can I sell it with students living there?",
    a: "Yes. We buy houses with tenants in place, so you don't need to wait for a lease to end.",
  },
  {
    q: "Do you charge fees or take a commission?",
    a: "No. There are no fees or commissions, and we pay all normal closing costs.",
  },
  {
    q: "Will you buy a house with fire or storm damage?",
    a: "Yes, we buy damaged houses as-is. See our fire-damaged house guide for what to expect.",
  },
];

const SOURCES = [
  { label: "Delaware, Ohio (Wikipedia): county seat, Ohio Wesleyan University, Historic Northwest Neighborhood, Hayes statue", url: "https://en.wikipedia.org/wiki/Delaware,_Ohio" },
  { label: "City of Delaware: Code Enforcement (two officers, notices by certified and regular mail, parking rules, contact)", url: "https://www.cityofdelawareoh.gov/government/departments/planning-community-development/code-enforcement" },
  { label: "City of Delaware: Planning & Community Development (property maintenance and zoning code links)", url: "https://www.cityofdelawareoh.gov/government/departments/planning-community-development" },
  { label: "Delaware County Sheriff: Sheriff Sales (Wednesday in-person sales, two-thirds minimum bid, 10% deposit)", url: "https://delcosheriff.org/sheriff-sales" },
  { label: "Franklin County Probate Court: directory of Ohio probate courts (Delaware County Probate Court address and phone)", url: "https://probate.franklincountyohio.gov/about/ohio-probate-courts" },
];

export default function Page() {
  return (
    <GuidePage
      slug="we-buy-houses-delaware"
      h1="We Buy Houses in Delaware, Ohio for Cash"
      answer="Columbus Home Buyers buys houses in Delaware, Ohio for cash in any condition, including homes with tenants, code violations or estate issues. You get a no-obligation offer within 24 hours, pay no fees or commissions, and choose your closing date. Delaware is the Delaware County seat, so the county offices are close by."
      faqs={FAQS}
      sources={SOURCES}
    >
      <h2>Which county offices handle a Delaware, Ohio property?</h2>
      <p>
        Delaware County. The city of Delaware is the county seat, about 30 miles north of Columbus, according to{" "}
        <a href="https://en.wikipedia.org/wiki/Delaware,_Ohio" target="_blank" rel="noopener">Wikipedia</a>, so the courts and
        sheriff are in town. This page is about Delaware, Ohio, not the state of Delaware.
      </p>
      <div className="table-wrap">
        <table>
          <caption>Delaware County offices for city of Delaware homeowners</caption>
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
                <a href="https://probate.co.delaware.oh.us/" target="_blank" rel="noopener">Delaware County Probate Court</a>, 140 N. Sandusky St., (740) 833-2680
              </td>
            </tr>
            <tr>
              <td>Foreclosure sale</td>
              <td>
                <a href="https://delcosheriff.org/sheriff-sales" target="_blank" rel="noopener">Delaware County Sheriff</a>, sales page
              </td>
            </tr>
            <tr>
              <td>Property maintenance and zoning</td>
              <td>City of Delaware Code Enforcement, 740-203-1600 option 1</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        See our guides on <Link href="/sell-inherited-house-columbus">inherited houses</Link> and{" "}
        <Link href="/stop-foreclosure-columbus">foreclosure</Link> for the steps in each process.
      </p>

      <h2>Can I sell my Delaware house if the city sent a violation notice?</h2>
      <p>
        Yes. We buy houses with open violations, and you don&rsquo;t need to fix them first.
      </p>
      <p>
        The city&rsquo;s{" "}
        <a href="https://www.cityofdelawareoh.gov/government/departments/planning-community-development/code-enforcement" target="_blank" rel="noopener">Code Enforcement page</a>{" "}
        says two code enforcement officers make sure buildings and sites meet the Property Maintenance and Zoning Codes. They
        patrol regularly and investigate complaints. Formal Notices of Violation go to the property owner by both certified and
        regular mail. The page also notes that vehicles and trailers must be parked on a hard surface such as asphalt, concrete
        or existing gravel, and that new gravel parking areas aren&rsquo;t permitted.
      </p>
      <p>
        The page doesn&rsquo;t state deadlines or fines, so follow the dates on your notice and call 740-203-1600, option 1,
        if you need more time. If the house is vacant or far away, those notices pile up. Our{" "}
        <Link href="/sell-house-code-violations-columbus">code violations guide</Link> explains selling with one open, and{" "}
        <Link href="/sell-vacant-house-columbus">vacant house guide</Link> covers empty properties.
      </p>

      <h2>What happens if my Delaware house is going to a sheriff sale?</h2>
      <p>
        You can still sell before the sale date. Talk to an Ohio attorney early, and{" "}
        <a href="https://www.ohiolegalhelp.org/" target="_blank" rel="noopener">Ohio Legal Help</a> can point you to free help.
        This is general information, not legal advice.
      </p>
      <p>
        According to the{" "}
        <a href="https://delcosheriff.org/sheriff-sales" target="_blank" rel="noopener">Delaware County Sheriff</a>, sales are
        typically held on Wednesdays at 10 a.m. or 1 p.m., in person in the lobby of the sheriff&rsquo;s office. The minimum
        bid is two-thirds of the appraised value, a 10% deposit is due by the end of sale day, and properties are sold as-is.
        Franklin County works differently, with online Friday sales, so don&rsquo;t mix the two up. Our{" "}
        <Link href="/stop-foreclosure-columbus">foreclosure guide</Link> covers the options.
      </p>

      <h2>Can I sell my Delaware rental or a house near Ohio Wesleyan with tenants?</h2>
      <p>
        Yes. We buy rentals with tenants in place, including student rentals, so you don&rsquo;t have to wait for a lease to
        end.
      </p>
      <p>
        Per Wikipedia, Ohio Wesleyan University was founded in 1844 and enrolls about 1,950 students, and the Historic Northwest
        Neighborhood has more than 500 homes and carriage houses listed on the National Register of Historic Places. Older
        homes in that area often need major systems work, which is where some owners prefer an as-is sale.
        Our <Link href="/sell-rental-with-tenants-columbus">rental guide</Link> has the details. I did not find a general
        rental registration rule on the city&rsquo;s Code Enforcement page, so ask the city before assuming one applies.
      </p>

      <h2>What makes Delaware different from the Columbus suburbs?</h2>
      <p>
        It is a county seat with its own downtown and its own history. Wikipedia says the city has a 2019 statue of Rutherford
        B. Hayes, who spent early years there, and the Little Brown Jug harness race runs at the Delaware County Fairgrounds.
        The city is divided into four wards.
      </p>
      <p>
        That mix means very different houses: older homes near the university and downtown, and newer ones elsewhere. A
        move-in-ready house usually does well with an agent. A house needing roof, foundation or kitchen work often fits an as-is
        cash sale better.
      </p>

      <h2>Should I fix things before selling a Delaware house?</h2>
      <p>
        Only if the repairs will clearly pay for themselves and you have the time. For many owners they won&rsquo;t. A roof,
        furnace or foundation project costs money up front and takes weeks, and a buyer&rsquo;s inspector may still ask for
        more.
      </p>
      <p>
        We buy as-is, so you skip the repairs, the cleaning and the showings. The tradeoff is that a cash offer reflects the
        work the house needs. We explain that on the{" "}
        <Link href="/how-we-calculate-cash-offers">cash offer page</Link>. If the house is in good shape, ask an agent what it
        would list for and compare the two numbers.
      </p>
      <p>
        Other situations that lead Delaware owners to call include a divorce (see our{" "}
        <Link href="/sell-house-during-divorce-columbus">divorce guide</Link>), a tax lien (see the{" "}
        <Link href="/sell-house-tax-liens-columbus">tax lien guide</Link>) and fire damage (see the{" "}
        <Link href="/sell-fire-damaged-house-columbus">fire-damaged house guide</Link>).
      </p>

      <h2>How does a cash sale to Columbus Home Buyers work?</h2>
      <ol>
        <li><strong>Tell us about the house.</strong> Use the <a href="/#offer">offer form</a> or call (614) 490-1163. We&rsquo;re open 7 days, 8am to 8pm.</li>
        <li><strong>Get your cash offer.</strong> We send a no-obligation offer within 24 hours.</li>
        <li><strong>Close when you choose.</strong> As little as 7 days, most closings take 7 to 14. We pay all normal closing costs.</li>
      </ol>
      <p>
        The Price Lock Guarantee means the offer doesn&rsquo;t drop after the walkthrough. See{" "}
        <Link href="/how-we-calculate-cash-offers">how we calculate cash offers</Link>.
      </p>

      <h2>Is a cash sale right for a Delaware house?</h2>
      <p>
        Not always. If you have time and the house is in good shape, an agent may get you more. Cash fits better when speed,
        condition or a hard situation drives the decision. Compare options in our{" "}
        <Link href="/cash-buyer-vs-agent-vs-ibuyer">cash buyer vs. agent vs. iBuyer guide</Link>. We typically
        don&rsquo;t buy houses currently listed with an agent. Check any buyer against the{" "}
        <Link href="/cash-home-buyer-scams">cash buyer scam checklist</Link>. We also buy in nearby{" "}
        <Link href="/we-buy-houses-dublin">Dublin</Link>.
      </p>
    </GuidePage>
  );
}
