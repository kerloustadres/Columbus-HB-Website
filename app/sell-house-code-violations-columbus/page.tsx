import type { Metadata } from "next";
import Link from "next/link";
import GuidePage from "@/components/GuidePage";

export const metadata: Metadata = {
  title: "Sell a House With Code Violations",
  description:
    "How Columbus code enforcement works, what happens if you ignore an order, whether violations follow the house to a buyer, and your options to fix or sell as-is.",
  alternates: { canonical: "/sell-house-code-violations-columbus" },
  openGraph: {
    url: "/sell-house-code-violations-columbus",
    title: "Selling a House With Code Violations in Columbus | Columbus Home Buyers",
  },
};

const faqs = [
  {
    q: "How do I find out if my Columbus house has open code violations?",
    a: "Check the notices you have received in the mail, and call the Code Enforcement Officer named on any notice. The City of Columbus says the officer’s name and phone number are at the bottom of the first page of the violation notice. You can also reach the city through 311 at (614) 645-3111.",
  },
  {
    q: "Can I get more time to fix a code violation in Columbus?",
    a: "Often, yes. The city’s Code Enforcement page says the officer may work with you on a timeline and may give a short extension. Call the officer, or the Code Enforcement Supervisor, before the deadline on your notice rather than after it.",
  },
  {
    q: "Will a code violation stop my house from selling?",
    a: "Usually not. Ohio law expects you to give a buyer written notice of the violations before you sign the purchase agreement, and some buyers will walk away or ask for a lower price. Buyers who purchase as-is, including cash buyers and investors, buy houses with open orders regularly.",
  },
  {
    q: "Do I still have to fix the violations if I sell the house?",
    a: "The new owner becomes responsible for the property going forward, but Ohio Revised Code 5301.253 says a transfer by itself is not grounds to dismiss charges already filed against a previous owner. If you have a court case open, talk to the court or an attorney about how a sale affects it.",
  },
];

const sources = [
  { label: "City of Columbus: Code Enforcement (notices, appeals, penalties)", url: "https://www.columbus.gov/Business-Development/Building-Zoning-Services/Code-Enforcement" },
  { label: "City of Columbus: Building and Zoning Services (contacts, registries)", url: "https://www.columbus.gov/Business-Development/Building-Zoning-Services" },
  { label: "Columbus City Attorney: Property Action Team (311 contact)", url: "https://www.columbus.gov/Government/Columbus-City-Attorney/Programs-Services/Property-Action-Team" },
  { label: "Ohio Rev. Code 5301.253, written notice of code violations before a transfer (text via FindLaw)", url: "https://codes.findlaw.com/oh/title-liii-real-property/oh-rev-code-sect-5301-253/" },
  { label: "Ohio Rev. Code 5302.30, residential property disclosure form and exemptions (text via FindLaw)", url: "https://codes.findlaw.com/oh/title-liii-real-property/oh-rev-code-sect-5302-30/" },
  { label: "Ohio Department of Commerce: Residential Property Disclosure Form (eff. 6/2022), item L", url: "https://dam.assets.ohio.gov/image/upload/com.ohio.gov/REPL/repl_ResidentialPropertyDisclosureForm.pdf" },
  { label: "Ohio Rev. Code 1901.181, housing and environmental division jurisdiction (text via FindLaw)", url: "https://codes.findlaw.com/oh/title-xix-courts-municipal-mayors-county/oh-rev-code-sect-1901-181/" },
];

export default function Page() {
  return (
    <GuidePage
      slug="sell-house-code-violations-columbus"
      h1="Can you sell a house with code violations in Columbus, Ohio?"
      answer="Yes. You can sell a Columbus house with open code violations or orders. Ohio law expects you to tell the buyer about violations in writing before you sign a contract, and city orders on public record bind the next owner. You can fix the problems first, sell as-is, or sell to a cash buyer like Columbus Home Buyers."
      faqs={faqs}
      sources={sources}
    >
      <p>
        <em>
          This is general information, not legal advice. If you have a court date or a case in the Environmental Division,
          talk to an Ohio attorney. Ohio Legal Help (ohiolegalhelp.org) can point you to free legal aid if you qualify.
        </em>
      </p>
      <p>
        A violation notice from the City of Columbus can feel like a countdown clock, especially if you can’t afford the
        repairs or the house isn’t one you plan to keep. Here is how the city’s process works, what you owe a buyer, and the
        realistic ways out.
      </p>

      <h2>How does code enforcement work in Columbus?</h2>
      <p>
        A city Code Enforcement Officer inspects the property, usually after a complaint, and mails a notice of violation to
        the owner or whoever controls the property.
      </p>
      <p>
        Code Enforcement is part of the city’s Department of Building and Zoning Services. Neighbors, tenants and city staff
        report problems through 311 (columbus.gov/311 or (614) 645-3111). According to the city, the notice lists the
        address, the date the officer saw the problems, the specific violations, possible penalties and your appeal rights.
        The officer’s name and phone number are on the first page.
      </p>
      <p>
        Violations can fall under the Housing, Zoning, Environmental or Right-of-Way codes. The city’s list runs from
        weeds and solid waste to housing conditions and vacant structures left open. The person
        responsible is the owner, or someone “in control” of the property, such as a tenant or manager.
      </p>

      <h2>How long do I have to fix a code violation or appeal it?</h2>
      <p>
        There is no single repair deadline in the city’s guidance, but the appeal deadlines are short and fixed.
      </p>
      <p>
        The city says the officer may work with you on time to comply and may grant a short extension if you call. To appeal
        instead, you file a written request within these windows from the date on the notice, according to the City of
        Columbus:
      </p>
      <div className="table-wrap">
        <table>
          <caption>Columbus code enforcement appeal deadlines (from the date on the notice)</caption>
          <thead>
            <tr>
              <th scope="col">Type of violation</th>
              <th scope="col">Deadline to appeal</th>
              <th scope="col">Heard by</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Housing, and weed or solid waste</td>
              <td>15 days</td>
              <td>Property Maintenance Appeals Board</td>
            </tr>
            <tr>
              <td>Zoning</td>
              <td>20 days</td>
              <td>Board of Zoning Adjustment</td>
            </tr>
            <tr>
              <td>Emergency</td>
              <td>15 days</td>
              <td>Depends on the violation</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        The city says the board can uphold or change the notice, or close it if your appeal succeeds. If the notice was
        wrong, an appeal is worth filing. If the problems are real, use the time to make a plan.
      </p>

      <h2>What happens if I ignore a code violation in Columbus?</h2>
      <p>
        The city can take you to court, and the penalties can be steep.
      </p>
      <p>
        Cases go to the Environmental Division of the Franklin County Municipal Court, which under Ohio Revised Code 1901.181
        handles civil and criminal cases enforcing local building, housing, health, fire and zoning codes. According to the
        City of Columbus:
      </p>
      <ul>
        <li>
          <strong>Criminal cases.</strong> Housing, Zoning, Environmental and vacant-structure nuisance violations are
          first-degree misdemeanors, with fines up to $1,000 plus court costs and up to 180 days in jail. The cost of fixing
          unsafe conditions can be added.
        </li>
        <li>
          <strong>Civil cases.</strong> For continued non-compliance the city can seek daily fines of up to $250 per day,
          and the owner can lose the property through foreclosure. Civil findings are permanent, and new charges do not need
          a new notice.
        </li>
        <li>
          <strong>Costs on your tax bill.</strong> If the city cuts weeds or hauls trash itself, the city says those costs are
          assessed against the property’s taxes.
        </li>
      </ul>
      <p>
        If you have already been charged, show up to every court date and ask the court or your attorney before you sign a
        sale, so you know how it fits with your case.
      </p>

      <h2>Do code violations transfer to the buyer?</h2>
      <p>
        The violations stay with the house, so the new owner inherits the duty to fix them. But you may not get a clean
        break from a case already filed against you.
      </p>
      <p>
        Ohio Revised Code 5301.253 says an owner who has received written notice of a building or housing code violation
        must give the buyer written notice of it before signing the purchase agreement (or before the deed is recorded, if
        there is no written agreement). It also says a city notice or court order that is in the city’s public records counts
        as notice to every later buyer and can be enforced against them without a new notice. So a buyer can’t claim they
        didn’t know.
      </p>
      <p>
        The same section says selling the house is not, by itself, a reason for a court to dismiss charges against a
        previous owner. Selling can end the problem going forward, but it doesn’t automatically close an open case.
      </p>

      <h2>Do I have to disclose code violations on the Ohio disclosure form?</h2>
      <p>
        Yes, if you have to fill out the form. Item L of the Ohio Residential Property Disclosure Form asks whether you know of
        any violations of building or housing codes or zoning ordinances affecting the property.
      </p>
      <p>
        The form is required by Ohio Revised Code 5302.30 for most sales of one- to four-unit homes, and your answers are
        based on your actual knowledge. Some sellers are exempt, including court-ordered sales, an executor or trustee
        administering an estate or trust, and someone who inherited the house and did not live in it in the past year.
      </p>
      <p>
        Being exempt from the form does not erase the separate written-notice duty under 5301.253, and it does not protect
        you from a fraud claim if you hide a known problem. When in doubt, disclose. If a buyer gets the form after signing
        the contract, the form explains they can generally back out within 3 business days of receiving it, as long as
        that is before closing and within 30 days of your accepting their offer.
      </p>

      <h2>What are my options for a house with open violations?</h2>
      <p>
        You can fix the violations and then sell, sell as-is on the open market, or sell to a cash buyer who takes on the
        repairs.
      </p>
      <ul>
        <li>
          <strong>Fix, then sell.</strong> Best when the list is short and the repairs are cheap, like trash, weeds, a broken
          window or a missing handrail. Closing out the violations first widens your pool of buyers, including buyers using
          mortgages, and usually gets the highest price. Some work needs a city permit, so check with Building and
          Zoning Services ((614) 645-7433) before you start.
        </li>
        <li>
          <strong>List as-is with an agent.</strong> Disclose the violations, price for the work needed and market it to
          investors and rehabbers. You may still get a good price, but you pay commissions, many financed buyers will drop
          out, and the clock on your orders keeps running while you wait.
        </li>
        <li>
          <strong>Sell to a cash buyer.</strong> Fits when repairs are expensive, a court date is coming, the house is vacant
          or inherited, or you simply don’t want to manage contractors. You trade some price for speed and certainty. Read{" "}
          <Link href="/cash-buyer-vs-agent-vs-ibuyer">cash buyer vs. agent vs. iBuyer</Link> to compare honestly.
        </li>
      </ul>
      <p>
        If the house is empty, see our guide to <Link href="/sell-vacant-house-columbus">selling a vacant house</Link>, since
        Columbus now has a vacant building registry. If the city’s cleanup costs or back taxes are on the tax bill, our page on{" "}
        <Link href="/sell-house-tax-liens-columbus">selling with back taxes or liens</Link> explains how those are paid at
        closing. For a house you inherited with problems already on it, see{" "}
        <Link href="/sell-inherited-house-columbus">selling an inherited house</Link>.
      </p>

      <h2>When is a cash sale not the right call?</h2>
      <p>
        When the violations are minor and you have the time and money to clear them, you will probably net more by fixing
        them and listing.
      </p>
      <p>
        A cash offer accounts for the repair work, so it will be below what a fully repaired house would bring. If you can
        clear the orders for a few hundred or a few thousand dollars, do that and get quotes from agents too. A cash sale makes
        more sense when the repairs are large, uncertain or urgent.
      </p>

      <h2>How does selling to Columbus Home Buyers work with code violations?</h2>
      <p>
        We buy Columbus houses with open code violations as-is, so you don’t fix anything before closing.
      </p>
      <p>
        Tell us about the house and the notices you have, and you get a no-obligation cash offer within 24 hours. There are no
        fees or commissions, we pay all normal closing costs, and our Price Lock Guarantee means the offer doesn’t drop after
        we walk through the house. We can close in as little as 7 days, most closings take 7 to 14 days, and you pick the date.
        See <Link href="/how-we-calculate-cash-offers">how we calculate cash offers</Link>, check any buyer against our{" "}
        <Link href="/cash-home-buyer-scams">scam checklist</Link>, then <a href="/#offer">request your offer</a> or call (614)
        490-1163, 7 days a week, 8am to 8pm.
      </p>
    </GuidePage>
  );
}
