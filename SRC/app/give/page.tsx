
const navigation = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Sermons", href: "/sermons" },
  { label: "Ministries", href: "/ministries" },
  { label: "Events", href: "/events" },
  { label: "Contact", href: "/contact" },
];

const givingPrinciples = [
  {
    number: "01",
    title: "Give willingly",
    description:
      "Giving should come from a willing heart, offered freely and with gratitude.",
  },
  {
    number: "02",
    title: "Give cheerfully",
    description:
      "We believe generosity is an expression of love, gratitude and faith.",
  },
  {
    number: "03",
    title: "Give purposefully",
    description:
      "Your generosity can support ministry, service and the work of the church.",
  },
];

const givingFaqs = [
  {
    question: "How can I give to NCCI?",
    answer:
      "Official online giving options will be published here once the church confirms its approved payment channels.",
  },
  {
    question: "Can I give during a church service?",
    answer:
      "Yes. You may participate in the giving opportunities provided during church services.",
  },
  {
    question: "Will my giving information be secure?",
    answer:
      "When online giving is introduced, payment processing will use an approved payment provider and appropriate security measures.",
  },
  {
    question: "Can I give towards a specific ministry?",
    answer:
      "Please contact the church for guidance on approved giving arrangements and designated contributions.",
  },
];

export default function GivePage() {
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
      <section className="give-hero">
        <div className="container give-hero-content">
          <span className="give-eyebrow">
            GENEROSITY IS AN ACT OF WORSHIP
          </span>

          <h1>
            Giving with
            <span> purpose and gratitude.</span>
          </h1>

          <p>
            Your generosity helps support the work of ministry,
            strengthen the church community and make a meaningful
            difference in the lives of others.
          </p>

          <div className="give-hero-actions">
            <a href="#giving-information" className="button button-primary">
              Giving Information
            </a>

            <a href="#why-we-give" className="button button-outline">
              Why We Give
            </a>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="section give-intro-section" id="why-we-give">
        <div className="container give-intro-grid">
          <div>
            <span className="section-label">
              A HEART OF GENEROSITY
            </span>

            <h2 className="section-heading">
              Giving is more than a transaction.
            </h2>
          </div>

          <div className="give-intro-copy">
            <p>
              At New Creation Chapel International, we believe
              generosity is an important expression of gratitude
              and worship. It is an opportunity to participate
              in the work of God and serve others.
            </p>

            <p>
              Whether through financial giving, service, time
              or other acts of kindness, every expression of
              generosity can make a difference.
            </p>
          </div>
        </div>
      </section>

      {/* SCRIPTURE */}
      <section className="give-scripture-section">
        <div className="container give-scripture-inner">
          <span className="give-scripture-symbol">“</span>

          <blockquote>
            Every man according as he purposeth in his heart,
            so let him give; not grudgingly, or of necessity:
            for God loveth a cheerful giver.
          </blockquote>

          <span className="give-scripture-reference">
            2 CORINTHIANS 9:7 — KJV
          </span>
        </div>
      </section>

      {/* GIVING PRINCIPLES */}
      <section className="section give-principles-section">
        <div className="container">
          <div className="give-section-heading">
            <span className="section-label">
              THE HEART BEHIND GIVING
            </span>

            <h2 className="section-heading">
              A generous heart makes a difference.
            </h2>

            <p className="section-description">
              We encourage giving that is sincere, joyful
              and guided by faith.
            </p>
          </div>

          <div className="give-principles-grid">
            {givingPrinciples.map((principle) => (
              <article
                className="give-principle-card"
                key={principle.number}
              >
                <span className="give-principle-number">
                  {principle.number}
                </span>

                <div className="give-principle-symbol">✦</div>

                <h3>{principle.title}</h3>

                <p>{principle.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* GIVING INFORMATION */}
      <section
        className="section give-information-section"
        id="giving-information"
      >
        <div className="container give-information-grid">
          <div className="give-information-copy">
            <span className="section-label">
              WAYS TO GIVE
            </span>

            <h2 className="section-heading">
              Your generosity supports the work of ministry.
            </h2>

            <p className="section-description">
              We are preparing secure and convenient online
              giving options for members, partners and friends
              of New Creation Chapel International.
            </p>

            <div className="give-information-note">
              <span className="give-note-symbol">✓</span>

              <div>
                <strong>Official giving information</strong>

                <p>
                  Payment channels will only be published
                  after verification and approval by the church.
                </p>
              </div>
            </div>
          </div>

          <div className="give-secure-panel">
            <div className="give-secure-icon">✦</div>

            <span className="give-secure-eyebrow">
              ONLINE GIVING
            </span>

            <h3>Secure giving is coming soon.</h3>

            <p>
              Our online giving system is being prepared.
              In the meantime, please contact the church
              for approved giving arrangements.
            </p>

            <a href="/contact" className="button button-primary">
              Contact the Church
            </a>

            <span className="give-secure-footnote">
              Official payment details will be confirmed by NCCI.
            </span>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section give-faq-section">
        <div className="container">
          <div className="give-section-heading">
            <span className="section-label">
              NEED MORE INFORMATION?
            </span>

            <h2 className="section-heading">
              Frequently asked questions
            </h2>
          </div>

          <div className="give-faq-list">
            {givingFaqs.map((faq, index) => (
              <details className="give-faq-item" key={faq.question}>
                <summary>
                  <span>{faq.question}</span>
                  <span className="give-faq-toggle">
                    {index + 1}
                  </span>
                </summary>

                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="give-cta-section">
        <div className="container give-cta-inner">
          <span className="give-cta-eyebrow">
            NEW CREATION CHAPEL INTERNATIONAL
          </span>

          <h2>
            Together, we can
            <span> make a difference.</span>
          </h2>

          <p>
            Thank you for your heart of generosity and your
            commitment to the work of God's Kingdom.
          </p>

          <div className="give-cta-actions">
            <a href="/contact" className="button button-primary">
              Contact NCCI
            </a>

            <a href="/visit" className="button button-outline">
              Plan Your Visit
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

