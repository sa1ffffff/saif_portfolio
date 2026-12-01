import { links } from "@/lib/site";

export function Header() {
  return (
    <header className="header">
      {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- full navigation, so the view transition runs */}
      <a href="/" className="header-name">Saifullah Waseem</a>
      <nav aria-label="Main">
        <a href={links.resume}>Résumé</a>
        <a href={links.github}>GitHub</a>
        <a href={links.email}>Email</a>
      </nav>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="footer" id="contact">
      <p>
        I study computer science at NUST in Islamabad and I’m open to internships and engineering roles.
        Write to <a href={links.email}>saifullahwasim1@gmail.com</a>.
      </p>
      <nav aria-label="Elsewhere">
        <a href={links.github}>GitHub</a>
        <a href={links.linkedin}>LinkedIn</a>
        <a href={links.resume}>Résumé</a>
      </nav>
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
