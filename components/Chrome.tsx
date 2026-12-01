import { links } from "@/lib/site";

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-row">
        <p>Saifullah Waseem, Islamabad</p>
        <nav aria-label="Elsewhere">
          <a href={links.github}>GitHub</a>
          <a href={links.linkedin}>LinkedIn</a>
          <a href={links.email}>Email</a>
        </nav>
      </div>
    </footer>
  );
}

export function Arrow() {
  return (
    <svg className="arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path d="M6 18 18 6M8.5 6H18v9.5" />
    </svg>
  );
}
