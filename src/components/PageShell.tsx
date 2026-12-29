import type { ReactNode } from "react";
import { Footer } from "./Footer";
import { Link } from "./Link";

export function PageShell({ children }: { children: ReactNode }) {
  return (
    <div className="page-margins flex min-h-svh flex-col pb-10 pt-4 sm:pt-11">
      <Link className="quiet-link self-start text-[1.0625rem]" href="/">
        Memento Morning
      </Link>
      <main className="flex-1 pb-20 pt-10 sm:pt-14">{children}</main>
      <Footer />
    </div>
  );
}
