import type { Metadata } from "next";
import Link from "next/link";
import GuidePage from "@/components/GuidePage";

export const metadata: Metadata = {
  title: "We Buy Houses for Cash in Hilliard",
  description:
    "Sell your Hilliard house for cash without repairs or permits. How Hilliard code enforcement and Franklin County probate work, and how our offer works.",
  alternates: { canonical: "/we-buy-houses-hilliard" },
  openGraph: { url: "/we-buy-houses-hilliard", title: "We Buy Houses in Hilliard, OH for Cash | Columbus Home Buyers" },
};

const FAQS = [
  {
    q: "Is my house inside Hilliard city limits?",
    a: "Not always. The Hilliard City School District also covers parts of Columbus, Dublin and Galloway, so a house in Hilliard schools may follow another city's or township's rules. Your Franklin County Auditor parcel record shows the taxing district.",
  },
  {
    q: "Do you buy houses with fire damage in Hilliard?",
    a: "Yes. We buy fire-damaged houses as-is, along with houses that have structural damage, code violations or that have sat vacant.",
  },
  {
    q: "Is there any cost to get an offer?",
    a: "No. The offer is free and has no obligation. If you sell to us, we pay the normal closing costs and there are no fees or commissions.",
  },
  {
    q: "What if I need to stay in the house a little longer?",
    a: "You pick the closing date. We can close in as little as 7 days, or later if you need time to move.",
  },
];

const SOURCES = [
  { label: "City of Hilliard: Report a Code Violation (process, mowing season, vehicles)", url: "https://hilliardohio.gov/report-a-code-violation/" },
  { label: "City of Hilliard: Building Standards Division (permits, homeowner work, rentals)", url: "https://hilliardohio.gov/building-standards-division/" },
  { label: "Hilliard, Ohio (Wikipedia): Franklin County, Norwich Township, Old Hilliard, school district", url: "https://en.wikipedia.org/wiki/Hilliard,_Ohio" },
  { label: "Franklin County Probate Court", url: "https://probate.franklincountyohio.gov/" },
  { label: "Franklin County Sheriff: Real Estate Sales", url: "https://sheriff.franklincountyohio.gov/Services/Real-Estate-Sales" },
  { label: "Franklin County Auditor: Rental Registration (O.R.C. 5323.02)", url: "https://auditor.franklincountyohio.gov/Real-Estate/Rental-Registration" },
];

export default function Page() {
  return (
    <GuidePage
      slug="we-buy-houses-hilliard"
      h1="We Buy Houses in Hilliard, Ohio for Cash"
      answer="Columbus Home Buyers buys Hilliard houses for cash, as-is, so you can skip repairs, permits and showings. Request an offer and you'll have a written, no-obligation cash offer within 24 hours. We pay normal closing costs, charge no commissions and can close in as little as 7 days, on the date you choose."
      faqs={FAQS}
      sources={SOURCES}
    >
      <h2>How does selling a Hilliard house for cash work?</h2>
      <p>It takes three steps, and you set the pace.</p>
      <ol>
        <li><strong>Tell us about the house.</strong> Use the <a href="/#offer">offer form</a> or call (614) 490-1163. It takes less than two minutes.</li>
        <li><strong>Get your cash offer.</strong> We look at the property and send you a no-obligation cash offer within 24 hours.</li>
        <li><strong>Close on your timeline.</strong> Accept, pick a closing date and get paid. We can close in as little as 7 days, and most closings take 7 to 14.</li>
      </ol>
      <p>
        Our Price Lock Guarantee means the number won&rsquo;t drop after we see the house. Curious how we get to that number?
        Read <Link href="/how-we-calculate-cash-offers">how we calculate cash offers</Link>.
      </p>

      <h2>Should I fix up my Hilliard house before selling?</h2>
      <p>
        Only if you have the time, money and patience for permits. If not, you can sell it as-is and let the buyer deal with
        the work.
      </p>
      <p>
        The city&rsquo;s{" "}
        <a href="https://hilliardohio.gov/building-standards-division/" target="_blank" rel="noopener">Building Standards Division</a>{" "}
        says you need a permit before building or remodeling. Its list includes roofing, decks, furnace replacement and plumbing.
        Homeowners may do their own work on the house they live in, but permits and inspections still apply. That allowance
        doesn&rsquo;t cover rental properties.
      </p>
      <p>
        So a landlord with a worn-out Hilliard rental can&rsquo;t simply patch it up over a weekend. Selling it as-is, with or
        without tenants, avoids that whole process.
      </p>

      <h2>What happens if I get a code violation notice in Hilliard?</h2>
      <p>
        The city investigates, notifies the owner and gives a chance to fix the problem. If it isn&rsquo;t fixed, the city may
        take more steps.
      </p>
      <p>
        Hilliard&rsquo;s{" "}
        <a href="https://hilliardohio.gov/report-a-code-violation/" target="_blank" rel="noopener">code enforcement page</a> covers
        zoning, health, parking, public nuisance and sign rules. Two rules catch a lot of owners of empty or out-of-town houses:
      </p>
      <ul>
        <li>Grass and weeds must stay at six inches or less from March 1 through November 30.</li>
        <li>Vehicles on private property must run and be licensed. They can&rsquo;t sit in major disrepair or be partly taken apart.</li>
      </ul>
      <p>
        Notices can come by letter, citation or phone. You can email the code enforcement team at
        codeenforcement1@hilliardohio.gov to ask about a violation or a time extension. Or, if you&rsquo;d rather be done with
        the house, we buy properties with open code issues as-is.
      </p>

      <h2>I inherited a house in Hilliard. What court handles it?</h2>
      <p>
        Hilliard is in Franklin County, so estates of Hilliard residents generally go through the{" "}
        <a href="https://probate.franklincountyohio.gov/" target="_blank" rel="noopener">Franklin County Probate Court</a>.
      </p>
      <p>
        The court has separate processes for large and small estates and runs a Small Estate Resource Center. If you live out
        of state, looking after an empty house from far away is hard. We buy inherited houses as-is, so there are no repairs
        to arrange first. Our <Link href="/sell-inherited-house-columbus">inherited house guide</Link> covers
        the probate steps.
      </p>

      <h2>Can a cash sale stop a Hilliard foreclosure?</h2>
      <p>
        It can, if the sale closes before the sheriff&rsquo;s sale and pays off what you owe. Timing is everything.
      </p>
      <p>
        The{" "}
        <a href="https://sheriff.franklincountyohio.gov/Services/Real-Estate-Sales" target="_blank" rel="noopener">Franklin County Sheriff</a>{" "}
        sells foreclosed homes online every Friday at 9:00 a.m. The property is advertised in the Columbus Dispatch for three
        weeks, starting five weeks before the sale. If you&rsquo;ve been served, see our guide to{" "}
        <Link href="/stop-foreclosure-columbus">facing foreclosure in Columbus</Link>.
      </p>

      <h2>Is selling to a cash buyer the best choice for me?</h2>
      <p>
        It depends on the house and your deadline. An updated home near Old Hilliard with no deadline often does well with an
        agent.
      </p>
      <p>
        Cash makes more sense for houses that need work, have tenants, carry liens or need to sell fast because of a move, a
        divorce or money trouble. Our <Link href="/cash-buyer-vs-agent-vs-ibuyer">cash buyer vs. agent vs. iBuyer guide</Link>{" "}
        compares all three honestly. We typically don&rsquo;t buy houses that are already listed. And before you sign with
        anyone, run through our <Link href="/cash-home-buyer-scams">cash buyer scam checklist</Link>.
      </p>
    </GuidePage>
  );
}
