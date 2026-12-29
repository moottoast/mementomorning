import { useEffect, useRef, useState } from "react";
import { useDailyQuote } from "./hooks/useDailyQuote";
import { morph } from "./morph";
import type { DailyQuote } from "./quotes/quote";
import { DatePicker } from "./components/DatePicker";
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

function loadDays() {
  return import("./quotes/days");
}

function HomePage({ initial }: { initial: DailyQuote | null }) {
  const daily = useDailyQuote(initial);
  // A day picked from the list, kept until a new day starts.
  const [picked, setPicked] = useState<{ on: string; day: DailyQuote }>();
  const [days, setDays] = useState<DailyQuote[]>();
  const dateButton = useRef<HTMLButtonElement>(null);

  if (!daily) {
    return (
      <main className="min-h-svh">
        <h1 className="sr-only">Memento Morning</h1>
      </main>
    );
  }

  const today = daily.date;
  const shown = picked?.on === today ? picked.day : daily;

  async function openDates() {
    try {
      const { daysAround } = await loadDays();
      const next = daysAround(today);
      if (next.length > 0) morph(() => setDays(next));
    } catch {
      // Offline, or the site was just updated. The page stays as it is.
    }
  }

  function closeDates(day?: DailyQuote) {
    morph(() => {
      if (day) {
        setPicked({ on: today, day });
        document.documentElement.scrollTop = 0;
      }
      setDays(undefined);
    });
    // Wait until the page can take the focus again.
    requestAnimationFrame(() =>
      dateButton.current?.focus({ preventScroll: true })
    );
  }

  return (
    <>
      <QuotePage
        {...shown}
        dateRef={dateButton}
        hidden={days !== undefined}
        onDateClick={() => void openDates()}
        onDateHover={() => void loadDays().catch(() => {})}
        onToday={shown.date === today ? undefined : () => morph(() => setPicked(undefined))}
      />
      {days && (
        <DatePicker
          date={shown.date}
          days={days}
          onChoose={closeDates}
          onClose={() => closeDates()}
        />
      )}
    </>
  );
}

function NotFoundPage() {
  return (
    <PageShell>
      <div className="max-w-[640px]">
        <h1 className="text-[1.875rem] leading-[1.24] tracking-[-0.015em] sm:text-[2.875rem]">
          Page not found
        </h1>
        <p className="mt-8 text-[1.1875rem] leading-[1.6]">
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
