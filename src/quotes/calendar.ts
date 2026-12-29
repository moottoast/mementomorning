// Every quote, by month and day. The browser downloads this only when someone
// opens the list of dates, so don't import it from the page's main code.
import january from "../../content/quotes/01-january.json";
import february from "../../content/quotes/02-february.json";
import march from "../../content/quotes/03-march.json";
import april from "../../content/quotes/04-april.json";
import may from "../../content/quotes/05-may.json";
import june from "../../content/quotes/06-june.json";
import july from "../../content/quotes/07-july.json";
import august from "../../content/quotes/08-august.json";
import september from "../../content/quotes/09-september.json";
import october from "../../content/quotes/10-october.json";
import november from "../../content/quotes/11-november.json";
import december from "../../content/quotes/12-december.json";
import { FALLBACK_QUOTE, type Quote } from "./quote";

export const calendar = {
  "01": january,
  "02": february,
  "03": march,
  "04": april,
  "05": may,
  "06": june,
  "07": july,
  "08": august,
  "09": september,
  "10": october,
  "11": november,
  "12": december,
} as Record<string, Record<string, Quote>>;

/** The quote for a YYYY-MM-DD date. Quotes repeat every year. */
export function quoteFor(date: string): Quote {
  const [, month, day] = date.split("-");
  return calendar[month]?.[day] ?? FALLBACK_QUOTE;
}
