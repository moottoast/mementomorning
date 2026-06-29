import { GITHUB_URL } from "../seo/routes";
import { Link } from "./Link";

export function Footer() {
  return (
    <footer className="px-6 py-8 text-center text-xs text-secondary tracking-wide leading-relaxed sm:px-8">
      <nav
        aria-label="Footer"
        className="mb-4 flex flex-wrap justify-center gap-x-4 gap-y-2"
      >
        <Link className="transition hover:text-primary" href="/about">
          About
        </Link>
        <Link className="transition hover:text-primary" href="/memento-mori">
          Memento Mori
        </Link>
        <Link className="transition hover:text-primary" href="/faq">
          FAQ
        </Link>
        <Link className="transition hover:text-primary" href="/privacy">
          Privacy
        </Link>
        <a
          className="transition hover:text-primary"
          href={GITHUB_URL}
          rel="noreferrer"
          target="_blank"
        >
          GitHub
        </a>
      </nav>
      <p>Memento Morning · A quiet daily practice</p>
      <p>
        Made with <span className="text-heart">♥</span> by 13 Guys Named Ed in
        sunny Clearwater, Florida
      </p>
    </footer>
  );
}
