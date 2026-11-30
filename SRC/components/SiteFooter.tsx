
const exploreLinks = [
  { label: "Home", href: "/" },
  { label: "About NCCI", href: "/about" },
  { label: "Leadership", href: "/leadership" },
  { label: "Sermons & Media", href: "/sermons" },
  { label: "Ministries", href: "/ministries" },
  { label: "Events", href: "/events" },
  { label: "Plan a Visit", href: "/visit" },
  { label: "Give", href: "/give" },
];

const socialLinks = [
  {
    label: "Facebook",
    href: "https://share.google/WJ8zla5i4SvISXixx",
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/newcreationchapel/",
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/@newcreationchapelinternati4210",
  },
];

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          {/* CHURCH BRAND */}
          <div className="footer-brand">
            <a
              href="/"
              className="brand"
              aria-label="NCCI homepage"
            >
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
              A place to grow in faith, build meaningful
              relationships and walk in God's purpose.
            </p>
          </div>

          {/* EXPLORE */}
          <div>
            <h3 className="footer-heading">Explore</h3>

            <div className="footer-links">
              {exploreLinks.map((link) => (
                <a key={link.href} href={link.href}>
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* CONNECT */}
          <div>
            <h3 className="footer-heading">Connect With Us</h3>

            <div className="footer-links">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {link.label}
                </a>
              ))}

              <a href="/contact">Contact Us</a>
            </div>
          </div>
        </div>

        {/* COPYRIGHT */}
        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} New Creation Chapel
            International. All rights reserved.
          </p>

          <span>Built to serve the NCCI family.</span>
        </div>
      </div>
    </footer>
  );
}
