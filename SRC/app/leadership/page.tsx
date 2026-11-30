import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

const leadershipGroups = [
  {
    number: "01",
    title: "Pastoral Leadership",
    description:
      "Meet the pastors who provide spiritual guidance, biblical teaching, pastoral care and leadership within New Creation Chapel International.",
    roles: [
      "Sub-Pastors",
      "Associate Pastors",
      "Other Pastoral Leaders",
    ],
  },
  {
    number: "02",
    title: "Department & Ministry Leaders",
    description:
      "Our departments and ministries serve different areas of church life, helping members discover their gifts and contribute to the work of the ministry.",
    roles: [
      "Department Heads",
      "Ministry Leaders",
      "Fellowship Leaders",
    ],
  },
  {
    number: "03",
    title: "Administrative Leadership",
    description:
      "The administrative team supports the organisation, coordination and day-to-day operations of the church.",
    roles: [
      "Church Administrators",
      "Administrative Officers",
      "Other Appointed Leaders",
    ],
  },
];

export default function LeadershipPage() {
  return (
    <>
      <SiteHeader activePath="/leadership" />

      <main>
        {/* HERO */}
        <section className="leadership-hero">
          <div className="container leadership-hero-content">
            <span className="leadership-eyebrow">
              NEW CREATION CHAPEL INTERNATIONAL
            </span>

            <h1>
              Leadership
              <span> That Serves With Purpose.</span>
            </h1>

            <p>
              Meet the people entrusted with leading,
              serving and guiding the NCCI family in faith,
              unity and purpose.
            </p>

            <a
              href="#leadership-directory"
              className="button button-primary"
            >
              Explore Our Leadership
            </a>
          </div>
        </section>

        {/* INTRODUCTION */}
        <section className="section leadership-intro">
          <div className="container leadership-intro-grid">
            <div>
              <span className="section-label">
                SERVING THE HOUSE
              </span>

              <h2 className="section-heading">
                Leadership Is a Calling to Serve.
              </h2>
            </div>

            <div className="leadership-intro-copy">
              <p>
                At New Creation Chapel International,
                leadership is an opportunity to serve God
                and His people. Our leaders help provide
                spiritual direction, encourage growth and
                support the vision and work of the church.
              </p>

              <p>
                We are committed to building a Christ-centred
                community where every member can grow,
                discover purpose and make a meaningful
                contribution.
              </p>
            </div>
          </div>
        </section>

        {/* GENERAL OVERSEER */}
        <section className="leadership-overseer-section">
          <div className="container">
            <div className="leadership-section-heading">
              <span className="section-label">
                SPIRITUAL OVERSIGHT
              </span>

              <h2 className="section-heading">
                General Overseer
              </h2>

              <p className="section-description">
                Providing spiritual direction and oversight
                for the ministry.
              </p>
            </div>

            <div className="leadership-overseer-card">
              <div className="leadership-overseer-visual">
                <div className="leadership-photo-placeholder">
                  <span aria-hidden="true">NCCI</span>
                  <p>Official portrait coming soon</p>
                </div>
              </div>

              <div className="leadership-overseer-content">
                <span className="leadership-role-label">
                  GENERAL OVERSEER / SENIOR PASTOR
                </span>

                <h3>Profile Coming Soon</h3>

                <p>
                  The official profile, photograph and
                  biography of the General Overseer will
                  be published after confirmation and
                  approval by the church.
                </p>

                <span className="leadership-verification-note">
                  Official information pending verification
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* OTHER LEADERSHIP GROUPS */}
        <section
          className="section leadership-directory"
          id="leadership-directory"
        >
          <div className="container">
            <div className="leadership-section-heading">
              <span className="section-label">
                THE PEOPLE WHO SERVE
              </span>

              <h2 className="section-heading">
                Our Leadership Team
              </h2>

              <p className="section-description">
                NCCI is supported by leaders serving across
                different areas of church life.
              </p>
            </div>

            <div className="leadership-groups-grid">
              {leadershipGroups.map((group) => (
                <article
                  className="leadership-group-card"
                  key={group.number}
                >
                  <span className="leadership-group-number">
                    {group.number}
                  </span>

                  <h3>{group.title}</h3>

                  <p>{group.description}</p>

                  <div className="leadership-role-list">
                    {group.roles.map((role) => (
                      <span key={role}>
                        {role}
                      </span>
                    ))}
                  </div>

                  <div className="leadership-group-footer">
                    Profiles will be published after
                    official confirmation.
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* LEADERSHIP PRINCIPLE */}
        <section className="leadership-principle">
          <div className="container leadership-principle-inner">
            <span className="section-label">
              OUR COMMITMENT
            </span>

            <h2>
              "But he that is greatest among you shall
              be your servant."
            </h2>

            <p>Matthew 23:11 (KJV)</p>
          </div>
        </section>

        {/* CONTACT CTA */}
        <section className="leadership-cta">
          <div className="container leadership-cta-inner">
            <div>
              <span className="section-label">
                CONNECT WITH NCCI
              </span>

              <h2>Would You Like to Reach Our Church?</h2>

              <p>
                For leadership enquiries, ministry
                information or general assistance,
                please get in touch with us.
              </p>
            </div>

            <div className="leadership-cta-actions">
              <a
                href="/contact"
                className="button button-primary"
              >
                Contact the Church
              </a>

              <a
                href="/visit"
                className="button button-outline"
              >
                Plan a Visit
              </a>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
