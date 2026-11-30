
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

export default function EventsPage() {
  return (
    <>
      <SiteHeader activePath="/events" />

      <main>
        {/* EVENTS HERO */}
        <section className="events-hero">
          <div className="container events-hero-content">
            <span className="events-eyebrow">
              LIFE AT NEW CREATION CHAPEL
            </span>

            <h1>
              Gather. Grow.
              <span> Celebrate.</span>
            </h1>

            <p>
              Discover the gatherings, programmes and special moments
              that bring our church family together in worship,
              fellowship and purpose.
            </p>

            <a
              href="#upcoming-events"
              className="button button-primary"
            >
              EXPLORE EVENTS
            </a>

            <div className="events-breadcrumb">
              <a href="/">Home</a>
              <span>/</span>
              <span>Events</span>
            </div>
          </div>
        </section>

        {/* INTRODUCTION */}
        <section className="section events-intro">
          <div className="container events-intro-inner">
            <div>
              <span className="section-label">
                BE PART OF IT
              </span>

              <h2 className="section-heading">
                There is always room for you.
              </h2>
            </div>

            <p className="section-description">
              From worship gatherings to special church programmes,
              every gathering is an opportunity to connect with God,
              build meaningful relationships and grow together.
              Check this page for upcoming events and announcements.
            </p>
          </div>
        </section>

        {/* UPCOMING EVENTS */}
        <section
          className="section events-listing"
          id="upcoming-events"
        >
          <div className="container">
            <div className="events-section-heading">
              <div>
                <span className="section-label">
                  WHAT'S HAPPENING
                </span>

                <h2 className="section-heading">
                  Upcoming Events
                </h2>

                <p className="section-description">
                  Stay connected with upcoming gatherings and
                  special programmes at NCCI.
                </p>
              </div>
            </div>

            <div className="events-empty-state">
              <div
                className="events-empty-icon"
                aria-hidden="true"
              >
                <span>✦</span>
              </div>

              <span className="events-empty-label">
                STAY CONNECTED
              </span>

              <h3>
                New events will be announced here.
              </h3>

              <p>
                We are preparing this space for upcoming church
                programmes and special gatherings. Please check
                back for confirmed dates and details.
              </p>

              <a
                href="/contact"
                className="button button-outline"
              >
                CONTACT THE CHURCH
              </a>
            </div>
          </div>
        </section>

        {/* EVENT INFORMATION */}
        <section className="section events-info-section">
          <div className="container">
            <div className="events-info-grid">
              <div className="events-info-copy">
                <span className="section-label">
                  STAY IN THE KNOW
                </span>

                <h2 className="section-heading">
                  Don't miss what is happening.
                </h2>

                <p className="section-description">
                  Keep checking this page for event announcements,
                  programme information and updates from New Creation
                  Chapel International.
                </p>

                <a
                  href="/contact"
                  className="button button-primary"
                >
                  GET IN TOUCH
                </a>
              </div>

              <div className="events-info-panel">
                <div className="events-info-symbol">
                  NCCI
                </div>

                <h3>One church. One family.</h3>

                <p>
                  Growing together in faith, fellowship and purpose.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* VISITOR CTA */}
        <section className="events-visit-cta">
          <div className="container events-visit-inner">
            <div>
              <span>YOU ARE WELCOME HERE</span>

              <h2>We would love to see you.</h2>

              <p>
                Whether it is your first visit or you are coming
                back, there is a place for you at NCCI.
              </p>
            </div>

            <a
              href="/visit"
              className="button events-visit-button"
            >
              PLAN YOUR VISIT →
            </a>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
