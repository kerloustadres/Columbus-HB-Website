import type { Metadata } from "next";
import Link from "next/link";
import GuidePage from "@/components/GuidePage";

export const metadata: Metadata = {
  title: "Selling a Fire-Damaged House",
  description:
    "What to do after a house fire in Columbus: the insurance claim, your lender on the check, repair permits, city orders, and whether to repair or sell as-is.",
  alternates: { canonical: "/sell-fire-damaged-house-columbus" },
  openGraph: {
    url: "/sell-fire-damaged-house-columbus",
    title: "Selling a Fire-Damaged House in Columbus, Ohio | Columbus Home Buyers",
  },
};

const faqs = [
  {
    q: "Can I sell a fire-damaged house before the insurance claim is settled?",
    a: "Often yes, but talk to your insurer and your lender first. The policy, the open claim and the mortgage all affect who gets which money, and the purchase contract should say what happens to any insurance payments still to come.",
  },
  {
    q: "Do I still have to make mortgage payments after a fire?",
    a: "Yes. The CFPB says you still have to make your mortgage payments while the insurance claim is being paid out. If you can’t, call your servicer early and ask what help is available.",
  },
  {
    q: "Should I hire a contractor who shows up right after the fire?",
    a: "Be careful. The City of Columbus warns that fraudulent contractors often go door to door after disasters. It says to verify a contractor’s registration with the Ohio Secretary of State, check the Better Business Bureau, get more than one estimate and a written contract, and never pay in full upfront.",
  },
  {
    q: "Will a fire-damaged house qualify for a regular mortgage buyer?",
    a: "Sometimes not. A house that can’t pass a lender’s condition requirements may only sell to a cash buyer or someone using a renovation loan. That is one reason many owners compare a cash offer with the cost of repairing first.",
  },
];

const sources = [
  { label: "City of Columbus: Property damage guidance (insurance steps, receipts, Ohio Department of Insurance referral, contractor checks)", url: "https://www.columbus.gov/Government/Mayors-Office/Extreme-Weather-August-2026/Property-Damage" },
  { label: "Columbus Division of Fire: Fire reports", url: "https://www.columbus.gov/Services/Public-Safety/Fire/About-Us/Reports/Fire-Reports" },
  { label: "CFPB: What should I do when I receive a home insurance settlement?", url: "https://www.consumerfinance.gov/ask-cfpb/what-should-i-do-when-i-receive-a-home-insurance-settlement-en-1525/" },
  { label: "Ohio Rev. Code 3929.86, fire loss proceeds held by a municipality or township (text via FindLaw)", url: "https://codes.findlaw.com/oh/title-xxxix-insurance/oh-rev-code-sect-3929-86/" },
  { label: "Columbus Building and Zoning Services: Frequently asked questions (permits, plan review)", url: "https://columbus.gov/Business-Development/Building-Zoning-Services/Frequently-Asked-Questions" },
  { label: "City of Columbus: Get or track a building permit", url: "https://www.columbus.gov/Business-Development/Get-a-Permit/Get-or-Track-a-Building-Permit" },
  { label: "City of Columbus: Code enforcement (securing open structures, unsafe buildings, appeals)", url: "https://www.columbus.gov/Business-Development/Building-Zoning-Services/Code-Enforcement" },
  { label: "Ohio Rev. Code 5302.30, residential property disclosure (text via FindLaw)", url: "https://codes.findlaw.com/oh/title-liii-real-property/oh-rev-code-sect-5302-30/" },
];

export default function Page() {
  return (
    <GuidePage
      slug="sell-fire-damaged-house-columbus"
      h1="How do you sell a fire-damaged house in Columbus, Ohio?"
      answer="Start with the insurance claim: report the fire, document everything and keep receipts. Then choose between repairing with the insurance money, which needs Columbus permits and usually your lender’s sign-off, or selling as-is. Columbus Home Buyers buys fire-damaged houses as-is for cash, with no cleanup or repairs, and you tell the buyer what you know about the damage."
      faqs={faqs}
      sources={sources}
    >
      <p>
        <em>
          This is general information, not legal or insurance advice. Your policy and your mortgage decide a lot here, so
          read them closely and talk to your insurer, your lender and, for legal questions, an Ohio attorney.
        </em>
      </p>
      <p>
        After a fire, everything feels urgent at once. There’s a claim to file, a house that may be open to the weather,
        a lender asking questions, and maybe a notice from the city. This guide puts those pieces in order for a house in
        Columbus, and explains when repairing makes sense and when selling as-is does.
      </p>

      <h2>What should I do first after a house fire in Columbus?</h2>
      <p>
        Make sure everyone is safe, then call your insurance company right away. The City of Columbus notes that most
        policies have deadlines for reporting claims.
      </p>
      <ol>
        <li>
          <strong>Report the claim.</strong> Have your policy number ready.
        </li>
        <li>
          <strong>Document before cleanup.</strong> The city advises photographing and filming all damage, inside and out,
          and noting the date and time.
        </li>
        <li>
          <strong>Don’t throw things away yet.</strong> Keep damaged items until your insurance company says it is
          acceptable to get rid of them.
        </li>
        <li>
          <strong>Keep every receipt.</strong> Save receipts for emergency supplies, temporary repairs and any professional
          services you hire.
        </li>
        <li>
          <strong>Get the fire report.</strong> The Columbus Division of Fire’s Emergency Services Bureau handles report
          requests through an online form. The division says the report is sent within three business days of your
          request, though it can take 7 to 10 business days to reach its records office in the first place.
        </li>
        <li>
          <strong>Secure the house.</strong> Board up broken windows and doors so the house doesn’t get more damage or
          intruders. Keep the receipt for that too.
        </li>
      </ol>

      <h2>How does the insurance claim work?</h2>
      <p>
        The insurer sends an adjuster, agrees on the amount of the loss, and pays under the terms of your policy.
      </p>
      <p>
        Keep a written log of every call and email: the date, who you spoke with and what was said. If you need help
        understanding your policy or have a dispute with your insurance company, the City of Columbus points residents to
        the Ohio Department of Insurance at insurance.ohio.gov. Be wary of anyone, including a contractor, who wants to
        take over your claim for you.
      </p>

      <h2>Why is my mortgage lender’s name on the insurance check?</h2>
      <p>
        Because your mortgage almost certainly requires it. The lender has a stake in the house, so the insurer pays both
        of you.
      </p>
      <p>
        The CFPB says the insurer generally makes the settlement check out to both you and your mortgage servicer or lender.
        The servicer typically releases part of the money before work begins so you can hire a contractor, more as the
        work goes on, and the rest once the job is finished and the house passes inspection. You still have to make your
        mortgage payments during all of this.
      </p>
      <p>
        That staged release is why repairing can take a long time even when the claim is approved. If you plan to sell
        instead, ask your servicer how the insurance money will be handled when the loan is paid off at closing.
      </p>

      <h2>Can the city hold back part of my insurance money?</h2>
      <p>
        In some Ohio cities and townships, yes. Ohio Revised Code 3929.86 lets a local government set up a system that
        holds back part of a large fire claim until the house is repaired, secured or torn down.
      </p>
      <ul>
        <li>It applies only where the city or township has passed a law adopting it and filed it with the state.</li>
        <li>
          It covers fire losses over $5,000. When the loss is at least 60% of the policy limits, the insurer sets aside
          $2,000 for each $15,000 of the claim, or the amount of a contractor’s signed estimate if you submit one.
        </li>
        <li>
          The money comes back to you after repairs or securing are done and proven, within 60 days of that proof. If the
          local government had to do the work, its costs come out first.
        </li>
      </ul>
      <p>
        It only applies where the city or township has adopted it, so ask your adjuster whether it applies to your address.
      </p>

      <h2>Do I need a permit to repair fire damage in Columbus?</h2>
      <p>
        For structural repairs and most system work, yes. Columbus Building and Zoning Services issues the permits.
      </p>
      <ul>
        <li>
          Permits go to property owners or to City of Columbus licensed or registered contractors. Owners can’t buy
          permits for work they are hiring a contractor to do.
        </li>
        <li>
          Structural changes need an alteration permit. Replacing a roof, siding, windows or doors needs its own permit.
        </li>
        <li>
          Plan review usually comes first. The city says it takes about one week for 1-, 2- and 3-family homes.
        </li>
        <li>
          You apply online through the city’s Citizen Access Portal, or visit Building and Zoning Services at 111 North
          Front Street, (614) 645-7433.
        </li>
      </ul>
      <p>
        Before you hire anyone, the city suggests checking the contractor’s registration with the Ohio Secretary of
        State and the Better Business Bureau, getting more than one estimate, signing a written contract, and paying only
        a deposit upfront.
      </p>

      <h2>What if the city orders the house secured or torn down?</h2>
      <p>
        Take the notice seriously and call the officer named on it. You have appeal rights, but the deadlines are short.
      </p>
      <p>
        Columbus Code Enforcement sends violation notices to the owner listing the problems, possible penalties and how to
        appeal. The city’s blight team secures open and abandoned structures against entry, and the city works with the
        Franklin County Municipal Court to demolish unsafe buildings. According to the city, appeals of housing and
        emergency violations must be filed within 15 days. If you already have open orders, our guide to{" "}
        <Link href="/sell-house-code-violations-columbus">selling a house with code violations</Link> covers your options.
      </p>

      <h2>Should I repair the house or sell it as-is?</h2>
      <p>
        Repair if you want to keep the house or the insurance money covers the work with room to spare. Sell as-is if the
        repairs would stretch your time, money or patience past what you have.
      </p>
      <table>
        <thead>
          <tr>
            <th></th>
            <th>Repair, then sell or stay</th>
            <th>Sell as-is</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Money in hand</td>
            <td>Insurance released in stages as work is done</td>
            <td>Sale proceeds at closing, after the loan payoff</td>
          </tr>
          <tr>
            <td>Your time</td>
            <td>Permits, plan review, contractors, inspections</td>
            <td>One sale</td>
          </tr>
          <tr>
            <td>Risk</td>
            <td>Cost overruns, hidden damage, contractor problems</td>
            <td>Lower price than a fully repaired house</td>
          </tr>
          <tr>
            <td>Best when</td>
            <td>Damage is limited and the claim covers it</td>
            <td>Damage is heavy, the house is vacant, or you want to move on</td>
          </tr>
        </tbody>
      </table>
      <p>
        If the house is vacant now, read about the costs of <Link href="/sell-vacant-house-columbus">a vacant house in
        Columbus</Link>.
      </p>

      <h2>Do I have to tell a buyer about the fire?</h2>
      <p>
        Yes, if you know about a material problem. Ohio’s disclosure law is built around what the seller actually knows.
      </p>
      <p>
        Ohio Revised Code 5302.30 requires most sellers of homes with one to four units to give the buyer a residential
        property disclosure form covering material defects within their actual knowledge. If a buyer gets the form after
        signing a contract, they may be able to back out in writing within three business days. Some transfers are exempt,
        such as court-ordered sales, sales by an estate’s fiduciary, and certain inherited houses. Fire, smoke and water
        damage from firefighting can affect a house in ways that aren’t visible, so tell any buyer what happened and what
        was repaired.
      </p>

      <h2>When is a cash sale the right call after a fire?</h2>
      <p>
        When you’d rather be done than manage a rebuild. It isn’t the right call if the damage is light and the insurance
        covers a quick repair, because a repaired house usually sells for more.
      </p>
      <p>
        We buy fire-damaged houses in Columbus and the surrounding cities as-is. You don’t clean out or repair anything.
        You get a written, no-obligation cash offer within 24 hours, and our Price Lock Guarantee means it doesn’t drop
        after the walkthrough. We charge no fees or commissions and pay all normal closing costs. We can close in as
        little as 7 days, most closings take 7 to 14, and you choose the date.
      </p>
      <p>
        Compare your choices in our <Link href="/cash-buyer-vs-agent-vs-ibuyer">cash buyer vs. agent vs. iBuyer
        guide</Link>, see <Link href="/how-we-calculate-cash-offers">how we calculate cash offers</Link>, and learn{" "}
        <Link href="/cash-home-buyer-scams">how to spot a cash home buyer scam</Link>. When you’re ready,{" "}
        <a href="/#offer">request your cash offer</a> or call (614) 490-1163.
      </p>
    </GuidePage>
  );
}
