import type { Metadata } from "next";
import Link from "next/link";
import GuidePage from "@/components/GuidePage";

export const metadata: Metadata = {
  title: "Sell a House With Back Taxes or Liens",
  description:
    "How delinquent property taxes, tax lien sales and tax foreclosure work in Franklin County, and how back taxes and other liens are paid off when you sell.",
  alternates: { canonical: "/sell-house-tax-liens-columbus" },
  openGraph: {
    url: "/sell-house-tax-liens-columbus",
    title: "Selling a House With Back Taxes or Liens in Columbus | Columbus Home Buyers",
  },
};

const faqs = [
  {
    q: "Who do I call about delinquent property taxes in Franklin County?",
    a: "The Franklin County Treasurer’s Office. Its pages list 614-525-3438 for general and payment plan questions and the Delinquent Tax Department at 614-525-3431 for tax lien sale and foreclosure questions. The office is at 373 S. High St., 17th Floor, in Columbus.",
  },
  {
    q: "If my tax lien was sold, who do I pay?",
    a: "You still pay the Franklin County Treasurer’s Office, not the investor who bought the lien. The Treasurer says a redemption payment plan might be available within the first year after the lien is sold, so call early.",
  },
  {
    q: "Does a tax lien sale mean I lost my house?",
    a: "No. The Treasurer sells the right to collect the delinquent taxes, not the house. You still own it and can still sell it. But fees and interest grow, and the lien holder can start foreclosure twelve months after the sale.",
  },
  {
    q: "Can I sell my house if the tax lien holder already filed foreclosure?",
    a: "Usually yes, until the property is sold at the sheriff’s sale, as long as the sale pays off the redemption amount, legal fees and other liens. Contact the Delinquent Tax Division for the exact payoff and talk to an Ohio attorney about the case.",
  },
];

const sources = [
  { label: "Franklin County Treasurer: Delinquent taxes (penalties, payment plans, contacts)", url: "https://treasurer.franklincountyohio.gov/Delinquent-Taxes" },
  { label: "Franklin County Treasurer: Tax lien sale (timing, eligible parcels, fees)", url: "https://treasurer.franklincountyohio.gov/Delinquent-Taxes/Tax-Lien-Sale" },
  { label: "Franklin County Treasurer: Tax lien sale, taxpayer information (interest, redemption, foreclosure after 12 months)", url: "https://treasurer.franklincountyohio.gov/Delinquent-Taxes/Tax-Lien-Sale/Tax-Payer-Information" },
  { label: "Franklin County Treasurer: Delinquent tax foreclosure (Prosecutor, land bank)", url: "https://treasurer.franklincountyohio.gov/Delinquent-Taxes/Foreclosure" },
  { label: "Franklin County Treasurer: Foreclosure resources (60-month payment plans, local help)", url: "https://treasurer.franklincountyohio.gov/Foreclosures-Land-Bank/Foreclosure-Resources" },
  { label: "Ohio Rev. Code 5721.18, foreclosure of the state’s tax lien (text via FindLaw)", url: "https://codes.findlaw.com/oh/title-lvii-taxation/oh-rev-code-sect-5721-18/" },
  { label: "Ohio Rev. Code 5723.01, forfeiture of land not sold at two tax sales (text via FindLaw)", url: "https://codes.findlaw.com/oh/title-lvii-taxation/oh-rev-code-sect-5723-01/" },
];

export default function Page() {
  return (
    <GuidePage
      slug="sell-house-tax-liens-columbus"
      h1="Can you sell a house with back taxes or liens in Columbus?"
      answer="Yes. You can sell a Franklin County house with delinquent property taxes, a sold tax lien, or mortgage, judgment or contractor liens. The title company pays them from the sale proceeds at closing, and you keep what is left. Columbus Home Buyers buys houses with tax liens as-is. If liens exceed the price, lienholders must agree to accept less."
      faqs={faqs}
      sources={sources}
    >
      <p>
        <em>
          This is general information, not legal advice. If a foreclosure case has been filed, talk to an Ohio attorney.
          Ohio Legal Help (ohiolegalhelp.org) can connect you with free legal aid if you qualify.
        </em>
      </p>
      <p>
        Falling behind on property taxes happens more than people think, especially after a job loss, a death in the family
        or when a house stops having a mortgage escrow account. Here is how back taxes play out in Franklin County, the ways
        to catch up, and how taxes and other liens are handled when you sell.
      </p>

      <h2>What happens when you don’t pay property taxes in Franklin County?</h2>
      <p>
        Penalties and interest start, and if the taxes stay unpaid the county can sell a tax lien on the house or foreclose.
      </p>
      <p>
        The Franklin County Treasurer says taxes paid after July 20, 2026 accrue penalty and interest, and that not receiving
        a bill does not avoid them. From there, unpaid taxes can lead to three things, roughly in this order:
      </p>
      <ol>
        <li>
          <strong>Tax lien certificate sale.</strong> The Treasurer sells the right to collect the delinquent taxes to an
          investor at its annual sale.
        </li>
        <li>
          <strong>Tax foreclosure.</strong> The Franklin County Prosecutor, in the Treasurer’s name, or the lien holder can
          file to foreclose.
        </li>
        <li>
          <strong>Sheriff’s sale or forfeiture.</strong> The house is sold to pay the taxes. Under Ohio Revised Code 5723.01,
          land offered at two separate sales with no bidder can be forfeited to the state.
        </li>
      </ol>

      <h2>How does the Franklin County tax lien sale work?</h2>
      <p>
        Once a year the Treasurer sells tax liens on delinquent parcels, and fees and interest of up to 18% can be added to
        your bill.
      </p>
      <p>
        According to the Treasurer, the sale is generally held in October (the 2025 sale was on November 3, 2025). To be on
        the list, an owner must have received at least three unpaid tax bills. Parcels already set for a sheriff’s sale, in
        bankruptcy, under a tax payment contract or tax-exempt are left off. You get a warning letter first, then certified
        letters if you don’t pay or set up a plan by the deadline, and owners are published in the newspaper.
      </p>
      <div className="table-wrap">
        <table>
          <caption>Franklin County tax lien sale fees and timeline, according to the Treasurer</caption>
          <thead>
            <tr>
              <th scope="col">Stage</th>
              <th scope="col">What is added or what happens</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>First notice</td>
              <td>$125 administrative fee</td>
            </tr>
            <tr>
              <td>Certified mail sent</td>
              <td>Fee rises to $250 total</td>
            </tr>
            <tr>
              <td>Sale date</td>
              <td>$350 plus 6% interest; fees and interest of up to 18% can be added overall</td>
            </tr>
            <tr>
              <td>Next year’s taxes unpaid</td>
              <td>The same buyer can buy those too as another lien certificate</td>
            </tr>
            <tr>
              <td>12 months after the sale</td>
              <td>The lien holder can start foreclosure; legal fees and costs are added</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        The Treasurer is clear that it sells the lien, not your house. You still own it, you can still sell it, and you still
        pay the Treasurer’s Office.
      </p>

      <h2>Can I get on a payment plan for back taxes?</h2>
      <p>
        Usually yes. The Treasurer offers monthly payment plans of up to 60 months that stop more penalties and interest from
        being added.
      </p>
      <p>
        Plans cover delinquent and current taxes. According to the Treasurer, first-time residential applicants pay monthly on
        the delinquent balance and also prepay future taxes during the plan. If you defaulted on an earlier plan, you may not
        qualify, and the Treasurer sets the terms for landlords and commercial owners. Entering a plan before the warning
        letter deadline keeps the property off the lien sale.
      </p>
      <p>
        If the house is your home and you want to keep it, call the Treasurer at 614-525-3438 before you think about selling.
        The Treasurer also lists local help, including Save the Dream Ohio through the Columbus Urban League for
        income-eligible homeowners with non-escrowed property taxes, Legal Aid of Southeast and Central Ohio, and 211.
      </p>

      <h2>How does a tax foreclosure work in Ohio?</h2>
      <p>
        The county or the lien holder files a foreclosure case, and the house can be sold at a sheriff’s sale to pay the taxes.
      </p>
      <p>
        The Treasurer says the Prosecutor may start a case after receiving the delinquent tax list from the Auditor, and a lien
        holder can file through the Prosecutor or a private attorney. Under Ohio Revised Code 5721.18, one type of case (an in
        rem action) can be filed only after the end of the second year from when the delinquency was first certified. For
        properties that are not occupied, the Treasurer says a city such as Columbus may ask for an expedited foreclosure
        through a land bank program. Our <Link href="/stop-foreclosure-columbus">foreclosure guide</Link> covers the court
        steps, answer deadlines and sheriff’s sale in more detail.
      </p>

      <h2>How are liens paid off when you sell a house?</h2>
      <p>
        The title company finds every recorded lien and pays each one from the buyer’s money at closing. You get what is left.
      </p>
      <p>
        Before closing, the title company runs a title search and orders payoff figures. On the settlement statement you will
        see each one taken out of the sale price. Common ones include:
      </p>
      <ul>
        <li>
          <strong>Back property taxes</strong>, including any sold tax lien, at the redemption amount the Treasurer gives.
        </li>
        <li>
          <strong>Mortgages and home equity loans</strong>, at the lender’s payoff figure.
        </li>
        <li>
          <strong>Judgment liens</strong> from court cases, such as old credit card or medical debts that went to judgment.
        </li>
        <li>
          <strong>Mechanic’s liens</strong> filed by contractors or suppliers who say they were not paid.
        </li>
        <li>
          <strong>City charges</strong> such as weed-cutting or trash-removal costs that the city added to the tax bill.
        </li>
      </ul>
      <p>
        You can sometimes dispute or negotiate a judgment or mechanic’s lien before closing, so read each payoff carefully. If a
        lien is old, wrong or already paid, ask the title company what it needs to clear it.
      </p>

      <h2>What if the liens add up to more than the house is worth?</h2>
      <p>
        Then the sale can only close if the lienholders agree to take less, or you bring money to closing to cover the gap.
      </p>
      <p>
        With a mortgage, accepting less is called a short sale, and the lender has to approve it. Judgment creditors sometimes
        settle for less too. Property taxes are rarely reduced, though the Treasurer does take requests for penalty forgiveness.
        If there is no equity at all, talk to a HUD-approved housing counselor or an attorney before you sign anything.
      </p>

      <h2>When does selling make sense, and when doesn’t it?</h2>
      <p>
        Selling makes sense when you can’t keep up with the taxes or don’t want the house, and the price covers what is owed.
      </p>
      <p>
        If the house is your home and a payment plan is realistic, that is often the better route. If you do sell and the house
        is in good shape, listing with an agent may bring a higher price; see{" "}
        <Link href="/cash-buyer-vs-agent-vs-ibuyer">cash buyer vs. agent vs. iBuyer</Link>. A cash sale fits best when a lien
        sale or foreclosure deadline is close, the house needs work, it is{" "}
        <Link href="/sell-vacant-house-columbus">sitting vacant</Link>, it was{" "}
        <Link href="/sell-inherited-house-columbus">inherited</Link> with taxes behind, or it also has{" "}
        <Link href="/sell-house-code-violations-columbus">code violations</Link>.
      </p>

      <h2>Will Columbus Home Buyers buy a house with tax liens?</h2>
      <p>
        Yes. We buy Columbus-area houses with back taxes and other liens as-is, and the liens are paid from the sale proceeds at
        closing.
      </p>
      <p>
        You get a no-obligation cash offer within 24 hours, with no fees or commissions, and we pay all normal closing costs.
        Our Price Lock Guarantee means the number doesn’t drop after we see the house. We can close in as little as 7 days, most
        closings take 7 to 14 days, and you choose the date. See{" "}
        <Link href="/how-we-calculate-cash-offers">how we calculate cash offers</Link> and our{" "}
        <Link href="/cash-home-buyer-scams">scam checklist</Link>, then <a href="/#offer">request your offer</a> or call (614)
        490-1163.
      </p>
    </GuidePage>
  );
}
