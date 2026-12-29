import type { ReactNode } from "react";
import { GITHUB_URL } from "../seo/routes";
import { Link } from "../components/Link";

function ContentPage({
  eyebrow,
  title,
  children,
}: {
  eyebrow?: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <article className="mx-auto max-w-3xl">
      {eyebrow && (
        <p className="mb-4 text-xs uppercase tracking-[0.24em] text-secondary">
          {eyebrow}
        </p>
      )}
      <h1 className="text-3xl font-light tracking-normal text-primary sm:text-4xl">
        {title}
      </h1>
      <div className="mt-8 space-y-7 text-base leading-8 text-reflection">
        {children}
      </div>
    </article>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="space-y-3">
      <h2 className="text-xl font-normal tracking-normal text-primary">{title}</h2>
      {children}
    </section>
  );
}

export function AboutPage() {
  return (
    <ContentPage eyebrow="About" title="About Memento Morning">
      <Section title="What the project is">
        <p>
          Memento Morning is a small open source web app for beginning the day
          with one Stoic quote and one reflection prompt. It is intentionally
          quiet: no account, no feed, no archive to scroll, and no streak to
          manage.
        </p>
      </Section>

      <Section title="Why it exists">
        <p>
          Many habit tools make the morning feel like another dashboard. Memento
          Morning exists for the opposite reason. It gives you a single thought
          worth sitting with before the day starts moving quickly.
        </p>
      </Section>

      <Section title="Who it is for">
        <p>
          The site is for people who want a brief daily practice grounded in
          Stoic philosophy, whether they are new to Stoicism or already familiar
          with writers such as Marcus Aurelius, Seneca, and Epictetus.
        </p>
      </Section>

      <Section title="How it helps">
        <p>
          Each entry pairs a quote with a virtue label and a plain reflection
          prompt. The goal is not to collect inspiration, but to make a little
          room for attention, judgment, courage, restraint, and care.
        </p>
        <p>
          You can start with{" "}
          <Link className="text-primary underline-offset-4 hover:underline" href="/">
            today&apos;s quote
          </Link>
          , read more about{" "}
          <Link
            className="text-primary underline-offset-4 hover:underline"
            href="/memento-mori"
          >
            memento mori
          </Link>
          , or visit the{" "}
          <a
            className="text-primary underline-offset-4 hover:underline"
            href={GITHUB_URL}
            rel="noreferrer"
            target="_blank"
          >
            source repository
          </a>
          .
        </p>
      </Section>
    </ContentPage>
  );
}

export function MementoMoriPage() {
  return (
    <ContentPage eyebrow="Philosophy" title="What Is Memento Mori?">
      <Section title="Meaning">
        <p>
          Memento mori is a Latin phrase usually translated as "remember that
          you must die." The point is not gloom. It is perspective. Remembering
          mortality can clarify what deserves attention and what can be released.
        </p>
      </Section>

      <Section title="Historical background">
        <p>
          The idea appears across ancient philosophy, religious practice, and
          art. Roman writers used mortality as a discipline for ambition and
          fear. Later traditions used images such as skulls, hourglasses, and
          fading flowers to remind viewers that status and possession are
          temporary.
        </p>
      </Section>

      <Section title="Stoic philosophy">
        <p>
          Stoic thinkers treated death as part of nature rather than an
          exception to it. Marcus Aurelius returned to the thought often:
          because life is brief, character matters more than applause. Seneca
          argued that we do not lack time so much as lose it without noticing.
        </p>
      </Section>

      <Section title="How it applies today">
        <p>
          Modern life often hides finitude behind speed, distraction, and
          constant availability. Memento mori brings the frame back into view. It
          asks whether the next action matches the life you claim to value.
        </p>
      </Section>

      <Section title="How Memento Morning uses the idea">
        <p>
          Memento Morning embraces memento mori as a morning practice, not a
          morbid slogan. A daily quote creates a brief pause for remembering
          that the day is finite, attention is precious, and the ordinary work
          of living deserves care.
        </p>
        <p>
          For practical details, see the{" "}
          <Link className="text-primary underline-offset-4 hover:underline" href="/faq">
            FAQ
          </Link>
          .
        </p>
      </Section>
    </ContentPage>
  );
}

export function FaqPage() {
  return (
    <ContentPage eyebrow="FAQ" title="Frequently Asked Questions">
      <Section title="What is Memento Morning?">
        <p>
          Memento Morning is a simple daily Stoic quote site. It shows one quote,
          one virtue label, and one reflection prompt for the current day.
        </p>
      </Section>

      <Section title="Is it free?">
        <p>
          Yes. The site is free to use and the code is open source under the MIT
          License.
        </p>
      </Section>

      <Section title="What is memento mori?">
        <p>
          Memento mori means remembering mortality. In Stoic practice, it is a
          way to keep attention on character, time, and the choices that are
          actually yours. The{" "}
          <Link
            className="text-primary underline-offset-4 hover:underline"
            href="/memento-mori"
          >
            memento mori guide
          </Link>{" "}
          explains the idea in more depth.
        </p>
      </Section>

      <Section title="How often are quotes updated?">
        <p>
          The app looks up the quote for the visitor&apos;s current local month
          and day. Content can be expanded over time, and newer entries can take
          priority for the same calendar date.
        </p>
      </Section>

      <Section title="Can I contribute?">
        <p>
          Yes. Contributions can include quote curation, documentation, bug
          fixes, accessibility improvements, and small product refinements. Start
          with the{" "}
          <a
            className="text-primary underline-offset-4 hover:underline"
            href={GITHUB_URL}
            rel="noreferrer"
            target="_blank"
          >
            GitHub repository
          </a>
          .
        </p>
      </Section>

      <Section title="Is it open source?">
        <p>
          Yes. Memento Morning is open source and licensed under MIT, which
          keeps the project easy to inspect, run, and improve.
        </p>
      </Section>

      <Section title="Where is the source code?">
        <p>
          The source code is available at{" "}
          <a
            className="text-primary underline-offset-4 hover:underline"
            href={GITHUB_URL}
            rel="noreferrer"
            target="_blank"
          >
            github.com/moottoast/mementomorning
          </a>
          .
        </p>
      </Section>

      <Section title="Who is this for?">
        <p>
          It is for people who want a low-friction morning habit: a brief pause,
          a durable idea, and a question that can travel with them into the day.
        </p>
      </Section>

      <Section title="Does the site track me?">
        <p>
          No. The site counts visits with Cloudflare Web Analytics, which does
          not use cookies or follow people from site to site. There are no
          advertising pixels, accounts, or tracking cookies. Read the{" "}
          <Link
            className="text-primary underline-offset-4 hover:underline"
            href="/privacy"
          >
            privacy policy
          </Link>{" "}
          for details.
        </p>
      </Section>
    </ContentPage>
  );
}

export function PrivacyPage() {
  return (
    <ContentPage eyebrow="Privacy" title="Privacy Policy">
      <Section title="Overview">
        <p>
          Memento Morning is designed to be a quiet reading experience. The site
          does not ask visitors to create an account, submit personal
          information, or interact with forms.
        </p>
      </Section>

      <Section title="Information the app does not collect">
        <p>
          The app does not include advertising pixels, newsletter forms, user
          accounts, or tracking cookies. It does not intentionally collect
          names, email addresses, or profile data.
        </p>
      </Section>

      <Section title="Anonymous analytics">
        <p>
          The site uses Cloudflare Web Analytics to see how many visits it
          gets and how quickly pages load. A small script from Cloudflare reports the
          page visited, the page that linked to it, and loading times. The
          results are grouped by details such as country, browser, operating
          system, and device type.
        </p>
        <p>
          The script does not use cookies or store anything in the browser, and
          Cloudflare says it does not use the data to identify or track
          individual visitors. Read more in{" "}
          <a
            className="text-primary underline-offset-4 hover:underline"
            href="https://developers.cloudflare.com/speed/observatory/rum-beacon/"
            rel="noreferrer"
            target="_blank"
          >
            Cloudflare&apos;s documentation
          </a>
          .
        </p>
      </Section>

      <Section title="Services the app loads">
        <p>
          Memento Morning loads the front-end application and the daily quote
          from Cloudflare, which hosts the site and its database, and the Inter
          font from Google Fonts. Those providers may process standard technical
          information, such as IP address, browser details, request time, and the
          requested URL, to deliver their services and maintain security.
        </p>
      </Section>

      <Section title="Local date">
        <p>
          The app uses the visitor&apos;s browser date to request the quote for
          the current month and day. That date is used for content selection; it
          is not used to create an account or user profile.
        </p>
      </Section>

      <Section title="Open source transparency">
        <p>
          The source code is public, so anyone can inspect how the site works.
          Visit the{" "}
          <a
            className="text-primary underline-offset-4 hover:underline"
            href={GITHUB_URL}
            rel="noreferrer"
            target="_blank"
          >
            Memento Morning repository
          </a>{" "}
          to review the implementation.
        </p>
      </Section>

      <Section title="Updates">
        <p>
          This policy may change if the site adds new functionality. When that
          happens, the policy should be updated to describe the actual behavior
          rather than hypothetical tracking or data collection.
        </p>
      </Section>
    </ContentPage>
  );
}
