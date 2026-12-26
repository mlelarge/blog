# Blog

Source of the blog at https://marclelarge.fr/, built with [Quartz 5](https://quartz.jzhao.xyz/). Readers comment through [Giscus](https://giscus.app/): each post's comments are a thread in this repository's Discussions.

## Writing a post

All posts are in `content/blog/`. The home page and https://marclelarge.fr/blog/ list them, newest first. Tags group them by topic or course.

1. Copy `content/templates/post.md` to `content/blog/`, for example as `content/blog/my-post.md`, which publishes it at `https://marclelarge.fr/blog/my-post`. Keep the folder and file name stable so links and comment threads continue to work.
2. Set the title, the `date:` (YYYY-MM-DD, used to sort posts and for the RSS feed) and the tags.
3. Write in Markdown. Link to other posts with `[[file-name]]` or `[[file-name|your text]]`; the other post then lists yours under "Backlinks". Math goes between `$...$` or, with the `$$` on their own lines, `$$...$$`. Put images in `content/images/` and include them with `![description](images/figure.png)`.
4. Preview: `npx quartz build --serve`, then open http://localhost:8080.
5. Publish with Git:

   ```
   git status                         # check what will be published
   git add content/blog/my-post.md    # or `git add -A` to include every change shown
   git commit -m "New post: My post"
   git push
   ```

   Each push to the `v5` branch rebuilds the site on GitHub, and it is updated 1–2 minutes later. Follow the build under the repository's **Actions** tab.

## Updating a post

Edit its file and publish as above. For a revision worth telling readers about, add or change a line `updated: YYYY-MM-DD` in its header: the post then shows "Updated <date>" under its publication date. The `date:` line stays the original publication date, so the post keeps its place in the list and is not announced again in the RSS feed. Keep the folder and file name: the address, the links to the post and its comment thread depend on them. Every version stays in the Git history, visible on GitHub.

## Drafts

Drafts go in `content/private/`. Quartz ignores that folder and git never commits it. This repository is public, which Giscus requires, so anything committed can be read on GitHub.

The `content/` folder can be opened as an Obsidian vault. Links and tags work the same way there.

## Comments

- New comments arrive as replies in the repository's **Discussions** (category Announcements). To get an email for each one: **Watch → Custom → Discussions**.
- To moderate on GitHub: hide or delete a comment, lock a thread, or block a user.
- To hide comments on a page, add `comments: false` to the lines at the top of its file.
- Corrections and private feedback come through the footer's **Send anonymous feedback** link (Admonymous), so readers without a GitHub account can reach you. The blog shows no email address.

## Where things are

| File | What it does |
|---|---|
| `quartz.config.yaml` | Settings: site title, fonts, colours, which components appear where, Giscus IDs. |
| `quartz.ts` | Selects dated posts for the home page. If `baseUrl` ever includes a path (such as `example.org/blog`), it adds that path to footer links starting with `/` when building for publication. |
| `quartz/styles/custom.scss` | Reading styles: text size, links, the home page's list. |
| `content/` | The home page (`index.md`) and the posts. Use tags to group posts by topic. |
| `content/blog/` | One Markdown file per post, plus an `index.md` with the text shown above the list of posts. |
| `content/images/` | Images used in posts. |
| `plugins/updated-date/` | A small plugin of this blog: shows "Updated <date>" under a post's title when its header has an `updated:` line. Registered in `quartz.config.yaml` and `quartz.lock.json`. |
| `scripts/rss.mjs` | Run after each build on GitHub. It builds the feed from dated posts. |
| `.github/workflows/deploy.yml` | Builds and publishes the site at each push to the `v5` branch. |
| `giscus.json` | Which sites may show this repository's discussions. |

## Git remotes

- `origin` is this repository, `github.com/mlelarge/blog`. `git push` publishes to it.
- `upstream` is Quartz itself, `github.com/jackyzha0/quartz`. It is used only by `npx quartz upgrade`, which brings in new Quartz versions (see https://quartz.jzhao.xyz/cli/upgrade) and adds this remote by itself if it is missing.

## Domain

The blog is served at https://marclelarge.fr by GitHub Pages. The address is set in three places:

- `baseUrl: marclelarge.fr` in `quartz.config.yaml`, used for the RSS feed, the sitemap and link previews;
- `giscus.json`, which lets only https://marclelarge.fr (and the local preview) show the comments;
- the repository's **Settings → Pages → Custom domain**, with **Enforce HTTPS** ticked.

DNS records for `marclelarge.fr`, set at the registrar:

| Type | Name | Value |
|---|---|---|
| A | `@` | `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153` (one record each) |
| AAAA | `@` | `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153` (one record each) |
| CNAME | `www` | `mlelarge.github.io` |

Do it in this order, which GitHub recommends so that no one else can claim the domain for their own site:

1. Verify the domain for your GitHub account: **Settings (of the account) → Pages → Add a domain**. GitHub asks for a TXT record at the registrar.
2. Enter `marclelarge.fr` as the repository's custom domain.
3. Add the records above. Remove any records the registrar created by default for `@` and `www`.
4. Once GitHub shows the certificate is ready, tick **Enforce HTTPS**. DNS changes can take up to a day to spread.

GitHub then sends `www.marclelarge.fr` and `mlelarge.github.io/blog` to `https://marclelarge.fr`.

## After cloning on a new computer

```
git clone git@github.com:mlelarge/blog.git
cd blog
npm ci
npm run install-plugins   # links plugins/updated-date and writes .quartz/plugins/index.ts, which quartz.ts needs
npx quartz build --serve
```
