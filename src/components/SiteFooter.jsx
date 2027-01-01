import { secondaryLinks } from "../content/links";

export function SiteFooter({ profile }) {
  return (
    <footer className="pf-site-footer">
      <p>
        © {new Date().getFullYear()} {profile.name}
      </p>
      <nav aria-label="Elsewhere">
        {secondaryLinks.map((link) => (
          <a
            key={link.id}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
          >
            {link.label}
          </a>
        ))}
      </nav>
    </footer>
  );
}
