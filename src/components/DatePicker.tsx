import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type MouseEvent,
} from "react";
import { formatDate, formatVirtue, type DailyQuote } from "../quotes/quote";
import { QuoteText } from "./QuoteText";

/** How far to scroll for one day, in pixels. */
const DAY_HEIGHT = 40;
/** Days drawn on each side of the middle one. */
const REACH = 14;
/** The angle between two days on the drum, in radians. */
const DAY_ANGLE = 0.135;

/** Space between the quote and the dates, and above and below the quote. */
const QUOTE_GAP = 16;
const HEADER_HEIGHT = 88;

const KEY_STEPS: Record<string, number> = {
  ArrowUp: -1,
  ArrowDown: 1,
  PageUp: -7,
  PageDown: 7,
  Home: -Infinity,
  End: Infinity,
};

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function reducedMotion() {
  return window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
}

/** Where a day sits, from its distance to the middle. The days turn on a drum. */
function place(distance: number, height: number, open: number) {
  const angle = clamp(distance * DAY_ANGLE, -Math.PI / 2, Math.PI / 2);
  const facing = Math.cos(angle);
  const away = Math.abs(distance);

  return {
    y: height / 2 + Math.sin(angle) * Math.min(height * 0.47, 380) * open,
    // Short screens, such as a phone on its side, get smaller dates.
    scale:
      facing * (0.5 + 0.5 / (1 + (away * 1.1) ** 2)) * Math.min(1, height / 560),
    opacity:
      facing ** 1.5 *
      (0.6 + 0.4 * clamp(1.4 - away, 0, 1)) *
      (away < 0.5 ? 1 : open),
  };
}

interface DatePickerProps {
  /** In date order, with at least one day. */
  days: DailyQuote[];
  date: string;
  onChoose: (day: DailyQuote) => void;
  onClose: () => void;
}

/** A column of days to scroll through, next to the quote for the middle one. */
export function DatePicker({ days, date, onChoose, onClose }: DatePickerProps) {
  const [startIndex] = useState(() => {
    const index = days.findIndex((day) => day.date >= date);
    return index < 0 ? days.length - 1 : index;
  });
  const [index, setIndex] = useState(startIndex);
  const scroller = useRef<HTMLDivElement>(null);
  const column = useRef<HTMLDivElement>(null);
  const block = useRef<HTMLDivElement>(null);
  // What is drawn. It follows the scroll position with a slight delay.
  const drawn = useRef({ position: startIndex, open: 0, fade: 1 });
  const choosing = useRef<number | null>(null);
  const latest = useRef({ days, onChoose });

  const draw = useCallback(() => {
    const { position, open, fade } = drawn.current;
    const height = scroller.current?.clientHeight ?? 0;

    for (const row of column.current?.children ?? []) {
      const { style, dataset } = row as HTMLElement;
      const at = place(Number(dataset.index) - position, height, open);
      style.transform = `translateY(calc(${at.y}px - 50%)) scale(${at.scale})`;
      style.opacity = String(at.opacity);
    }

    if (block.current) block.current.style.opacity = String(fade);
  }, []);

  useEffect(() => {
    latest.current = { days, onChoose };
  });

  // New rows need their place, and a new quote its size, before they are painted.
  useLayoutEffect(() => {
    function fit() {
      const box = block.current!;
      const width = column.current!.offsetLeft - QUOTE_GAP;
      const height = scroller.current!.clientHeight - 2 * HEADER_HEIGHT;
      box.style.scale = String(
        Math.min(
          width / (box.offsetWidth || 1),
          height / (box.offsetHeight || 1)
        )
      );
      draw();
    }

    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, [draw, index]);

  useLayoutEffect(() => {
    const element = scroller.current!;
    element.scrollTop = startIndex * DAY_HEIGHT;
    element.focus({ preventScroll: true });
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [startIndex]);

  useEffect(() => {
    const still = reducedMotion();
    let started: number | undefined;
    let frame = requestAnimationFrame(tick);

    function tick(time: number) {
      const state = drawn.current;
      const last = latest.current.days.length - 1;
      const target = clamp(scroller.current!.scrollTop / DAY_HEIGHT, 0, last);
      const before = state.position;

      started ??= time;
      state.open = still
        ? 1
        : 1 - (1 - clamp((time - started) / 600, 0, 1)) ** 3;
      state.position =
        still || Math.abs(target - before) < 0.002
          ? target
          : before + (target - before) * 0.2;

      // The quote dims while days rush past, then comes back.
      const nearest = Math.round(state.position);
      const speed = Math.abs(state.position - before);
      const fade = clamp(
        1.15 - Math.abs(state.position - nearest) * 1.6 - speed * 1.2,
        0,
        1
      );
      state.fade =
        still ? 1 : fade < state.fade ? fade : state.fade + (fade - state.fade) * 0.14;

      setIndex(nearest);
      draw();

      if (
        choosing.current !== null &&
        Math.abs(state.position - choosing.current) < 0.02
      ) {
        latest.current.onChoose(latest.current.days[choosing.current]);
        return;
      }

      frame = requestAnimationFrame(tick);
    }

    return () => cancelAnimationFrame(frame);
  }, [draw]);

  function scrollToDay(day: number) {
    const target = clamp(day, 0, days.length - 1);
    scroller.current!.scrollTop = target * DAY_HEIGHT;
    return target;
  }

  function choose(day: number) {
    choosing.current = scrollToDay(day);
  }

  function middleDay() {
    return Math.round(scroller.current!.scrollTop / DAY_HEIGHT);
  }

  function handleClick(event: MouseEvent) {
    // The quote opens its own day. In the column, the nearest date wins.
    if (event.clientX < column.current!.getBoundingClientRect().left) {
      choose(middleDay());
      return;
    }

    const { top, height } = scroller.current!.getBoundingClientRect();
    const distances = days.map((_, i) =>
      Math.abs(
        place(i - drawn.current.position, height, 1).y - (event.clientY - top)
      )
    );
    choose(distances.indexOf(Math.min(...distances)));
  }

  function stopChoosing() {
    choosing.current = null;
  }

  function handleKeyDown(event: KeyboardEvent) {
    if (event.key === "Escape") {
      onClose();
      return;
    }

    if (event.target !== scroller.current) return;

    if (event.key in KEY_STEPS) {
      event.preventDefault();
      stopChoosing();
      scrollToDay(middleDay() + KEY_STEPS[event.key]);
    } else if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      choose(middleDay());
    }
  }

  const { date: shownDate, quote } = days[index];
  const first = Math.max(0, index - REACH);

  return (
    <div
      aria-label="Choose a day"
      aria-modal="true"
      className="fixed inset-0 bg-bg"
      data-view="dates"
      onKeyDown={handleKeyDown}
      role="dialog"
    >
      <div className="page-margins absolute inset-0">
        <div className="relative flex h-full max-w-[700px] items-center">
          {/* As wide as on the page, then scaled down, so the lines break in
              the same places and the text can grow into the page. */}
          <div
            className="absolute left-0 w-full origin-left"
            data-morph="quote"
            data-morph-key={quote.text}
            ref={block}
          >
            <QuoteText quote={quote} />
          </div>
          <div
            aria-hidden="true"
            className="date-picker-days relative ml-auto h-full w-[4.75rem] sm:w-[11rem]"
            data-fade
            ref={column}
          >
            {days.slice(first, index + REACH + 1).map((day, i) => (
              <div
                className="absolute right-0 top-0 origin-right whitespace-nowrap text-[1.5rem] leading-none sm:text-[1.875rem]"
                data-index={first + i}
                key={day.date}
              >
                {(["short", "long"] as const).map((month) => (
                  <span
                    className={month === "short" ? "sm:hidden" : "max-sm:hidden"}
                    data-morph={first + i === index ? "date" : undefined}
                    data-morph-key={day.date}
                    key={month}
                  >
                    {formatDate(day.date, month)}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div
        aria-label="Day"
        aria-orientation="vertical"
        aria-valuemax={days.length - 1}
        aria-valuemin={0}
        aria-valuenow={index}
        aria-valuetext={`${formatDate(shownDate)}. ${quote.text}`}
        className="date-picker-scroller absolute inset-0 cursor-pointer outline-none"
        onClick={handleClick}
        onTouchStart={stopChoosing}
        onWheel={stopChoosing}
        ref={scroller}
        role="slider"
        tabIndex={0}
      >
        {days.map((day, i) => (
          <div
            key={day.date}
            style={{
              height: i < days.length - 1 ? DAY_HEIGHT : "100%",
              scrollSnapAlign: "start",
            }}
          />
        ))}
      </div>

      <div className="page-margins pointer-events-none absolute inset-x-0 top-0 pt-7 sm:pt-14">
        <div className="flex max-w-[700px] items-center justify-between text-[1.125rem] sm:text-[1.25rem]">
          <p className="italic" data-morph="virtue">{formatVirtue(quote.virtue)}</p>
          <button
            className="quiet-button pointer-events-auto"
            data-fade
            onClick={onClose}
            type="button"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
