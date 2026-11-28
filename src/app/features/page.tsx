
import Link from "next/link";

const features = [
  {
    number: "01",
    symbol: "◈",
    title: "Home Feed",
    category: "DISCOVER",
    description:
      "A personalized space to discover posts and updates from people and creators you follow.",
    details: ["Personalized content", "Latest updates", "Content discovery"],
  },
  {
    number: "02",
    symbol: "✧",
    title: "Posts & Media",
    category: "CREATE & SHARE",
    description:
      "Share your thoughts, photos and videos. Manage your content and revisit saved moments.",
    details: ["Photo and video posts", "Edit and archive", "Save and share"],
  },
  {
    number: "03",
    symbol: "▷",
    title: "Reels",
    category: "WATCH & CREATE",
    description:
      "Discover short-form video content and express your creativity through engaging videos.",
    details: ["Short-form videos", "Video discovery", "Creator expression"],
  },
  {
    number: "04",
    symbol: "◉",
    title: "Stories",
    category: "SHARE MOMENTS",
    description:
      "Share temporary moments designed to disappear after 24 hours, with privacy controls.",
    details: ["24-hour stories", "Story views", "Privacy controls"],
  },
  {
    number: "05",
    symbol: "◎",
    title: "User Profiles",
    category: "YOUR IDENTITY",
    description:
      "Create your social identity with a profile, bio, posts and follower connections.",
    details: ["Personal profile", "Public or private", "Profile management"],
  },
  {
    number: "06",
    symbol: "∞",
    title: "Follow System",
    category: "CONNECT",
    description:
      "Build your network by following accounts and managing follow requests for private profiles.",
    details: ["Follow and unfollow", "Follow requests", "Block and restrict"],
  },
  {
    number: "07",
    symbol: "⌕",
    title: "Explore & Search",
    category: "FIND YOUR VIBE",
    description:
      "Discover people, posts, hashtags, Reels and trending content across the platform.",
    details: ["User search", "Hashtag discovery", "Trending content"],
  },
  {
    number: "08",
    symbol: "♢",
    title: "Notifications",
    category: "STAY UPDATED",
    description:
      "Keep track of relevant social activity and interactions from your network.",
    details: ["Like notifications", "Comment activity", "Follow updates"],
  },
  {
    number: "09",
    symbol: "⬡",
    title: "Privacy Controls",
    category: "YOUR CONTROL",
    description:
      "Manage your account privacy and use safety tools designed to support a healthier community.",
    details: ["Account privacy", "Reporting tools", "Account controls"],
  },
];

export const metadata = {
  title: "Features — SYNCVIBE",
  description:
    "Explore the planned social networking features of SYNCVIBE, from posts and Reels to profiles, discovery and privacy controls.",
};

export default function FeaturesPage() {
  return (
    <main className="inner-page">
      <header className="inner-header">
        <Link href="/" className="brand" aria-label="SYNCVIBE Home">
          <span className="brand-symbol">∞</span>
          <span className="brand-name">
            SYNC<span>VIBE</span>
          </span>
        </Link>

        <nav className="inner-nav" aria-label="Main navigation">
          <Link href="/">Home</Link>
          <Link href="/about">About</Link>
          <Link href="/features" aria-current="page">Features</Link>
          <Link href="/#security">Security</Link>
        </nav>

        <Link href="/" className="header-cta">
          Back to Home ↗
        </Link>
      </header>

      <section className="features-hero">
        <div className="section-eyebrow">DISCOVER THE EXPERIENCE</div>

        <h1>
          Everything connected.
          <br />
          <span>One social world.</span>
        </h1>

        <p>
          Explore the experiences we are planning to bring together
          on the SYNCVIBE platform.
        </p>

        <div className="features-hero-orbit" aria-hidden="true">
          ∞
        </div>
      </section>

      <section className="feature-intro">
        <div className="section-eyebrow">01 — THE PLATFORM</div>
        <h2>
          Made for the way
          <br />
          you <span>connect.</span>
        </h2>
        <p>
          From sharing everyday moments to discovering new interests,
          SYNCVIBE is being designed around a connected social experience.
        </p>
      </section>

      <section className="feature-catalog">
        <div className="feature-catalog-heading">
          <div>
            <div className="section-eyebrow">02 — FEATURE COLLECTION</div>
            <h2>
              Explore what's <span>ahead.</span>
            </h2>
          </div>
          <p>Planned platform experiences</p>
        </div>

        <div className="feature-detail-grid">
          {features.map((feature) => (
            <article className="feature-detail-card" key={feature.number}>
              <div className="feature-detail-top">
                <span>{feature.number}</span>
                <span className="feature-detail-symbol">
                  {feature.symbol}
                </span>
              </div>

              <span className="feature-category">
                {feature.category}
              </span>

              <h3>{feature.title}</h3>

              <p className="feature-detail-description">
                {feature.description}
              </p>

              <ul>
                {feature.details.map((detail) => (
                  <li key={detail}>
                    <span>✦</span> {detail}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="features-closing">
        <div className="section-eyebrow">ONE NETWORK. EVERY CONNECTION.</div>
        <h2>
          Your social world,
          <br />
          <span>thoughtfully connected.</span>
        </h2>
        <p>
          A new experience is taking shape. Discover the vision behind it.
        </p>
        <Link href="/about" className="button-primary">
          Discover Our Story ↗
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
          <Link href="/about">About</Link>
          <Link href="/features">Features</Link>
          <Link href="/#security">Privacy & Security</Link>
        </div>

        <span className="copyright">
          © 2026 SYNCVIBE. All rights reserved.
        </span>
      </footer>
    </main>
  );
}
