// Shows "Updated <date>" under a page's title when its front matter has a line such as
//   updated: 2027-03-03
// The date is formatted like the publication date shown by the content-meta plugin
// (same locale and format). Pages without an `updated:` line show nothing.
//
// Plain JavaScript on purpose: this local plugin needs no build step.

import { jsx, jsxs } from "preact/jsx-runtime"

// "YYYY-MM-DD", optionally followed by a time, read as local midnight of that day
// (the way Quartz reads date-only values), so the day shown never shifts with time zones.
function parseDay(value) {
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(value).trim())
  if (!match) return null
  const [, year, month, day] = match
  const date = new Date(Number(year), Number(month) - 1, Number(day))
  if (Number.isNaN(date.getTime())) return null
  return { date, iso: `${year}-${month}-${day}` }
}

const UpdatedDate = () => {
  const Component = ({ fileData, cfg, displayClass }) => {
    const raw = fileData?.frontmatter?.updated
    if (raw === undefined || raw === null || raw === "") return null

    const parsed = parseDay(raw instanceof Date ? raw.toISOString() : raw)
    if (!parsed) {
      console.warn(
        `[updated-date] ${fileData?.slug ?? "?"}: "updated: ${raw}" is not a date written as YYYY-MM-DD; nothing is shown`,
      )
      return null
    }

    const locale = cfg?.locale ?? "en-US"
    const text = parsed.date.toLocaleDateString(locale, {
      year: "numeric",
      month: "short",
      day: "2-digit",
    })
    return jsxs("p", {
      class: ["updated-date", displayClass].filter(Boolean).join(" "),
      children: ["Updated ", jsx("time", { datetime: parsed.iso, children: text })],
    })
  }

  // Placed right under the publication date line (content-meta): no gap between the two.
  Component.css = `
.content-meta:has(+ .updated-date) {
  margin-bottom: 0;
}
.updated-date {
  margin-top: 0.15rem;
  color: var(--darkgray);
}
`
  return Component
}

export { UpdatedDate }
