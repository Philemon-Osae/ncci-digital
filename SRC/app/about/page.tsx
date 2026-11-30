
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

const churchValues = [
  {
    number: "01",
    title: "Faith",
    description:
      "A life centred on faith in God and a commitment to His Word.",
  },
  {
    number: "02",
    title: "Worship",
    description:
      "Honouring God through worship, prayer and a life devoted to Him.",
  },
  {
    number: "03",
    title: "Fellowship",
    description:
      "Growing together in Christ through genuine Christian community.",
  },
  {
    number: "04",
    title: "Purpose",
    description:
      "Encouraging people to discover and live out their God-given purpose.",
  },
];

export default function AboutPage() {
  return (
    <>
      <SiteHeader activePath="/about" />

      <main className="about-page">
        {/* PAGE HERO */}
        <section className="about-hero">
          <div className="container about-hero-content">
            <p className="about-eyebrow">
              NEW CREATION CHAPEL INTERNATIONAL
            </p>

            <h1>
              Get to know <span>NCCI.</span>
            </h1>

            <p>
              Discover our church, our community and the
              values that shape our journey of faith.
            </p>

            <div className="about-breadcrumb">
              <a href="/">Home</a>
              <span>/</span>
              <span>About NCCI</span>
            </div>
          </div>
        </section>

        {/* INTRODUCTION */}
        <section className="section">
          <div className="container about-intro-grid">
            <div>
              <p className="section-label">
                WELCOME TO OUR CHURCH
              </p>

              <h2 className="section-heading">
                A family growing together in Christ.
              </h2>
            </div>

            <div className="about-intro-copy">
              <p>
                New Creation Chapel International is a
                Christian church community with its
                headquarters in South Tesano, Accra, Ghana.
              </p>

              <p>
                We welcome people to come together in
                worship, grow in faith, study God's Word
                and build meaningful relationships through
                Christian fellowship.
              </p>

              <p>
                Whether you are exploring Christianity,
                looking for a church family or seeking
                to deepen your walk with God, you are
                welcome to connect with us.
              </p>
            </div>
          </div>
        </section>

        {/* CHURCH IDENTITY */}
        <section className="about-identity-section">
          <div className="container">
            <div className="about-section-heading">
              <p className="section-label">OUR IDENTITY</p>

              <h2 className="section-heading">
                What shapes our journey.
              </h2>

              <p className="section-description">
                The values below provide an introductory
                expression of the themes represented on
                this website. The church's official
                statements will be published here after
                confirmation.
              </p>
            </div>

            <div className="about-values-grid">
              {churchValues.map((value) => (
                <article
                  className="about-value-card"
                  key={value.number}
                >
                  <span>{value.number}</span>
                  <h3>{value.title}</h3>
                  <p>{value.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* VISION AND MISSION */}
        <section className="section">
          <div className="container">
            <div className="about-section-heading">
              <p className="section-label">
                OUR DIRECTION
              </p>

              <h2 className="section-heading">
                Vision and mission.
              </h2>

              <p className="section-description">
                These are important parts of NCCI's identity.
                We will publish the official church-approved
                wording here.
              </p>
            </div>

            <div className="about-statement-grid">
              <article className="about-statement-card">
                <span className="about-card-label">
                  OUR VISION
                </span>

                <h3>The vision of NCCI</h3>

                <p>
                  Official vision statement to be provided
                  and approved by church leadership.
                </p>

                <span className="about-pending">
                  Awaiting official statement
                </span>
              </article>

              <article className="about-statement-card">
                <span className="about-card-label">
                  OUR MISSION
                </span>

                <h3>The mission of NCCI</h3>

                <p>
                  Official mission statement to be provided
                  and approved by church leadership.
                </p>

                <span className="about-pending">
                  Awaiting official statement
                </span>
              </article>
            </div>
          </div>
        </section>

        {/* LEADERSHIP */}
        <section className="about-leadership-section">
          <div className="container about-leadership-grid">
            <div>
              <p className="section-label">
                CHURCH LEADERSHIP
              </p>

              <h2 className="section-heading">
                Leadership and spiritual guidance.
              </h2>

              <p className="section-description">
                NCCI's leadership team serves the church
                community through spiritual guidance,
                ministry and service.
              </p>

              <p className="about-leadership-note">
                Official leadership profiles, photographs,
                titles and biographies will be added after
                confirmation by the church.
              </p>

              <a
                href="/leadership"
                className="button button-primary"
              >
                MEET OUR LEADERS →
              </a>
            </div>

            <div className="about-leadership-placeholder">
              <div className="about-leadership-symbol">
                NCCI
              </div>

              <p>CHURCH LEADERSHIP</p>

              <span>
                Official profiles coming soon
              </span>
            </div>
          </div>
        </section>

        {/* OUR MINISTRIES */}
        <section className="section">
          <div className="container">
            <div className="about-section-heading">
              <p className="section-label">
                LIFE IN OUR CHURCH
              </p>

              <h2 className="section-heading">
                Find your place in the family.
              </h2>

              <p className="section-description">
                Our church ministries and fellowships
                provide opportunities to connect, serve
                and grow together.
              </p>
            </div>

            <div className="about-ministry-list">
              <a href="/ministries">
                <span>01</span>
                <strong>People Of Productivity</strong>
                <span>Explore ministry →</span>
              </a>

              <a href="/ministries">
                <span>02</span>
                <strong>Men's Fellowship</strong>
                <span>Explore ministry →</span>
              </a>

              <a href="/ministries">
                <span>03</span>
                <strong>Women's Fellowship</strong>
                <span>Explore ministry →</span>
              </a>

              <a href="/ministries">
                <span>04</span>
                <strong>Voices of Creation</strong>
                <span>Explore ministry →</span>
              </a>

              <a href="/ministries">
                <span>05</span>
                <strong>The Creation Fold</strong>
                <span>Explore ministry →</span>
              </a>

              <a href="/ministries">
                <span>06</span>
                <strong>Creation Campus Ministry</strong>
                <span>Explore ministry →</span>
              </a>
            </div>

            <div className="about-center-action">
              <a
                href="/ministries"
                className="button button-primary"
              >
                EXPLORE OUR MINISTRIES →
              </a>
            </div>
          </div>
        </section>

        {/* VISIT CTA */}
        <section className="about-cta">
          <div className="container">
            <p className="section-label">
              YOU ARE WELCOME HERE
            </p>

            <h2>
              There is a place for you at NCCI.
            </h2>

            <p>
              We would love to welcome you to worship
              with us at our headquarters in South
              Tesano, Accra.
            </p>

            <div className="about-cta-actions">
              <a
                href="/visit"
                className="button button-primary"
              >
                PLAN YOUR VISIT →
              </a>

              <a
                href="/contact"
                className="button button-outline"
              >
                CONTACT US
              </a>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
