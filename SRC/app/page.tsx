
import Image from "next/image";

const ministries = [
  {
    number: "01",
    name: "People Of Productivity",
    category: "Youth Ministry",
    description:
      "Equipping young people to grow in faith, discover purpose and make a meaningful impact.",
  },
  {
    number: "02",
    name: "Men's Fellowship",
    category: "Men's Ministry",
    description:
      "Building godly men through fellowship, spiritual growth, brotherhood and service.",
  },
  {
    number: "03",
    name: "Women's Fellowship",
    category: "Women's Ministry",
    description:
      "Encouraging women to grow spiritually and strengthen one another in Christ.",
  },
  {
    number: "04",
    name: "Voices of Creation",
    category: "Church Choir",
    description:
      "Ministering through music, praise and worship to glorify God.",
  },
  {
    number: "05",
    name: "The Creation Fold",
    category: "Singing Ministry",
    description:
      "A distinct singing group expressing faith and worship through music.",
  },
  {
    number: "06",
    name: "Creation Campus Ministry",
    category: "Campus Ministry",
    description:
      "Reaching and equipping students through Christian fellowship and discipleship at the University of Ghana, Legon.",
  },
];

const navigation = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Sermons", href: "/sermons" },
  { label: "Ministries", href: "/ministries" },
  { label: "Events", href: "/events" },
  { label: "Contact", href: "/contact" },
];

export default function HomePage() {
  return (
    <>
      {/* HEADER */}
      <header className="site-header">
        <div className="container header-inner">
          <a
            href="/"
            className="brand"
            aria-label="New Creation Chapel International home"
          >
            <Image
              src="/images/ncci-logo.png"
              alt="New Creation Chapel International logo"
              width={190}
              height={76}
              priority
              className="brand-logo"
            />
          </a>

          <nav
            className="desktop-nav"
            aria-label="Main navigation"
          >
            {navigation.map((item) => (
              <a key={item.label} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>

          <a href="/visit" className="header-cta">
            PLAN A VISIT
          </a>

          {/* MOBILE MENU */}
          <details className="mobile-menu">
            <summary aria-label="Open navigation menu">
              <span>MENU</span>
              <span className="menu-icon" aria-hidden="true">
                ☰
              </span>
            </summary>

            <nav
              className="mobile-menu-panel"
              aria-label="Mobile navigation"
            >
              {navigation.map((item) => (
                <a key={item.label} href={item.href}>
                  {item.label}
                </a>
              ))}

              <a
                href="/visit"
                className="mobile-visit-link"
              >
                PLAN A VISIT →
              </a>
            </nav>
          </details>
        </div>
      </header>

      <main>
        {/* HERO */}
        <section className="hero">
          <div className="container">
            <div className="hero-content">
              <p className="hero-eyebrow">
                NEW CREATION CHAPEL INTERNATIONAL
              </p>

              <h1>
                Discover Life.
                <br />
                Experience <span>Purpose.</span>
              </h1>

              <p className="hero-description">
                Welcome to New Creation Chapel International.
                A place to encounter God, grow in faith,
                discover your purpose and experience the
                transforming power of His Word.
              </p>

              <div className="hero-actions">
                <a
                  href="/visit"
                  className="button button-primary"
                >
                  PLAN YOUR VISIT <span>→</span>
                </a>

                <a
                  href="/sermons"
                  className="button button-outline"
                >
                  EXPLORE SERMONS <span>↗</span>
                </a>
              </div>

              <p className="hero-note">
                WORSHIP · WORD · FELLOWSHIP · PURPOSE
              </p>
            </div>
          </div>
        </section>

        {/* WELCOME */}
        <section className="section">
          <div className="container welcome-grid">
            <div>
              <p className="section-label">
                YOU ARE WELCOME HERE
              </p>

              <h2 className="section-heading">
                More than a church.
                <br />
                A family in Christ.
              </h2>

              <p className="section-description">
                At New Creation Chapel International, we believe
                in building lives through the Word of God,
                genuine fellowship, prayer and purposeful living.
                Whether you are visiting for the first time or
                looking for a church family, there is a place
                for you here.
              </p>

              <div style={{ marginTop: 30 }}>
                <a
                  href="/about"
                  className="button button-primary"
                >
                  DISCOVER NCCI →
                </a>
              </div>
            </div>

            <div className="welcome-panel">
              <div className="welcome-panel-inner">
                <h3>New Creation</h3>
                <p>GROW IN FAITH. LIVE WITH PURPOSE.</p>
              </div>
            </div>
          </div>
        </section>

        {/* MINISTRIES */}
        <section className="section">
          <div className="container">
            <p className="section-label">
              FIND YOUR PLACE
            </p>

            <h2 className="section-heading">
              There is a place for you.
            </h2>

            <p className="section-description">
              Discover the fellowships and ministries of
              New Creation Chapel International. Connect,
              grow and become part of what God is doing.
            </p>

            <div className="ministry-grid">
              {ministries.map((ministry) => (
                <article
                  key={ministry.number}
                  className="ministry-card"
                >
                  <span className="ministry-number">
                    {ministry.number}
                  </span>

                  <p className="section-label">
                    {ministry.category}
                  </p>

                  <h3>{ministry.name}</h3>

                  <p>{ministry.description}</p>

                  <a
                    href="/ministries"
                    className="ministry-link"
                  >
                    DISCOVER MINISTRY →
                  </a>
                </article>
              ))}
            </div>

            <div style={{ marginTop: 35 }}>
              <a
                href="/ministries"
                className="button button-primary"
              >
                EXPLORE ALL MINISTRIES →
              </a>
            </div>
          </div>
        </section>

        {/* EVENTS */}
        <section className="section events-section">
          <div className="container">
            <p className="section-label">
              WHAT'S HAPPENING
            </p>

            <h2 className="section-heading">
              Life at NCCI.
            </h2>

            <p className="section-description">
              Stay connected with our church services,
              gatherings, conferences and special programmes.
            </p>

            <div className="event-placeholder">
              <p>CHURCH EVENTS & PROGRAMMES</p>

              <h3>
                Something meaningful is always happening.
              </h3>

              <p style={{ marginTop: 15 }}>
                Upcoming events will be announced here.
              </p>

              <div style={{ marginTop: 25 }}>
                <a
                  href="/events"
                  className="button button-primary"
                >
                  VIEW CHURCH EVENTS →
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* VISITOR CTA */}
        <section className="cta-section">
          <div className="container">
            <p className="section-label">
              YOUR NEXT CHAPTER STARTS HERE
            </p>

            <h2 className="section-heading">
              We would love to welcome you.
            </h2>

            <p className="section-description">
              Come worship with us at our headquarters
              in South Tesano, Accra. We look forward
              to meeting you.
            </p>

            <div style={{ marginTop: 30 }}>
              <a
                href="/visit"
                className="button button-primary"
              >
                PLAN YOUR FIRST VISIT →
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="site-footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <h2 className="footer-heading">
                New Creation Chapel International
              </h2>

              <p className="footer-copy">
                A place of worship, spiritual growth,
                fellowship and purposeful living.
              </p>
            </div>

            <div>
              <h3 className="footer-heading">
                Explore
              </h3>

              <div className="footer-links">
                {navigation.map((item) => (
                  <a key={item.label} href={item.href}>
                    {item.label}
                  </a>
                ))}
              </div>
            </div>

            <div>
              <h3 className="footer-heading">
                Find Us
              </h3>

              <p className="footer-copy">
                South Tesano, Accra, Ghana
                <br />
                Headquarters
              </p>

              <p
                className="footer-copy"
                style={{ marginTop: 12 }}
              >
                <a href="https://www.facebook.com/newcreationchapel/">
                  Facebook
                </a>
                {" · "}
                <a href="https://www.instagram.com/newcreationchapel/">
                  Instagram
                </a>
                {" · "}
                <a href="https://www.youtube.com/@newcreationchapelinternati4210">
                  YouTube
                </a>
              </p>
            </div>
          </div>

          <div className="footer-bottom">
            <p>
              © {new Date().getFullYear()} New Creation Chapel
              International. All rights reserved.
            </p>

            <p>
              Built with purpose. NCCI Digital.
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
