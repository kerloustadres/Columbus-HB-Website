import type { Metadata } from "next";
import Link from "next/link";
import GuidePage from "@/components/GuidePage";

export const metadata: Metadata = {
  title: "Facing Foreclosure in Columbus, Ohio",
  description:
    "How Ohio foreclosure works in Franklin County: the court steps, a realistic timeline, your options before the sheriff’s sale, and scams to avoid.",
  alternates: { canonical: "/stop-foreclosure-columbus" },
  openGraph: { url: "/stop-foreclosure-columbus", title: "Facing Foreclosure in Columbus, Ohio | Columbus Home Buyers" },
};

const faqs = [
  {
    q: "How long does foreclosure take in Ohio?",
    a: "It varies. Ohio Legal Help says the process can take anywhere from six months to two years. The Franklin County Treasurer warns that the court stage can play out in less than 180 days, so do not wait to get help.",
  },
  {
    q: "How long do I have to respond to a foreclosure lawsuit in Ohio?",
    a: "You have 28 days after you receive the complaint to file an answer with the court. If you do not, the lender can ask for a default judgment. Ohio Legal Help has a free form to help you write an answer.",
  },
  {
    q: "Can I still keep my house after the sheriff’s sale?",
    a: "Under Ohio Revised Code 2329.33, you can redeem the property at any time before the court confirms the sale by depositing the judgment amount, costs and interest with the clerk. After confirmation, that right ends.",
  },
  {
    q: "Can I sell my house if it is in foreclosure?",
    a: "Yes, usually until the sheriff’s sale. The CFPB says that if your home is worth more than you owe, selling is generally better for your finances and credit than a foreclosure, short sale or deed-in-lieu. If you owe more than it is worth, the lender must approve a short sale.",
  },
  {
    q: "Should I pay a company to stop my foreclosure?",
    a: "No. The CFPB warns against anyone who charges upfront fees, tells you to stop paying your mortgage or asks you to sign over your title. HUD-approved housing counselors help for free or at low cost.",
  },
];

const sources = [
  { label: "CFPB: Regulation X, 12 CFR 1024.41 (loss mitigation procedures)", url: "https://www.consumerfinance.gov/rules-policy/regulations/1024/41/" },
  { label: "CFPB: Avoid foreclosure", url: "https://www.consumerfinance.gov/housing/housing-insecurity/help-for-homeowners/avoid-foreclosure/" },
  { label: "CFPB: How to spot and avoid foreclosure relief scams", url: "https://www.consumerfinance.gov/consumer-tools/mortgages/how-to-spot-and-avoid-foreclosure-relief-scams/" },
  { label: "Ohio Legal Help: Foreclosure", url: "https://www.ohiolegalhelp.org/topic/foreclosure" },
  { label: "Ohio Legal Help: Foreclosure timeline in Ohio", url: "https://www.ohiolegalhelp.org/foreclosure_timeline" },
  { label: "Franklin County Treasurer: Foreclosure timeline", url: "https://treasurer.franklincountyohio.gov/Foreclosures-Land-Bank/Foreclosure-Timeline" },
  { label: "Franklin County Treasurer: Foreclosure resources", url: "https://treasurer.franklincountyohio.gov/Foreclosures-Land-Bank/Foreclosure-Resources" },
  { label: "Franklin County Treasurer: Delinquent tax foreclosure", url: "https://treasurer.franklincountyohio.gov/Delinquent-Taxes/Foreclosure" },
  { label: "Franklin County Law Library: Foreclosure research guide", url: "https://fclawlib.libguides.com/Courtprocesses/foreclosure" },
  { label: "Ohio Rev. Code 2329.33, redemption before confirmation (text via FindLaw)", url: "https://codes.findlaw.com/oh/title-xxiii-courts-common-pleas/oh-rev-code-sect-2329-33/" },
];

export default function Page() {
  return (
    <GuidePage
      slug="stop-foreclosure-columbus"
      h1="Facing foreclosure in Columbus? Your options and Ohio’s timeline"
      answer="Ohio foreclosures go through the court. Your servicer generally cannot file until you are more than 120 days behind. Once you are served, you have 28 days to answer. It can take six months to two years. Before the sheriff’s sale you may be able to catch up, get a modification, sell or arrange a short sale. Get help early."
      faqs={faqs}
      sources={sources}
    >
      <p>
        <em>
          This is general information, not legal advice. Foreclosure deadlines are strict, so talk to an Ohio attorney or
          legal aid about your situation.
        </em>
      </p>
      <p>
        If you have fallen behind on your mortgage, you are not alone, and you likely have more time and more choices than
        it feels like right now. This guide explains how foreclosure works in Columbus and Franklin County, what happens at
        each step, and the options that are open to you along the way.
      </p>

      <h2>How does foreclosure work in Ohio?</h2>
      <p>
        Ohio is a judicial foreclosure state. The lender has to file a lawsuit and win in court before your home can be
        sold.
      </p>
      <p>
        In Columbus, that case is filed in the Franklin County Court of Common Pleas. A judge decides the case, the sheriff
        sells the house at auction, and the judge then confirms the sale. You have the right to respond in court, and
        you should.
      </p>

      <h2>What happens before the lender files?</h2>
      <p>
        Under federal rules, your servicer generally cannot make the first foreclosure filing until you are more than 120
        days behind.
      </p>
      <p>
        This comes from the CFPB’s Regulation X. During this time your servicer will try to reach you about options. If you
        send a complete application for help (called loss mitigation) before the first filing, the servicer generally
        cannot file until it has decided the application and any appeal, or you turn down the options offered. If you apply
        after the case is filed but more than 37 days before a sale, the servicer generally cannot move for judgment or hold
        the sale while the application is pending. Applying early protects you the most.
      </p>

      <h2>What are the steps once the case is filed?</h2>
      <p>
        Complaint, answer, judgment, sheriff’s sale, confirmation and then move-out. Here is how each step works.
      </p>
      <ol>
        <li>
          <strong>Complaint.</strong> The lender files in the Common Pleas court where the property is located. You receive
          it by mail or in person.
        </li>
        <li>
          <strong>Answer.</strong> You have 28 days to file a written answer. Ohio Legal Help says you must answer even if
          you are talking with your servicer. If you do not, the lender can ask for a default judgment.
        </li>
        <li>
          <strong>Mediation.</strong> The Franklin County Law Library notes that a homeowner may file a motion for mediation
          with the court at any time during the case. Ask the court, legal aid or a housing counselor how it works in your
          case.
        </li>
        <li>
          <strong>Judgment.</strong> Most foreclosures do not go to trial. The lender usually asks for summary judgment, or
          default judgment if no answer was filed.
        </li>
        <li>
          <strong>Sheriff’s sale.</strong> The sheriff orders an appraisal, sets a date and advertises the sale for three
          weeks. Ohio Legal Help says the home cannot be sold for less than two-thirds of the appraised value.
        </li>
        <li>
          <strong>Confirmation.</strong> The court confirms the sale and the buyer becomes the owner.
        </li>
        <li>
          <strong>Move-out.</strong> In Franklin County, the Treasurer says the former owner is given 10 to 14 days to move
          out, which can be extended up to 30 days for hardship.
        </li>
      </ol>
      <p>
        If the house sells for more than what is owed, there may be leftover money called excess funds. Ohio Legal Help says
        the clerk should send notice within 90 days after the sale, and you generally must file a motion within 90 days of
        that notice to claim it.
      </p>

      <h2>How long does foreclosure take in Franklin County?</h2>
      <p>
        Often several months to a year or more, but it can move faster than people expect.
      </p>
      <p>
        Ohio Legal Help says the whole process can take six months to two years. The Franklin County Treasurer warns that
        the court stage can play out in less than 180 days. The table below combines the ranges those two sources give.
        Your case may move faster or slower.
      </p>
      <div className="table-wrap">
        <table>
          <caption>Typical Ohio foreclosure timeline (Franklin County)</caption>
          <thead>
            <tr>
              <th scope="col">Stage</th>
              <th scope="col">Typical timing</th>
              <th scope="col">What you can do</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Missed payments</td>
              <td>Day 1 to about day 120</td>
              <td>Call your servicer, apply for loss mitigation, see a housing counselor</td>
            </tr>
            <tr>
              <td>Complaint filed</td>
              <td>Generally after day 120 (Ohio Legal Help: about days 120 to 180)</td>
              <td>Read it carefully and mark your answer deadline</td>
            </tr>
            <tr>
              <td>Answer deadline</td>
              <td>28 days after you receive the complaint</td>
              <td>File an answer; ask about mediation</td>
            </tr>
            <tr>
              <td>Judgment</td>
              <td>Varies; default can come within about 5 to 30 days after a missed answer</td>
              <td>Keep working on a modification, sale or short sale</td>
            </tr>
            <tr>
              <td>Appraisal, ad and sheriff’s sale</td>
              <td>Roughly the next 3 months</td>
              <td>Selling or redeeming is still possible</td>
            </tr>
            <tr>
              <td>Confirmation of sale</td>
              <td>About 30 to 60 days after the sale</td>
              <td>Right to redeem ends at confirmation</td>
            </tr>
            <tr>
              <td>Move-out</td>
              <td>10 to 14 days once the new owner files for a writ of possession, up to 30 for hardship</td>
              <td>Claim any excess funds</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>Can I get my house back after the sheriff’s sale?</h2>
      <p>
        Possibly, but only until the judge confirms the sale.
      </p>
      <p>
        Ohio Revised Code 2329.33 lets the debtor redeem the property at any time before confirmation by depositing with the
        clerk the amount of the judgment, the costs, and 8% yearly interest on the purchase money from the sale date. In
        practice that means paying off what the court says you owe, fast. Once the sale is confirmed, that right is gone.
      </p>

      <h2>What are my options to keep the house?</h2>
      <p>
        Catching up, a modification or a temporary pause are the main ways to stay. Ask your servicer about all of them.
      </p>
      <ul>
        <li>
          <strong>Reinstatement.</strong> Paying the past-due amount to bring the loan current. The Franklin County Law
          Library notes Ohio law has no general right to reinstate, but your loan documents may give you one. Check them
          for what must be paid, such as late fees and attorney fees.
        </li>
        <li>
          <strong>Loan modification.</strong> The loan terms change, and missed payments may be added to what you owe.
        </li>
        <li>
          <strong>Forbearance.</strong> Payments are paused or reduced for a time. The CFPB points out that the missed
          payments are not forgiven.
        </li>
        <li>
          <strong>Free counseling.</strong> HUD-approved housing counselors can help you build a plan and deal with your
          servicer. The Franklin County Treasurer lists local help, including Save the Dream Ohio assistance through the
          Columbus Urban League, Legal Aid of Southeast and Central Ohio, and 211. Programs and funding change, so call to
          confirm what is available.
        </li>
        <li>
          <strong>Bankruptcy.</strong> The Franklin County Law Library notes bankruptcy can pause the case but does not
          erase the mortgage. Talk to a bankruptcy attorney before deciding.
        </li>
      </ul>

      <h2>What if I can’t keep the house?</h2>
      <p>
        Then the goal becomes leaving on the best terms you can, ideally before the sheriff’s sale.
      </p>
      <ul>
        <li>
          <strong>Sell with equity.</strong> The CFPB says to consider selling if the home is worth more than you owe, and
          that selling is generally better for your money and credit than foreclosure, a short sale or a deed-in-lieu. You
          do not need the servicer’s approval to sell, but telling them can help.
        </li>
        <li>
          <strong>Short sale.</strong> A sale for less than you owe. The servicer must approve it, and the shortfall may be
          forgiven. Ask about tax consequences.
        </li>
        <li>
          <strong>Deed-in-lieu of foreclosure.</strong> You transfer the home to your servicer and move out. This may wipe
          out the remaining balance.
        </li>
      </ul>

      <h2>How do I avoid foreclosure rescue scams?</h2>
      <p>
        Be wary of anyone who wants money up front, tells you to stop paying your mortgage or asks you to sign over your
        title.
      </p>
      <p>The CFPB lists these warning signs:</p>
      <ul>
        <li>Charging upfront fees</li>
        <li>Telling you to stop making mortgage payments, or to pay someone other than your servicer</li>
        <li>Trying to get you to sign over the title to your home, sometimes as a “rent to buy” deal</li>
        <li>Pushing you to sign papers you do not understand, or to act immediately</li>
        <li>Offering a “forensic audit” of your loan</li>
      </ul>
      <p>
        Our guide on <Link href="/cash-home-buyer-scams">how to spot a cash home buyer scam</Link> has a checklist you can
        use on any buyer, including us.
      </p>

      <h2>What about foreclosure for unpaid property taxes?</h2>
      <p>
        Unpaid property taxes can lead to a separate foreclosure, brought for the county or a tax lien holder rather
        than your mortgage lender.
      </p>
      <p>
        The Franklin County Treasurer says delinquent taxes can lead to a foreclosure action, a tax lien sale or other legal
        action. If a tax lien sold at the annual sale is not paid off within a year, the lien holder can foreclose. The
        Treasurer offers payment plans of up to 60 monthly installments that stop penalties and interest from growing. Call
        the Treasurer’s Delinquent Tax Division early.
      </p>

      <h2>When does selling for cash make sense?</h2>
      <p>
        When you can’t or don’t want to keep the home, and either you have equity or your lender approves a short sale.
      </p>
      <p>
        If keeping the house is realistic, work with your servicer and a housing counselor first. If it is not, a quick
        sale before the sheriff’s sale may let you keep your equity and move on your own terms. Because we pay cash and close
        quickly, we can often move before deadlines hit. Call us as early as you can.
      </p>
      <p>
        We buy houses as-is, charge no fees or commissions and pay all normal closing costs. You get a written,
        no-obligation cash offer within 24 hours, and you pick the closing date. We can close in as little as 7 days, and
        most of our sales close in 7 to 14 days. We can’t promise to stop a foreclosure, and a sale only works if it pays
        off the loan or the lender agrees to a short sale. See{" "}
        <Link href="/how-we-calculate-cash-offers">how we calculate cash offers</Link>, then{" "}
        <a href="/#offer">request your offer</a> or call (614) 490-1163.
      </p>
    </GuidePage>
  );
}
