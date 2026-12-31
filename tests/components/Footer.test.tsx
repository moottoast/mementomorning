import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { Footer } from "../../src/components/Footer";

describe("Footer", () => {
  it("links to the other pages", () => {
    render(<Footer />);
    const links = screen.getAllByRole("link").map((a) => a.getAttribute("href"));
    expect(links).toEqual(
      expect.arrayContaining(["/about", "/memento-mori", "/faq", "/privacy"])
    );
  });

  it("links the creator credit to their site", () => {
    render(<Footer />);
    expect(
      screen.getByRole("link", { name: "13 Guys Named Ed" })
    ).toHaveAttribute("href", "https://13gne.com");
  });

  it("mentions Clearwater, Florida", () => {
    render(<Footer />);
    expect(screen.getByText(/Clearwater, Florida/)).toBeInTheDocument();
  });
});
