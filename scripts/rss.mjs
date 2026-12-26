// Rewrites public/index.xml after `npx quartz build`, so that the RSS feed lists only blog posts.
//
// Quartz's own feed lists every page, including tag pages and the home page,
// and gives the pages without a `date:` the build time, so they push the posts out of the feed.
// Here a post is any page whose front matter has a `date:` line.
//
// Usage (from the repository root, after building): node scripts/rss.mjs

import fs from "node:fs"
import path from "node:path"
import matter from "gray-matter"
import YAML from "yaml"

const PUBLIC = "public"
const CONTENT = "content"
const MAX_ITEMS = 50

const config = YAML.parse(fs.readFileSync("quartz.config.yaml", "utf8")).configuration
const baseUrl = `https://${config.baseUrl.replace(/\/+$/, "")}`
const siteTitle = config.pageTitle

const escape = (s) =>
  String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")

// Page addresses, titles and text as computed by Quartz.
const index = JSON.parse(fs.readFileSync(path.join(PUBLIC, "static", "contentIndex.json"), "utf8"))

const posts = []
for (const [slug, page] of Object.entries(index)) {
  if (!page.filePath) continue
  const file = path.join(CONTENT, page.filePath.replace(/^content\//, ""))
  if (!fs.existsSync(file)) continue
  const { data } = matter(fs.readFileSync(file, "utf8"))
  const date = data.date instanceof Date ? data.date : data.date ? new Date(data.date) : null
  if (!date || Number.isNaN(date.getTime())) continue
  const url = `${baseUrl}/${slug.replace(/(^|\/)index$/, "$1")}`
  const description = data.description ?? page.content.slice(0, 300)
  posts.push({ title: page.title, url, date, description })
}
posts.sort((a, b) => b.date - a.date)

const items = posts
  .slice(0, MAX_ITEMS)
  .map(
    (p) => `
    <item>
      <title>${escape(p.title)}</title>
      <link>${escape(p.url)}</link>
      <guid>${escape(p.url)}</guid>
      <description>${escape(p.description)}</description>
      <pubDate>${p.date.toUTCString()}</pubDate>
    </item>`,
  )
  .join("")

const feed = `<?xml version="1.0" encoding="UTF-8" ?>
<rss version="2.0">
  <channel>
    <title>${escape(siteTitle)}</title>
    <link>${escape(baseUrl)}/</link>
    <description>Latest posts: ${escape(siteTitle)}</description>
    <generator>Quartz, scripts/rss.mjs</generator>${items}
  </channel>
</rss>
`

fs.writeFileSync(path.join(PUBLIC, "index.xml"), feed)
console.log(`RSS: wrote ${posts.length > MAX_ITEMS ? MAX_ITEMS : posts.length} posts to ${PUBLIC}/index.xml`)
