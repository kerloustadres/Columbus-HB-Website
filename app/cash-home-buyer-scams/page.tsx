import type { Metadata } from "next";
import Link from "next/link";
import GuidePage from "@/components/GuidePage";

export const metadata: Metadata = {
  title: "How to Spot a Cash Home Buyer Scam",
  description:
    "Red flags to watch for with \"we buy houses\" companies in Columbus and Ohio, plus a checklist for vetting any cash home buyer before you sign anything.",
  alternates: { canonical: "/cash-home-buyer-scams" },
  openGraph: { url: "/cash-home-buyer-scams", title: "How to Spot a Cash Home Buyer Scam | Columbus Home Buyers" },
};

const faqs = [
  {
    q: "Is it legal for a cash buyer to assign my contract to someone else?",
    a: "Wholesaling is legal in Ohio, but since March 2, 2026 a wholesaler must give you a written disclosure before you sign. It says they may assign the contract for a profit and that you may be getting below-market value. If you did not receive and sign it, Ohio REALTORS says you can cancel before closing.",
  },
  {
    q: "Should a cash home buyer ever charge me a fee?",
    a: "Be very careful. The FTC and CFPB warn against paying anyone upfront to stop a foreclosure. When you sell a house, fees should be listed in the written purchase agreement and settled at closing, not paid in advance.",
  },
  {
    q: "Is signing my deed over to someone who promises to save my home a scam?",
    a: "It is one of the most common foreclosure rescue scams. The FTC says that once you transfer the deed you are unlikely to get it back. Talk to your lender or a HUD-approved housing counselor first.",
  },
  {
    q: "How do I check out a cash buyer in Columbus?",
    a: "Get the offer and purchase agreement in writing, ask who the end buyer is and for proof of funds, confirm a licensed title company will handle closing, and read reviews and complaint records before you sign.",
  },
];

const sources = [
  { label: "FTC: Mortgage relief scams", url: "https://consumer.ftc.gov/articles/mortgage-relief-scams" },
  { label: "CFPB: How to spot and avoid foreclosure relief scams", url: "https://www.consumerfinance.gov/consumer-tools/mortgages/how-to-spot-and-avoid-foreclosure-relief-scams/" },
  { label: "Ohio REALTORS: Real estate wholesaling legislation takes effect", url: "https://www.ohiorealtors.org/blog/2306/real-estate-wholesaling-legislation-takes-effect/" },
  { label: "Spectrum News 1 (Columbus): New law aims to protect Ohio homeowners from predatory real estate offers (March 4, 2026)", url: "https://spectrumnews1.com/oh/columbus/news/2026/03/04/predatory-real-estate-offers-law" },
];

export default function Page() {
  return (
    <GuidePage
      slug="cash-home-buyer-scams"
      h1="How do you spot a cash home buyer scam?"
      answer="Watch for pressure to sign fast, requests for upfront fees, offers that drop after an inspection, contracts that let the buyer assign your house to someone else without telling you, and any push to sign over your deed. A real buyer puts the offer in writing, closes through a title company and lets you take your time."
      faqs={faqs}
      sources={sources}
    >
      <p>
        Most companies that buy houses for cash are legitimate. But a quick sale for cash also attracts people who take
        advantage of homeowners under stress, especially those facing foreclosure, an inherited house or a tight deadline.
        This guide covers the red flags to watch for in Columbus and across Ohio, and a checklist you can use on any buyer,
        including us.
      </p>

      <h2>What are the biggest red flags with a cash home buyer?</h2>
      <p>
        Pressure, upfront fees, a price that drops late in the deal, and anything involving your deed before a real sale.
        Any one of these is a reason to slow down.
      </p>
      <ul>
        <li>
          <strong>Pressure to sign today.</strong> &ldquo;This offer expires tonight&rdquo; or a buyer who sits in your
          kitchen until you sign. The CFPB lists pressure to act immediately and pushing you to sign papers you do not
          understand as warning signs.
        </li>
        <li>
          <strong>Asking you for money.</strong> A buyer should not charge you an application fee, an inspection fee or a
          &ldquo;processing&rdquo; fee to make an offer. The FTC warns never to pay a company upfront for promises to help
          with your mortgage.
        </li>
        <li>
          <strong>Little or no earnest money.</strong> A buyer who puts almost nothing down can walk away, or use the
          contract to tie up your house while they shop it around.
        </li>
        <li>
          <strong>Price drops after inspection.</strong> Some buyers quote high to get you under contract, then cut the price
          after a walkthrough, often close to the closing date when you have fewer options.
        </li>
        <li>
          <strong>Vague or blank paperwork.</strong> If the price, closing date or who pays what is missing from the
          contract, it is not really agreed.
        </li>
        <li>
          <strong>Telling you not to talk to anyone.</strong> The FTC says scammers often tell you not to contact your
          lender, lawyer or housing counselor.
        </li>
      </ul>

      <h2>What is wholesaling, and what does Ohio law now require?</h2>
      <p>
        A wholesaler signs a contract to buy your house, then sells that contract to another investor for a fee. Since
        March 2, 2026, Ohio requires wholesalers to give you a written disclosure before you sign.
      </p>
      <p>
        Wholesaling is legal, but it can confuse homeowners who think they are selling to the company in front of them. The
        new law, Senate Bill 155, was signed in December 2025. According to Ohio REALTORS, the disclosure must say the person
        is a wholesaler who does not represent you, that you can get advice from an attorney or real estate professional,
        that they may assign the contract to a third party for a profit, and that you may be receiving below-market value.
      </p>
      <p>
        Ohio REALTORS also reports that owners who do not receive and sign the disclosure can cancel the contract at any
        point before closing. Spectrum News in Columbus reported the same cancellation right when the law took effect. If you
        are not sure whether you signed with a wholesaler, ask the buyer directly and talk to an Ohio real estate attorney.
      </p>

      <h2>How do foreclosure rescue and deed scams work?</h2>
      <p>
        Someone promises to save your home, then gets you to sign over your deed or pay fees upfront. You can lose the house
        and still owe the mortgage.
      </p>
      <p>
        The FTC warns that scammers may try to convince you to transfer the deed to them, and that once it is transferred
        you are unlikely to get it back. The CFPB describes a version called &ldquo;rent to buy,&rdquo; where you sign over
        title and rent the home with a promise you can buy it back later. Both agencies flag other signs too: telling you to
        stop paying your mortgage, asking you to pay someone other than your lender, or charging fees before doing any work.
      </p>
      <p>
        A real sale is different. You sign a purchase agreement, the buyer pays a price, a title company handles the money,
        and you know when you move out. If you are behind on payments, the CFPB says HUD-approved housing counselors offer
        free help. Our guide to <Link href="/stop-foreclosure-columbus">facing foreclosure in Columbus</Link> explains your
        options before a sheriff&rsquo;s sale.
      </p>

      <h2>How do you vet a cash home buyer before you sign?</h2>
      <p>
        Get everything in writing, confirm who is actually buying and with what money, and check their track record. A
        legitimate buyer will answer these questions without getting defensive.
      </p>
      <ol>
        <li><strong>Written offer and purchase agreement.</strong> Price, closing date, earnest money, who pays closing costs, and any conditions should all be on paper.</li>
        <li><strong>Ask if they are the end buyer.</strong> Ask plainly: &ldquo;Will you be the one buying my house, or could you assign this contract?&rdquo; If they are wholesaling, Ohio law requires the disclosure above.</li>
        <li><strong>Ask for proof of funds.</strong> A bank statement or letter showing they can pay cash for your house.</li>
        <li><strong>Closing through a licensed title company.</strong> The money should move through a title company or closing attorney, not through the buyer directly.</li>
        <li><strong>Ask whether the price can change.</strong> Get their answer in writing, especially about changes after an inspection.</li>
        <li><strong>Check complaints.</strong> Search the company&rsquo;s name with the Better Business Bureau and the Ohio Attorney General&rsquo;s office, and look for lawsuits or news coverage.</li>
        <li><strong>Read reviews from real sellers.</strong> Look on independent sites, not just the testimonials on the company&rsquo;s own website.</li>
        <li><strong>Take your time.</strong> Have a family member, attorney or agent read the contract before you sign.</li>
      </ol>

      <h2>How does Columbus Home Buyers handle these questions?</h2>
      <p>
        We charge no fees or commissions, we pay all normal closing costs, and our offer comes in writing within 24 hours
        with no obligation. You choose the closing date.
      </p>
      <p>
        Our Price Lock Guarantee means our offer does not drop after we see the house. The number we give you is the number
        you get at closing. You can read our reviews on{" "}
        <a href="https://www.trustpilot.com/review/columbushb.com" target="_blank" rel="noopener">Trustpilot</a>, and we
        were featured on FOX 28&rsquo;s Good Day Extra.
      </p>
      <p>
        Use the same checklist on us that you would use on anyone. Ask us who the end buyer is, ask for proof of funds, and
        ask anything else on the list. Call us at (614) 490-1163.
      </p>

      <h2>What should you do if you think you&rsquo;ve been targeted?</h2>
      <p>
        Stop, do not sign anything else, and get advice. Then report it.
      </p>
      <ul>
        <li>Talk to an Ohio real estate attorney about whether you can cancel the contract.</li>
        <li>If you are facing foreclosure, contact your lender or servicer and a HUD-approved housing counselor.</li>
        <li>Report scams to the FTC at ReportFraud.ftc.gov and to the Ohio Attorney General&rsquo;s office.</li>
      </ul>
      <p>
        If you are still comparing ways to sell, our guides on{" "}
        <Link href="/how-we-calculate-cash-offers">how a cash offer is calculated</Link>,{" "}
        <Link href="/cash-buyer-vs-agent-vs-ibuyer">cash buyer vs. agent vs. iBuyer</Link> and{" "}
        <Link href="/sell-inherited-house-columbus">selling an inherited house in Columbus</Link> can help you weigh your
        options.
      </p>
    </GuidePage>
  );
}
