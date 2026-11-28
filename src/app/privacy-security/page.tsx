import Link from "next/link";

const privacyPillars = [
  {
    number: "01",
    title: "Privacy by design",
    description:
      "Privacy should be considered from the earliest stages of product design, not added as an afterthought.",
    icon: "◈",
  },
  {
    number: "02",
    title: "User control",
    description:
      "Our goal is to give people meaningful choices over their accounts, profiles and social interactions.",
    icon: "◎",
  },
  {
    number: "03",
    title: "Data responsibility",
    description:
      "Personal information deserves careful handling, clear explanations and purpose-conscious use.",
    icon: "⬡",
  },
];

const securityPillars = [
  {
    number: "01",
    title: "Account protection",
    description:
      "We aim to build appropriate safeguards around account access and account management.",
    icon: "⌑",
  },
  {
    number: "02",
    title: "Safer interactions",
    description:
      "A healthier community needs clear standards and tools to help people manage unwanted interactions.",
    icon: "♢",
  },
  {
    number: "03",
    title: "Continuous improvement",
    description:
      "Security is an ongoing responsibility that requires review as the platform evolves.",
    icon: "⟳",
  },
];

const faqs = [
  {
    question: "Is SYNCVIBE currently available?",
    answer:
      "SYNCVIBE is currently under development. This page describes our intended privacy and security approach, not a list of features that are already operational.",
  },
  {
    question: "Does SYNCVIBE currently collect personal information?",
    answer:
      "This public website does not provide account registration or a waitlist, and it does not ask visitors to submit personal information through forms. Any future platform data practices will be explained in the applicable privacy policy before launch.",
  },
  {
    question: "Will users have control over account privacy?",
    answer:
      "Public and private account options and related privacy controls are part of the planned platform experience. Their final availability and operation will be explained when the platform is ready.",
  },
  {
    question: "How will users report unwanted behaviour?",
    answer:
      "Reporting, blocking and moderation are planned areas of the platform. The final community safety process will be documented before those features become available.",
  },
];

export const metadata = {
  title: "Privacy & Security — SYNCVIBE",
  description:
    "Explore the privacy principles, security approach and community safety commitments guiding the development of SYNCVIBE.",
};

export default function PrivacySecurityPage() {
  return (
    <main className="ps-page">
      <header className="ps-header">
        <Link href="/" className="ps-brand" aria-label="SYNCVIBE Home">
          <span className="ps-brand-mark">∞</span>
          <span>SYNC<span>VIBE</span></span>
        </Link>

        <nav className="ps-nav" aria-label="Main navigation">
          <Link href="/">Home</Link>
          <Link href="/about">About</Link>
          <Link href="/features">Features</Link>
          <Link href="/privacy-security" aria-current="page">
            Privacy & Security
          </Link>
        </nav>

        <Link href="/" className="ps-header-link">
          Back to Home <span>↗</span>
        </Link>
      </header>

      <section className="ps-hero">
        <div className="ps-hero-glow" aria-hidden="true" />
        <div className="ps-hero-content">
          <div className="ps-eyebrow">
            <span className="ps-eyebrow-dot" />
            THE FOUNDATION OF TRUST
          </div>

          <h1>
            Your world.
            <br />
            <span>Your privacy.</span>
          </h1>

          <p>
            A social network should bring people closer without
            compromising what matters to them. Privacy, security
            and respect belong at the heart of that experience.
          </p>

          <div className="ps-hero-actions">
            <a href="#privacy" className="ps-button-primary">
              Explore our approach <span>↓</span>
            </a>
            <a href="#transparency" className="ps-button-text">
              Our commitment <span>↗</span>
            </a>
          </div>
        </div>

        <div className="ps-shield-stage" aria-label="Abstract shield illustration">
          <div className="ps-orbit ps-orbit-one" />
          <div className="ps-orbit ps-orbit-two" />
          <div className="ps-shield-halo" />
          <div className="ps-shield">
            <div className="ps-shield-inner">
              <span className="ps-shield-symbol">∞</span>
              <span className="ps-shield-star">✦</span>
            </div>
          </div>
          <div className="ps-floating-label ps-label-top">
            <span className="ps-live-dot" />
            BUILT ON TRUST
          </div>
          <div className="ps-floating-label ps-label-bottom">
            PRIVACY · RESPECT · CONTROL
          </div>
        </div>

        <div className="ps-hero-bottom">
          <span>SYNCVIBE / PRIVACY & SECURITY</span>
          <span>01 — OUR APPROACH</span>
        </div>
      </section>

      <section className="ps-intro" id="privacy">
        <div className="ps-section-index">01 / PRIVACY</div>

        <div className="ps-intro-layout">
          <div>
            <div className="ps-eyebrow">YOUR INFORMATION MATTERS</div>
            <h2>
              Your connections.
              <br />
              <span>Your choices.</span>
            </h2>
          </div>

          <div className="ps-intro-copy">
            <p>
              Your personal information is part of your digital life.
              We believe people should understand how a platform
              approaches their information and what choices may
              be available to them.
            </p>
            <p>
              That belief guides how we are planning the privacy
              experience at SYNCVIBE.
            </p>
          </div>
        </div>

        <div className="ps-pillar-grid">
          {privacyPillars.map((item) => (
            <article className="ps-pillar-card" key={item.number}>
              <div className="ps-pillar-top">
                <span>{item.number}</span>
                <span className="ps-pillar-icon">{item.icon}</span>
              </div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <span className="ps-card-line" />
            </article>
          ))}
        </div>
      </section>

      <section className="ps-security">
        <div className="ps-security-visual">
          <div className="ps-security-ring ps-ring-one" />
          <div className="ps-security-ring ps-ring-two" />
          <div className="ps-security-core">
            <span>✧</span>
          </div>
          <div className="ps-security-caption">
            <span className="ps-live-dot" />
            SECURITY IS AN ONGOING PROCESS
          </div>
        </div>

        <div className="ps-security-content">
          <div className="ps-section-index">02 / SECURITY</div>
          <div className="ps-eyebrow">PROTECTION THROUGH RESPONSIBILITY</div>
          <h2>
            Safety is not
            <br />
            <span>an afterthought.</span>
          </h2>
          <p>
            A trustworthy platform needs more than a good interface.
            It needs thoughtful engineering, responsible operations
            and a commitment to improving safeguards over time.
          </p>

          <div className="ps-security-list">
            {securityPillars.map((item) => (
              <article className="ps-security-item" key={item.number}>
                <span className="ps-security-number">{item.number}</span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
                <span className="ps-security-icon">{item.icon}</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="ps-data">
        <div className="ps-data-heading">
          <div className="ps-section-index">03 / DATA RESPONSIBILITY</div>
          <div className="ps-eyebrow">CLARITY AT EVERY STEP</div>
          <h2>
            Understand the
            <br />
            <span>data journey.</span>
          </h2>
          <p>
            People deserve clear information about how their
            information is handled. Our future platform policies
            will explain the actual data practices that apply.
          </p>
        </div>

        <div className="ps-data-steps">
          <article className="ps-data-step">
            <span className="ps-data-step-number">01</span>
            <div className="ps-data-step-icon">⌕</div>
            <h3>Collection</h3>
            <p>
              Explain what information is collected and when it
              is needed.
            </p>
          </article>

          <span className="ps-data-connector">→</span>

          <article className="ps-data-step">
            <span className="ps-data-step-number">02</span>
            <div className="ps-data-step-icon">◈</div>
            <h3>Purpose</h3>
            <p>
              Explain why information is used and the purposes
              behind its use.
            </p>
          </article>

          <span className="ps-data-connector">→</span>

          <article className="ps-data-step">
            <span className="ps-data-step-number">03</span>
            <div className="ps-data-step-icon">◎</div>
            <h3>Control</h3>
            <p>
              Describe the choices and applicable rights available
              to people.
            </p>
          </article>
        </div>
      </section>

      <section className="ps-controls">
        <div className="ps-controls-copy">
          <div className="ps-section-index">04 / USER CONTROL</div>
          <div className="ps-eyebrow">YOUR ACCOUNT, YOUR SPACE</div>
          <h2>
            More meaningful
            <br />
            <span>choices.</span>
          </h2>
          <p>
            We are planning account and interaction controls that
            help people shape their experience. The final controls
            will be described when they are implemented.
          </p>
        </div>

        <div className="ps-control-cards">
          <article className="ps-control-card">
            <span className="ps-control-icon">◉</span>
            <div>
              <h3>Account visibility</h3>
              <p>Planned public and private account options.</p>
            </div>
            <span className="ps-control-arrow">↗</span>
          </article>

          <article className="ps-control-card">
            <span className="ps-control-icon">♧</span>
            <div>
              <h3>Connection requests</h3>
              <p>Planned follow request controls for private accounts.</p>
            </div>
            <span className="ps-control-arrow">↗</span>
          </article>

          <article className="ps-control-card">
            <span className="ps-control-icon">⊘</span>
            <div>
              <h3>Interaction boundaries</h3>
              <p>Planned block and restrict controls.</p>
            </div>
            <span className="ps-control-arrow">↗</span>
          </article>
        </div>
      </section>

      <section className="ps-safety">
        <div className="ps-safety-heading">
          <div className="ps-section-index">05 / COMMUNITY SAFETY</div>
          <div className="ps-eyebrow">A BETTER DIGITAL COMMUNITY</div>
          <h2>
            Respect makes
            <br />
            <span>connections stronger.</span>
          </h2>
          <p>
            A positive community is built through shared standards,
            thoughtful tools and responsible moderation.
          </p>
        </div>

        <div className="ps-safety-grid">
          <article>
            <span>01</span>
            <h3>Community standards</h3>
            <p>
              Clear expectations for respectful and responsible
              participation.
            </p>
          </article>
          <article>
            <span>02</span>
            <h3>Reporting</h3>
            <p>
              Reporting mechanisms are planned to help address
              harmful behaviour.
            </p>
          </article>
          <article>
            <span>03</span>
            <h3>Moderation</h3>
            <p>
              Community moderation processes will be explained
              before launch.
            </p>
          </article>
        </div>
      </section>

      <section className="ps-faq">
        <div className="ps-faq-heading">
          <div className="ps-section-index">06 / FAQ</div>
          <div className="ps-eyebrow">GOOD QUESTIONS. CLEAR ANSWERS.</div>
          <h2>
            What you
            <br />
            <span>should know.</span>
          </h2>
        </div>

        <div className="ps-faq-list">
          {faqs.map((item, index) => (
            <details className="ps-faq-item" key={item.question}>
              <summary>
                <span className="ps-faq-number">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span>{item.question}</span>
                <span className="ps-faq-toggle">+</span>
              </summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="ps-transparency" id="transparency">
        <div className="ps-transparency-symbol">∞</div>
        <div className="ps-eyebrow">A NOTE ON TRANSPARENCY</div>
        <h2>
          Honest about
          <br />
          <span>where we are.</span>
        </h2>
        <p>
          SYNCVIBE is currently under development. The information
          on this page describes our intended principles and planned
          direction. It does not mean that every mentioned feature,
          control or safeguard is already available or operational.
        </p>
        <p>
          Before launch, we intend to publish relevant policies
          explaining the actual data practices, terms and safety
          processes that apply to the platform.
        </p>
        <span className="ps-transparency-note">
          OUR COMMITMENT: CLARITY BEFORE CLAIMS.
        </span>
      </section>

      <section className="ps-closing">
        <div className="ps-eyebrow">ONE NETWORK. EVERY CONNECTION.</div>
        <h2>
          Built around people.
          <br />
          <span>Guided by trust.</span>
        </h2>
        <p>
          Discover the vision behind a more connected social experience.
        </p>
        <Link href="/about" className="ps-button-primary">
          Discover SYNCVIBE <span>↗</span>
        </Link>
      </section>

      <footer className="ps-footer">
        <Link href="/" className="ps-brand">
          <span className="ps-brand-mark">∞</span>
          <span>SYNC<span>VIBE</span></span>
        </Link>

        <p>One Network. Every Connection.</p>

        <div className="ps-footer-links">
          <Link href="/">Home</Link>
          <Link href="/about">About</Link>
          <Link href="/features">Features</Link>
          <Link href="/privacy-security">Privacy & Security</Link>
        </div>

        <span className="ps-copyright">
          © 2026 SYNCVIBE. All rights reserved.
        </span>
      </footer>
    </main>
  );
}
