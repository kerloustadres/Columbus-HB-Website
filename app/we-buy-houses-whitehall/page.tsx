import type { Metadata } from "next";
import Link from "next/link";
import GuidePage from "@/components/GuidePage";

export const metadata: Metadata = {
  title: "We Buy Houses in Whitehall, OH",
  description:
    "Sell your Whitehall house for cash, as-is. Whitehall is in Franklin County, so here is how the probate court, sheriff sales and landlord rules apply to you.",
  alternates: { canonical: "/we-buy-houses-whitehall" },
  openGraph: { url: "/we-buy-houses-whitehall", title: "We Buy Houses in Whitehall, OH | Columbus Home Buyers" },
};

const FAQS = [
  {
    q: "Is Whitehall part of Columbus?",
    a: "No. Whitehall is its own city in Franklin County. Wikipedia describes it as an enclave of Columbus, so a nearby house may be in Columbus instead and follow different city rules.",
  },
  {
    q: "Do you buy older Whitehall houses that need major work?",
    a: "Yes. We buy as-is, including houses with structural damage, fire damage, code violations or liens.",
  },
  {
    q: "Can you buy a Whitehall house with tenants in it?",
    a: "Yes. We buy houses with tenants in place, so you don't have to wait for the lease to end.",
  },
  {
    q: "Is there any cost to get an offer?",
    a: "No. The offer is free with no obligation. If you sell to us, we pay the normal closing costs and there are no fees or commissions.",
  },
];

const SOURCES = [
  { label: "Whitehall, Ohio (Wikipedia): Franklin County, about 6 miles east of Columbus, history, enclave", url: "https://en.wikipedia.org/wiki/Whitehall,_Ohio" },
  { label: "Franklin County Probate Court", url: "https://probate.franklincountyohio.gov/" },
  { label: "Franklin County Sheriff: Real Estate Sales", url: "https://sheriff.franklincountyohio.gov/Services/Real-Estate-Sales" },
  { label: "Franklin County Auditor: Rental Registration (O.R.C. 5323.02)", url: "https://auditor.franklincountyohio.gov/Real-Estate/Rental-Registration" },
];

export default function Page() {
  return (
    <GuidePage
      slug="we-buy-houses-whitehall"
      h1="We Buy Houses in Whitehall, Ohio for Cash"
      answer="Columbus Home Buyers buys Whitehall houses for cash, as-is, including rentals and houses needing major repairs. There are no fees or commissions, and you get a no-obligation cash offer within 24 hours. You choose the closing date, and we can close in as little as 7 days."
      faqs={FAQS}
      sources={SOURCES}
    >
      <h2>Can I sell my Whitehall house for cash as-is?</h2>
      <p>
        Yes. We buy Whitehall houses in any condition, with no repairs, cleaning or showings.
      </p>
      <p>
        Fill out the <a href="/#offer">offer form</a> or call (614) 490-1163, and we send a written cash offer within 24
        hours. The Price Lock Guarantee means it won&rsquo;t drop after the walkthrough. We pay the normal closing costs. Most
        closings take 7 to 14 days, on a date you pick. For the method, read{" "}
        <Link href="/how-we-calculate-cash-offers">how we calculate cash offers</Link>.
      </p>

      <h2>Is Whitehall its own city or part of Columbus?</h2>
      <p>
        It&rsquo;s its own city in Franklin County, about 6 miles east of downtown Columbus, according to Wikipedia.
      </p>
      <p>
        Wikipedia also calls Whitehall an enclave of Columbus, which means Columbus surrounds it. That has a practical
        effect: nearby houses can fall under different city governments, with different code offices and
        rules. Before you call a code office or look up a rule, confirm which city the address is in. The Franklin County
        Auditor parcel record will tell you.
      </p>

      <h2>Who buys houses in Whitehall besides us?</h2>
      <p>
        Mostly investors, landlords and ordinary families, and each wants something different from the house.
      </p>
      <p>
        An owner-occupant buyer usually needs a mortgage and an inspection, so they ask for repairs or a lower price. A
        landlord or investor often pays cash but may offer less for a house in rough shape. We buy as-is and don&rsquo;t
        ask you to fix anything. Whichever route you take, compare more than the headline number: ask about closing
        costs, fees and who picks the closing date.
      </p>

      <h2>What is the history behind Whitehall&rsquo;s housing?</h2>
      <p>
        Whitehall grew up after World War II, so much of its housing is decades old.
      </p>
      <p>
        Wikipedia says residents filed to incorporate in 1947 and the borders grew in 1952. Casto&rsquo;s Town and Country,
        described as the first shopping center strip in the country, opened in 1948, and the National Road runs through the
        city. Older houses like these often have original wiring, plumbing and roofs. Repairs on that kind of house add up
        fast, which is why many owners sell as-is.
      </p>

      <h2>Do I need to register my Whitehall rental?</h2>
      <p>
        With the county, yes. Franklin County asks owners of residential rental property to register with the County
        Auditor.
      </p>
      <p>
        According to the{" "}
        <a href="https://auditor.franklincountyohio.gov/Real-Estate/Rental-Registration" target="_blank" rel="noopener">Franklin County Auditor</a>,
        you file under O.R.C. 5323.02 within 60 days of a transfer or of receiving the tax bill, and the fine for not filing
        or updating is $150 per tax year for each property. Out-of-state owners must name an Ohio contact. Whitehall may have its own
        rental rules too, so check with the city&rsquo;s building department. If
        you&rsquo;d rather sell, we buy rentals with tenants in place:{" "}
        <Link href="/sell-rental-with-tenants-columbus">selling a rental with tenants</Link>.
      </p>

      <h2>What if my Whitehall house has code problems or is vacant?</h2>
      <p>
        We buy it anyway. Open violations, deferred repairs and empty houses are all things we see regularly.
      </p>
      <p>
        If the city has sent a notice, ask the building department what deadline applies to you, and keep any letters.
        Read <Link href="/sell-house-code-violations-columbus">selling a house with code violations</Link>,{" "}
        <Link href="/sell-fire-damaged-house-columbus">selling a fire-damaged house</Link> and{" "}
        <Link href="/sell-vacant-house-columbus">selling a vacant house</Link>.
      </p>

      <h2>I inherited a Whitehall house or face foreclosure. Who handles it?</h2>
      <p>
        The Franklin County Probate Court handles estates, and the Franklin County Sheriff runs foreclosure sales.
      </p>
      <p>
        The{" "}
        <a href="https://probate.franklincountyohio.gov/" target="_blank" rel="noopener">probate court</a> is at 373 S.
        High Street in Columbus and has a Small Estate Resource Center. The{" "}
        <a href="https://sheriff.franklincountyohio.gov/Services/Real-Estate-Sales" target="_blank" rel="noopener">sheriff</a>{" "}
        holds online sales every Friday at 9:00 a.m. A cash sale only stops a foreclosure if it closes and pays off the
        loan before the sale date. Talk to an Ohio attorney, or try{" "}
        <a href="https://www.ohiolegalhelp.org/" target="_blank" rel="noopener">Ohio Legal Help</a> if you need free help.
        Our guides: <Link href="/sell-inherited-house-columbus">inherited houses</Link> and{" "}
        <Link href="/stop-foreclosure-columbus">stopping foreclosure</Link>.
      </p>

      <h2>What should I have ready before I ask for an offer?</h2>
      <p>
        Not much. A first offer needs the address and a few details about the house.
      </p>
      <ul>
        <li>Any city, court or lender letters you have received.</li>
        <li>Your mortgage payoff amount, if there is a loan on the property.</li>
        <li>For a rental, the lease and whether the tenants plan to stay.</li>
        <li>For an inherited house, the name of the executor or administrator.</li>
      </ul>
      <p>
        Call (614) 490-1163 any day from 8am to 8pm, or use the <a href="/#offer">offer form</a>. The offer is free and has
        no obligation. If your house has tax problems, read{" "}
        <Link href="/sell-house-tax-liens-columbus">selling a house with tax liens</Link>. If it&rsquo;s part of a divorce,
        read <Link href="/sell-house-during-divorce-columbus">selling during a divorce</Link>.
      </p>
      <p>
        Whitehall owners often weigh a quick sale against fixing up an older house to list it. If the house is in decent
        shape and you can wait, an agent may net you more. If it needs a new roof, new mechanicals or a full cleanout, or you
        simply can&rsquo;t manage the work, an as-is sale saves months. Get a second opinion of value either way, and
        compare it against our offer before you decide.
      </p>

      <h2>When is selling to a cash buyer the wrong choice?</h2>
      <p>
        When your house is in good shape and you have time to list it. An agent may get a higher price in that case.
      </p>
      <p>
        We typically don&rsquo;t buy houses that are currently listed with an agent. See{" "}
        <Link href="/cash-buyer-vs-agent-vs-ibuyer">cash buyer vs. agent vs. iBuyer</Link>, and use the{" "}
        <Link href="/cash-home-buyer-scams">scam checklist</Link> on any buyer. We also serve{" "}
        <Link href="/we-buy-houses-gahanna">Gahanna</Link> and <Link href="/we-buy-houses-reynoldsburg">Reynoldsburg</Link>.
      </p>
    </GuidePage>
  );
}
