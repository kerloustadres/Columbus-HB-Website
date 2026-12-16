import type { Metadata } from "next";
import Link from "next/link";
import GuidePage from "@/components/GuidePage";

export const metadata: Metadata = {
  title: "Selling a Vacant House in Columbus",
  description:
    "What an empty house costs in Columbus: the city’s vacant building registry, code enforcement, insurance vacancy limits, taxes and break-ins, and your options.",
  alternates: { canonical: "/sell-vacant-house-columbus" },
  openGraph: {
    url: "/sell-vacant-house-columbus",
    title: "Selling a Vacant House in Columbus, Ohio | Columbus Home Buyers",
  },
};

const faqs = [
  {
    q: "Who is responsible for code problems at a vacant house in Columbus?",
    a: "The owner, or whoever controls the property, according to the City of Columbus. The city handles vacant and blighted properties under its Nuisance Abatement Code, and vacant-structure nuisance violations can be charged as first-degree misdemeanors, so an empty house still has to be kept up and secured.",
  },
  {
    q: "How much does it cost to register a vacant building in Columbus?",
    a: "The City of Columbus 2026 development fee schedule lists Vacant Building Registration at $500 per year. The city’s 2025 annual report says the registry covers vacant residential buildings that are not subject to an imminent sale, lease or rehabilitation. Confirm whether your house must register with Building and Zoning Services.",
  },
  {
    q: "Do I still have to pay property taxes on an empty house?",
    a: "Yes. Property taxes are owed whether anyone lives there or not. The Franklin County Treasurer says late payments accrue penalty and interest, and for properties that are not occupied, a city like Columbus may request an expedited tax foreclosure through a land bank program.",
  },
  {
    q: "Should I tell my insurance company the house is empty?",
    a: "Yes. Many homeowners policies limit or drop coverage once a home has been unoccupied for a set period, often 30 to 60 days. Call your agent before the house sits empty, ask what your policy says about vacancy and whether you need a vacant home policy or endorsement.",
  },
];

const sources = [
  { label: "City of Columbus: Code Enforcement (Nuisance Abatement Code, vacant structures, penalties)", url: "https://www.columbus.gov/Business-Development/Building-Zoning-Services/Code-Enforcement" },
  { label: "City of Columbus: Building and Zoning Services (Vacant or Foreclosed Property Registry link)", url: "https://www.columbus.gov/Business-Development/Building-Zoning-Services" },
  { label: "City of Columbus: 2026 Combined Development Related Fee Schedule (Vacant Building Registration $500/annually)", url: "https://www.columbus.gov/files/sharedassets/city/v/14/bzs/fee-schedule/2026-combined-development-related-fee-schedule.pdf" },
  { label: "Columbus City Council: 2025 Annual Report (Vacant Building Registry enacted in 2025)", url: "https://www.columbus.gov/files/sharedassets/city/v/1/city-council/documents/annual-report/2025-annual-report-document.pdf" },
  { label: "City of Columbus: Vacant Property (VPR) Redevelopment (registry portal link)", url: "https://www.columbus.gov/Services/Housing-Assistance-Programs/Housing-Programs/Vacant-Property-VPR-Redevelopment" },
  { label: "Franklin County Treasurer: Delinquent taxes (penalty and interest)", url: "https://treasurer.franklincountyohio.gov/Delinquent-Taxes" },
  { label: "Franklin County Treasurer: Delinquent tax foreclosure (expedited land bank foreclosure for unoccupied properties)", url: "https://treasurer.franklincountyohio.gov/Delinquent-Taxes/Foreclosure" },
  { label: "Columbus City Attorney: Property Action Team (police non-emergency line)", url: "https://www.columbus.gov/Government/Columbus-City-Attorney/Programs-Services/Property-Action-Team" },
  { label: "Experian: What is vacant home insurance? (vacancy periods, vacant home policies)", url: "https://www.experian.com/blogs/ask-experian/what-is-vacant-home-insurance/" },
  { label: "Ohio Rev. Code 5301.253, notice of code violations to a buyer (text via FindLaw)", url: "https://codes.findlaw.com/oh/title-liii-real-property/oh-rev-code-sect-5301-253/" },
];

export default function Page() {
  return (
    <GuidePage
      slug="sell-vacant-house-columbus"
      h1="How do you sell a vacant house in Columbus, Ohio?"
      answer="You can sell an empty Columbus house as-is, but every month it sits costs you. Taxes keep coming, many insurance policies limit coverage after 30 to 60 days of vacancy, and Columbus now runs a vacant building registry with a $500 yearly fee. You can fix and list it, rent it, or sell it for cash to Columbus Home Buyers."
      faqs={faqs}
      sources={sources}
    >
      <p>
        Empty houses come from all kinds of situations: a parent moved into assisted living, a tenant left, you relocated
        for work, or you inherited a house you don’t plan to live in. Whatever the reason, a vacant house is harder to
        protect and costs money every month. Here is what Columbus owners should know and how to decide what to do with it.
      </p>

      <h2>Do I have to register a vacant house in Columbus?</h2>
      <p>
        Possibly. Columbus City Council created a Vacant Building Registry in 2025, and the city lists the fee as $500 a year.
      </p>
      <p>
        According to the council’s 2025 annual report, the registry collects information from owners of vacant residential
        buildings that are not subject to an imminent sale, lease or rehabilitation. The same report says council created a
        Foreclosed Property Registry for banks and other mortgagees with an ongoing foreclosure, and a Residential Property
        Wholesaler Registry. The city’s 2026 fee schedule lists Vacant Building Registration at $500 per year. Registration is
        online through the Vacant or Foreclosed Property Registry link on the Building and Zoning Services website.
      </p>
      <p>
        The city’s pages we reviewed don’t spell out every rule, such as how long a house must be empty before it counts. If
        your house is empty and not about to be sold, leased or rehabbed, call Building and Zoning Services at (614) 645-7433
        to confirm whether it has to register.
      </p>

      <h2>What code rules apply to an empty house in Columbus?</h2>
      <p>
        The same housing and property maintenance rules as any house, plus the city’s Nuisance Abatement Code for vacant and
        blighted property.
      </p>
      <p>
        According to the City of Columbus, the owner, or whoever controls the property, is responsible for violations, and
        violations of the Nuisance Abatement Code for vacant structures are first-degree misdemeanors with fines up to $1,000
        and up to 180 days in jail. The city’s Environmental Blight Abatement Team secures open, abandoned structures against
        ground-floor entry, and the city says the costs of cutting weeds and removing trash are assessed against the
        property’s taxes. For continued non-compliance, the city can seek civil fines of up to $250 per day.
      </p>
      <p>
        Under Ohio Revised Code 5301.253, any code violation notice you get must be disclosed in writing to a buyer before
        you sign a contract. Our guide to{" "}
        <Link href="/sell-house-code-violations-columbus">selling a house with code violations</Link> covers the full
        process, appeal deadlines and the Environmental Court.
      </p>

      <h2>Will my homeowners insurance cover an empty house?</h2>
      <p>
        Maybe not for long. Many standard homeowners policies limit or end coverage once a home has been unoccupied for a set
        period.
      </p>
      <p>
        Experian’s guide to vacant home insurance says many insurers can discontinue coverage if a home is unoccupied for more
        than 30 days, and that the window is usually 30 to 60 days or more depending on the policy. A vacant home policy, or an
        endorsement to your current policy, can fill the gap. Experian says these often cover fire, smoke, wind, hail and
        lightning, may cover burst pipes, and let you add theft, vandalism and liability with restrictions. It also says the
        cost can be 50% to 60% more than a standard policy.
      </p>
      <p>
        Every policy is different, so read the vacancy section of yours and call your agent before the house sits empty. A
        claim denied because the house was vacant is one of the most expensive surprises an owner can get.
      </p>

      <h2>What does a vacant house cost me each month?</h2>
      <p>
        Taxes, insurance, utilities, lawn care and any mortgage payment keep coming whether anyone lives there or not.
      </p>
      <div className="table-wrap">
        <table>
          <caption>Ongoing costs and risks of a vacant house in Columbus</caption>
          <thead>
            <tr>
              <th scope="col">Cost or risk</th>
              <th scope="col">Why it matters</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Property taxes</td>
              <td>Still due; the Franklin County Treasurer adds penalty and interest to late payments</td>
            </tr>
            <tr>
              <td>Insurance</td>
              <td>Standard coverage may shrink after 30 to 60 days empty; vacant policies cost more</td>
            </tr>
            <tr>
              <td>Vacant registry</td>
              <td>$500 a year, if the house must register</td>
            </tr>
            <tr>
              <td>Utilities</td>
              <td>Heat to keep pipes from freezing in winter, plus any minimum service charges</td>
            </tr>
            <tr>
              <td>Yard and trash</td>
              <td>City cleanup costs can be added to your tax bill</td>
            </tr>
            <tr>
              <td>Break-ins and squatters</td>
              <td>Theft of copper and appliances, vandalism, and people moving in uninvited</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Unpaid taxes on an empty house are a bigger risk than on an occupied one. The Treasurer says that for properties that
        are not occupied, a city such as Columbus may request an expedited foreclosure through a land bank program. Our guide to{" "}
        <Link href="/sell-house-tax-liens-columbus">selling with back taxes or liens</Link> explains how tax liens and
        foreclosure work in Franklin County.
      </p>

      <h2>How do I protect a vacant house while I decide?</h2>
      <p>
        Lock it up, make it look lived in, keep the utilities and insurance in place, and have someone check it often.
      </p>
      <ul>
        <li>Change or check the locks and secure basement windows and back doors.</li>
        <li>Keep the lawn cut, snow cleared and mail stopped or forwarded so the house doesn’t look abandoned.</li>
        <li>Keep heat on low in winter, or have a plumber winterize the house if you shut the water off.</li>
        <li>Put lights on timers and ask a neighbor to call you if they see anything unusual.</li>
        <li>Visit, or have someone visit, every week or two, and look for leaks, open doors and signs of entry.</li>
        <li>If someone is living there without permission, call the police non-emergency line, (614) 645-4545, rather than confronting them yourself.</li>
      </ul>

      <h2>What are my options for an empty house?</h2>
      <p>
        Fix it and list it, rent it out, or sell it as-is, either on the market or to a cash buyer.
      </p>
      <ul>
        <li>
          <strong>Fix and list.</strong> Usually brings the highest price if the house is in decent shape and you can carry
          the costs for a few months. Compare the likely net in{" "}
          <Link href="/cash-buyer-vs-agent-vs-ibuyer">cash buyer vs. agent vs. iBuyer</Link>.
        </li>
        <li>
          <strong>Rent it.</strong> Turns the cost into income, but you become a landlord, with repairs, tenant screening and
          the city’s rental registration to handle. If you already have tenants and want out, see{" "}
          <Link href="/sell-rental-with-tenants-columbus">selling a rental with tenants</Link>.
        </li>
        <li>
          <strong>Sell as-is for cash.</strong> Fits when the house needs work, you live out of town, it was{" "}
          <Link href="/sell-inherited-house-columbus">inherited</Link>, it was damaged by{" "}
          <Link href="/sell-fire-damaged-house-columbus">fire</Link>, or you just want the monthly bills to stop.
        </li>
      </ul>
      <p>
        A cash sale is not the best choice for every vacant house. If it is move-in ready in a neighborhood where homes sell
        quickly, an agent will probably get you more. If the house needs repairs, has violations or back taxes, or you can’t
        keep an eye on it, the certainty of a fast sale is often worth more than holding out.
      </p>

      <h2>How does selling a vacant house to Columbus Home Buyers work?</h2>
      <p>
        We buy vacant houses in Columbus and nearby cities as-is, in any condition, and you don’t need to clean out what was
        left behind.
      </p>
      <p>
        Tell us about the house and you get a no-obligation cash offer within 24 hours. There are no fees or commissions, we pay
        all normal closing costs, and our Price Lock Guarantee means the offer doesn’t drop after the walkthrough. We can close in
        as little as 7 days, most closings take 7 to 14 days, and you pick the date. See{" "}
        <Link href="/how-we-calculate-cash-offers">how we calculate cash offers</Link>, check any buyer with our{" "}
        <Link href="/cash-home-buyer-scams">scam checklist</Link>, then <a href="/#offer">request your offer</a> or call (614)
        490-1163, 7 days a week from 8am to 8pm.
      </p>
    </GuidePage>
  );
}
