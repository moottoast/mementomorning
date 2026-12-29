import { flushSync } from "react-dom";

// Turns one view into another. Parts with the same data-morph name and the
// same content move and scale to their new place. Everything else fades.

const DURATION = 600;
const EASING = "cubic-bezier(0.35, 0, 0.1, 1)";
const INTERRUPTIONS = ["wheel", "touchstart", "keydown", "resize"];

/** Styles a copy would otherwise lose by leaving its parent. */
const INHERITED = ["fontSize", "fontStyle", "letterSpacing"] as const;

interface Part {
  element: HTMLElement;
  /** A copy to move, at the size it has before any scaling. */
  copy: HTMLElement;
  width: number;
  height: number;
  key: string;
  box: DOMRect;
  color: string;
  opacity: number;
}

let finishCurrent: (() => void) | undefined;

function currentView() {
  return (
    document.querySelector<HTMLElement>("[data-view=dates]") ??
    document.querySelector<HTMLElement>("[data-view=page]")
  );
}

function measureParts(view: HTMLElement) {
  const parts = new Map<string, Part>();

  for (const element of view.querySelectorAll<HTMLElement>("[data-morph]")) {
    // Skips the long or short date, whichever this screen size hides.
    if (element.getClientRects().length === 0) continue;

    const style = getComputedStyle(element);
    const { offsetWidth: width, offsetHeight: height } = element;
    let opacity = 1;
    for (let at: Element | null = element; at && at !== view; at = at.parentElement) {
      opacity *= Number(getComputedStyle(at).opacity);
    }

    const copy = element.cloneNode(true) as HTMLElement;
    copy.removeAttribute("style");
    copy.removeAttribute("class");
    for (const name of INHERITED) copy.style[name] = style[name];
    Object.assign(copy.style, {
      position: "absolute",
      left: "0",
      top: "0",
      width: `${width}px`,
      transformOrigin: "0 0",
    });
    if (style.display === "inline") {
      // Inline text is as tall as its font, not its line. Its width is rounded,
      // which could otherwise wrap it.
      copy.style.lineHeight = `${height}px`;
      copy.style.whiteSpace = "nowrap";
    }

    parts.set(element.dataset.morph!, {
      element,
      copy,
      width,
      height,
      key: element.dataset.morphKey ?? element.textContent,
      box: element.getBoundingClientRect(),
      color: style.color,
      opacity,
    });
  }

  return parts;
}

/** Moves a part's copy between two places, right-aligned for the date. */
function move(part: Part, from: Part, to: Part, fade?: "in" | "out") {
  const place = ({ box }: Part) => {
    const scale = box.height / part.height;
    const x =
      part.element.dataset.morph === "date"
        ? box.right - part.width * scale
        : box.left;
    return `translate(${x}px, ${box.top}px) scale(${scale})`;
  };

  part.copy.animate(
    [
      { transform: place(from), color: from.color },
      { transform: place(to), color: to.color },
    ],
    { duration: DURATION, easing: EASING, fill: "both" }
  );
  part.copy.animate(
    [
      { opacity: fade === "in" ? 0 : from.opacity },
      { opacity: fade === "out" ? 0 : 1 },
    ],
    { duration: DURATION * 0.4, fill: "both" }
  );
}

/** A still copy of a view, to fade out after the view itself is gone. */
function copyView(view: HTMLElement) {
  const { top, left, width } = view.getBoundingClientRect();
  const copy = view.cloneNode(true) as HTMLElement;
  copy.removeAttribute("data-view");
  copy.querySelector("[role=slider]")?.remove();
  Object.assign(copy.style, {
    position: "absolute",
    top: `${top}px`,
    left: `${left}px`,
    width: `${width}px`,
    height: `${view.offsetHeight}px`,
    background: "none",
  });
  return copy;
}

/** Runs a change of view, given as state updates, and animates it. */
export function morph(change: () => void) {
  finishCurrent?.();

  const before = currentView();
  const still = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

  if (!before || still || !before.animate) {
    change();
    return;
  }

  const from = measureParts(before);
  const copy = copyView(before);
  flushSync(change);

  const after = currentView();
  if (!after) return;

  const to = measureParts(after);
  const layer = document.createElement("div");
  layer.className = "morph-layer";
  layer.setAttribute("aria-hidden", "true");
  layer.inert = true;
  layer.append(copy);
  document.body.append(layer);

  const hidden: HTMLElement[] = [];
  const fadeIn = [...after.querySelectorAll<HTMLElement>("[data-fade]")];

  for (const [name, part] of to) {
    const source = from.get(name);

    if (source?.key !== part.key) {
      fadeIn.push(part.element);
      continue;
    }

    // "Jan 2" and "January 2" are the same date, so one fades into the other.
    const changes = source.copy.textContent !== part.copy.textContent;
    if (changes) {
      layer.append(source.copy);
      move(source, source, part, "out");
    }
    layer.append(part.copy);
    move(part, source, part, changes ? "in" : undefined);

    part.element.style.visibility = "hidden";
    hidden.push(part.element);
    copy
      .querySelectorAll<HTMLElement>(`[data-morph=${name}]`)
      .forEach((element) => (element.style.visibility = "hidden"));
  }

  const fades = fadeIn.map((element) =>
    element.animate([{ opacity: 0 }, {}], {
      duration: DURATION * 0.6,
      delay: DURATION * 0.4,
      easing: "ease-out",
      fill: "backwards",
    })
  );
  copy.animate([{ opacity: 1 }, { opacity: 0 }], {
    duration: DURATION * 0.45,
    easing: "ease-out",
    fill: "forwards",
  });

  function finish() {
    clearTimeout(timer);
    INTERRUPTIONS.forEach((type) => window.removeEventListener(type, finish, true));
    hidden.forEach((element) => (element.style.visibility = ""));
    fades.forEach((fade) => fade.cancel());
    layer.remove();
    finishCurrent = undefined;
  }

  const timer = setTimeout(finish, DURATION);
  INTERRUPTIONS.forEach((type) => window.addEventListener(type, finish, true));
  finishCurrent = finish;
}
