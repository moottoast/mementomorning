import { useEffect, useState } from "react";
import { useDailyQuote } from "./hooks/useDailyQuote";
import type { DailyQuote } from "./quotes/quote";
import { QuotePage } from "./components/QuotePage";
import { PageShell } from "./components/PageShell";
import {
  AboutPage,
  FaqPage,
  MementoMoriPage,
  PrivacyPage,
} from "./pages/StaticPages";
import { getRouteByPath, normalizePath, publicRoutes } from "./seo/routes";
import { usePageMetadata } from "./seo/usePageMetadata";

function useCurrentPath() {
  const [path, setPath] = useState(() => normalizePath(window.location.pathname));

  useEffect(() => {
    function handleLocationChange() {
      setPath(normalizePath(window.location.pathname));
    }

    window.addEventListener("popstate", handleLocationChange);
    return () => window.removeEventListener("popstate", handleLocationChange);
  }, []);

  return path;
}

function HomePage({ initial }: { initial: DailyQuote | null }) {
  const daily = useDailyQuote(initial);

  if (!daily) {
    return (
      <PageShell centered>
        <h1 className="sr-only">Memento Morning</h1>
      </PageShell>
    );
  }

  return <QuotePage {...daily} />;
}

function NotFoundPage() {
  return (
    <PageShell centered>
      <div className="max-w-[600px]">
        <h1 className="text-3xl font-light tracking-normal text-primary">
          Page not found
        </h1>
        <p className="mt-6 leading-8 text-reflection">
          This page is not part of the public Memento Morning site.
        </p>
      </div>
    </PageShell>
  );
}

export default function App({
  initialQuote = null,
}: {
  initialQuote?: DailyQuote | null;
}) {
  const currentPath = useCurrentPath();
  const route = getRouteByPath(currentPath) ?? publicRoutes[0];

  usePageMetadata(route);

  if (currentPath === "/") {
    return <HomePage initial={initialQuote} />;
  }

  if (route.id === "about") {
    return (
      <PageShell>
        <AboutPage />
      </PageShell>
    );
  }

  if (route.id === "mementoMori") {
    return (
      <PageShell>
        <MementoMoriPage />
      </PageShell>
    );
  }

  if (route.id === "faq") {
    return (
      <PageShell>
        <FaqPage />
      </PageShell>
    );
  }

  if (route.id === "privacy") {
    return (
      <PageShell>
        <PrivacyPage />
      </PageShell>
    );
  }

  return <NotFoundPage />;
}
