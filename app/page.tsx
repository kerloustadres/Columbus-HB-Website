import type { CSSProperties, ReactNode } from "react";
import type { Metadata } from "next";
import SiteBehavior from "@/components/SiteBehavior";
import IconSprite from "@/components/IconSprite";
import SiteFooter from "@/components/SiteFooter";
import LazyChat from "@/components/LazyChat";
import { FAQS, faqQuestions } from "@/lib/faq";
import { GUIDES } from "@/lib/guides";
import { REVIEWS } from "@/lib/reviews";
import { HOME_UPDATED_ISO, SERVICE_AREAS, SITE_NAME, SITE_URL, TRUSTPILOT_URL, jsonLd } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: {
    url: "/",
    title: "We Buy Houses in Columbus for Cash | Columbus Home Buyers",
    description: "A fair cash offer in 24 hours. No repairs, no fees, no commissions. Close in as little as 7 days.",
  },
};

const VIDEO_DIR = `${SITE_URL}/assets/videos`;

// Upload dates are when each file was first published on this site; durations come from the files.
const FOX28_VIDEO = {
  "@type": "VideoObject",
  "@id": `${SITE_URL}/#video-fox28`,
  name: "Columbus Home Buyers on FOX 28 Good Day Extra",
  description:
    "Columbus Home Buyers sat down with FOX 28's Good Day Extra to talk about how they help Columbus homeowners sell, from family estates to rental properties.",
  thumbnailUrl: `${VIDEO_DIR}/fox28-good-day-extra.webp`,
  contentUrl: `${VIDEO_DIR}/fox28-good-day-extra.mp4`,
  uploadDate: "2026-11-17",
  duration: "PT3M54S",
};

// Display order on the page: newest seller video first.
const TESTIMONIALS = [
  { n: 3, poster: "testimonial-3-cover.webp", uploadDate: "2026-11-22", duration: "PT2M33S" },
  { n: 1, poster: "testimonial-1.webp", uploadDate: "2026-10-29", duration: "PT32S" },
  { n: 2, poster: "testimonial-2.webp", uploadDate: "2026-10-29", duration: "PT1M7S" },
];

const OPENDOOR_HOME_TYPES = "https://help.opendoor.com/selling/how-it-works/what-types-of-homes";
const OHIO_PROBATE = "https://www.ohiolegalhelp.org/topic/overview-probate-administration-ohio";

// Short answers for the most-searched selling situations. Business facts only from lib/site.ts and llms.txt.
const SITUATION_QA: { q: string; icon: string; a: ReactNode }[] = [
  {
    q: "Can I sell my house in foreclosure in Columbus?",
    icon: "i-shield",
    a: (
      <>
        Often, yes, if the sale closes before the foreclosure sale and the price covers what you owe. We pay cash and can
        close in as little as 7 days, which helps when time is short. See our guide to{" "}
        <a href="/stop-foreclosure-columbus">facing foreclosure in Columbus</a>.
      </>
    ),
  },
  {
    q: "Can I sell an inherited house in Columbus?",
    icon: "i-home",
    a: (
      <>
        Yes. We buy inherited houses as-is, so you don&rsquo;t have to clear out or fix up a family home. If it was in the
        deceased person&rsquo;s name alone, Ohio <a href={OHIO_PROBATE} target="_blank" rel="noopener">usually requires probate</a>.
        Read our guide to <a href="/sell-inherited-house-columbus">selling an inherited house in Columbus</a>.
      </>
    ),
  },
  {
    q: "Can I sell a house with code violations in Columbus?",
    icon: "i-doc",
    a: (
      <>
        Yes. We buy houses with open code violations as-is. You don&rsquo;t need to fix them before closing. Read our guide to{" "}
        <a href="/sell-house-code-violations-columbus">selling a house with code violations</a>.
      </>
    ),
  },
  {
    q: "Can I sell a house with tax liens or back taxes?",
    icon: "i-dollar",
    a: (
      <>
        Yes. We buy houses with tax liens. Back taxes and liens are normally paid from the sale proceeds at closing. See{" "}
        <a href="/sell-house-tax-liens-columbus">selling a house with back taxes or liens</a>.
      </>
    ),
  },
  {
    q: "Can I sell a fire-damaged house in Columbus?",
    icon: "i-wrench",
    a: (
      <>
        Yes. We buy fire-damaged houses as-is, with no cleanup or repairs. Some iBuyers, including Opendoor, say homes with{" "}
        <a href={OPENDOOR_HOME_TYPES} target="_blank" rel="noopener">extensive fire damage may not qualify</a>. See{" "}
        <a href="/sell-fire-damaged-house-columbus">selling a fire-damaged house</a>.
      </>
    ),
  },
  {
    q: "Can I sell a rental with tenants still living there?",
    icon: "i-handshake",
    a: (
      <>
        Yes. We buy rentals with tenants in place, including problem tenants. Opendoor, by comparison,{" "}
        <a href={OPENDOOR_HOME_TYPES} target="_blank" rel="noopener">generally requires a rental to be vacant at closing</a>. See{" "}
        <a href="/sell-rental-with-tenants-columbus">selling a rental with tenants</a>.
      </>
    ),
  },
  {
    q: "Can we sell our house during a divorce in Ohio?",
    icon: "i-calendar",
    a: (
      <>
        Yes. We buy houses as-is during a divorce, and you choose the closing date. Talk to your attorney first, since every owner
        on the deed usually has to sign. Read <a href="/sell-house-during-divorce-columbus">selling a house during a divorce</a>.
      </>
    ),
  },
  {
    q: "Can I sell a house with structural damage?",
    icon: "i-search",
    a: "Yes. We buy houses with structural damage as-is. You don't need to make repairs first.",
  },
];

// Comparison table. Agent and iBuyer cells are general facts from the sources listed under the table.
type Cell = { ok: boolean; text: string };
const COMPARE_ROWS: { label: string; us: string; agent: Cell; ibuyer: Cell }[] = [
  {
    label: "Who pays closing costs",
    us: "We pay all normal closing costs",
    agent: { ok: false, text: "You do, often 1 to 3% of the price before agent pay" },
    ibuyer: { ok: false, text: "You do. Estimated costs come out of your proceeds" },
  },
  {
    label: "Fees & commissions",
    us: "No fees or commissions",
    agent: { ok: false, text: "Agent commission, negotiable" },
    ibuyer: { ok: false, text: "Opendoor fee, varies by market and home" },
  },
  {
    label: "Repairs",
    us: "None. Sold as-is",
    agent: { ok: false, text: "Negotiated after the buyer's inspection" },
    ibuyer: { ok: false, text: "Repair costs deducted from the offer after assessment" },
  },
  {
    label: "Inspection, appraisal & financing",
    us: "None required",
    agent: { ok: false, text: "Usually required, deals can fall through" },
    ibuyer: { ok: true, text: "No buyer loan. Home assessed by photos or a visit" },
  },
  {
    label: "Time to close",
    us: "As little as 7 days, most in 7 to 14",
    agent: { ok: false, text: "Time on the market to find a buyer, then the buyer's loan has to close" },
    ibuyer: { ok: false, text: "As little as 21 days" },
  },
  {
    label: "Closing date",
    us: "You choose the date",
    agent: { ok: false, text: "Depends on the buyer's lender" },
    ibuyer: { ok: true, text: "You choose, 21 to 60 days out" },
  },
  {
    label: "Showings",
    us: "Zero showings",
    agent: { ok: false, text: "Multiple showings" },
    ibuyer: { ok: true, text: "No showings, one walkthrough" },
  },
  {
    label: "Condition & tenants",
    us: "Any condition, tenants in place OK",
    agent: { ok: false, text: "Condition affects price and buyer interest" },
    ibuyer: { ok: false, text: "Major structural, fire or water damage may not qualify. Rentals generally must be vacant" },
  },
];

const SELLER_GUIDES = GUIDES.filter((g) => g.kind !== "city");
const CITY_PAGE = new Map(GUIDES.filter((g) => g.kind === "city").map((g) => [g.title.replace("We buy houses in ", ""), `/${g.slug}`]));

const homeGraph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["WebPage", "FAQPage"],
      "@id": `${SITE_URL}/#webpage`,
      url: `${SITE_URL}/`,
      name: "We Buy Houses in Columbus for Cash",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": `${SITE_URL}/#business` },
      inLanguage: "en-US",
      dateModified: HOME_UPDATED_ISO,
      mainEntity: faqQuestions,
      video: [{ "@id": FOX28_VIDEO["@id"] }, ...TESTIMONIALS.map(({ n }) => ({ "@id": `${SITE_URL}/#video-testimonial-${n}` }))],
    },
    FOX28_VIDEO,
    ...TESTIMONIALS.map(({ n, poster, uploadDate, duration }) => ({
      "@type": "VideoObject",
      "@id": `${SITE_URL}/#video-testimonial-${n}`,
      name: `Seller testimonial ${n}: selling a Columbus house to ${SITE_NAME}`,
      description: `A Columbus homeowner talks about selling their house for cash to ${SITE_NAME}.`,
      thumbnailUrl: `${VIDEO_DIR}/${poster}`,
      contentUrl: `${VIDEO_DIR}/testimonial-${n}.mp4`,
      uploadDate,
      duration,
    })),
  ],
};

export default function Home() {
  return (
    <>
      {/* ============ SVG ICON SPRITE ============ */}
        <IconSprite />

        {/* ============ NAV ============ */}
        <header className="nav" id="nav">
          <div className="container nav__inner">
            <a href="#home" className="logo" aria-label="Columbus Home Buyers home">
              <img className="logo__img" src="/assets/images/logo.webp" alt="Columbus Home Buyers logo" width="240" height="240" />
              <span className="logo__text">Columbus<strong>Home Buyers</strong></span>
            </a>

            <nav className="nav__links" id="navLinks" aria-label="Main">
              <a href="#how">How It Works</a>
              <a href="#why">Why Us</a>
              <a href="#compare">Compare</a>
              <a href="#reviews">Reviews</a>
              <a href="#faq">FAQ</a>
              <a href="tel:+16144901163" className="nav__phone-mobile">
                <svg className="icon"><use href="#i-phone"/></svg> (614) 490-1163
              </a>
              <a href="tel:+17402725378" className="nav__phone-mobile">
                <svg className="icon"><use href="#i-phone"/></svg> (740) 272-5378
              </a>
              <a href="mailto:info@columbushb.com" className="nav__phone-mobile">
                <svg className="icon"><use href="#i-mail"/></svg> info@columbushb.com
              </a>
            </nav>

            <div className="nav__actions">
              <a href="tel:+16144901163" className="nav__phone">
                <svg className="icon"><use href="#i-phone"/></svg>
                <span>(614) 490-1163</span>
              </a>
              <a href="#offer" className="btn btn--primary btn--sm">Get Cash Offer</a>
              <button className="nav__toggle" id="navToggle" aria-label="Open menu" aria-expanded="false" aria-controls="navLinks">
                <svg className="icon"><use href="#i-menu"/></svg>
              </button>
            </div>
          </div>

          {/* Section jump bar (appears after the hero) */}
          <div className="subnav" id="subnav">
            <div className="container">
              <nav className="subnav__links" id="subnavLinks" aria-label="Jump to section">
                <a href="#how">How It Works</a>
                <a href="#video-reviews">Videos</a>
                <a href="#why">Why Us</a>
                <a href="#guarantee">Guarantee</a>
                <a href="#compare">Compare</a>
                <a href="#situations">Situations</a>
                <a href="#reviews">Reviews</a>
                <a href="#areas">Areas</a>
                <a href="#offer">Get Offer</a>
                <a href="#faq">FAQ</a>
              </nav>
            </div>
            <span className="subnav__progress" id="scrollProgress" aria-hidden="true"></span>
          </div>
        </header>

        <main>
          {/* ============ HERO ============ */}
          <section className="hero" id="home">
            <div className="hero__gradient" aria-hidden="true"></div>
            <canvas className="hero__particles" id="particles" aria-hidden="true"></canvas>
            <div className="hero__vignette" aria-hidden="true"></div>

            <div className="hero__content">
              <p className="hero__eyebrow reveal">
                <span className="dot"></span> Columbus, Ohio &middot; Local Cash Buyers
              </p>

              {/* The brand is the big visual line; the h1 carries the phrase sellers search for. */}
              <p className="hero__name reveal">
                Columbus <span className="accent">Home Buyers</span>
              </p>

              <h1 className="hero__title reveal">
                Sell Your Columbus House Fast. <span className="nowrap">Get Paid in Cash.</span>
              </h1>

              <p className="hero__tagline reveal">
                A fair cash offer in 24 hours. No repairs, no fees, no commissions.
                Close in as little as 7 days, on your timeline.
              </p>

              <div className="hero__actions reveal">
                <a href="#offer" className="btn btn--primary">
                  Get My Cash Offer
                  <svg className="icon"><use href="#i-arrow"/></svg>
                </a>
                <a href="tel:+16144901163" className="btn btn--ghost">
                  <svg className="icon"><use href="#i-phone"/></svg>
                  Call (614) 490-1163
                </a>
              </div>

              <ul className="hero__trust reveal">
                <li><svg className="icon"><use href="#i-check"/></svg> 24-Hour Cash Offers</li>
                <li><svg className="icon"><use href="#i-check"/></svg> No Repairs. No Fees.</li>
                <li><svg className="icon"><use href="#i-check"/></svg> Trusted Local Buyer</li>
              </ul>
            </div>

            <a href="#tv" className="hero__scroll" aria-label="Scroll down"><span></span></a>
          </section>

          {/* ============ AS SEEN ON TV ============ */}
          <section className="section section--alt" id="tv">
            <div className="container">
              <header className="section__head" data-animate>
                <p className="eyebrow">As Seen On FOX 28</p>
                <h2 className="section__title">Meet the team on <span className="hl">Good Day Extra</span></h2>
                <p className="section__lead">We sat down with FOX 28&rsquo;s Good Day Extra to talk about how we help Columbus homeowners sell, from family estates to rental properties.</p>
              </header>

              <figure className="vid vid--wide" data-animate>
                <video preload="none" playsInline poster="/assets/videos/fox28-good-day-extra.webp" width="960" height="540" aria-label="Columbus Home Buyers interview on FOX 28 Good Day Extra" title="Columbus Home Buyers on FOX 28 Good Day Extra">
                  <source src="/assets/videos/fox28-good-day-extra.mp4" type="video/mp4" />
                </video>
                <button className="vid__play" aria-label="Play the FOX 28 Good Day Extra interview">
                  <span><svg className="icon icon--fill"><use href="#i-play"/></svg></span>
                </button>
              </figure>
            </div>
          </section>

          {/* ============ HOW IT WORKS ============ */}
          <section className="section" id="how">
            <div className="container">
              <header className="section__head" data-animate>
                <p className="eyebrow">How It Works</p>
                <h2 className="section__title">How does selling your house for cash in Columbus <span className="hl">work</span>?</h2>
                <p className="section__lead">You tell us about the house by form or phone, which takes under 2 minutes. We send a no-obligation cash offer within 24 hours. If you accept, you pick the closing date. We can close in as little as 7 days, and most closings take 7 to 14 days. There are no showings, repairs or fees.</p>
              </header>

              <ol className="steps">
                <li className="step" data-animate>
                  <span className="step__num">01</span>
                  <span className="step__icon"><svg className="icon"><use href="#i-doc"/></svg></span>
                  <h3>Tell Us About Your Property</h3>
                  <p>Fill out our simple form or give us a call. We'll gather basic info about your property. It takes less than 2 minutes.</p>
                </li>
                <li className="step" data-animate>
                  <span className="step__num">02</span>
                  <span className="step__icon"><svg className="icon"><use href="#i-clock"/></svg></span>
                  <h3>Get Your Cash Offer</h3>
                  <p>We'll evaluate your property and present you with a no-obligation cash offer within 24 hours.</p>
                </li>
                <li className="step" data-animate>
                  <span className="step__num">03</span>
                  <span className="step__icon"><svg className="icon"><use href="#i-calendar"/></svg></span>
                  <h3>Close On Your Timeline</h3>
                  <p>Accept our offer and choose your closing date. Get paid fast, often in as little as 7 days.</p>
                </li>
              </ol>

              <div className="center" data-animate>
                <a href="#offer" className="btn btn--dark">Start Step 1 Now <svg className="icon"><use href="#i-arrow"/></svg></a>
              </div>
            </div>
          </section>

          {/* ============ VIDEO REVIEWS ============ */}
          <section className="section section--dark" id="video-reviews">
            <div className="container">
              <header className="section__head" data-animate>
                <p className="eyebrow eyebrow--light">Video Reviews</p>
                <h2 className="section__title section__title--light">Hear it from our sellers</h2>
              </header>

              <div className="vids__grid vids__grid--3">
                {TESTIMONIALS.map(({ n, poster }, i) => (
                  <figure className="vid" data-animate style={{ "--delay": `${i * 0.12}s` } as CSSProperties} key={n}>
                    <video preload="none" playsInline poster={`/assets/videos/${poster}`} width="720" height="1280" aria-label={`Video testimonial ${n} from a Columbus home seller`} title={`Seller testimonial ${n}`}>
                      <source src={`/assets/videos/testimonial-${n}.mp4`} type="video/mp4" />
                    </video>
                    <button className="vid__play" aria-label={`Play seller testimonial ${n}`}>
                      <span><svg className="icon icon--fill"><use href="#i-play"/></svg></span>
                    </button>
                    <figcaption className="vid__cap"><strong>Seller Story</strong>Columbus homeowner</figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </section>

          {/* ============ WHY US ============ */}
          <section className="section section--alt" id="why">
            <div className="container">
              <header className="section__head" data-animate>
                <p className="eyebrow">Why Sell To Us</p>
                <h2 className="section__title">The easiest way to sell a house in Columbus</h2>
                <p className="section__lead">We're local, we buy with our own cash, and we make the whole thing simple.</p>
              </header>

              <div className="features">
                <article className="feature" data-animate>
                  <span className="feature__icon"><svg className="icon"><use href="#i-wrench"/></svg></span>
                  <h3>No Repairs Needed</h3>
                  <p>Sell your house as-is. No fixing, no cleaning. Leave behind anything you don't want.</p>
                </article>
                <article className="feature" data-animate>
                  <span className="feature__icon"><svg className="icon"><use href="#i-dollar"/></svg></span>
                  <h3>No Fees or Commissions</h3>
                  <p>Keep more money. We pay all normal closing costs and charge no fees or commissions.</p>
                </article>
                <article className="feature" data-animate>
                  <span className="feature__icon"><svg className="icon"><use href="#i-bolt"/></svg></span>
                  <h3>Close Fast</h3>
                  <p>Get cash in as little as 7 days, or pick a later date that works for you.</p>
                </article>
                <article className="feature" data-animate>
                  <span className="feature__icon"><svg className="icon"><use href="#i-clock"/></svg></span>
                  <h3>24-Hour Offer</h3>
                  <p>Submit your property info and have a fair cash offer in your hands within 24 hours. No waiting. No wondering.</p>
                </article>
                <article className="feature" data-animate>
                  <span className="feature__icon"><svg className="icon"><use href="#i-handshake"/></svg></span>
                  <h3>We Do All The Work</h3>
                  <p>We handle the paperwork, title, and closing. You just show up and sign.</p>
                </article>
                <article className="feature" data-animate>
                  <span className="feature__icon"><svg className="icon"><use href="#i-pin"/></svg></span>
                  <h3>Columbus Local Experts</h3>
                  <p>We know Columbus and surrounding areas: Westerville, Dublin, Reynoldsburg, and more.</p>
                </article>
              </div>
            </div>
          </section>

          {/* ============ PRICE LOCK GUARANTEE ============ */}
          <section className="guarantee" id="guarantee">
            <div className="guarantee__glow" aria-hidden="true"></div>
            <div className="container guarantee__inner">
              <div className="guarantee__badge" data-animate>
                <svg className="icon"><use href="#i-shield"/></svg>
                <span>Price Lock<br />Guarantee</span>
              </div>

              <div className="guarantee__copy" data-animate>
                <p className="eyebrow eyebrow--light">Your Price. Guaranteed.</p>
                <h2 className="section__title section__title--light">Our offer never changes.</h2>
                <p>
                  Most cash buyers quote high to get you locked in. Then they send someone to inspect the
                  property and chip away at the number. By the time they're done adjusting, the offer barely
                  resembles what they promised.
                </p>
                <p className="guarantee__punch">
                  We do our homework first. The number we give you is the number you get at closing. Every single time.
                </p>

                <ul className="guarantee__points">
                  <li><svg className="icon"><use href="#i-search"/></svg> No Inspection Tricks</li>
                  <li><svg className="icon"><use href="#i-dollar"/></svg> Zero Fees. Zero Commissions.</li>
                  <li><svg className="icon"><use href="#i-lock"/></svg> Locked-In Price</li>
                </ul>
              </div>
            </div>
          </section>

          {/* ============ COMPARISON ============ */}
          <section className="section" id="compare">
            <div className="container container--narrow">
              <header className="section__head" data-animate>
                <p className="eyebrow">Compare Your Options</p>
                <h2 className="section__title">Cash buyer vs. agent vs. iBuyer: which is <span className="hl">right for you</span>?</h2>
                <p className="section__lead">A cash buyer like us is the fastest and costs you nothing to sell, but the price reflects the repairs we take on. Listing with an agent can bring the highest price for a house in good shape, but it takes longer and costs more. An iBuyer such as Opendoor falls in between and suits homes in good condition.</p>
              </header>

              <div className="compare" data-animate>
                <table>
                  <caption className="sr-only">Selling a Columbus house: Columbus Home Buyers vs. a traditional agent vs. an iBuyer such as Opendoor</caption>
                  <thead>
                    <tr>
                      <th scope="col"><span className="sr-only">Category</span></th>
                      <th scope="col" className="compare__us">
                        <span className="compare__brand"><svg className="icon"><use href="#i-home"/></svg> Columbus Home Buyers</span>
                      </th>
                      <th scope="col" className="compare__them">Traditional Agent</th>
                      <th scope="col" className="compare__them">iBuyer (e.g. Opendoor)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {COMPARE_ROWS.map(({ label, us, agent, ibuyer }) => (
                      <tr key={label}>
                        <th scope="row">{label}</th>
                        <td className="compare__us" data-label="Columbus Home Buyers"><svg className="icon yes"><use href="#i-check"/></svg> {us}</td>
                        <td className="compare__them" data-label="Traditional Agent"><svg className={agent.ok ? "icon yes" : "icon no"}><use href={agent.ok ? "#i-check" : "#i-x"}/></svg> {agent.text}</td>
                        <td className="compare__them" data-label="iBuyer (e.g. Opendoor)"><svg className={ibuyer.ok ? "icon yes" : "icon no"}><use href={ibuyer.ok ? "#i-check" : "#i-x"}/></svg> {ibuyer.text}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <p className="situations__note" style={{ marginTop: "1.5rem", fontSize: "0.85rem" }}>
                Sources:{" "}
                <a href="https://www.redfin.com/blog/closing-costs/" target="_blank" rel="noopener">Redfin</a> (seller closing costs, negotiable commissions);{" "}
                Opendoor help center on its <a href="https://help.opendoor.com/selling/understanding-your-offer/service-charge" target="_blank" rel="noopener">fee</a>,{" "}
                <a href="https://help.opendoor.com/selling/understanding-your-offer/condition-adjustment" target="_blank" rel="noopener">repair deductions</a>,{" "}
                <a href="https://help.opendoor.com/selling/how-it-works/how-is-opendoor-different" target="_blank" rel="noopener">closing timeline</a> and{" "}
                <a href={OPENDOOR_HOME_TYPES} target="_blank" rel="noopener">eligible homes</a>, and its{" "}
                <a href="https://www.opendoor.com/sell/columbus_oh" target="_blank" rel="noopener">Columbus page</a>. Opendoor terms can change; check your own offer.
              </p>
            </div>
          </section>

          {/* ============ SITUATIONS ============ */}
          <section className="section section--alt" id="situations">
            <div className="container">
              <header className="section__head" data-animate>
                <p className="eyebrow">Any House. Any Situation.</p>
                <h2 className="section__title">Can you sell a Columbus house in a <span className="hl">tough situation</span>?</h2>
                <p className="section__lead">Yes. We buy Columbus houses as-is in each of the situations below, including foreclosure, inherited homes, code violations, tax liens, fire damage and rentals with tenants. You don't need to make repairs or clean out the house first. If a deadline is coming, call us early so there is time to close.</p>
              </header>

              <ul className="chips" data-animate>
                <li>Foreclosure</li>
                <li>Divorce</li>
                <li>Financial Struggles</li>
                <li>Relocation</li>
                <li>Inherited Property</li>
                <li>Structural Damage</li>
                <li>Code Violations</li>
                <li>Low Equity</li>
                <li>Bad Tenants</li>
                <li>Tax Liens</li>
                <li>Vacant Property</li>
                <li>Fire Damage</li>
              </ul>

              <div className="features" style={{ marginTop: "3rem" }}>
                {SITUATION_QA.map(({ q, icon, a }) => (
                  <article className="feature" data-animate key={q}>
                    <span className="feature__icon"><svg className="icon"><use href={`#${icon}`}/></svg></span>
                    <h3>{q}</h3>
                    <p>{a}</p>
                  </article>
                ))}
              </div>

              <p className="situations__note" data-animate>
                Don't see yours? <a href="tel:+16144901163">Call us at (614) 490-1163</a> and let's talk it through. No pressure.
              </p>
            </div>
          </section>

          {/* ============ REVIEWS ============ */}
          <section className="section" id="reviews">
            <div className="container">
              <header className="section__head section__head--split" data-animate>
                <div>
                  <p className="eyebrow">Real Sellers. Real Results.</p>
                  <h2 className="section__title">What Columbus homeowners say</h2>
                </div>
              </header>

              <div className="carousel" data-animate>
                <div className="carousel__track" id="reviewTrack">
                  {REVIEWS.map((r) => (
                    <article className="review" key={r.name}>
                      <a className="review__tag review__tag--tp" href={TRUSTPILOT_URL} target="_blank" rel="noopener">Trustpilot &middot; {r.date}</a>
                      <span className="stars" role="img" aria-label={`${r.stars} out of 5 stars`}>
                        {Array.from({ length: 5 }, (_, i) => (
                          <svg key={i} className={i < r.stars ? "icon icon--fill" : "icon icon--fill star--off"} aria-hidden="true"><use href="#i-star"/></svg>
                        ))}
                      </span>
                      <p className="review__title">{r.title}</p>
                      <blockquote>&ldquo;{r.text}&rdquo;</blockquote>
                      <footer className="review__who"><span className="avatar" aria-hidden="true">{r.initials}</span><span><strong>{r.name}</strong>Trustpilot review</span></footer>
                    </article>
                  ))}
                </div>

                <div className="carousel__controls">
                  <button className="carousel__btn" data-dir="-1" aria-label="Previous review"><svg className="icon"><use href="#i-left"/></svg></button>
                  <button className="carousel__btn" data-dir="1" aria-label="Next review"><svg className="icon"><use href="#i-right"/></svg></button>
                </div>
              </div>

              <a href={TRUSTPILOT_URL} target="_blank" rel="noopener" className="tp-card tp-card--center" data-animate>
                <span className="tp-card__logo" aria-hidden="true">
                  <svg className="icon icon--fill"><use href="#i-star"/></svg>
                </span>
                <span className="tp-card__body">
                  <strong>Read our reviews on Trustpilot</strong>
                  <small>Reviews from real sellers</small>
                </span>
                <svg className="icon tp-card__arrow"><use href="#i-arrow"/></svg>
              </a>
            </div>
          </section>

          {/* ============ SERVICE AREAS ============ */}
          <section className="section section--dark" id="areas">
            <div className="container areas">
              <div className="areas__copy" data-animate>
                <p className="eyebrow eyebrow--light">Where We Buy</p>
                <h2 className="section__title section__title--light">Where do we buy houses for cash in Central Ohio?</h2>
                <p>We buy houses for cash in Columbus and 15 nearby cities across Franklin, Delaware and Fairfield counties, from Delaware in the north to Lancaster in the southeast. The 24-hour offer, the Price Lock Guarantee and closing in as little as 7 days work the same in every city on this list. Not sure if you're in our area? Call us.</p>

                <ul className="areas__list">
                  {SERVICE_AREAS.map((city) => {
                    const href = CITY_PAGE.get(city);
                    return <li key={city}>{href ? <a href={href}>{city}</a> : city}</li>;
                  })}
                </ul>

                <a href="#offer" className="btn btn--primary">See What We'll Pay <svg className="icon"><use href="#i-arrow"/></svg></a>
              </div>

              <div className="map" data-animate aria-hidden="true">
                <div className="map__rings"><span></span><span></span><span></span></div>
                <span className="map__pin map__pin--hq" style={{ "--x": "50%", "--y": "50%" } as CSSProperties}>Columbus</span>
                <span className="map__pin" style={{ "--x": "47%", "--y": "10%" } as CSSProperties}>Delaware</span>
                <span className="map__pin" style={{ "--x": "30%", "--y": "30%" } as CSSProperties}>Dublin</span>
                <span className="map__pin" style={{ "--x": "61%", "--y": "24%" } as CSSProperties}>Westerville</span>
                <span className="map__pin" style={{ "--x": "77%", "--y": "34%" } as CSSProperties}>New Albany</span>
                <span className="map__pin" style={{ "--x": "22%", "--y": "48%" } as CSSProperties}>Hilliard</span>
                <span className="map__pin" style={{ "--x": "71%", "--y": "45%" } as CSSProperties}>Gahanna</span>
                <span className="map__pin" style={{ "--x": "78%", "--y": "58%" } as CSSProperties}>Reynoldsburg</span>
                <span className="map__pin" style={{ "--x": "34%", "--y": "72%" } as CSSProperties}>Grove City</span>
                <span className="map__pin" style={{ "--x": "56%", "--y": "78%" } as CSSProperties}>Groveport</span>
                <span className="map__pin" style={{ "--x": "77%", "--y": "72%" } as CSSProperties}>Pickerington</span>
                <span className="map__pin" style={{ "--x": "84%", "--y": "90%" } as CSSProperties}>Lancaster</span>
              </div>
            </div>
          </section>

          {/* ============ OFFER FORM ============ */}
          <section className="section offer" id="offer">
            <div className="container offer__grid">
              <div className="offer__copy" data-animate>
                <p className="eyebrow">Get Your Fair Cash Offer</p>
                <h2 className="section__title">Find out what we'll pay for your house</h2>
                <p className="section__lead">Answer a few quick questions and we'll prepare a no-obligation cash offer within 24 hours.</p>

                <ul className="checklist">
                  <li><svg className="icon"><use href="#i-check"/></svg> Takes about 30 seconds</li>
                  <li><svg className="icon"><use href="#i-check"/></svg> 100% free, no obligation</li>
                  <li><svg className="icon"><use href="#i-check"/></svg> Offer locked with our Price Lock Guarantee</li>
                  <li><svg className="icon"><use href="#i-check"/></svg> A real local person calls you about your offer</li>
                </ul>

                <div className="offer__call">
                  <span className="offer__call-icon"><svg className="icon"><use href="#i-phone"/></svg></span>
                  <div>
                    <span>Rather talk to someone?</span>
                    <a href="tel:+16144901163">(614) 490-1163</a>
                    <a href="tel:+17402725378" className="offer__call-alt">(740) 272-5378</a>
                    <a href="mailto:info@columbushb.com" className="offer__call-mail"><svg className="icon"><use href="#i-mail"/></svg> info@columbushb.com</a>
                    <small>Open 7 days &middot; 8am to 8pm</small>
                  </div>
                </div>
              </div>

              <div className="form-card" data-animate>
                <div className="form-card__progress" aria-hidden="true"><span id="formBar"></span></div>
                <p className="form-card__step" id="formStepLabel">Step 1 of 6</p>

                <form id="offerForm" method="post" action="/api/lead" noValidate>
                  {/* Step 1: address */}
                  <fieldset className="fstep is-active" data-step="1">
                    <legend>What's the property address?</legend>
                    <p className="fhint">Enter your address to start.</p>
                    <label className="field">
                      <span className="sr-only">Property address</span>
                      <svg className="icon field__icon"><use href="#i-pin"/></svg>
                      <input type="text" name="address" placeholder="123 Main St, Columbus, OH" autoComplete="street-address" required />
                    </label>
                    <p className="ferror" data-error-for="address">Please enter the property address.</p>
                    <button type="button" className="btn btn--primary btn--block" data-next>Continue <svg className="icon"><use href="#i-arrow"/></svg></button>
                  </fieldset>

                  {/* Step 2: condition */}
                  <fieldset className="fstep" data-step="2">
                    <legend>What's the property's current condition?</legend>
                    <p className="fhint">Be honest. We buy in any condition.</p>
                    <div className="options">
                      <label className="option"><input type="radio" name="condition" value="Needs Lots of Work" /><span>Needs Lots of Work</span></label>
                      <label className="option"><input type="radio" name="condition" value="Needs Some Repairs" /><span>Needs Some Repairs</span></label>
                      <label className="option"><input type="radio" name="condition" value="Just Needs Cleaning Out" /><span>Just Needs Cleaning Out</span></label>
                      <label className="option"><input type="radio" name="condition" value="Move-In Ready" /><span>Move-In Ready</span></label>
                    </div>
                  </fieldset>

                  {/* Step 3: timeline */}
                  <fieldset className="fstep" data-step="3">
                    <legend>What's your timeline for selling?</legend>
                    <p className="fhint">You pick the closing date either way.</p>
                    <div className="options">
                      <label className="option"><input type="radio" name="timeline" value="Immediately" /><span>Immediately</span></label>
                      <label className="option"><input type="radio" name="timeline" value="Within 1 month" /><span>Within 1 month</span></label>
                      <label className="option"><input type="radio" name="timeline" value="Within 3 months" /><span>Within 3 months</span></label>
                      <label className="option"><input type="radio" name="timeline" value="3+ months" /><span>3+ months</span></label>
                    </div>
                  </fieldset>

                  {/* Step 4: reason */}
                  <fieldset className="fstep" data-step="4">
                    <legend>What's the reason for selling?</legend>
                    <p className="fhint">This helps us prepare a competitive offer quickly.</p>
                    <div className="options">
                      <label className="option"><input type="radio" name="reason" value="Financial Reasons" /><span>Financial Reasons</span></label>
                      <label className="option"><input type="radio" name="reason" value="Inherited Property" /><span>Inherited Property</span></label>
                      <label className="option"><input type="radio" name="reason" value="Tired of Managing" /><span>Tired of Managing</span></label>
                      <label className="option"><input type="radio" name="reason" value="Relocation" /><span>Relocation</span></label>
                      <label className="option"><input type="radio" name="reason" value="Divorce" /><span>Divorce</span></label>
                      <label className="option"><input type="radio" name="reason" value="Other" /><span>Other</span></label>
                    </div>
                  </fieldset>

                  {/* Step 5: listed + price */}
                  <fieldset className="fstep" data-step="5">
                    <legend>Is your property currently listed?</legend>
                    <div className="options options--2">
                      <label className="option"><input type="radio" name="listed" value="No" /><span>No</span></label>
                      <label className="option"><input type="radio" name="listed" value="Yes" /><span>Yes</span></label>
                    </div>
                    <p className="fnotice" id="listedNotice">Heads up: we typically don't make offers on listed properties, but we're happy to talk once your listing ends.</p>

                    <label className="field field--stacked">
                      <span>Do you have a specific price in mind? <em>(optional)</em></span>
                      <span className="field__wrap">
                        <svg className="icon field__icon"><use href="#i-dollar"/></svg>
                        <input type="text" name="price" inputMode="numeric" placeholder="e.g. 150,000" />
                      </span>
                    </label>
                    <p className="ferror" data-error-for="listed">Please choose Yes or No.</p>
                    <button type="button" className="btn btn--primary btn--block" data-next>Continue <svg className="icon"><use href="#i-arrow"/></svg></button>
                  </fieldset>

                  {/* Step 6: contact */}
                  <fieldset className="fstep" data-step="6">
                    <legend>Almost done! Where should we send your offer?</legend>
                    <p className="fhint">We'll prepare your no-obligation offer within 24 hours.</p>
                    <label className="field field--stacked">
                      <span>Full name</span>
                      <input type="text" name="name" autoComplete="name" required />
                    </label>
                    <p className="ferror" data-error-for="name">Please enter your first and last name.</p>
                    <label className="field field--stacked">
                      <span>Phone</span>
                      <input type="tel" name="phone" autoComplete="tel" placeholder="(614) 555-0123" required />
                    </label>
                    <p className="ferror" data-error-for="phone">Please enter a valid 10-digit phone number.</p>
                    <label className="field field--stacked">
                      <span>Email</span>
                      <input type="email" name="email" autoComplete="email" required />
                    </label>
                    <p className="ferror" data-error-for="email">Please enter a valid email.</p>
                    <button type="submit" className="btn btn--primary btn--block">Get My Cash Offer <svg className="icon"><use href="#i-arrow"/></svg></button>
                    <p className="ferror" id="submitError" role="alert">We couldn't send your info. Please try again, or call us at (614) 490-1163.</p>
                    <p className="fprivacy"><svg className="icon"><use href="#i-lock"/></svg> Your information is private and never sold.</p>
                    <p className="fconsent">By submitting, you agree we may call, text or email you about your property. Reply STOP to opt out of texts. See our <a href="/privacy-policy">Privacy Policy</a> and <a href="/terms-and-conditions">Terms</a>.</p>
                  </fieldset>

                  {/* Success */}
                  <div className="fsuccess" id="formSuccess" hidden>
                    <span className="fsuccess__icon"><svg className="icon"><use href="#i-check"/></svg></span>
                    <h3>Thanks, <span id="successName">friend</span>!</h3>
                    <p>We've got your info. A member of our local team will reach out shortly and have your cash offer ready within 24 hours.</p>
                    <a href="tel:+16144901163" className="btn btn--dark btn--block"><svg className="icon"><use href="#i-phone"/></svg> Can't wait? Call (614) 490-1163</a>
                  </div>
                </form>

                <button type="button" className="form-card__back" id="formBack" hidden>
                  <svg className="icon"><use href="#i-left"/></svg> Back
                </button>
              </div>
            </div>
          </section>

          {/* ============ FAQ ============ */}
          <section className="section section--alt" id="faq">
            <div className="container container--narrow">
              <header className="section__head" data-animate>
                <p className="eyebrow">Questions?</p>
                <h2 className="section__title">Questions about selling your Columbus house <span className="hl">for cash</span></h2>
              </header>

              <div className="faq" data-animate>
                {FAQS.map(({ q, a }) => (
                  <div className="faq__item" key={q}>
                    <button className="faq__q" aria-expanded="false">{q}<svg className="icon"><use href="#i-plus"/></svg></button>
                    <div className="faq__a"><div><p>{a}</p></div></div>
                  </div>
                ))}
              </div>

              <nav aria-label="Seller guides" data-animate>
                <p className="situations__note">Seller guides</p>
                <ul className="chips" style={{ marginTop: "1rem" }}>
                  {SELLER_GUIDES.map((g) => (
                    <li key={g.slug}><a href={`/${g.slug}`}>{g.title}</a></li>
                  ))}
                  <li><a href="/seller-guides">All guides and cities</a></li>
                </ul>
              </nav>
              <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(homeGraph)} />
            </div>
          </section>

          {/* ============ FINAL CTA ============ */}
          <section className="cta-band">
            <div className="container cta-band__inner" data-animate>
              <div>
                <h2>Ready to see your cash offer?</h2>
                <p>No repairs. No fees. No obligation. Just a fair number in 24 hours.</p>
              </div>
              <div className="cta-band__actions">
                <a href="#offer" className="btn btn--light">Get My Cash Offer <svg className="icon"><use href="#i-arrow"/></svg></a>
                <a href="tel:+16144901163" className="btn btn--outline-light"><svg className="icon"><use href="#i-phone"/></svg> (614) 490-1163</a>
              </div>
            </div>
          </section>
        </main>

        <SiteFooter topHref="#home" />

        {/* Mobile sticky action bar */}
        <div className="mobile-bar" id="mobileBar">
          <a href="tel:+16144901163" className="btn btn--ghost-dark"><svg className="icon"><use href="#i-phone"/></svg> Call</a>
          <a href="#offer" className="btn btn--primary">Get Cash Offer</a>
        </div>

        <LazyChat />

      <SiteBehavior />
    </>
  );
}