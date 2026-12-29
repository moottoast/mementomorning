import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { QuotePage } from "../../src/components/QuotePage";

const mockQuote = {
  text: "The happiness of your life depends upon the quality of your thoughts.",
  source: "Marcus Aurelius, Meditations 5.16",
  question: "What will you give your attention to today?",
  virtue: "wisdom" as const,
};

describe("QuotePage", () => {
  it("renders the quote text", () => {
    render(<QuotePage date="2026-05-10" quote={mockQuote} />);
    expect(screen.getByText(/quality of your thoughts/)).toBeInTheDocument();
  });

  it("renders the attribution", () => {
    render(<QuotePage date="2026-05-10" quote={mockQuote} />);
    expect(screen.getByText(/Marcus Aurelius/)).toBeInTheDocument();
  });

  it("renders the reflection prompt", () => {
    render(<QuotePage date="2026-05-10" quote={mockQuote} />);
    expect(screen.getByText(/attention to today/)).toBeInTheDocument();
  });

  it("renders the virtue label", () => {
    render(<QuotePage date="2026-05-10" quote={mockQuote} />);
    expect(screen.getByText("Wisdom")).toBeInTheDocument();
  });

  it("renders the quote date", () => {
    render(<QuotePage date="2026-05-10" quote={mockQuote} />);
    expect(screen.getByText("May 10")).toBeInTheDocument();
  });

  it("links to the about page", () => {
    render(<QuotePage date="2026-05-10" quote={mockQuote} />);
    expect(
      screen.getByRole("link", { name: "Memento Morning" })
    ).toHaveAttribute("href", "/about");
  });
});
