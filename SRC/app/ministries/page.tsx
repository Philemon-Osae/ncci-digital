
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

const ministries = [
  {
    number: "01",
    name: "People Of Productivity",
    abbreviation: "POP",
    category: "Youth Ministry",
    description:
      "A ministry for young people to connect, grow in faith, discover purpose and make a meaningful impact in their generation.",
  },
  {
    number: "02",
    name: "Men's Fellowship",
    abbreviation: "MF",
    category: "Men's Ministry",
    description:
      "A fellowship providing opportunities for men to grow spiritually, build brotherhood and serve God and the church.",
  },
  {
    number: "03",
    name: "Women's Fellowship",
    abbreviation: "WF",
    category: "Women's Ministry",
    description:
      "A community encouraging women to grow in faith, strengthen one another and serve through Christian fellowship.",
  },
  {
    number: "04",
    name: "Voices of Creation",
    abbreviation: "VOC",
    category: "Church Choir",
    description:
      "The church choir, ministering through music, praise and worship to glorify God and lead the congregation in worship.",
  },
  {
    number: "05",
    name: "The Creation Fold",
    abbreviation: "TCF",
    category: "Singing Ministry",
    description:
      "A distinct singing group expressing faith and worship through music as part of the church's ministry life.",
  },
  {
    number: "06",
    name: "Creation Campus Ministry",
    abbreviation: "CCM",
    category: "Campus Ministry",
    description:
      "A campus ministry at the University of Ghana, Legon, connecting students through Christian fellowship and discipleship.",
  },
];

export default function MinistriesPage() {
  return (
    <>
      <SiteHeader activePath="/ministries" />

      <main className="ministries-page">
        {/* HERO */}
        <section className="ministries-hero">
          <div className="container ministries-hero-content">
            <p className="ministries-eyebrow">
              CONNECT · GROW · SERVE
            </p>

            <h1>
              Find your place.
              <br />
              <span>Grow together.</span>
            </h1>

            <p>
              Discover the ministries and fellowships of
              New Creation Chapel International. There is
              a place for you to connect, develop your faith
              and serve alongside others.
            </p>

            <div className="ministries-breadcrumb">
              <a href="/">Home</a>
              <span>/</span>
              <span>Ministries</span>
            </div>
          </div>
        </section>

        {/* INTRODUCTION */}
        <section className="section">
          <div className="container ministries-intro">
            <div>
              <p className="section-label">
                LIFE IN OUR CHURCH
              </p>

              <h2 className="section-heading">
                Faith grows stronger together.
              </h2>
            </div>

            <p className="section-description">
              Our ministries and fellowships provide
              opportunities to build relationships, grow
              spiritually and participate in the life of
              the church. Explore the different groups
              and discover where you can connect.
            </p>
          </div>
        </section>

        {/* MINISTRY DIRECTORY */}
        <section className="ministries-directory">
          <div className="container">
            <div className="ministries-directory-heading">
              <div>
                <p className="section-label">
                  OUR MINISTRY FAMILY
                </p>

                <h2 className="section-heading">
                  Discover our ministries.
                </h2>
              </div>

              <p className="section-description">
                Six ministry groups. One church family.
              </p>
            </div>

            <div className="ministries-card-grid">
              {ministries.map((ministry) => (
                <article
                  className="ministry-feature-card"
                  key={ministry.number}
                >
                  <div className="ministry-image">
                    <span className="ministry-image-number">
                      {ministry.number}
                    </span>

                    <span className="ministry-image-abbreviation">
                      {ministry.abbreviation}
                    </span>

                    <span className="ministry-image-caption">
                      NEW CREATION CHAPEL INTERNATIONAL
                    </span>
                  </div>

                  <div className="ministry-feature-content">
                    <p className="ministry-category">
                      {ministry.category}
                    </p>

                    <h3>{ministry.name}</h3>

                    <p className="ministry-abbreviation">
                      {ministry.abbreviation}
                    </p>

                    <p className="ministry-description">
                      {ministry.description}
                    </p>

                    <a
                      href="/contact"
                      className="ministry-discover-link"
                    >
                      ENQUIRE ABOUT THIS MINISTRY
                      <span>→</span>
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* GET INVOLVED */}
        <section className="ministries-involvement">
          <div className="container ministries-involvement-inner">
            <div>
              <p className="section-label">
                TAKE YOUR NEXT STEP
              </p>

              <h2>
                Ready to get connected?
              </h2>

              <p>
                We would love to help you find a ministry
                where you can build relationships, grow
                in faith and become more involved in
                church life.
              </p>
            </div>

            <div className="ministries-involvement-actions">
              <a
                href="/contact"
                className="button button-primary"
              >
                GET IN TOUCH →
              </a>

              <a
                href="/visit"
                className="button button-outline"
              >
                PLAN A VISIT
              </a>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
