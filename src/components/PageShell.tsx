import type { ReactNode } from "react";
import { Footer } from "./Footer";

export function PageShell({
  children,
  centered = false,
}: {
  children: ReactNode;
  centered?: boolean;
}) {
  return (
    <div className="min-h-screen bg-bg font-sans text-primary flex flex-col">
      <main
        className={
          centered
            ? "flex-1 flex flex-col items-center justify-center px-6 py-10 text-center sm:px-8"
            : "flex-1 px-6 py-10 sm:px-8"
        }
      >
        {children}
      </main>
      <Footer />
    </div>
  );
}
