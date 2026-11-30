
import Image from "next/image";

type SiteHeaderProps = {
  activePath?: string;
};

const navigation = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Leadership", href: "/leadership" },
  { label: "Sermons", href: "/sermons" },
  { label: "Ministries", href: "/ministries" },
  { label: "Events", href: "/events" },
  { label: "Give", href: "/give" },
  { label: "Contact", href: "/contact" },
];

export default function SiteHeader({
  activePath = "",
}: SiteHeaderProps) {
  return (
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
            priority={activePath === "/"}
            className="brand-logo"
          />
        </a>

        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={
                activePath === item.href ? "active-link" : ""
              }
              aria-current={
                activePath === item.href ? "page" : undefined
              }
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href="/visit"
          className="button button-primary header-cta"
        >
          Plan a Visit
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
              <a
                key={item.href}
                href={item.href}
                className={
                  activePath === item.href ? "active-link" : ""
                }
                aria-current={
                  activePath === item.href ? "page" : undefined
                }
              >
                {item.label}
              </a>
            ))}

            <a href="/visit" className="mobile-visit-link">
              Plan a Visit →
            </a>
          </nav>
        </details>
      </div>
    </header>
  );
}
