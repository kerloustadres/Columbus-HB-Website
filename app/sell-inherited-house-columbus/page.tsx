import type { Metadata } from "next";
import Link from "next/link";
import GuidePage from "@/components/GuidePage";

export const metadata: Metadata = {
  title: "Sell an Inherited House in Columbus",
  description:
    "How to sell an inherited house in Columbus: when Ohio probate is needed, who can sign, selling during probate, heirs who disagree, mortgages and taxes.",
  alternates: { canonical: "/sell-inherited-house-columbus" },
  openGraph: { url: "/sell-inherited-house-columbus", title: "Selling an Inherited House in Columbus, Ohio | Columbus Home Buyers" },
};

const faqs = [
  {
    q: "Do I have to go through probate to sell my parent’s house in Ohio?",
    a: "Not always. If the house had a recorded transfer on death designation affidavit, or a survivorship deed, it usually passes outside probate. The new owner files an affidavit and a certified death certificate with the county auditor and recorder, then can sell. Otherwise the house usually goes through the probate court.",
  },
  {
    q: "Can an executor sell a house without every heir agreeing?",
    a: "Sometimes. If the will gives the executor a power to sell real estate, Ohio law says no probate court order is needed for the sale. Without that power, the executor needs either written consent from the surviving spouse and every heir or beneficiary filed with the court, or a court-ordered sale.",
  },
  {
    q: "What are the small estate limits in Ohio?",
    a: "Release from administration is available when probate assets are worth $35,000 or less, or $100,000 or less when a surviving spouse inherits everything. Smaller summary releases exist for some estates where someone paid the funeral costs. Only assets that go through probate count.",
  },
  {
    q: "Do I pay capital gains tax when I sell an inherited house?",
    a: "Your tax basis is generally the home’s fair market value on the date of death, per the IRS. You only have a taxable gain if you sell for more than that basis. Ask a tax professional about your situation.",
  },
  {
    q: "What if the inherited house still has a mortgage?",
    a: "The mortgage stays attached to the house. Federal rules let a confirmed heir keep making payments, get loan information and be considered for help without taking over the loan. When the house sells, the mortgage is paid off from the sale proceeds at closing.",
  },
];

const sources = [
  { label: "Ohio Legal Help: Overview of probate administration in Ohio", url: "https://www.ohiolegalhelp.org/topic/overview-probate-administration-ohio" },
  { label: "Ohio Legal Help: Inheriting a home through transfer on death", url: "https://www.ohiolegalhelp.org/topic/inheriting-home-through-transfer-death" },
  { label: "Ohio Legal Help: Release from administration", url: "https://www.ohiolegalhelp.org/topic/release-administration" },
  { label: "Ohio Legal Help: Certificate of transfer for real estate", url: "https://www.ohiolegalhelp.org/topic/certificate-transfer-real-estate" },
  { label: "Franklin County Probate Court: Estates (small)", url: "https://probate.franklincountyohio.gov/Departments/Estates-Small" },
  { label: "Franklin County Probate Court: Estates (large)", url: "https://probate.franklincountyohio.gov/Departments/Estates-Large" },
  { label: "Franklin County Probate Court: Consent to Power to Sell Real Estate, form PC-11.0", url: "https://probate.franklincountyohio.gov/files/assets/probatecourt/v/4/documents/forms/large-estate/consent-to-power-to-sell-real-estate-decedents-estate.pdf" },
  { label: "Franklin County Probate Court: Ohio probate courts directory", url: "https://probate.franklincountyohio.gov/about/ohio-probate-courts" },
  { label: "Ohio Rev. Code 2113.03, release from administration (text via FindLaw)", url: "https://codes.findlaw.com/oh/title-xxi-courts-probate-juvenile/oh-rev-code-sect-2113-03/" },
  { label: "Ohio Rev. Code 2113.39, power of sale in a will (text via FindLaw)", url: "https://codes.findlaw.com/oh/title-xxi-courts-probate-juvenile/oh-rev-code-sect-2113-39/" },
  { label: "Ohio Rev. Code 2127.011, power of sale by consent (text via FindLaw)", url: "https://codes.findlaw.com/oh/title-xxi-courts-probate-juvenile/oh-rev-code-sect-2127-011/" },
  { label: "CFPB: Homeowners face problems with mortgage companies after divorce or death of a loved one", url: "https://consumerfinance.gov/data-research/research-reports/homeowners-face-problems-with-mortgage-companies-after-divorce-or-death-of-a-loved-one" },
  { label: "IRS: Gifts and inheritances FAQ", url: "https://www.irs.gov/faqs/interest-dividends-other-types-of-income/gifts-inheritances/gifts-inheritances" },
  { label: "Franklin County Treasurer: Foreclosure resources and tax payment plans", url: "https://treasurer.franklincountyohio.gov/Foreclosures-Land-Bank/Foreclosure-Resources" },
];

export default function Page() {
  return (
    <GuidePage
      slug="sell-inherited-house-columbus"
      h1="How do you sell an inherited house in Columbus, Ohio?"
      answer="First find out how the house passes. If it had a transfer on death affidavit or survivorship deed, the new owner records an affidavit and can then sell. Otherwise it usually goes through the Franklin County Probate Court, and the executor or administrator sells once they have authority under the will, the heirs’ consent or a court order."
      faqs={faqs}
      sources={sources}
    >
      <p>
        <em>
          This is general information, not legal advice. Probate rules turn on the details of each estate, so talk to an
          Ohio attorney about your situation.
        </em>
      </p>
      <p>
        Losing someone is hard enough. Then there is a house to deal with, often full of belongings, sometimes with a
        mortgage, and usually with relatives who each have an opinion. This guide walks through how selling an inherited
        house works in Columbus and Franklin County, step by step, in plain language.
      </p>

      <h2>Does the house have to go through probate?</h2>
      <p>
        It depends on how the house was titled. Some homes pass to the new owner without probate. Many still go through
        the probate court.
      </p>
      <p>A house usually skips probate when one of these was in place before the owner died:</p>
      <ul>
        <li>
          <strong>Transfer on death designation affidavit.</strong> The owner recorded an affidavit naming who gets the house.
          After the death, the beneficiary signs an affidavit of confirmation in front of a notary and files it with a
          certified death certificate (not a photocopy), usually at the county auditor and then the county recorder. If
          there are several beneficiaries, each must sign.
        </li>
        <li>
          <strong>Survivorship deed.</strong> When co-owners hold the house with right of survivorship, the share of the
          owner who died passes to the survivor. The survivor still files an affidavit and a death certificate with the
          county auditor and recorder.
        </li>
      </ul>
      <p>
        If the house was in the person’s name alone with no transfer on death designation, or co-owned without survivorship
        language, it is a probate asset. Ohio Legal Help notes that it is common to have at least some assets that must go
        through probate.
      </p>
      <p>
        One more check before you sell: if the owner was over 55 and on Medicaid, Ohio Legal Help says to notify the
        Medicaid Estate Recovery Program before you complete a transfer on death transfer. Ask a lawyer if you are unsure.
      </p>

      <h2>Is there a shortcut for small estates?</h2>
      <p>
        Yes. Ohio’s release from administration is simpler and faster than full probate for smaller estates.
      </p>
      <ul>
        <li>Probate assets worth <strong>$35,000 or less</strong> can qualify.</li>
        <li>
          Probate assets worth <strong>$100,000 or less</strong> can qualify when a surviving spouse is entitled to
          everything.
        </li>
        <li>
          Summary releases exist for some very small estates where a spouse or other person paid the funeral and burial
          costs.
        </li>
      </ul>
      <p>
        Only probate assets count, so a house that passes by transfer on death or survivorship is left out. Ohio Legal Help
        says real estate is usually valued at its full tax value from the county auditor. The Franklin County Probate Court
        will not approve a release of only some assets, so everything must be listed on the first application. After
        approval, the court issues a certificate of transfer, which you take to the county auditor and then the recorder.
      </p>

      <h2>How does probate work in Franklin County?</h2>
      <p>
        For larger estates, the court appoints a representative who gathers the assets, pays the debts and then
        distributes what is left. If the person lived in Franklin County, which covers most of Columbus, the estate is handled by the Franklin County Probate Court.
      </p>
      <ol>
        <li>Someone files to open the estate in the probate court of the county where the person lived.</li>
        <li>
          The court appoints a fiduciary. An <strong>executor</strong> is usually named in the will. An
          <strong> administrator</strong> is appointed when there is no will or the named person cannot serve.
        </li>
        <li>The court may require a bond to protect the beneficiaries and creditors.</li>
        <li>The fiduciary notifies heirs and beneficiaries and files an inventory of the assets.</li>
        <li>Debts are paid, including funeral costs, taxes and creditors, before heirs receive anything.</li>
        <li>The fiduciary files an accounting, distributes the assets and closes the estate.</li>
      </ol>
      <p>
        Timelines vary. The Franklin County Probate Court says some estates are administered in six to nine months, and
        that it can take a year or longer if an estate tax return is required. Ohio Legal Help says full administration can
        take six months to a year, and sometimes years.
      </p>
      <p>
        If the person lived in <strong>Delaware County</strong> or <strong>Fairfield County</strong>, those counties have
        their own probate courts, in Delaware and Lancaster, with their own forms and procedures.
      </p>

      <h2>Who can sign to sell the house during probate?</h2>
      <p>
        The executor or administrator signs, but only once they have authority to sell real estate. In Ohio there are three
        main ways to get it.
      </p>
      <ul>
        <li>
          <strong>A power of sale in the will.</strong> Under Ohio Revised Code 2113.39, when a will authorizes the executor
          to sell real property, no order from the probate court is required.
        </li>
        <li>
          <strong>Consent of the family.</strong> Under Ohio Revised Code 2127.011, the surviving spouse and all the
          beneficiaries (or all the heirs, if there is no will) can sign a written consent, filed with the court, giving the
          fiduciary power to sell. Franklin County’s form says the power is not effective until the court orders it, no
          adult can sign for a minor, and the sale price must be at least 80% of the appraised value on the inventory.
        </li>
        <li>
          <strong>A court-ordered land sale.</strong> If neither of those works, the executor or administrator can ask the
          probate court for permission to sell.
        </li>
      </ul>
      <p>
        If you are not sure who has authority to sign, ask the estate’s attorney or the probate court before you agree to
        anything.
      </p>

      <h2>What if the heirs disagree about selling?</h2>
      <p>
        Disagreement does not stop the estate, but it can slow it down and close off the simpler options.
      </p>
      <p>
        The consent route above needs every heir or beneficiary to sign, so one holdout means the executor needs a power of
        sale in the will or a court-ordered sale. Ohio Legal Help warns that family disagreements and title problems can
        call for full probate and a lawyer. It also helps to know that, under Franklin County’s guidance, a will contest
        must be filed within three months after the required notice is filed. A neutral written offer can help, because it
        gives everyone the same number to look at.
      </p>

      <h2>What happens to a mortgage on an inherited house?</h2>
      <p>
        The loan does not disappear. It stays attached to the house until it is paid off, usually from the sale proceeds at
        closing.
      </p>
      <p>
        The CFPB says that once a servicer confirms an heir’s ownership, it must treat them like an original borrower. Heirs
        can keep making payments, get loan information and be evaluated for help without taking on the loan or
        refinancing. Federal law also generally keeps lenders from calling the loan due just because the house passed to a
        relative after a death. Tell the servicer about the death early, and keep payments current if you can while you
        decide.
      </p>

      <h2>Who pays the property taxes and insurance while the house sits empty?</h2>
      <p>
        The estate or the new owner does, and those bills keep coming whether anyone lives there or not.
      </p>
      <ul>
        <li>
          <strong>Property taxes.</strong> The Franklin County Treasurer charges penalty and interest on late taxes, and not
          receiving a bill does not avoid them. The Treasurer offers payment plans for past-due taxes. Ohio Legal Help also
          notes the homestead exemption does not transfer automatically, so check with the county auditor.
        </li>
        <li>
          <strong>Insurance.</strong> Call the homeowner’s insurance company soon. Ask whether the policy still covers the
          house, and what it requires now that it is vacant.
        </li>
        <li>
          <strong>Utilities and upkeep.</strong> Keep the heat on in winter, lock up and check on the house regularly.
        </li>
      </ul>

      <h2>Will I owe capital gains tax when I sell?</h2>
      <p>
        Often little or none, because your starting basis is generally the home’s value on the date of death.
      </p>
      <p>
        The IRS says the basis of inherited property is generally its fair market value on the date of death (or an
        alternate valuation date if the estate elects it on an estate tax return). You have a taxable gain only if you sell
        for more than that basis. A written appraisal or market analysis from around the date of death helps document it.
        Talk to a tax professional before you file.
      </p>

      <h2>What do we do with everything inside?</h2>
      <p>
        Take what matters to the family first. Then decide whether to clear the rest yourselves or sell with it in place.
      </p>
      <p>
        Before anything leaves the house, make sure the person in charge of the estate agrees, since belongings can be
        estate assets too. Photograph the rooms, pull out papers like deeds, wills, bank statements and insurance policies,
        and let each heir choose keepsakes. Many families find this is the slowest and most emotional part of the process,
        so give it time.
      </p>

      <h2>Where does a cash sale fit?</h2>
      <p>
        A cash sale suits heirs who want a simple, predictable sale of a house that needs work, is full of belongings or is
        far from where they live.
      </p>
      <p>
        We buy inherited houses in Columbus and the surrounding area as-is. You do not need to make repairs or clean out
        the house. We charge no fees or commissions and pay all normal closing costs. You get a written, no-obligation cash
        offer within 24 hours, and you choose the closing date. We can close in as little as 7 days, and most of our sales
        close in 7 to 14 days. That timing can be useful when an estate needs to settle, but the sale still happens on the
        estate’s schedule, once the right person has authority to sign.
      </p>
      <p>
        A cash offer is usually less than a full retail sale after repairs. You can see how we work out our number in{" "}
        <Link href="/how-we-calculate-cash-offers">how we calculate cash offers</Link>, and how to vet any buyer in{" "}
        <Link href="/cash-home-buyer-scams">how to spot a cash home buyer scam</Link>. When you are ready,{" "}
        <a href="/#offer">request your cash offer</a> or call (614) 490-1163.
      </p>
    </GuidePage>
  );
}
