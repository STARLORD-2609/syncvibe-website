import LaunchCountdown from "@/components/launch-countdown";

const features = [
  {
    number: "01",
    title: "Your Feed",
    description:
      "Discover posts and updates from the people and communities you follow.",
    symbol: "◈",
  },
  {
    number: "02",
    title: "Reels & Stories",
    description:
      "Share moments, express yourself and experience content in new ways.",
    symbol: "▷",
  },
  {
    number: "03",
    title: "Your Profile",
    description:
      "Build your identity, connect with people and make your presence yours.",
    symbol: "◎",
  },
  {
    number: "04",
    title: "Explore",
    description:
      "Discover creators, conversations and content beyond your network.",
    symbol: "⌕",
  },
];

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a href="#home" className="brand" aria-label="SYNCVIBE Home">
          <span className="brand-symbol">∞</span>
          <span className="brand-name">SYNC<span>VIBE</span></span>
        </a>

        <nav className="main-nav" aria-label="Main navigation">
         <a href="/about">About</a>
          <a href="/features">Features</a>
          <a href="/privacy-security">Privacy & Security</a>
          <a href="/faq">FAQ</a>
        </nav>

        <a href="#launch" className="header-cta">
          Discover SYNCVIBE <span>↗</span>
        </a>
      </header>

      <section className="hero-section" id="home">
        <div className="hero-glow" />
        <div className="hero-content">
          <div className="eyebrow">
            <span className="status-dot" />
            A NEW SOCIAL EXPERIENCE IS COMING
          </div>

          <div className="hero-emblem" aria-hidden="true">
            <span>∞</span>
            <i />
          </div>

          <h1>
            One Network.
            <br />
            <span>Every Connection.</span>
          </h1>

          <p className="hero-description">
            A space to connect, share your moments, discover new perspectives
            and bring your social world together.
          </p>

          <div className="hero-actions">
            <a href="#about" className="button-primary">
              Explore Our Vision <span>↗</span>
            </a>
            <a href="#features" className="button-secondary">
              Discover Features
            </a>
          </div>

          <div className="hero-footnote">
            <span>BUILT FOR CONNECTION</span>
            <span className="footnote-line" />
            <span>DESIGNED FOR YOU</span>
          </div>
        </div>

        <div className="scroll-indicator">
          <span />
          SCROLL TO EXPLORE
        </div>
      </section>

      <section className="launch-section" id="launch">
        <div className="section-eyebrow">THE NEXT CHAPTER STARTS SOON</div>
        <h2>
          Something <span>meaningful</span> is taking shape.
        </h2>
        <p className="section-description">
          We are building a new place for your social world.
          The journey begins at the end of 2026.
        </p>

        <LaunchCountdown />
      </section>

      <section className="about-section" id="about">
        <div className="section-eyebrow">01 — OUR VISION</div>
        <div className="about-grid">
          <h2>
            More than a network.
            <br />
            A world of <span>connections.</span>
          </h2>

          <p>
            SYNCVIBE is being created around a simple idea: meaningful
            connections should feel natural. We envision a social experience
            where sharing, discovering and connecting come together in one
            place.
          </p>
        </div>
      </section>

      <section className="features-section" id="features">
        <div className="section-eyebrow">02 — WHAT'S AHEAD</div>
        <div className="features-heading">
          <h2>
            Your world.
            <br />
            <span>Your way.</span>
          </h2>
          <p>
            Explore the experiences planned for the SYNCVIBE platform.
          </p>
        </div>

        <div className="features-grid">
          {features.map((feature) => (
            <article className="feature-card" key={feature.number}>
              <div className="feature-top">
                <span>{feature.number}</span>
                <span className="feature-symbol">{feature.symbol}</span>
              </div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
              <span className="feature-line" />
            </article>
          ))}
        </div>
      </section>

      <section className="security-section" id="security">
        <div className="security-orbit" aria-hidden="true">
          ◈
        </div>
        <div className="section-eyebrow">03 — PEOPLE FIRST</div>
        <h2>
          Connection with
          <br />
          <span>care and responsibility.</span>
        </h2>
        <p>
          Privacy, user control and community safety are important principles
          guiding the design of SYNCVIBE.
        </p>
      </section>

      <section className="closing-section" id="faq">
        <div className="section-eyebrow">THE JOURNEY STARTS HERE</div>
        <h2>
          Stay connected
          <br />
          to what&apos;s <span>next.</span>
        </h2>
        <a href="#home" className="button-primary">
          Back to top ↑
        </a>
      </section>

      <footer className="site-footer">
        <a href="#home" className="brand footer-brand">
          <span className="brand-symbol">∞</span>
          <span className="brand-name">SYNC<span>VIBE</span></span>
        </a>

        <p>One Network. Every Connection.</p>

        <div className="footer-links">
          <a href="/about">About</a>
          <a href="/features">Features</a>
          <a href="/privacy-security">Privacy & Security</a>
        </div>

        <span className="copyright">
          © 2026 SYNCVIBE. All rights reserved.
        </span>
      </footer>
    </main>
  );
}