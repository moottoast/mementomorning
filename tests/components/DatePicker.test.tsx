import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import App from "../../src/App";
import { localDate, type DailyQuote } from "../../src/quotes/quote";
import { addDays, daysAround } from "../../src/quotes/days";

vi.mock("../../src/quotes/days", async (importOriginal) => {
  const actual = await importOriginal<typeof import("../../src/quotes/days")>();
  return { ...actual, daysAround: vi.fn() };
});

const today = localDate();
const days: DailyQuote[] = [-1, 0, 1].map((offset) => ({
  date: addDays(today, offset),
  quote: {
    text: `Text ${offset}`,
    source: `Source ${offset}`,
    question: `Question ${offset}?`,
    virtue: "wisdom",
  },
}));

async function openPicker() {
  render(<App initialQuote={days[1]} />);
  fireEvent.click(screen.getByTitle("See other days"));
  await screen.findByRole("dialog");
  return screen.getByRole("slider");
}

beforeEach(() => {
  vi.mocked(daysAround).mockReturnValue(days);
});

describe("choosing another day", () => {
  it("shows the quote, attribution and question while scrolling", async () => {
    const slider = await openPicker();
    fireEvent.keyDown(slider, { key: "ArrowDown" });

    const dialog = screen.getByRole("dialog");
    await waitFor(() => expect(dialog).toHaveTextContent("Text 1"));
    expect(dialog).toHaveTextContent("Source 1");
    expect(dialog).toHaveTextContent("Question 1?");
  });

  it("opens the chosen day, then goes back to today", async () => {
    const slider = await openPicker();
    fireEvent.keyDown(slider, { key: "ArrowUp" });
    fireEvent.keyDown(slider, { key: "Enter" });

    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
    expect(screen.getByText("Text -1")).toBeInTheDocument();

    fireEvent.click(screen.getByText("Back to today"));
    expect(screen.getByText("Text 0")).toBeInTheDocument();
    expect(screen.queryByText("Back to today")).toBeNull();
  });

  it("doesn't show the quotes in between when jumping", async () => {
    const slider = await openPicker();
    const dialog = screen.getByRole("dialog");
    fireEvent.keyDown(slider, { key: "Home" });
    await waitFor(() => expect(dialog).toHaveTextContent("Text -1"));

    const seen = new Set<string | null>();
    const observer = new MutationObserver(() =>
      seen.add(dialog.querySelector("blockquote")!.textContent)
    );
    observer.observe(dialog, { characterData: true, childList: true, subtree: true });
    fireEvent.keyDown(slider, { key: "End" });
    await waitFor(() => expect(dialog).toHaveTextContent("Text 1"));
    observer.disconnect();

    expect([...seen]).not.toContain("Text 0");
  });

  it("keeps the footer link working after a change of day", async () => {
    const slider = await openPicker();
    fireEvent.keyDown(slider, { key: "ArrowUp" });
    fireEvent.keyDown(slider, { key: "Enter" });
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());

    fireEvent.click(screen.getByRole("link", { name: "Memento Morning" }));
    expect(
      screen.getByRole("heading", { name: "About Memento Morning" })
    ).toBeInTheDocument();
    window.history.replaceState({}, "", "/");
  });

  it("closes with Escape and keeps the day", async () => {
    const slider = await openPicker();
    fireEvent.keyDown(slider, { key: "ArrowDown" });
    fireEvent.keyDown(slider, { key: "Escape" });

    expect(screen.queryByRole("dialog")).toBeNull();
    expect(screen.getByText("Text 0")).toBeInTheDocument();
  });
});
