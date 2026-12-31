import type { ReactNode } from "react";
import { GITHUB_URL } from "../seo/routes";
import { Link } from "../components/Link";

function ContentPage({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <article className="max-w-[640px]">
      <h1 className="text-[1.875rem] leading-[1.24] tracking-[-0.015em] sm:text-[2.875rem]">
        {title}
      </h1>
      <div className="mt-10 space-y-9 text-[1.1875rem] leading-[1.6]">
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
      <h2 className="text-[1.3125rem] italic">{title}</h2>
      {children}
    </section>
  );
}

export function AboutPage() {
  return (
    <ContentPage title="About Memento Morning">
      <Section title="What the project is">
        <p>
          Memento Morning is a small open source web app for beginning the day
          with one Stoic quote and one reflection prompt. It is intentionally
          quiet: no account, no feed, and no streak to manage. To read another
          day, click the date and scroll.
        </p>
      </Section>

      <Section title="Why it exists">
        <p>
          Many habit tools make the morning feel like another dashboard. Memento
          Morning exists for the opposite reason. It gives you a single thought
          worth sitting with before the day starts moving quickly.
        </p>
      </Section>

      <Section title="Where the idea came from">
        <p>
          The inspiration for this project came from <cite>The Daily Stoic</cite>{" "}
          by Ryan Holiday and Stephen Hanselman. I keep a hardback copy on my
          desk and have spent a couple of years with it. It has improved my
          ability to reflect daily on the virtues I&apos;d like to live up to,
          and I wanted a similar digital experience.
        </p>
        <p>
          My thanks to them both. Memento Morning is an independent project and
          is not affiliated with the book or its authors.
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
          <Link className="underline decoration-secondary decoration-1 underline-offset-4 hover:decoration-primary" href="/">
            today&apos;s quote
          </Link>
          , read more about{" "}
          <Link
            className="underline decoration-secondary decoration-1 underline-offset-4 hover:decoration-primary"
            href="/memento-mori"
          >
            memento mori
          </Link>
          , or visit the{" "}
          <a
            className="underline decoration-secondary decoration-1 underline-offset-4 hover:decoration-primary"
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
    <ContentPage title="What Is Memento Mori?">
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
          <Link className="underline decoration-secondary decoration-1 underline-offset-4 hover:decoration-primary" href="/faq">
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
    <ContentPage title="Frequently Asked Questions">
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
            className="underline decoration-secondary decoration-1 underline-offset-4 hover:decoration-primary"
            href="/memento-mori"
          >
            memento mori guide
          </Link>{" "}
          explains the idea in more depth.
        </p>
      </Section>

      <Section title="How often are quotes updated?">
        <p>
          Every day, at midnight in the visitor&apos;s own time zone. Each
          calendar date has its own quote, so a quote comes back a year later.
        </p>
      </Section>

      <Section title="Can I read the quote for another day?">
        <p>
          Yes. Click the date on the home page, scroll up for earlier days or
          down for later ones, and click a day to open it.
        </p>
      </Section>

      <Section title="Can I contribute?">
        <p>
          Yes. Contributions can include quote curation, documentation, bug
          fixes, accessibility improvements, and small product refinements. Start
          with the{" "}
          <a
            className="underline decoration-secondary decoration-1 underline-offset-4 hover:decoration-primary"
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
            className="underline decoration-secondary decoration-1 underline-offset-4 hover:decoration-primary"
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
            className="underline decoration-secondary decoration-1 underline-offset-4 hover:decoration-primary"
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
    <ContentPage title="Privacy Policy">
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
            className="underline decoration-secondary decoration-1 underline-offset-4 hover:decoration-primary"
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
          Everything the site loads, including its font, comes from Cloudflare,
          which hosts it. Cloudflare may process standard technical information,
          such as IP address, browser details, request time, and the requested
          URL, to deliver the site and maintain security.
        </p>
      </Section>

      <Section title="Local date">
        <p>
          The site uses the time zone Cloudflare estimates from the
          visitor&apos;s connection to choose the quote for the day. If the date
          in the browser is different, the site uses that date instead. Neither is
          used to create an account or user profile.
        </p>
      </Section>

      <Section title="Open source transparency">
        <p>
          The source code is public, so anyone can inspect how the site works.
          Visit the{" "}
          <a
            className="underline decoration-secondary decoration-1 underline-offset-4 hover:decoration-primary"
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
