
const navigation = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Sermons", href: "/sermons" },
  { label: "Ministries", href: "/ministries" },
  { label: "Events", href: "/events" },
  { label: "Contact", href: "/contact" },
];

const visitHighlights = [
  {
    number: "01",
    title: "A warm welcome",
    description:
      "You don't have to know everything or have everything figured out. Come as you are and experience a welcoming church family.",
  },
  {
    number: "02",
    title: "Meaningful worship",
    description:
      "Join us for a time of worship, prayer and the teaching of God's Word.",
  },
  {
    number: "03",
    title: "A place to belong",
    description:
      "Discover opportunities to connect with people, grow in faith and become part of our church community.",
  },
];

const serviceInformation = [
  {
    title: "Sunday Service",
    description:
      "Join the NCCI family for worship, fellowship and the teaching of God's Word.",
    time: "Schedule to be confirmed",
  },
  {
    title: "Midweek Gatherings",
    description:
      "Stay connected through our church's midweek services and gatherings.",
    time: "Schedule to be confirmed",
  },
];

export default function VisitPage() {
  return (
    <main>
      {/* HEADER */}
      <header className="site-header">
        <div className="container header-inner">
          <a href="/" className="brand" aria-label="NCCI homepage">
            <span className="brand-mark">NCCI</span>
            <span className="brand-text">
              <span className="brand-name">NEW CREATION CHAPEL</span>
              <span className="brand-subtitle">INTERNATIONAL</span>
            </span>
          </a>

          <nav className="desktop-nav" aria-label="Main navigation">
            {navigation.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>

          <a href="/visit" className="button button-primary header-cta">
            Plan a Visit
          </a>

          <details className="mobile-menu">
            <summary aria-label="Open navigation menu">
              <span className="menu-icon">
                <span />
                <span />
                <span />
              </span>
            </summary>

            <nav className="mobile-menu-panel" aria-label="Mobile navigation">
              {navigation.map((item) => (
                <a key={item.href} href={item.href}>
                  {item.label}
                </a>
              ))}
              <a href="/visit" className="mobile-visit-link">
                Plan a Visit
              </a>
            </nav>
          </details>
        </div>
      </header>

      {/* HERO */}
      <section className="visit-hero">
        <div className="container visit-hero-content">
          <span className="visit-eyebrow">
            YOU ARE WELCOME HERE
          </span>

          <h1>
            Your next chapter
            <span> could begin here.</span>
          </h1>

          <p>
            Whether you are visiting for the first time or looking
            for a church to call home, we would love to welcome you
            to New Creation Chapel International.
          </p>

          <div className="visit-hero-actions">
            <a
              href="#service-information"
              className="button button-primary"
            >
              Explore Our Services
            </a>

            <a
              href="#what-to-expect"
              className="button button-outline"
            >
              What to Expect
            </a>
          </div>

          <div className="visit-hero-note">
            <span className="visit-note-dot" />
            There is a place for you at NCCI.
          </div>
        </div>
      </section>

      {/* WELCOME SECTION */}
      <section className="section visit-welcome-section">
        <div className="container visit-welcome-grid">
          <div className="visit-welcome-copy">
            <span className="section-label">
              FIRST TIME AT NCCI?
            </span>

            <h2 className="section-heading">
              We look forward to meeting you.
            </h2>

            <p className="section-description">
              Visiting a new church can feel unfamiliar, but we
              want your experience at NCCI to be welcoming and
              meaningful. Our desire is to help you encounter
              God, build relationships and grow in faith.
            </p>

            <a href="/about" className="visit-text-link">
              Discover who we are <span>→</span>
            </a>
          </div>

          <div className="visit-welcome-panel">
            <div className="visit-welcome-panel-inner">
              <span className="visit-welcome-symbol">✦</span>

              <p className="visit-welcome-quote">
                A place to encounter God, experience His love
                and discover purpose.
              </p>

              <span className="visit-welcome-caption">
                NEW CREATION CHAPEL INTERNATIONAL
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* WHAT TO EXPECT */}
      <section
        className="section visit-expect-section"
        id="what-to-expect"
      >
        <div className="container">
          <div className="visit-section-heading">
            <span className="section-label">
              YOUR EXPERIENCE
            </span>

            <h2 className="section-heading">
              What to expect when you visit
            </h2>

            <p className="section-description">
              We want you to feel at home from the moment you arrive.
            </p>
          </div>

          <div className="visit-highlights-grid">
            {visitHighlights.map((item) => (
              <article
                className="visit-highlight-card"
                key={item.number}
              >
                <span className="visit-highlight-number">
                  {item.number}
                </span>

                <div className="visit-highlight-icon">✦</div>

                <h3>{item.title}</h3>

                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICE INFORMATION */}
      <section
        className="section visit-services-section"
        id="service-information"
      >
        <div className="container">
          <div className="visit-section-heading">
            <span className="section-label">
              JOIN US IN WORSHIP
            </span>

            <h2 className="section-heading">
              Gather with us
            </h2>

            <p className="section-description">
              There are opportunities to worship, learn God's Word
              and connect with the NCCI family.
            </p>
          </div>

          <div className="visit-services-grid">
            {serviceInformation.map((service) => (
              <article
                className="visit-service-card"
                key={service.title}
              >
                <span className="visit-service-symbol">✦</span>

                <h3>{service.title}</h3>

                <p>{service.description}</p>

                <div className="visit-service-time">
                  <span>Service schedule</span>
                  <strong>{service.time}</strong>
                </div>
              </article>
            ))}
          </div>

          <p className="visit-schedule-note">
            Please contact the church for the latest confirmed
            service times before making your visit.
          </p>
        </div>
      </section>

      {/* LOCATION */}
      <section className="section visit-location-section">
        <div className="container visit-location-grid">
          <div className="visit-location-copy">
            <span className="section-label">
              FIND US
            </span>

            <h2 className="section-heading">
              We would love to see you.
            </h2>

            <p className="section-description">
              Our headquarters is located at South Tesano,
              Accra, Ghana. Use the official Google Maps link
              below to find your way to us.
            </p>

            <div className="visit-location-detail">
              <span className="visit-location-icon">⌖</span>

              <div>
                <strong>New Creation Chapel International</strong>
                <span>South Tesano, Accra, Ghana</span>
              </div>
            </div>

            <a
              href="https://share.google/Q7XNan0s2TI8IA9JR"
              target="_blank"
              rel="noopener noreferrer"
              className="button button-primary visit-directions-button"
            >
              Get Directions <span>↗</span>
            </a>
          </div>

          <div className="visit-map-panel">
            <div className="visit-map-placeholder">
              <span className="visit-map-symbol">⌖</span>

              <h3>Visit NCCI</h3>

              <p>South Tesano, Accra, Ghana</p>

              <a
                href="https://share.google/Q7XNan0s2TI8IA9JR"
                target="_blank"
                rel="noopener noreferrer"
              >
                Open Google Maps ↗
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="visit-cta-section">
        <div className="container visit-cta-inner">
          <span className="visit-cta-eyebrow">
            WE CAN'T WAIT TO WELCOME YOU
          </span>

          <h2>
            Your place in the family
            <span> is waiting.</span>
          </h2>

          <p>
            Take the next step. Come worship with us and experience
            the NCCI family.
          </p>

          <div className="visit-cta-actions">
            <a href="/contact" className="button button-primary">
              Contact the Church
            </a>

            <a href="/ministries" className="button button-outline">
              Explore Our Ministries
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="site-footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-brand">
              <a href="/" className="brand">
                <span className="brand-mark">NCCI</span>

                <span className="brand-text">
                  <span className="brand-name">
                    NEW CREATION CHAPEL
                  </span>
                  <span className="brand-subtitle">
                    INTERNATIONAL
                  </span>
                </span>
              </a>

              <p className="footer-copy">
                Discover life. Experience purpose.
                A place to grow in faith and walk in God's purpose.
              </p>
            </div>

            <div>
              <h3 className="footer-heading">Explore</h3>

              <div className="footer-links">
                <a href="/">Home</a>
                <a href="/about">About NCCI</a>
                <a href="/sermons">Sermons & Media</a>
                <a href="/ministries">Ministries</a>
                <a href="/events">Events</a>
                <a href="/visit">Plan a Visit</a>
              </div>
            </div>

            <div>
              <h3 className="footer-heading">Connect</h3>

              <div className="footer-links">
                <a
                  href="https://www.facebook.com/newcreationchapel/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Facebook
                </a>

                <a
                  href="https://www.instagram.com/newcreationchapel/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Instagram
                </a>

                <a
                  href="https://www.youtube.com/@newcreationchapelinternati4210"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  YouTube
                </a>

                <a href="/contact">Contact Us</a>
              </div>
            </div>
          </div>

          <div className="footer-bottom">
            <p>
              © {new Date().getFullYear()} New Creation Chapel
              International. All rights reserved.
            </p>

            <span>Built to serve the NCCI family.</span>
          </div>
        </div>
      </footer>
    </main>
  );
}

