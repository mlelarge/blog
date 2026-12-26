import fs from "node:fs"
import YAML from "yaml"
import { loadQuartzConfig, loadQuartzLayout } from "./quartz/plugins/loader/config-loader"
import { registerCondition } from "./quartz/plugins/loader/conditions"
import * as ExternalPlugin from "./.quartz/plugins"

registerCondition("home", (props) => props.fileData.slug === "index")

// The RSS feed uses the same publication date to identify posts.
ExternalPlugin.RecentNotes({
  filter: (page) => Boolean(page.frontmatter?.date),
})

// Footer links starting with "/" are addresses on this site, such as "/index.xml" for the RSS
// feed. If `baseUrl` includes a path (none for marclelarge.fr; /blog for example.org/blog), the
// published site lives under it, while the local preview (`npx quartz build --serve`) serves the
// site from the root; so that path is added only when building for publication, the same way
// Quartz computes its own base path.
const yamlConfig = YAML.parse(fs.readFileSync("quartz.config.yaml", "utf8"))
const baseUrl: string | undefined = yamlConfig.configuration?.baseUrl
const basePath =
  process.argv.includes("--serve") || !baseUrl
    ? ""
    : new URL(`https://${baseUrl}`).pathname.replace(/\/$/, "")
const footer = yamlConfig.plugins?.find(
  (plugin: { source?: string }) => plugin.source === "@quartz-community/footer",
)
const footerLinks: Record<string, string> = footer?.options?.links ?? {}
ExternalPlugin.Footer({
  links: Object.fromEntries(
    Object.entries(footerLinks).map(([text, link]) => [
      text,
      link.startsWith("/") ? basePath + link : link,
    ]),
  ),
})

const config = await loadQuartzConfig()
export default config
export const layout = await loadQuartzLayout()
