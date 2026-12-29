CREATE TABLE quotes (
  id TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
  date TEXT NOT NULL UNIQUE CHECK (date IS strftime('%Y-%m-%d', date)),
  quote_text TEXT NOT NULL,
  attribution TEXT NOT NULL,
  reflection TEXT NOT NULL,
  virtue TEXT NOT NULL CHECK (virtue IN ('wisdom', 'courage', 'justice', 'temperance')),
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now'))
);

-- The site looks quotes up by month and day ("MM-DD"), newest year first.
CREATE INDEX quotes_month_day ON quotes (substr(date, 6), date DESC);
