# CLAUDE.md

Orientation for future Claude Code sessions in this repo.

## What this is

A minimal academic personal site for **Guruprasad Viswanathan Ramesh** — PhD
student, ECE @ UW-Madison. Hosted on GitHub Pages. Designed so the owner only
edits **YAML data files** day-to-day; layout, CSS, and Liquid templating
shouldn't need to change for normal updates (new news item, new paper, new
internship).

## Stack

- **Jekyll** (4.x) — static site generator that GitHub Pages builds with.
- **Remote theme:** `pages-themes/minimal@v0.2.0` (the GitHub Pages fork of
  [orderedlist/minimal](https://github.com/orderedlist/minimal)).
  - Used via `jekyll-remote-theme` plugin — *not* the `jekyll-theme-minimal`
    gem, because that gem pins Jekyll to 3.x which breaks on modern Ruby.
- **Fonts:** Inter (body), Fraunces (display/serif for name, titles, venues),
  JetBrains Mono (code). **Self-hosted** variable woff2 files in
  `assets/fonts/` (latin + latin-ext subsets), declared with `@font-face` at
  the top of `style.scss`. No Google Fonts request; the layout only preloads
  the Inter and Fraunces latin files.
- **No JS framework.** Four small vanilla scripts, all external files:
  `assets/js/theme-init.js` (blocking, in `<head>`; applies the stored theme
  before first paint), `assets/js/theme.js` (Light/Auto/Dark toggle +
  sliding-thumb `data-mode`), `assets/js/nav.js` (scroll-spy that sets
  `.is-active` on the sticky section tabs) and `assets/js/protect.js`
  (blocks right-click and drag on the profile photo).
- **No third-party requests.** A Content-Security-Policy `<meta>` tag in
  `_layouts/default.html` allows same-origin scripts, styles, fonts and images
  only (see "Conventions / gotchas").

## File map

```
.
├── _config.yml                # site title/url/SEO fields, profile, social links, footer note
├── _data/
│   ├── news.yml               # newest-first list of news items
│   ├── experience.yml         # brief internship/role list
│   └── publications.yml       # split into conference/workshop/(preprint)
├── _includes/
│   ├── news.html              # scrollable news box
│   ├── experience.html        # flat experience list
│   └── publications.html      # renders Conference + Workshop + Preprints groups
├── _layouts/
│   └── default.html           # overrides the remote theme's layout (sidebar + main); holds the CSP meta tag
├── assets/
│   ├── css/style.scss         # @font-face rules + imports remote theme SCSS + all custom styling
│   ├── fonts/                 # self-hosted woff2 (Inter, Fraunces, JetBrains Mono) + README.txt (source, OFL license)
│   ├── js/theme-init.js       # pre-paint theme script (blocking <script src> in <head>)
│   ├── js/theme.js            # theme toggle buttons (localStorage-backed)
│   ├── js/nav.js              # scroll-spy for the sticky section tabs
│   ├── js/protect.js          # profile photo: no right-click menu, no drag
│   ├── img/profile_protected.jpg  # profile photo (keep compressed, ~800px / <300 KB)
│   └── cv/guruprasad_cv.pdf   # CV linked from sidebar
├── favicon.svg                # "G" monogram favicon (root — /assets/img/ is robots-blocked)
├── favicon.png                # 32px PNG fallback (Safari has no SVG favicon support)
├── apple-touch-icon.png       # 180px iOS/home-screen icon
├── index.md                   # single page (callout + About + News + Experience + Publications)
├── robots.txt                 # blocks AI/dataset scrapers + /assets/img/; links sitemap
├── googled909051963d25a6c.html  # Google Search Console verification — don't delete
├── Gemfile                    # jekyll 4.x + remote-theme + seo-tag + sitemap
├── .gitignore
└── guruprasad_resume.pdf      # source resume (kept at repo root; not served)
```

## Page architecture

The default layout has two regions, matching the `pages-themes/minimal`
structure:

- **`<header>` (left sidebar, fixed on desktop):** profile photo, name, role,
  affiliation, social link pills, CV button, "Last updated CV in ..." line
  (`_config.yml > profile.cv_updated`).
- **`<section>` (right main column):** starts with the sticky section tabs
  (`nav.section-tabs`), which also hold the theme toggle, then renders
  `index.md` content. Order: "Open to opportunities" callout → About → News →
  Experience → Publications.
- **`<footer>`:** three small lines — `{{ site.footer_note }}` ("Website vibe
  coded with Opus 4.8..."), a credit to Ashish's website, and a copyright line.

`index.md` is intentionally thin — the callout, the About prose, section
headings + `{% include %}` calls. All list content lives in `_data/*.yml`;
templates do the rendering.

On desktop (>960px) the wrapper is fluid and caps at `max-width: 1240px`
(300px sidebar + ~850px text column); wider screens get side margins. At
960px and below the header becomes a photo-left grid above the content.

## Theming

CSS variables in `assets/css/style.scss` drive everything. Three "modes":

1. **Light** (default `:root`) — soft sky/blue accent (`#60a5fa`), warm
   off-white background, faint blue radial glow in the top-right.
2. **Dark** (`html[data-theme="dark"]`) — desaturated sky-300 accent
   (`#7dd3fc`) chosen because saturated blues were "flashing" the user's eyes
   in dark mode. Keep dark tones gentle.
3. **Auto** — no `data-theme` attribute; `@media (prefers-color-scheme: dark)`
   applies the dark tokens to `html:not([data-theme="light"])`.

The dark values are defined **once**, in the Sass mixin `dark-tokens`, and
included by both Dark and Auto. Change a dark colour there, not in two places.

`theme.js` writes `localStorage['theme'] = 'light' | 'dark' | 'auto'` on
click. `theme-init.js` reads it in `<head>` and sets `data-theme` on `<html>`
before paint to avoid flash. Both treat any value other than `light`/`dark`
as auto. Buttons reflect state via `aria-pressed`.

- **Print** (`@media print`): always forces a light palette, hides the tabs
  and CV button, and prints the full news list instead of the scroll box. A
  new colour token needs a print value there too.
- **Reduced motion** (`@media (prefers-reduced-motion: reduce)`): turns off
  smooth scroll, transitions, animations and hover transforms. New motion
  must stay covered by it.
- The callout uses its own green tokens (`--callout-accent`, `--callout-bg`,
  `--callout-label`), set in light, dark and print.

### Accent rules of thumb
- Light mode: blue-600 link (`#2563eb`, blue-700 on hover — chosen to pass
  AA contrast on the off-white background; don't lighten it back to blue-500),
  blue-400 accent, blue-50 soft wash.
- Dark mode: sky-200 link, sky-300 accent, ~8% opacity soft wash.
- If asked to make it "less intense," reduce saturation and opacity of
  `--accent-soft` before touching `--accent` itself.
- Text/icons sitting **on** an accent background use `--on-accent` (deep navy
  in light, page-dark in dark) — never plain `#fff`, which fails contrast on
  the light sky-300 dark-mode accent.

## How to add content

### A news item
Edit `_data/news.yml`. Newest at the top. The container scrolls when it
overflows (`max-height: 380px`, 440px on narrow screens). Markdown allowed in
`text`.

```yaml
- date: Jun 2026
  text: "Started internship at **Company X**."
```

### A paper
Edit `_data/publications.yml`. Pick the right key:
- `conference:` — peer-reviewed conference proceedings (AAAI, FAccT, PETS…).
- `workshop:` — workshop papers (e.g. gem5 Workshop @ ISCA, SPSC @ Interspeech).
- `preprint:` — arXiv preprints. Section auto-hides when empty (the key is
  currently absent). Under-review papers are listed in the CV only, not here.

Wrap the owner's own name with `**...**` so it renders bold. `links:` is
optional; each entry becomes a rounded pill ("Paper", "Code", "Long Report").
Optional `note:` shows in brackets after the title ("Co-first author").
Markdown is rendered only in `authors` (and in news `text`, experience
`brief`); `title`, `venue`, `note`, link names and all other fields are
HTML-escaped plain text.

### An experience entry
Edit `_data/experience.yml`. Keep `brief` to one line — intent is "what
team/lab + one phrase about what they did," not resume-style bullets. PhD
lab is deliberately not listed here; it's covered in the About paragraph.

### Social links
`_config.yml > links` — array of `{ name, url }`. Rendered as pill buttons
in display order.

## Local preview

User is on macOS with Homebrew Ruby. The Gemfile already includes
`base64`, `csv`, `logger`, `bigdecimal` because Ruby 3.4+ removed them
from stdlib.

```sh
bundle install
bundle exec jekyll serve
# http://127.0.0.1:4000 — Jekyll watches files, no restart on edits
# (except _config.yml, which needs a restart)
```

If Jekyll 4 ever breaks on a newer Ruby, fallback is `brew install ruby@3.3`
and re-bundle under that.

## Deploy

Push `main` to a GitHub repo named `<username>.github.io` (or any repo with
Pages enabled on `main`). GitHub builds the site server-side with its own
toolchain — it does not use the local Gemfile, so version mismatches there
don't block deploys.

## Conventions / gotchas

- **Don't** switch back to `theme: jekyll-theme-minimal` — that gem pins
  Jekyll 3.x and breaks `bundle install` on Ruby 3.4+/4.x.
- **Don't** drop `gem "jekyll-seo-tag"` from the Gemfile — `pages-themes/minimal`
  declares it as a runtime dependency.
- The "PhD student" string lives in `_config.yml > profile.role` and again in
  `index.md` (About paragraph). Update both if the title changes.
- `<head>` metadata comes from `{% seo %}` (jekyll-seo-tag) — title, canonical,
  description, Open Graph, JSON-LD. Don't add a manual `<title>` back; it will
  duplicate. `index.md` deliberately has no `title:` so the page title falls
  back to `site.title` (the owner's name).
- **Content-Security-Policy:** the `<meta http-equiv>` tag in
  `_layouts/default.html` must stay the first thing after the charset meta.
  It is `default-src 'none'` with `'self'` only for scripts, styles, fonts and
  images. So:
  - No inline `<script>`, no inline event handlers (`onclick=`, ...), no
    inline `style="..."` attributes or `<style>` blocks — in the layout,
    includes, `index.md` or Markdown in YAML. Put JS in `assets/js/*.js` and
    CSS in `style.scss`.
  - Any new external host (analytics, CDN script, web font, embedded image,
    iframe, form target) is blocked until the policy is changed. Images and
    fonts must live in the repo. Plain outbound links are fine.
  - Inline SVG icons are fine as long as they carry no `style` attribute.
- `theme-init.js` must stay a plain blocking `<script src>` in `<head>`,
  before the stylesheet — no `async`/`defer`, and don't inline it (CSP).
- Fonts: to add a weight, italic or family, add the woff2 to `assets/fonts/`
  and an `@font-face` rule; don't add a Google Fonts `<link>`. Font URLs in
  `style.scss` are root-absolute (`/assets/fonts/...`), which assumes the site
  is served from the domain root.
- **Don't** migrate `style.scss` from `@import` to `@use` — the Pages
  toolchain's older Sass doesn't support it. `_config.yml > sass` silences the
  local deprecation warning.
- Profile photo: `assets/img/profile_protected.jpg` (~800px wide JPEG). If the
  user swaps in a new photo, compress it the same way (`sips --resampleWidth
  800 -s format jpeg -s formatOptions 75`) — an uncompressed phone photo was
  once 14.8 MB. The right-click/drag "protection" (`draggable="false"` on the
  `<img>` plus the listeners in `protect.js`, keyed on `.profile-photo`) and
  the `/assets/img/` robots.txt block are deliberate; keep them.
- CV: `assets/cv/guruprasad_cv.pdf`. The user updates this PDF directly;
  no template change needed. Also bump `_config.yml > profile.cv_updated`
  (shown under the CV button).
- The "Open to opportunities" callout at the top of `index.md` carries a date
  ("starting May 2027"); it is the owner's text, edited there.
- The footer note is intentional and configurable via `_config.yml >
  footer_note` — don't remove it without asking.
- Naming conventions in content: "Otter.ai" (not "Otter AI"), "Amazon Alexa
  Speech" (not "Alex AI"), "UW-Madison" / "University of Wisconsin-Madison"
  with a plain hyphen (matches wisc.edu), "Prof. S. Umesh".
- Date ranges in `experience.yml` use en dashes ("Jun – Aug 2025").

## Things to ask before changing

- Removing the advisor mention from the About paragraph (sidebar mention is
  already gone, deliberately).
- Adding the current PhD lab to Experience.
- Switching the accent away from blue (user prefers blue; toned-down
  versions only).
- Listing an under-review paper on the site (owner keeps those in the CV only).
- Loosening the Content-Security-Policy or adding any third-party host.
