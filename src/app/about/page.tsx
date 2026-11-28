
import Link from "next/link";

const principles = [
  {
    number: "01",
    title: "Meaningful Connections",
    description:
      "We envision a space where people can discover, build and maintain meaningful social connections.",
    symbol: "∞",
  },
  {
    number: "02",
    title: "Freedom of Expression",
    description:
      "A platform designed to give people different ways to share their interests, creativity and everyday moments.",
    symbol: "✳",
  },
  {
    number: "03",
    title: "Privacy & Control",
    description:
      "We believe privacy, user choice and responsible community practices should be central to a social experience.",
    symbol: "◈",
  },
];

export const metadata = {
  title: "About SYNCVIBE — Our Vision & Mission",
  description:
    "Discover the vision, mission and principles behind SYNCVIBE.",
};

export default function AboutPage() {
  return (
    <main className="inner-page">
      <header className="inner-header">
        <Link href="/" className="brand">
          <span className="brand-symbol">∞</span>
          <span className="brand-name">
            SYNC<span>VIBE</span>
          </span>
        </Link>

        <nav className="inner-nav" aria-label="Main navigation">
          <Link href="/">Home</Link>
          <Link href="/features">Features</Link>
          <Link href="/privacy-security">Privacy & Security</Link>
          <Link href="/faq">FAQ</Link>
        </nav>

        <Link href="/" className="header-cta">
          Back to Home ↗
        </Link>
      </header>

      <section className="inner-hero">
        <div className="section-eyebrow">GET TO KNOW US</div>

        <h1>
          The story behind
          <br />
          <span>SYNCVIBE.</span>
        </h1>

        <p>
          One Network. Every Connection.
          <br />
          A new vision for bringing your social world together.
        </p>

        <div className="about-hero-mark">∞</div>
      </section>

      <section className="about-intro">
        <div className="section-eyebrow">01 — WHO WE ARE</div>

        <div className="about-intro-grid">
          <h2>
            Built around
            <br />
            <span>connection.</span>
          </h2>

          <div>
            <p>
              SYNCVIBE is an upcoming social networking platform envisioned
              to bring people, creativity and shared experiences together
              in one connected space.
            </p>

            <p>
              From sharing posts and short-form videos to discovering
              content and building your social identity, our goal is to
              create a more connected and engaging digital experience.
            </p>
          </div>
        </div>
      </section>

      <section className="vision-section">
        <div className="vision-card">
          <div className="section-eyebrow">02 — OUR VISION</div>
          <h2>
            A world where
            <br />
            every connection
            <br />
            <span>has a place.</span>
          </h2>
          <p>
            We envision a social space that brings people and their
            interests closer, makes expression feel natural and helps
            individuals discover communities beyond their everyday circle.
          </p>
        </div>

        <div className="vision-card mission-card">
          <div className="section-eyebrow">03 — OUR MISSION</div>
          <h2>
            Bringing your
            <br />
            social world
            <br />
            <span>together.</span>
          </h2>
          <p>
            Our mission is to develop an accessible, engaging and
            thoughtfully designed platform where people can share,
            explore and connect while keeping user privacy and control
            in focus.
          </p>
        </div>
      </section>

      <section className="principles-section">
        <div className="section-eyebrow">04 — WHAT GUIDES US</div>

        <h2>
          Principles behind
          <br />
          <span>the experience.</span>
        </h2>

        <div className="principles-grid">
          {principles.map((item) => (
            <article className="principle-card" key={item.number}>
              <div className="principle-top">
                <span>{item.number}</span>
                <span className="principle-symbol">{item.symbol}</span>
              </div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="about-closing">
        <div className="section-eyebrow">THE BEGINNING OF SOMETHING NEW</div>
        <h2>
          One Network.
          <br />
          <span>Every Connection.</span>
        </h2>
        <Link href="/" className="button-primary">
          Explore SYNCVIBE ↗
        </Link>
      </section>

      <footer className="site-footer">
        <Link href="/" className="brand footer-brand">
          <span className="brand-symbol">∞</span>
          <span className="brand-name">
            SYNC<span>VIBE</span>
          </span>
        </Link>

        <p>One Network. Every Connection.</p>

        <div className="footer-links">
          <Link href="/">Home</Link>
          <Link href="/features">Features</Link>
          <Link href="/privacy-security">Security</Link>
        </div>

        <span className="copyright">
          © 2026 SYNCVIBE. All rights reserved.
        </span>
      </footer>
    </main>
  );
}
