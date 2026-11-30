
const navigation = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Sermons", href: "/sermons" },
  { label: "Ministries", href: "/ministries" },
  { label: "Events", href: "/events" },
  { label: "Contact", href: "/contact" },
];

const contactChannels = [
  {
    number: "01",
    title: "Facebook",
    description:
      "Connect with NCCI, follow church updates and reach out through our official Facebook page.",
    label: "Visit Facebook",
    href: "https://www.facebook.com/newcreationchapel/",
  },
  {
    number: "02",
    title: "Instagram",
    description:
      "Stay connected with moments, updates and activities from our church community.",
    label: "Follow on Instagram",
    href: "https://www.instagram.com/newcreationchapel/",
  },
  {
    number: "03",
    title: "YouTube",
    description:
      "Watch recorded sermons, teachings and other media from New Creation Chapel International.",
    label: "Visit YouTube",
    href: "https://www.youtube.com/@newcreationchapelinternati4210",
  },
];

const supportOptions = [
  {
    number: "01",
    title: "Prayer Support",
    description:
      "If you have a prayer need, we would be glad to stand with you in prayer.",
  },
  {
    number: "02",
    title: "Pastoral Support",
    description:
      "If you need spiritual guidance or pastoral care, you can reach out to the church.",
  },
  {
    number: "03",
    title: "General Enquiries",
    description:
      "Have a question about our services, ministries or church activities? Get in touch with us.",
  },
];

export default function ContactPage() {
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
              <a
                key={item.href}
                href={item.href}
                className={item.href === "/contact" ? "active-link" : ""}
              >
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
      <section className="contact-hero">
        <div className="container contact-hero-content">
          <span className="contact-eyebrow">
            WE WOULD LOVE TO HEAR FROM YOU
          </span>

          <h1>
            Let's connect.
            <span> We're here for you.</span>
          </h1>

          <p>
            Whether you have a question, need prayer, want to
            connect with our church family or simply want to say
            hello, New Creation Chapel International welcomes you.
          </p>

          <div className="contact-hero-actions">
            <a href="#contact-channels" className="button button-primary">
              Get in Touch
            </a>

            <a href="#prayer-support" className="button button-outline">
              Request Prayer
            </a>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="section contact-intro-section">
        <div className="container contact-intro">
          <span className="section-label">LET'S STAY CONNECTED</span>

          <h2 className="section-heading">
            You don't have to walk alone.
          </h2>

          <p className="section-description">
            At NCCI, we believe in the importance of faith,
            fellowship and genuine relationships. Whatever brings
            you here, we would be glad to connect with you.
          </p>
        </div>
      </section>

      {/* CONTACT CHANNELS */}
      <section
        className="section contact-channels-section"
        id="contact-channels"
      >
        <div className="container">
          <div className="contact-section-heading">
            <span className="section-label">CONNECT WITH NCCI</span>

            <h2 className="section-heading">
              Find us online
            </h2>

            <p className="section-description">
              Follow our official platforms to stay informed
              and connected with the church.
            </p>
          </div>

          <div className="contact-channel-grid">
            {contactChannels.map((channel) => (
              <article className="contact-channel-card" key={channel.number}>
                <span className="contact-channel-number">
                  {channel.number}
                </span>

                <div className="contact-channel-symbol">✦</div>

                <h3>{channel.title}</h3>

                <p>{channel.description}</p>

                <a
                  href={channel.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-channel-link"
                >
                  {channel.label} <span>↗</span>
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* PRAYER AND PASTORAL SUPPORT */}
      <section
        className="section contact-prayer-section"
        id="prayer-support"
      >
        <div className="container contact-prayer-grid">
          <div className="contact-prayer-copy">
            <span className="section-label">WE ARE HERE FOR YOU</span>

            <h2 className="section-heading">
              How can we stand with you?
            </h2>

            <p className="section-description">
              Life brings different seasons and challenges.
              Whether you need prayer, pastoral support or
              information about the church, we want you to know
              that you are welcome to reach out.
            </p>

            <div className="contact-prayer-verse">
              <span className="contact-verse-symbol">“</span>

              <blockquote>
                Be careful for nothing; but in every thing by
                prayer and supplication with thanksgiving let
                your requests be made known unto God.
              </blockquote>

              <span className="contact-verse-reference">
                PHILIPPIANS 4:6 (KJV)
              </span>
            </div>
          </div>

          <div className="contact-prayer-panel">
            <span className="contact-panel-eyebrow">
              WE CARE ABOUT YOU
            </span>

            <h3>How may we help?</h3>

            <div className="contact-support-list">
              {supportOptions.map((option) => (
                <article className="contact-support-item" key={option.number}>
                  <span>{option.number}</span>

                  <div>
                    <h4>{option.title}</h4>
                    <p>{option.description}</p>
                  </div>
                </article>
              ))}
            </div>

            <a
              href="https://www.facebook.com/newcreationchapel/"
              target="_blank"
              rel="noopener noreferrer"
              className="button button-primary contact-prayer-button"
            >
              Reach Out to NCCI
            </a>

            <p className="contact-privacy-note">
              A private prayer request channel will be available
              when our secure church communication system is ready.
            </p>
          </div>
        </div>
      </section>

      {/* LOCATION */}
      <section className="section contact-location-section">
        <div className="container contact-location-inner">
          <div className="contact-location-copy">
            <span className="section-label">COME AND SEE US</span>

            <h2 className="section-heading">
              Visit our headquarters.
            </h2>

            <p className="section-description">
              We would be delighted to welcome you in person
              at New Creation Chapel International.
            </p>

            <div className="contact-address">
              <span className="contact-address-symbol">⌖</span>

              <div>
                <strong>New Creation Chapel International</strong>
                <span>South Tesano, Accra, Ghana</span>
              </div>
            </div>

            <a
              href="https://share.google/Q7XNan0s2TI8IA9JR"
              target="_blank"
              rel="noopener noreferrer"
              className="button button-primary"
            >
              Get Directions ↗
            </a>
          </div>

          <div className="contact-location-visual">
            <div className="contact-location-visual-inner">
              <span className="contact-location-icon">⌖</span>

              <span className="contact-location-label">
                NEW CREATION CHAPEL INTERNATIONAL
              </span>

              <h3>We look forward to welcoming you.</h3>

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
      <section className="contact-cta-section">
        <div className="container contact-cta-inner">
          <span className="contact-cta-eyebrow">
            NEW CREATION CHAPEL INTERNATIONAL
          </span>

          <h2>
            There is a place
            <span> for you here.</span>
          </h2>

          <p>
            Take a step towards fellowship, spiritual growth
            and a deeper walk with God.
          </p>

          <div className="contact-cta-actions">
            <a href="/visit" className="button button-primary">
              Plan Your Visit
            </a>

            <a href="/ministries" className="button button-outline">
              Explore Ministries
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
