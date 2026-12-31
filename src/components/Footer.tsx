import { GITHUB_URL } from "../seo/routes";
import { Link } from "./Link";

export function Footer() {
  return (
    <footer className="max-w-[640px] text-[1.0625rem] leading-relaxed text-secondary">
      <nav
        aria-label="Footer"
        className="mb-3 flex flex-wrap gap-x-5"
      >
        <Link className="quiet-link" href="/about">
          About
        </Link>
        <Link className="quiet-link" href="/memento-mori">
          Memento Mori
        </Link>
        <Link className="quiet-link" href="/faq">
          FAQ
        </Link>
        <Link className="quiet-link" href="/privacy">
          Privacy
        </Link>
        <a
          className="quiet-link"
          href={GITHUB_URL}
          rel="noreferrer"
          target="_blank"
        >
          GitHub
        </a>
      </nav>
      <p>
        Made with ♥ by{" "}
        <a
          className="underline decoration-1 underline-offset-4 hover:text-primary"
          href="https://13gne.com"
          rel="noreferrer"
          target="_blank"
        >
          13 Guys Named Ed
        </a>{" "}
        in sunny Clearwater, Florida
      </p>
    </footer>
  );
}
