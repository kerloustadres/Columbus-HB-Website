import type { Metadata } from "next";
import Link from "next/link";
import GuidePage from "@/components/GuidePage";

export const metadata: Metadata = {
  title: "Selling a House During a Divorce",
  description:
    "Selling a house during a divorce in Columbus: divorce vs. dissolution, marital property under Ohio law, buyouts, who signs and how the sale proceeds get split.",
  alternates: { canonical: "/sell-house-during-divorce-columbus" },
  openGraph: {
    url: "/sell-house-during-divorce-columbus",
    title: "Selling a House During a Divorce in Columbus, Ohio | Columbus Home Buyers",
  },
};

const faqs = [
  {
    q: "Does it matter whose name is on the deed if we bought the house while married?",
    a: "Less than most people think. Ohio law treats property acquired during the marriage as marital property, and Ohio Legal Help says it doesn’t matter whose name is on the bill. The name on the deed still matters for who has to sign at closing, so the title company will look at it.",
  },
  {
    q: "If my spouse keeps the house, am I off the mortgage?",
    a: "Not automatically. A deed transfer and a divorce decree do not change the loan. The CFPB says the original borrower is generally released only if the spouse keeping the house assumes the loan after meeting the lender’s standards, or the loan is refinanced or paid off.",
  },
  {
    q: "Can we sell the house before we file anything?",
    a: "Yes, if every owner agrees and signs. Many couples sell first and then put the split of the money in their separation agreement. Talk to an attorney before closing so the sale fits the rest of your agreement.",
  },
  {
    q: "Do I have to fill out Ohio’s property disclosure form if I sell to my spouse?",
    a: "Generally no. Ohio Revised Code 5302.30 exempts transfers between spouses or former spouses under a divorce or separation decree or agreement. A sale to an outside buyer is a different matter, so ask your attorney or agent which rules apply.",
  },
];

const sources = [
  { label: "Ohio Rev. Code 3105.171, division of marital property (text via FindLaw)", url: "https://codes.findlaw.com/oh/title-xxxi-domestic-relations-children/oh-rev-code-sect-3105-171/" },
  { label: "Ohio Legal Help: Divorce, dissolution or legal separation", url: "https://www.ohiolegalhelp.org/end_marriage" },
  { label: "Ohio Legal Help: Ohio dissolution timeline", url: "https://www.ohiolegalhelp.org/detail/dissolution-process" },
  { label: "Ohio Legal Help: Divorce, property and debts", url: "https://www.ohiolegalhelp.org/detail/divorce-property-debts" },
  { label: "Franklin County Court of Common Pleas, Domestic Relations and Juvenile Branch", url: "https://drj.fccourts.org/" },
  { label: "CFPB: Homeowners face problems with mortgage companies after divorce or death of a loved one", url: "https://consumerfinance.gov/data-research/research-reports/homeowners-face-problems-with-mortgage-companies-after-divorce-or-death-of-a-loved-one" },
  { label: "Ohio Rev. Code 5302.30, residential property disclosure and its exemptions (text via FindLaw)", url: "https://codes.findlaw.com/oh/title-liii-real-property/oh-rev-code-sect-5302-30/" },
];

export default function Page() {
  return (
    <GuidePage
      slug="sell-house-during-divorce-columbus"
      h1="How do you sell a house during a divorce in Columbus, Ohio?"
      answer="Agree on a plan in writing first. In Ohio a house bought during the marriage is usually marital property, split equally unless that’s unfair. You can have one spouse buy the other out, list it, or sell it for cash to a buyer like Columbus Home Buyers. Every owner signs, and your decree or agreement sets the split."
      faqs={faqs}
      sources={sources}
    >
      <p>
        <em>
          This is general information, not legal advice. Divorce and property questions depend on your facts, so talk to
          an Ohio family law attorney. If you can’t afford one, Ohio Legal Help (ohiolegalhelp.org) has free information
          and can point you to legal aid.
        </em>
      </p>
      <p>
        For most couples the house is the biggest thing they own together, and the hardest to divide. You can’t cut it in
        half. Someone keeps it, or it gets sold and the money gets split. This guide explains how that works in Columbus
        and the rest of Franklin County, in plain terms.
      </p>

      <h2>What is the difference between a divorce and a dissolution in Ohio?</h2>
      <p>
        Both end the marriage. The difference is whether you and your spouse already agree on everything.
      </p>
      <table>
        <thead>
          <tr>
            <th></th>
            <th>Dissolution</th>
            <th>Divorce</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Agreement needed before filing</td>
            <td>Yes, on property, debts, support and children</td>
            <td>No. A judge decides what you can’t agree on</td>
          </tr>
          <tr>
            <td>Typical length (Ohio Legal Help)</td>
            <td>About 1 to 3 months</td>
            <td>About 4 months to a year or longer</td>
          </tr>
          <tr>
            <td>Hearing</td>
            <td>Both spouses attend; the clerk sets it 30 to 90 days after filing</td>
            <td>Depends on the case</td>
          </tr>
          <tr>
            <td>What happens to the house</td>
            <td>Whatever your separation agreement says</td>
            <td>What you agree to, or what the judge orders</td>
          </tr>
        </tbody>
      </table>
      <p>
        Ohio Legal Help says that if you disagree on any issue during a dissolution, you will likely need to file for
        divorce instead. In Columbus, both kinds of cases go to the Franklin County Court of Common Pleas, Domestic
        Relations and Juvenile Branch, at 373 South High Street. The court has a Self Represented Resource Center and
        forms for people without a lawyer. If you live in the Delaware or Fairfield County parts of the area, your case
        goes to that county’s domestic relations court.
      </p>

      <h2>Is our house marital property under Ohio law?</h2>
      <p>
        If you bought it during the marriage, almost certainly yes. Ohio Revised Code 3105.171 governs how property is
        divided.
      </p>
      <ul>
        <li>
          <strong>Marital property</strong> is generally what either spouse acquired during the marriage.
        </li>
        <li>
          <strong>Separate property</strong> includes things owned before the marriage, an inheritance one spouse received,
          and a gift made to only one spouse. Mixing it with marital property does not erase it as long as it can still be
          traced.
        </li>
        <li>
          <strong>Mixed cases are common.</strong> Ohio Legal Help gives the example of a house one spouse owned before the
          marriage that the couple renovated together. Part is separate, part is marital, and the separate part comes off
          before the rest is divided.
        </li>
      </ul>
      <p>
        The statute says the division of marital property shall be equal, unless an equal split would be inequitable. In
        that case the court divides it in the way it finds fair. The factors include the length of the marriage, each
        spouse’s assets and debts, whether to give the family home to the parent with custody, the tax consequences, and
        the costs of a sale. The law also lets the court order real estate sold and decide how the money is used.
      </p>

      <h2>Can we sell the house before the divorce is final?</h2>
      <p>
        Yes, if both of you agree. Many couples sell first so there is cash to divide instead of a house to argue over.
      </p>
      <p>
        If both spouses are on the deed, both have to sign to sell. Even if only one name is on it, expect the title
        company to want the other spouse involved, because the house may still be marital property. If you can’t agree,
        the judge can order the sale as part of the case. While the case is open, temporary orders can set who lives in
        the house and who pays which bills.
      </p>
      <p>
        Before you sign a listing agreement or a purchase contract, tell your attorney. A sale should fit the rest of your
        agreement, not work against it.
      </p>

      <h2>What are our options for the house?</h2>
      <p>There are three main paths. Each one works for some couples and not others.</p>
      <ol>
        <li>
          <strong>One spouse keeps it and buys the other out.</strong> The spouse who stays pays the other their share of
          the equity, often by refinancing. This is the usual choice when one parent wants the kids to stay in the same
          home and can afford the payment alone.
        </li>
        <li>
          <strong>List it with an agent.</strong> This usually brings the highest price for a house in good shape. It also
          means showings, repairs, agreeing on price drops and staying cooperative for a few months.
        </li>
        <li>
          <strong>Sell it for cash as-is.</strong> One offer, no showings, no repairs and a closing date you pick together.
          It trades some price for speed and simplicity.
        </li>
      </ol>
      <p>
        A buyout has a catch people miss. A deed handing the house to one spouse does not take the other spouse off the
        mortgage. The CFPB says that to release the original borrower, the spouse keeping the house generally has to
        assume the loan after meeting the lender’s underwriting standards. The CFPB also says that once a servicer
        confirms the spouse who received the house in the divorce, that spouse must be treated like a borrower for loan
        information and payment help, even before any assumption.
      </p>

      <h2>Who pays the mortgage while the divorce is going on?</h2>
      <p>
        Whoever your agreement or temporary orders say. Until then, the lender expects the payment from the borrowers on
        the loan.
      </p>
      <p>
        Ohio Legal Help warns that being off a bill, or not living in the house, does not necessarily end your
        responsibility for a debt from the marriage. Missed payments hurt both borrowers’ credit and can lead to
        foreclosure. If the payment can’t be kept up, read our guide on{" "}
        <Link href="/stop-foreclosure-columbus">stopping foreclosure in Columbus</Link> early rather than late.
      </p>

      <h2>How do we split the money when the house sells?</h2>
      <p>
        The mortgage and closing costs are paid first at closing. What is left is divided the way your decree or written
        agreement says.
      </p>
      <ul>
        <li>
          <strong>Put the split in writing.</strong> A percentage or a dollar amount, and who pays which costs, should be in
          the separation agreement or the decree.
        </li>
        <li>
          <strong>If the case is not finished yet,</strong> your attorneys can arrange for the net proceeds to be held until
          the court or your agreement says how to divide them.
        </li>
        <li>
          <strong>Credits and adjustments.</strong> If one spouse paid the mortgage alone for months, your agreement may
          adjust for it. That is a question for your lawyer, not the title company.
        </li>
      </ul>

      <h2>When does a cash sale make sense in a divorce, and when doesn’t it?</h2>
      <p>
        It makes sense when you both want the house gone quickly and cleanly. It usually doesn’t when the house is in
        good shape and you can work together through a listing.
      </p>
      <p>A cash sale tends to fit when:</p>
      <ul>
        <li>The house needs repairs neither of you wants to pay for or manage.</li>
        <li>You can agree on one number but not on months of showings and price changes.</li>
        <li>One of you has already moved out and the house is sitting.</li>
        <li>Payments are falling behind and time matters.</li>
      </ul>
      <p>
        If the house is updated and the market for it is strong, listing with an agent will probably net you more. Our{" "}
        <Link href="/cash-buyer-vs-agent-vs-ibuyer">cash buyer vs. agent vs. iBuyer comparison</Link> lays out the
        trade-offs honestly.
      </p>
      <p>
        Here is how we work. We buy houses in Columbus and the surrounding cities as-is, so you don’t have to repair or
        clean anything. You get a written, no-obligation cash offer within 24 hours. We charge no fees or commissions and
        pay all normal closing costs. Our Price Lock Guarantee means the offer doesn’t drop after the walkthrough, which
        matters when two people have to agree on one number. We can close in as little as 7 days, most closings take 7
        to 14, and you choose the date. Both owners sign, and the title company pays out the proceeds as your agreement
        directs.
      </p>
      <p>
        See <Link href="/how-we-calculate-cash-offers">how we calculate cash offers</Link>, and how to check out any buyer
        in <Link href="/cash-home-buyer-scams">how to spot a cash home buyer scam</Link>. When you are both ready,{" "}
        <a href="/#offer">request your cash offer</a> or call (614) 490-1163.
      </p>
    </GuidePage>
  );
}
