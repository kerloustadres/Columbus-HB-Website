import type { Metadata } from "next";
import Link from "next/link";
import GuidePage from "@/components/GuidePage";

export const metadata: Metadata = {
  title: "Selling a Rental With Tenants",
  description:
    "Selling a Columbus rental with tenants in place: what happens to the lease and deposit, showing notice, rental registration, evictions and your options.",
  alternates: { canonical: "/sell-rental-with-tenants-columbus" },
  openGraph: {
    url: "/sell-rental-with-tenants-columbus",
    title: "Selling a Rental With Tenants in Columbus, Ohio | Columbus Home Buyers",
  },
};

const faqs = [
  {
    q: "Can I raise the rent or change the lease terms right before I sell?",
    a: "Not in the middle of a lease term unless the lease allows it. A lease generally carries over to the buyer as written. For a month-to-month tenant, Ohio Legal Help says the landlord usually has to give at least 30 days’ notice to end the tenancy, and the same planning applies to changes.",
  },
  {
    q: "What should I give the buyer at closing?",
    a: "Copies of every lease and amendment, a rent roll showing who pays what and when, the security deposit amounts, any written notices you have served, and keys. Tell the buyer about any open eviction or unpaid rent.",
  },
  {
    q: "Who collects the rent for the month I sell?",
    a: "Usually the purchase contract prorates it: you keep rent for the days you owned the house, and the buyer gets the rest. Agree on this in writing and tell the tenants where to pay after closing.",
  },
  {
    q: "Is an LLC-owned rental handled differently?",
    a: "For registration, yes. The Franklin County Auditor says property owned by an LLC or other business must name one specific individual, such as a member or manager, as the contact. The sale itself works the same way, with an authorized person signing for the company.",
  },
];

const sources = [
  { label: "Ohio Legal Help: Month-to-month leases (lease carries over on a sale, 30-day notice, 24-hour entry)", url: "https://ohiolegalhelp.org/detail/month-to-month-lease" },
  { label: "Ohio Rev. Code 5321.04, landlord obligations and 24-hour entry notice (text via FindLaw)", url: "https://codes.findlaw.com/oh/title-liii-real-property/oh-rev-code-sect-5321-04/" },
  { label: "Ohio Rev. Code 5321.16, security deposits (text via FindLaw)", url: "https://codes.findlaw.com/oh/title-liii-real-property/oh-rev-code-sect-5321-16/" },
  { label: "Ohio Rev. Code 5321.18, owner name and address for tenants (text via FindLaw)", url: "https://codes.findlaw.com/oh/title-liii-real-property/oh-rev-code-sect-5321-18/" },
  { label: "Ohio Rev. Code 5323.02, rental property registration with the county auditor (text via FindLaw)", url: "https://codes.findlaw.com/oh/title-liii-real-property/oh-rev-code-sect-5323-02/" },
  { label: "Franklin County Auditor: Rental registration", url: "https://auditor.franklincountyohio.gov/Real-Estate/Rental-Registration" },
  { label: "Kegler Brown Hill + Ritter: City of Columbus creates new residential rental property registration program (July 2026)", url: "https://www.keglerbrown.com/publications/city-of-columbus-creates-new-residential-rental-property-registration-program" },
  { label: "WOSU: Columbus City Council proposes rental registry (April 15, 2026)", url: "https://www.wosu.org/politics-government/2026-04-15/columbus-city-council-proposes-rental-registry-to-combat-problem-landlords" },
  { label: "Ohio Rev. Code 5321.15, no lockouts or utility shutoffs (text via FindLaw)", url: "https://codes.findlaw.com/oh/title-liii-real-property/oh-rev-code-sect-5321-15/" },
  { label: "Ohio Rev. Code 1923.04, notice to leave the premises (text via FindLaw)", url: "https://codes.findlaw.com/oh/title-xix-courts-municipal-mayors-county/oh-rev-code-sect-1923-04/" },
  { label: "Franklin County Law Library: Ohio landlord-tenant law, eviction timeline", url: "https://fclawlib.libguides.com/ohiolandlordtenantlaw/timeline" },
];

export default function Page() {
  return (
    <GuidePage
      slug="sell-rental-with-tenants-columbus"
      h1="Can you sell a rental house in Columbus with tenants living in it?"
      answer="Yes. In Ohio a sale does not end the lease. The tenants stay on the same terms and the buyer becomes their landlord, unless the written lease says it ends on a sale. You give 24 hours’ notice before showings and settle the security deposits at closing. Columbus Home Buyers buys rentals with tenants in place, as-is."
      faqs={faqs}
      sources={sources}
    >
      <p>
        <em>
          This is general information, not legal advice. Landlord-tenant cases turn on the lease and the facts, so talk to
          an Ohio attorney who handles landlord-tenant law before you serve notices or file anything. Tenants can find free
          information at Ohio Legal Help.
        </em>
      </p>
      <p>
        Maybe you’re tired of being a landlord. Maybe a tenant stopped paying, or the house needs work you don’t want to
        fund. Either way, the tenants don’t have to be gone before you sell. Ohio’s landlord-tenant law, Revised Code
        Chapter 5321, still applies all the way to closing, so here is how it fits together for a Columbus rental.
      </p>

      <h2>What happens to the lease when I sell the house?</h2>
      <p>
        It goes with the house. The buyer steps into your shoes as landlord on the same lease.
      </p>
      <p>
        Ohio Legal Help says the original lease would carry over to the new owner unless the written lease says it ends if
        the property is sold. So pull out each lease and read it before you talk to buyers. A fixed-term lease means the
        buyer gets the tenant until the term runs out. A month-to-month tenancy is more flexible: Ohio Legal Help says the
        landlord usually has to give at least 30 days’ notice before the date the tenancy is to end.
      </p>
      <p>
        After closing, tell tenants in writing who the new owner is and where to send rent. Ohio Revised Code 5321.18
        already requires a written lease to give the owner’s name and address, so tenants are entitled to know who that is.
      </p>

      <h2>What happens to the tenants’ security deposits?</h2>
      <p>
        Account for every deposit at closing so the new landlord can handle it when each tenant moves out.
      </p>
      <p>Ohio Revised Code 5321.16 sets the rules whoever is landlord at move-out has to follow:</p>
      <ul>
        <li>
          <strong>Return or itemize within 30 days.</strong> Any deductions must be itemized in a written notice delivered
          within 30 days after the rental agreement ends and the tenant gives back possession.
        </li>
        <li>
          <strong>Forwarding address.</strong> The tenant must give a forwarding address in writing to be able to claim
          damages.
        </li>
        <li>
          <strong>Interest on larger deposits.</strong> The part of a deposit above the greater of $50 or one month’s rent
          earns 5% a year if the tenant stays six months or more.
        </li>
        <li>
          <strong>Penalty for wrongful withholding.</strong> A tenant can recover the money owed plus damages equal to the
          amount wrongfully withheld, and reasonable attorney fees.
        </li>
      </ul>
      <p>
        The statute does not lay out a procedure for passing deposits to a buyer, so put it in the purchase contract: list
        each tenant’s deposit and say whether it is credited to the buyer at closing. Then tell each tenant in writing
        who holds it now.
      </p>

      <h2>How much notice do tenants get before showings or inspections?</h2>
      <p>
        Reasonable notice, which Ohio law presumes to be 24 hours.
      </p>
      <p>
        Under Ohio Revised Code 5321.04, a landlord must give reasonable notice before entering and enter only at
        reasonable times, except in an emergency or when notice is impracticable. Twenty-four hours is presumed reasonable
        unless there is evidence otherwise. The same statute lets a tenant recover damages, or even end the lease, if a
        landlord enters improperly or keeps demanding entry to harass them. Lots of showings for a listing are where this
        tends to go wrong. A single walkthrough by a cash buyer is easier on everyone.
      </p>

      <h2>Do I have to register a Columbus rental?</h2>
      <p>
        Yes, with the Franklin County Auditor. The City of Columbus is also starting its own rental registry.
      </p>
      <ul>
        <li>
          <strong>County registration.</strong> Ohio Revised Code 5323.02 requires owners of residential rentals to file
          their contact information and the parcel number with the county auditor. The Franklin County Auditor says a new
          owner must file within 60 days after being notified following a transfer, and that the fine for not complying is
          $150 per property per tax year.
        </li>
        <li>
          <strong>City registry.</strong> Columbus City Council took up a citywide rental registry in April 2026,
          according to WOSU. A July 2026 summary by the law firm Kegler Brown says it takes effect in January 2027, costs $15
          per unit per year, includes an inspection about every three years, and does not replace the county filing.
          Check the city’s current rules before you rely on those details.
        </li>
      </ul>
      <p>
        If you are behind on the county filing, it is easier to fix before you sell than to explain during the sale.
      </p>

      <h2>Should I evict a problem tenant before I sell?</h2>
      <p>
        Not necessarily. An eviction costs time and money, and some buyers, including us, will take the house with the
        tenant still there.
      </p>
      <p>
        If you do need to evict, the basic Franklin County path looks like this, according to the Franklin County Law
        Library:
      </p>
      <ol>
        <li>
          <strong>Notice to leave.</strong> Ohio Revised Code 1923.04 requires a written notice at least three days before
          filing, with specific required wording. The law library says a 3-day notice is used for nonpayment of rent and
          must be a full 72 hours not counting weekends or holidays, and that a 30-day notice is used in other cases. It
          also notes a 30-day notice for nonpayment in subsidized housing or when the property has a federally backed
          mortgage.
        </li>
        <li>
          <strong>File in Franklin County Municipal Court.</strong> The complaint is filed with a copy of the notice. The law
          library lists a fee of $149, or $186 if you also ask for money damages.
        </li>
        <li>
          <strong>Hearing.</strong> At least 7 days after the tenant is served, not counting Sundays and holidays. A tenant
          who appears can ask for a one-week continuance.
        </li>
        <li>
          <strong>Move-out.</strong> If the landlord wins, the tenant gets 5 days after a red tag is posted. After that the
          landlord can request a set-out, within the window the court allows.
        </li>
      </ol>
      <p>
        Never change the locks or shut off utilities to force a tenant out. Ohio Revised Code 5321.15 bars landlords from
        doing that and makes them liable for damages and attorney fees. Use the court process, and get a lawyer if the
        tenant contests it.
      </p>

      <h2>What are my options for selling a tenant-occupied rental?</h2>
      <p>You have more than one way to do this. Here is how they compare.</p>
      <table>
        <thead>
          <tr>
            <th>Option</th>
            <th>Tenants</th>
            <th>Good fit when</th>
            <th>Downside</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Wait for the lease to end, then list it vacant</td>
            <td>Move out first</td>
            <td>The house shows well and you can carry it while empty</td>
            <td>Months of vacancy, repairs, utilities and taxes</td>
          </tr>
          <tr>
            <td>Sell to another investor with an agent</td>
            <td>Stay</td>
            <td>Rent is at market and the tenant pays on time</td>
            <td>Showings need notice each time; deals can fall through</td>
          </tr>
          <tr>
            <td>Offer it to the tenant</td>
            <td>Buys it</td>
            <td>The tenant wants it and can get a loan</td>
            <td>Financing often doesn’t come through</td>
          </tr>
          <tr>
            <td>Sell for cash as-is</td>
            <td>Stay</td>
            <td>Problem tenant, deferred repairs, or you want out fast</td>
            <td>Usually a lower price than a retail sale</td>
          </tr>
        </tbody>
      </table>
      <p>
        A cash sale is probably not your best move if the house is in good shape, the tenant pays on time at market rent,
        and you have no rush. An agent may get more from another investor. Compare the routes in our{" "}
        <Link href="/cash-buyer-vs-agent-vs-ibuyer">cash buyer vs. agent vs. iBuyer guide</Link>.
      </p>

      <h2>How does selling a rental to Columbus Home Buyers work?</h2>
      <p>
        We buy rentals in Columbus and the surrounding cities with tenants in place, including problem tenants.
      </p>
      <p>
        You don’t need to evict anyone, make repairs or clean. You get a written, no-obligation cash offer within 24 hours,
        and our Price Lock Guarantee means it doesn’t drop after the walkthrough. We charge no fees or commissions and pay
        all normal closing costs. We can close in as little as 7 days, most closings take 7 to 14, and you pick the date.
        If the house also has <Link href="/sell-house-code-violations-columbus">code violations</Link> or{" "}
        <Link href="/sell-house-tax-liens-columbus">tax liens</Link>, we can handle those in the same sale.
      </p>
      <p>
        See <Link href="/how-we-calculate-cash-offers">how we calculate cash offers</Link> and{" "}
        <Link href="/cash-home-buyer-scams">how to spot a cash home buyer scam</Link>. When you’re ready,{" "}
        <a href="/#offer">request your cash offer</a> or call (614) 490-1163.
      </p>
    </GuidePage>
  );
}
