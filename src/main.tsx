import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import "./index.css";
import App from "./App";
import type { DailyQuote } from "./quotes/quote";

const data = document.getElementById("daily-quote")?.textContent;
const initialQuote = data ? (JSON.parse(data) as DailyQuote) : null;

const app = (
  <StrictMode>
    <App initialQuote={initialQuote} />
  </StrictMode>
);

const root = document.getElementById("root")!;

if (root.hasChildNodes()) {
  hydrateRoot(root, app);
} else {
  createRoot(root).render(app);
}
