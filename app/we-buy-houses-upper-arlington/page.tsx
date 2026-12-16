import type { Metadata } from "next";
import Link from "next/link";
import GuidePage from "@/components/GuidePage";

export const metadata: Metadata = {
  title: "We Buy Houses in Upper Arlington, OH",
  description:
    "Sell your Upper Arlington, Ohio house for cash, as-is, with no repairs or fees. What to know about Franklin County probate, sheriff sales and rentals.",
  alternates: { canonical: "/we-buy-houses-upper-arlington" },
  openGraph: {
    url: "/we-buy-houses-upper-arlington",
    title: "We Buy Houses in Upper Arlington, OH | Columbus Home Buyers",
  },
};

const FAQS = [
  {
    q: "Do you only buy run-down houses in Upper Arlington?",
    a: "No. We make offers on houses in any condition, from dated homes that need updating to ones that are lived in and well kept. Each offer is written for that specific house. How we get to the number is explained in our guide to how we calculate cash offers.",
  },
  {
    q: "Can I stay in the house for a while after accepting your offer?",
    a: "You choose the closing date. We can close in as little as 7 days, and most closings take 7 to 14, so you can pick a date that gives you time to move.",
  },
  {
    q: "Will I pay an agent commission or closing costs?",
    a: "No commission and no fees. We pay all normal closing costs, so the amount in the offer is the amount you are working with.",
  },
  {
    q: "Is it worth listing with an agent instead?",
    a: "Sometimes. If the house is in good shape and you have months to prepare and show it, an agent may get you a higher price. A cash sale fits when you need speed, certainty, or you don't want to spend money on repairs first.",
  },
];

const SOURCES = [
  { label: "Upper Arlington, Ohio (Wikipedia): Franklin County, founding, Old Arlington historic district, Mallway, school district", url: "https://en.wikipedia.org/wiki/Upper_Arlington,_Ohio" },
  { label: "Franklin County Probate Court (small and large estate pages, Small Estate Resource Center)", url: "https://probate.franklincountyohio.gov/" },
  { label: "Franklin County Sheriff: Real Estate Sales (sale day, advertising, minimum bid)", url: "https://sheriff.franklincountyohio.gov/Services/Real-Estate-Sales" },
  { label: "Franklin County Auditor: Rental Registration (O.R.C. 5323.02, $150 fine)", url: "https://auditor.franklincountyohio.gov/Real-Estate/Rental-Registration" },
];

export default function Page() {
  return (
    <GuidePage
      slug="we-buy-houses-upper-arlington"
      h1="We Buy Houses in Upper Arlington, Ohio for Cash"
      answer="Columbus Home Buyers buys Upper Arlington houses for cash, as-is, with no repairs, cleaning, fees or commissions. Send a few details and you get a no-obligation cash offer within 24 hours. You pick the closing date, and we can close in as little as 7 days. Upper Arlington is in Franklin County."
      faqs={FAQS}
      sources={SOURCES}
    >
      <h2>Can I sell my Upper Arlington house for cash if it needs work?</h2>
      <p>
        Yes. We buy as-is, so you don&rsquo;t need to repaint, replace a roof, clean out the basement or fix anything an inspector
        might flag.
      </p>
      <p>
        Many Upper Arlington homes were built a long time ago. According to Wikipedia, brothers King and Ben Thompson bought about
        840 acres in 1913 to start the community, it became a village in 1918 and a city in 1941. Older houses mean older roofs,
        wiring, plumbing and windows, and the cost of updating them adds up fast. If you&rsquo;d rather not spend that money before
        you list, a cash sale lets the buyer take on the work.
      </p>
      <p>
        Here is what we do not ask of you: no repairs, no cleaning, no fees and no commissions. We also pay all normal closing
        costs. Our <Link href="/how-we-calculate-cash-offers">cash offer guide</Link> shows how the number is built, and our Price
        Lock Guarantee means the offer doesn&rsquo;t drop after we walk the house.
      </p>

      <h2>Which county handles my Upper Arlington property?</h2>
      <p>
        Upper Arlington is in Franklin County, so Franklin County offices handle estates, foreclosure sales and rental
        registration for homes in the city.
      </p>
      <ul>
        <li>
          <strong>Estates:</strong> the{" "}
          <a href="https://probate.franklincountyohio.gov/" target="_blank" rel="noopener">Franklin County Probate Court</a> has
          separate pages for small and large estates, plus a Small Estate Resource Center.
        </li>
        <li>
          <strong>Foreclosure sales:</strong> the{" "}
          <a href="https://sheriff.franklincountyohio.gov/Services/Real-Estate-Sales" target="_blank" rel="noopener">Franklin County Sheriff</a>{" "}
          holds sales online every Friday at 9:00 a.m.
        </li>
        <li>
          <strong>Rental registration:</strong> the{" "}
          <a href="https://auditor.franklincountyohio.gov/Real-Estate/Rental-Registration" target="_blank" rel="noopener">Franklin County Auditor</a>.
        </li>
      </ul>
      <p>
        Wikipedia also says the Upper Arlington City School District serves the entire city, and lists the Mallway as the
        city&rsquo;s first commercial district and Old Arlington as its southern historic district.
      </p>

      <h2>I inherited a house in Upper Arlington. Do I have to go through probate first?</h2>
      <p>
        Often yes, because the person handling the estate needs legal authority before a house can be sold. The Franklin County
        Probate Court is where that authority comes from.
      </p>
      <p>
        The court&rsquo;s website lists separate processes for small and large estates and a Small Estate Resource Center. Which
        one fits depends on the estate, so it is worth a call to the court or a talk with an Ohio attorney. Ohio Legal Help can
        point you to free help if cost is a concern. Our{" "}
        <Link href="/sell-inherited-house-columbus">inherited house guide</Link> walks through the steps. We buy inherited houses
        as-is, so siblings who live in different states don&rsquo;t have to agree on who will clear it out first.
      </p>

      <h2>Do I need to register my Upper Arlington rental?</h2>
      <p>
        If the rental is in Franklin County, Ohio law (O.R.C. 5323.02) requires owners of residential rental property to file their
        contact information with the Franklin County Auditor.
      </p>
      <p>
        According to the auditor, the filing is due within 60 days of a property transfer or of getting the tax bill, and a
        property that isn&rsquo;t registered can be fined $150 per tax year. Out-of-state owners must name an Ohio-resident
        management contact. The city may have its own property rules too, so ask the
        city&rsquo;s Community Development Department what applies to your address.
      </p>
      <p>
        If you&rsquo;re tired of managing a rental, we buy with tenants in place. See{" "}
        <Link href="/sell-rental-with-tenants-columbus">selling a rental with tenants</Link>.
      </p>

      <h2>Does the Old Arlington historic district change anything when I sell?</h2>
      <p>
        It can affect what a buyer is allowed to do, so ask the city before you assume anything. Wikipedia says Old Arlington, the
        southern historic district, is listed on the National Register of Historic Places.
      </p>
      <p>
        A National Register listing and a city&rsquo;s own design review rules are two different things. This page
        doesn&rsquo;t spell out what city review applies to exterior changes or demolition. If your house is in Old Arlington, the
        Upper Arlington Community Development Department can tell you which rules a future owner would face.
      </p>

      <h2>What if I&rsquo;m facing foreclosure or have code or tax problems?</h2>
      <p>
        A cash sale can solve these, but only if it closes before the deadline and pays off what is owed. The earlier you call, the
        more options you have.
      </p>
      <p>
        According to the sheriff&rsquo;s office, Franklin County sells foreclosed homes online on Fridays at 9:00 a.m., advertises
        each property in the Columbus Dispatch for three weeks starting five weeks before the sale, and starts bidding at
        two-thirds of the appraised value unless a court orders otherwise. Read{" "}
        <Link href="/stop-foreclosure-columbus">our foreclosure guide</Link> first. We also buy houses with{" "}
        <Link href="/sell-house-tax-liens-columbus">tax liens</Link> and{" "}
        <Link href="/sell-house-code-violations-columbus">code violations</Link>. For legal questions, talk to an Ohio attorney.
        Ohio Legal Help lists free options.
      </p>

      <h2>What if I need to sell quickly because of a move or a divorce?</h2>
      <p>
        A cash sale is built for this. You get an offer within 24 hours, and you set the closing date, so a job start date or a
        court deadline doesn&rsquo;t depend on how many showings a listing gets.
      </p>
      <p>
        With a divorce, both spouses usually have to agree on the sale, and a quick cash closing can end a stalemate over who
        pays for repairs. Our guide to <Link href="/sell-house-during-divorce-columbus">selling during a divorce</Link> explains
        the practical steps. If you want the highest possible price and can wait, a listing may still win. We&rsquo;d rather you
        know that than feel pushed.
      </p>

      <h2>How does a cash sale to Columbus Home Buyers work?</h2>
      <ol>
        <li><strong>Tell us about the house.</strong> Use the <a href="/#offer">offer form</a> or call (614) 490-1163. We&rsquo;re open 7 days, 8am to 8pm.</li>
        <li><strong>Get your cash offer.</strong> You get a no-obligation offer within 24 hours.</li>
        <li><strong>Close when you choose.</strong> We can close in as little as 7 days. Most closings take 7 to 14.</li>
      </ol>

      <h2>Is a cash offer the right move for an Upper Arlington home?</h2>
      <p>
        Not always. If the house is updated, in good condition and you have time, listing with an agent will often bring a higher
        price than a cash offer.
      </p>
      <p>
        Cash fits better with major repairs, tenants, an estate, a divorce, a move on a deadline or a lien. Compare all three paths
        in our <Link href="/cash-buyer-vs-agent-vs-ibuyer">cash buyer vs. agent vs. iBuyer guide</Link>. We typically
        don&rsquo;t buy houses currently listed with an agent. Before you sign with anyone, run through the{" "}
        <Link href="/cash-home-buyer-scams">cash buyer scam checklist</Link>. Nearby, we also buy in{" "}
        <Link href="/we-buy-houses-dublin">Dublin</Link> and <Link href="/we-buy-houses-hilliard">Hilliard</Link>.
      </p>
    </GuidePage>
  );
}
