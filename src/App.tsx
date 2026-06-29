import { useEffect, useState } from "react";
import { useQuote } from "./hooks/useQuote";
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

function HomePage() {
  const { quote, loading, error } = useQuote();

  if (loading) {
    return (
      <PageShell centered>
        <h1 className="sr-only">Memento Morning</h1>
        <p className="text-secondary text-sm tracking-wide" role="status">
          ...
        </p>
      </PageShell>
    );
  }

  if (error || !quote) {
    return (
      <PageShell centered>
        <h1 className="sr-only">Memento Morning</h1>
        <p className="text-[1.75rem] leading-[1.7] font-light max-w-[600px] text-primary">
          "Begin at once to live, and count each separate day as a separate life."
        </p>
        <p className="text-sm text-secondary mt-8">Seneca</p>
      </PageShell>
    );
  }

  return <QuotePage quote={quote} />;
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

export default function App() {
  const currentPath = useCurrentPath();
  const route = getRouteByPath(currentPath) ?? publicRoutes[0];

  usePageMetadata(route);

  if (currentPath === "/") {
    return <HomePage />;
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
