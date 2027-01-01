# Fuisun

Fuisun is a single-column Hexo theme. It opens in reading mode. A reader can switch to night or day, and the browser remembers that choice. Search runs in the browser. Article contents can collapse. A footnote opens under its paragraph and also appears in the list at the end of the post. The interface is available in English, Simplified Chinese, and Traditional Chinese.

Live preview: <https://luciiien.github.io/hexo-theme-fuisun-demo/>

![Homepage in reading mode](screenshots/home.png)

![Homepage in night mode](screenshots/home-night.png)

![Homepage in day mode](screenshots/home-day.png)

![Article in reading mode](screenshots/post.png)

![Archives in reading mode](screenshots/archives.png)

<img alt="Homepage on a phone" src="screenshots/home-mobile.png" width="240">
<img alt="Article on a phone" src="screenshots/post-mobile.png" width="240">

## Install

Start with a Hexo 8 site. This theme was tested with Node.js 22 and npm. For a new site:

```sh
npx hexo-cli init my-blog
cd my-blog
```

Download this repository and extract it into `themes/fuisun`. Check that `themes/fuisun/_config.yml` is directly inside that folder. Run the commands below from the site root, beside the site's `package.json`.

```sh
npm install hexo-generator-searchdb@1 marked-footnote@1
```

The standard Hexo starter already includes the EJS and Marked renderers. Search needs `hexo-generator-searchdb`. Footnotes use `hexo-renderer-marked` and `marked-footnote`. If `marked-footnote` is missing, Hexo prints one warning and still builds the posts.

### Site settings

Merge these settings into the site's `_config.yml`. Replace existing keys instead of adding a second copy. Set `title`, `author`, and `url` for the blog.

```yaml
theme: fuisun
language: en
syntax_highlighter: prismjs
updated_option: 'empty'
archive_generator:
  per_page: 0
  yearly: true
  monthly: true
search:
  path: search.json
  field: post
  content: true
  format: striptags
```

`language` can be `en`, `zh-Hans`, or `zh-Hant`. Keep `tag_dir: tags` and `archive_dir: archives` so the navigation links resolve. With `updated_option` set to `empty`, only a post with an explicit `updated:` date shows a clickable date. The archive settings keep the timeline on one page.

### Tags and 404 pages

Create `source/tags/index.md` in the site, not in the theme:

```markdown
---
title: Tags
layout: tags
---
```

Create `source/404.md`:

```markdown
---
layout: 404
permalink: 404.html
---
```

During local preview, the theme serves this page for unknown URLs. In production, configure the host to serve `/404.html` with HTTP status 404.

### Preview

```sh
npx hexo clean
npx hexo generate
npx hexo server
```

Open <http://localhost:4000/>. Check `/tags/`, `/archives/`, and `/search.json`. If search is unavailable, confirm that `public/search.json` was generated and that the site is open through the server. Opening the HTML files directly will not load search. Deploy the generated `public/` directory to the static host.

## Customize

Theme defaults are in [`_config.yml`](./_config.yml). To keep edits when the theme is updated, put overrides in `_config.fuisun.yml` in the site root. For example:

```yaml
recent_posts: 5
mode: read
welcome: "Hi,"
welcome_gradient: true
logo: /logo.png
toc:
  enable: true
  position: left
links: false
```

- `mode` is `night`, `read`, or `day`. The theme default is `read`. A reader's saved choice takes precedence.
- Leave `logo` blank to hide the header image. `/logo.png` is included.
- `description` is homepage HTML. Use trusted content, or set it to `''`.
- `font.family` and `font.url` set the font stack and stylesheet. Set `url: ''` under `font` to skip Google Fonts. `colors` controls accents, heading marks, and tags.
- `toc.position` is `left` or `right`. Set `toc.enable: false` to hide the contents.
- `links` holds the homepage links. Replace the example GitHub and email entries, or set `links: false` to hide them. Hexo merges arrays by position, so `[]` does not clear the defaults. Each entry takes `name`, `url`, and an optional `icon` such as `github`, `email`, or an Iconify name like `mdi:link-variant`. Use `mailto:` for email.

### Posts

```markdown
---
title: Field notes
date: 2026-06-25
updated: 2026-06-26
tags: [Writing]
comments: false
---

Here is a sentence with a note.[^1]

[^1]: The note appears inline on demand and in the list at the end.
```

For math, run `npm install hexo-filter-mathjax`, set `mathjax: true` in the post's front matter, and write display math as `$$...$$`.

### Comments

Comments are off by default. Configure one provider in the theme settings:

- [Giscus](https://giscus.app/): enable Discussions on a public GitHub repository and install the Giscus app. Copy `repo`, `repo_id`, `category`, and `category_id` from the configurator into `giscus`, then set `enable: true`.
- [Waline](https://waline.js.org/): deploy a Waline server, set `waline.server_url` to its public HTTPS URL, and set `waline.enable: true`.

A post can opt out with `comments: false`. Do not put private tokens or server credentials in the theme configuration.

## License

[MIT](./LICENSE)
