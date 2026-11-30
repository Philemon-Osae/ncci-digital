

const navigation = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Sermons", href: "/sermons" },
  { label: "Ministries", href: "/ministries" },
  { label: "Events", href: "/events" },
  { label: "Contact", href: "/contact" },
];

const facebookPage =
  "https://www.facebook.com/newcreationchapel/";

const youtubeChannel =
  "https://www.youtube.com/@newcreationchapelinternati4210";

export default function SermonsPage() {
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
            <span className="brand-name">NEW CREATION</span>
            <span className="brand-subtitle">
              CHAPEL INTERNATIONAL
            </span>
          </a>

          <nav className="desktop-nav" aria-label="Main navigation">
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={
                  item.href === "/sermons" ? "active-link" : ""
                }
                aria-current={
                  item.href === "/sermons" ? "page" : undefined
                }
              >
                {item.label}
              </a>
            ))}
          </nav>

          <a href="/visit" className="header-cta">
            PLAN A VISIT
          </a>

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
                <a key={item.href} href={item.href}>
                  {item.label}
                </a>
              ))}

              <a href="/visit" className="mobile-visit-link">
                PLAN A VISIT →
              </a>
            </nav>
          </details>
        </div>
      </header>

      <main>
        {/* HERO */}
        <section className="sermons-hero">
          <div className="container sermons-hero-content">
            <span className="sermons-eyebrow">
              WATCH • LISTEN • GROW
            </span>

            <h1>
              The Word.
              <span> Beyond the walls.</span>
            </h1>

            <p>
              Explore biblical teachings, inspiring messages and
              ministry resources from New Creation Chapel
              International. Stay connected and continue growing
              wherever you are.
            </p>

            <a
              href="#sermon-library"
              className="button button-primary"
            >
              EXPLORE MESSAGES
            </a>

            <div className="sermons-breadcrumb">
              <a href="/">Home</a>
              <span>/</span>
              <span>Sermons & Media</span>
            </div>
          </div>
        </section>

        {/* INTRODUCTION */}
        <section className="section sermons-intro">
          <div className="container sermons-intro-grid">
            <div>
              <span className="section-label">
                GROW IN THE WORD
              </span>

              <h2 className="section-heading">
                Messages that strengthen your walk with God.
              </h2>
            </div>

            <p className="section-description">
              The teaching of God's Word helps us grow in faith,
              understanding and purpose. This is your space to
              revisit messages and stay connected to what God is
              doing through the ministry.
            </p>
          </div>
        </section>

        {/* FEATURED MESSAGE */}
        <section className="section featured-sermon-section">
          <div className="container">
            <div className="sermons-section-heading">
              <div>
                <span className="section-label">
                  SERMON RECORDINGS
                </span>

                <h2 className="section-heading">
                  Watch and be inspired.
                </h2>
              </div>
            </div>

            <div className="featured-sermon-card">
              <div className="featured-sermon-visual">
                <div
                  className="sermon-play-symbol"
                  aria-hidden="true"
                >
                  <span>▶</span>
                </div>

                <span className="featured-sermon-caption">
                  NCCI SERMONS & TEACHINGS
                </span>
              </div>

              <div className="featured-sermon-content">
                <span className="sermon-content-label">
                  SERMON COLLECTION
                </span>

                <h3>
                  Messages from New Creation Chapel
                </h3>

                <p>
                  Explore available sermon recordings and
                  teachings through our official YouTube channel.
                  More messages will be featured here as the
                  digital library grows.
                </p>

                <a
                  href={youtubeChannel}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="button button-primary"
                >
                  EXPLORE SERMONS ON YOUTUBE →
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* SERMON LIBRARY */}
        <section
          className="section sermon-library-section"
          id="sermon-library"
        >
          <div className="container">
            <div className="sermons-section-heading">
              <div>
                <span className="section-label">
                  EXPLORE OUR LIBRARY
                </span>

                <h2 className="section-heading">
                  Sermons & Teachings
                </h2>

                <p className="section-description">
                  Discover messages to encourage your faith
                  and deepen your understanding of God's Word.
                </p>
              </div>
            </div>

            <div className="sermon-library-empty">
              <div
                className="sermon-library-icon"
                aria-hidden="true"
              >
                <span>♫</span>
              </div>

              <span className="sermon-content-label">
                SERMON LIBRARY
              </span>

              <h3>
                Our sermon collection is being prepared.
              </h3>

              <p>
                Sermon titles, recordings, speakers and
                publication dates will be added here as
                approved media becomes available.
              </p>

              <a
                href={youtubeChannel}
                target="_blank"
                rel="noopener noreferrer"
                className="sermon-text-link"
              >
                Visit our YouTube channel →
              </a>
            </div>
          </div>
        </section>

        {/* FACEBOOK LIVESTREAM */}
        <section className="section livestream-section">
          <div className="container livestream-grid">
            <div className="livestream-content">
              <span className="section-label">
                WORSHIP WITH US LIVE
              </span>

              <h2 className="section-heading">
                Join us wherever you are.
              </h2>

              <p className="section-description">
                You don't have to be physically present to
                participate in our online services. Join our
                Facebook community and watch our church services
                streamed live.
              </p>

              <a
                href={facebookPage}
                target="_blank"
                rel="noopener noreferrer"
                className="button button-primary"
              >
                WATCH ON FACEBOOK →
              </a>
            </div>

            <div className="livestream-panel">
              <a
                href={facebookPage}
                target="_blank"
                rel="noopener noreferrer"
                className="livestream-screen"
                aria-label="Visit NCCI Facebook page for livestreams"
              >
                <div
                  className="livestream-screen-icon"
                  aria-hidden="true"
                >
                  <span>▶</span>
                </div>

                <span className="livestream-screen-label">
                  NCCI FACEBOOK LIVE
                </span>
              </a>

              <div className="livestream-panel-footer">
                <div>
                  <strong>NCCI Live Services</strong>
                  <span>
                    Follow our Facebook page for livestream
                    announcements.
                  </span>
                </div>

                <span className="livestream-facebook-mark">
                  Facebook
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="sermons-cta">
          <div className="container sermons-cta-inner">
            <div>
              <span>KEEP GROWING</span>

              <h2>There is more to discover.</h2>

              <p>
                Connect with our church family and experience
                life at New Creation Chapel International.
              </p>
            </div>

            <a href="/visit" className="sermons-cta-button">
              PLAN YOUR VISIT →
            </a>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="site-footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <a href="/" className="brand footer-brand">
                <span className="brand-name">
                  NEW CREATION
                </span>

                <span className="brand-subtitle">
                  CHAPEL INTERNATIONAL
                </span>
              </a>

              <p className="footer-copy">
                Discover life. Experience purpose.
              </p>
            </div>

            <div>
              <h3 className="footer-heading">Explore</h3>

              <div className="footer-links">
                <a href="/about">About NCCI</a>
                <a href="/ministries">Our Ministries</a>
                <a href="/sermons">Sermons & Media</a>
                <a href="/events">Events</a>
              </div>
            </div>

            <div>
              <h3 className="footer-heading">Connect</h3>

              <div className="footer-links">
                <a href="/visit">Plan a Visit</a>
                <a href="/contact">Contact Us</a>
                <a href="/contact">Prayer & Counselling</a>
                <a
                  href={facebookPage}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Facebook
                </a>
              </div>
            </div>
          </div>

          <div className="footer-bottom">
            <p>
              © {new Date().getFullYear()} New Creation Chapel
              International. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
