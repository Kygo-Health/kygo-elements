# CLAUDE.md — kygo-elements

Guidance for working in this repo. Read this before editing or creating components.

## Kygo hub (shared knowledge across all Kygo repos)

@~/kygo-hub/KYGO.md

**No hub text above (cloud chats)?** Look for a `kygo-hub` folder next to this repo, else run `git clone https://github.com/Robzud/kygo-hub.git ~/kygo-hub`. Then read its `KYGO.md` and follow its Hub rules. If the clone is refused, tell Ryan the hub repo is not attached to this session; do not guess hub facts.

## Tracking source of truth

`~/kygo-hub/tracking/` is the single place that records how Kygo tracks visitors, installs, signups, trials and revenue (this repo, Wix, Tenjin, GA4, RevenueCat, Mixpanel): `README.md` (index, who owns which number), `attribution.md` (website tracking map, Tenjin campaign ids, Reddit measurement, gaps), `events.md` (every event on every surface), `mismatches.md`. Read it before changing any link, tag, campaign, event or data pull, and after a change update the file it touches and its change log, then commit in `~/kygo-hub`. The old Claude Doc "Kygo Tracking & Attribution" is frozen (moved 2026-12-18). The repo docs below say how the code does it.

## Reference docs (read when relevant)

- **`~/kygo-hub/brand/product.md`** (moved from `docs/about-kygo.md` on 2026-12-18) — what the Kygo app actually does (features, wearables, data sources,
  Free vs Pro). Use it to keep page copy, `__seo` summaries, and JSON-LD accurate.
- **`docs/tool-page-playbook.md`** — **read before building or editing any full-page tool**
  (comparison chart, factor explorer, calculator — e.g. the `*-comparison`, `vo2max-*`,
  `wearable-stress` files). The standard design system, page skeleton, reusable modules (logo
  comparison matrix, collapsible category dropdowns, compact sources), brand-logo map,
  mobile/reveal gotchas, and a pre-commit verification checklist — so a new tool ships at the
  same quality without a review round per detail.
- **`docs/internal-and-app-store-links.md`** — every internal kygo.app + app-store link, by file.
- **`docs/blog-cross-links.md`** — the blog registry behind the standard related-reading section
  on every tool page: which tool links which posts, and the canonical title / category / read
  time / cover image / blurb for each post (pulled from the live Wix `Blog/Posts` collection).
  Read it before editing any tool page's `_relatedPosts()`.
- **`docs/affiliate-links.md`** — every Amazon/affiliate link, the product it points to, and where.
- **`docs/schemas-and-tracking.md`** — the JSON-LD schema each page injects (per-page map +
  canonical shapes) and all tracking/analytics (GA4 via `kygo-tracking.js`, event taxonomy,
  Wix Velo CustomEvents).
- **`docs/assets-and-urls.md`** — every image/logo asset (Wix media) and what it is, plus fonts,
  CDN, analytics, and external research/citation URLs.
- **`docs/fixes-and-issues.md`** — consolidated, severity-ranked backlog of bugs/inconsistencies
  across files (with file:line + suggested fix). Check/update this when fixing things.
- **`docs/wix-velo-code.md`** — the Wix Velo page + backend code each component talks to (events,
  attributes, collections, secrets) — lives in the Wix editor, mirrored here as reference.
- **`docs/wix-global-code.md`** — the site-level Wix custom code that is **not** a component:
  head fonts, the homepage/`SoftwareApplication` JSON-LD, the GA4 tracking embed, and the global
  custom header/footer. Lives in the Wix editor (Settings → Custom Code), mirrored here with a
  link/tracking/schema audit.

## The shared CTA element (`kygo-cta.js`)

Every conversion CTA on the site is **`<kygo-cta slug="…" surface="home|blog|tool|faq" hook="…">`**
(`kygo-cta.js`). It owns the destinations: the web button goes to **app.kygo.app/start** (onboarding v2;
never `/register` or the bare root) with
`utm_source=kygo.app&utm_medium=<surface>&utm_campaign=<slug>` (plus `utm_content` from the
`content` attribute) — unless the visitor arrived with their own `utm_*`, which then replace the
site's, and `fbclid`/`gclid` always ride along (`window.KygoAttribution`, which rewrites every
app.kygo.app link on the page as it is pressed); both store buttons go through the
**Tenjin** click URLs, which redirect to the App Store / Play and attribute the install. Tenjin
is the system of record for installs, so those two URLs live in `kygo-cta.js` and nowhere else —
direct `apps.apple.com` / `play.google.com` URLs belong in JSON-LD only. **Paid campaigns:** an ad
that lands on a shared page (the homepage) gets its own Tenjin campaign links through
`CAMPAIGN_STORE_LINKS` in `kygo-cta.js`, keyed by `utm_campaign`; a session carrying a listed
campaign has every default store link on the site (header, footer, every `<kygo-cta>`) swapped
for that campaign's links as it is pressed. Every Tenjin link also leaves with `site_id` (the
link's own, as the app card sets the post, else the page path) and `creative_name`: in a listed
paid session the session's `utm_content`, else its `utm_campaign` (overriding a card's own creative
on purpose, so an ad and a comment link under one campaign stay apart); in any other session the
link's own `creative_name`, else `utm_campaign`, else `organic`. **Reddit organic:** a visit
that lands from a Reddit referrer (reddit.com and subdomains, redd.it, the Android app) with no
`utm_*` is stored as a separate `reddit` field (the landing path, never as `utm_*`), and its default
store links swap to `REDDIT_ORGANIC_STORE_LINKS` with `creative_name` = that landing path; a paid
campaign or any later `utm_*` visit wins. **Cross-origin frames** (blog "HTML code" blocks, where
`<kygo-app-card>` lives) cannot see the landing URL, so `kygo-cta.js` there posts
`{kygo:'embed', type:'hello'}` to `window.top` and adopts the `attr` reply from `kygo-tracking.js`
(`{utm, click, reddit}`) through `KygoAttribution.adopt()`, which replaces the frame's record and
never invents a utm value; the frame's links then swap and tag exactly as on the top page. New paid campaign = create an iOS
and an Android campaign in Tenjin under the **Website** account and add one row. **One button**
(Ryan, 2026-12-20): an iPhone goes to the App Store, an Android phone to Play (with a small "Or use
it on the web" link), and a computer gets the **"Get Kygo" popup** (`kygo-get.js`, loaded on
computers only): a QR code plus "Continue on the web". The QR holds `https://www.kygo.app/scan?…`,
a **Wix redirect to the backend function `get_scan`** (`velo/http-functions.js`), which sends the phone
straight to its store (no page in between; only a non-phone falls back to `get.html`) through the same
Tenjin links. Its `SCAN_LINKS` copies `CAMPAIGN_STORE_LINKS`: add a paid campaign in both (`creative_name=qr-<slug>`, or the paid campaign's own tags). Any link with
`data-destination="popup"` opens the popup; its href is the web app, the fallback until the file has
loaded. A button inside a blog iframe asks the page to open it (`popup?` / `popup-ready` / `popup-open` messages in `kygo-cta.js`). It fires Mixpanel `cta_clicked` `{slug, surface, destination}` (`popup` when the popup opens,
then `web` if they carry on there), mirrors it as a `kygo-cta-click` CustomEvent, and
each anchor carries `data-destination` so `kygo-tracking.js` files the click in GA4 as
`ios_download` / `android_download` / `web_signup` / `get_app_popup`. A default or `compact` element in the page
itself (not framed) also sends one GA4 `cta_view` when half of it is first on screen.

Variants, for placements the default cluster does not fit:

| Attribute | Where | What it renders |
|---|---|---|
| `compact` | thin `kband` bands (`/faq`, `/tools`, `/blog`, the calorie scanner), the homepage inline band | the same button, smaller |
| `mini` | the calorie scanner's sub-nav (`calories-custom-element.js`, `slug="calories-subnav"`), the one sub-nav left after the tool-page sub-navs were removed 2026-10-28 | one nowrap row of header pills, no hook or note, labels dropping away as the header narrows |
| `single` | a card whose whole point is one action (the `/how-it-works` pricing plans) | the visitor's own destination alone; takes `label`, `block` and `variant="outline"` |
| `apps` | no file at present (built for the blog HTML-embed CTA cards; `<kygo-app-card>` renders its own button) | app stores only, no web button: phones get their own store alone, desktop gets iPhone filled plus Android; primary reads "Start your free trial" unless `label` is set |

`single` drops the "Or use it on the web" link phones get — never use it for a page's
main CTA. `theme="green"` is the palette for a Kygo-green card, where the filled button goes
white.

- **Do** use it for any new CTA and give each placement its own `slug` and its own `hook` (the
  topic-matched line on the reader's payoff). **Never** reuse a hook across posts or pages.
- It renders the button cluster only, no card chrome, so it drops into an existing dark card
  (`theme="dark"`), a green card (`theme="green"`) or a hero (`align="left"`) as-is. Its width
  cap lives on the inner `.cta`, not `:host`, because a host component's own `*{margin:0}` reset
  outranks anything `:host` says.
- Components that render it inside their own shadow root call a local `__ensureKygoCta()` helper
  that script-loads `kygo-cta.js` from GitHub Pages — copy that helper into any new file that
  embeds the element, since Wix loads each component file on its own.
- **Don't** hand-write store anchors in new components, and don't say "download our app". Kygo
  runs on iOS, Android, and web.

## What this repo is

A flat collection of **standalone vanilla-JS Web Components** (custom elements) that power
the **Kygo Health** marketing/content site. Each `kygo-*.js` file is one self-contained
component (or a small bundle of related ones) that registers itself with
`customElements.define(...)`.

There is **no build step, no bundler, no package manager, no tests, and no lint**. Files are
authored by hand and shipped exactly as written. Do not introduce a build pipeline, add
`import`/`export` statements, or convert files to modules unless explicitly asked — the deploy
model depends on these being plain, directly-servable scripts.

## How it ships (deploy model)

1. Files are committed to this repo and served **raw** via **GitHub Pages**. The canonical
   script URL we use in Wix is the **GitHub Pages** one —
   `https://kygo-health.github.io/kygo-elements/<file>.js` (e.g.
   `https://kygo-health.github.io/kygo-elements/kygo-vo2max-accuracy.js`). The jsDelivr CDN
   (`https://cdn.jsdelivr.net/gh/Kygo-Health/kygo-elements@<branch>/<file>.js`) also serves the
   same files and is handy for branch-pinned previews, but **prefer the `kygo-health.github.io`
   link** for the live Wix embed and when handing a URL to the client.
2. The Kygo site is built on **Wix**. Each component is embedded as a **Wix Custom Element**
   pointing at one of these script URLs.
3. New code goes live by **committing + pushing**; the page cache-busts with `?v=Date.now()`.
   There is no release step — a merged commit *is* the deploy.

Because there's no test/CI gate, correctness is verified by **previewing in a browser**
(see "Previewing" below). Be conservative: a broken file ships to production as-is.

## Help center and FAQ (`kygo-help-center.js`)

`/help` ("Using Kygo") and `/faq` ("About Kygo") are one component file with shared search and tabs;
`kygo-faq-section.js` only loads it. FAQ answers are written by hand in its `ABOUT` list. The help
guides, their pictures and icons come from the app: never edit them here, run
`node scripts/sync-help.mjs` after the app's `mobile/src/data/help/` changes (it also checks
links and copy rules, and rewrites `seo/faq-page-jsonld.json` for the Wix SEO panel of `/faq`). Run it after an FAQ edit
too. Preview both pages with `test-help.html`. Each guide is its own view (`/help#log-a-meal`).
Guides only the website has (Refer a friend) are in `scripts/help-extra.mjs`; the sync adds them.
`scripts/help-held.mjs` keeps 13 guides at the released app's wording while the app repo is ahead of the
stores: when that app update is out, empty it, run the sync and push.

## Crawler markup (`seo/*.html`) — generated, never hand-edited

AI crawlers (GPTBot, ClaudeBot, PerplexityBot, OAI-SearchBot) don't run JavaScript, so a
component's shadow DOM is invisible to them. Each component page serves crawler-readable HTML via
Wix's custom-element `seoMarkup`, and that HTML is **rendered from the component itself** by
`scripts/build-seo-markup.js` into `seo/<tag>.html` (it clicks every tab/picker/toggle and merges
the states). The `Build SEO markup` GitHub Action re-runs it on every push to `main` that touches a
component, so **editing an existing component needs nothing else**. Full detail:
`docs/seo-markup-poc.md`.

- **New component page** → add `'<tag>': { file, path }` to `TOOLS` in
  `scripts/build-seo-markup.js`, run it (`NODE_PATH=$(npm root -g) node scripts/build-seo-markup.js`;
  it also regenerates `velo/seoMarkup.web.js`), commit `seo/` + `velo/`, then give the user the
  Wix hand-off below.
- **Light-DOM components** (no `attachShadow`, like `kygo-home`) show `seoMarkup` to visitors as raw
  text, because Wix also hands it to the browser. They must hide non-own children first (see the
  rule at the top of `KygoHome` in `kygo-bundle.js`). Check before giving the user the snippet.
- `/blog` builds its markup in its own page code from the post list (not in `TOOLS`).

## Wix hand-off — always end with paste-ready steps

Page code, backend files, SEO-panel tags and custom code live **in the Wix editor**, which no
tool here can write. Whenever a change needs anything on the Wix side — a new tool/page, a
renamed tag or URL, new events, new JSON-LD for the SEO panel — the **final reply must include a
"Do this in Wix" section** with, in order:

1. Merge/deploy prerequisites (e.g. "merge the PR first: the backend reads GitHub Pages").
2. **Every file to paste, in full** (never a diff or "add this line"): which file/page, "select
   all, delete, paste", and the complete code. For a new component page that is:
   - **Backend** `backend/seoMarkup.web.js` → the whole of `velo/seoMarkup.web.js`.
   - **Page code** on the new page → `velo/page-seo-snippet.js`. If the page also needs its own
     Velo code (events, data, `setAttribute`), give **one merged `$w.onReady`** containing both;
     one `onReady` per page. If the user's page already has code, ask them to paste it and merge.
   - Selector rule: `$w('CustomElement')` (type, no `#`) works when the page has exactly one custom
     element; otherwise use its ID (`$w('#id')`) and tell the user where to find it.
3. Where things are in the editor (Dev Mode / `{ }` Code sidebar → Backend; page code panel at the
   bottom of the page), and **publish** (Preview never server-renders).
4. What they'll see and how to roll back (restore the previous code + publish).
5. Then **verify after they publish**: `scripts/check-seo-markup.sh <url> <tag> "<phrase from deep
   in the page>"` (crawler agents get the full markup, browser gets 0), plus a real-browser render
   at desktop and an emulated iPhone (`isMobile: true`), checking nothing new is visible.

Keep `docs/wix-velo-code.md` in sync with any page code you hand over.

## Component anatomy (the house style)

Every component follows the same shape. Match it exactly when editing or adding one.

```js
/**
 * Kygo Health - <Human Name> Custom Element for Wix
 * Tag name: kygo-<name>
 */

/** Injects accessible text into light DOM so crawlers and AI tools can read component content */
function __seo(el, text) {
  if (el.querySelector('[data-seo]')) return;
  const d = document.createElement('div');
  d.setAttribute('data-seo', '');
  d.style.cssText = 'position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0';
  d.textContent = text;
  el.appendChild(d);
}

class KygoName extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this._settings = {};
  }

  connectedCallback() {
    this._parseWixAttributes();
    this.render();
    this._attachEventListeners();
    this._setupScrollAnimations();
    __seo(this, '<plain-text summary of the page content for SEO / LLM crawlers>');
    this._injectStructuredData();
  }

  disconnectedCallback() {
    if (this._observer) this._observer.disconnect();
  }

  static get observedAttributes() { return ['wixsettings', /* ...settable props */ ]; }

  attributeChangedCallback(name, oldValue, newValue) {
    if (oldValue === newValue) return;
    if (name === 'wixsettings') { this._parseWixAttributes(); this.render(); this._attachEventListeners(); }
  }

  _parseWixAttributes() {
    try {
      const wixconfig = this.getAttribute('wixconfig');
      const wixsettings = this.getAttribute('wixsettings');
      if (wixconfig) this._config = JSON.parse(wixconfig);
      if (wixsettings) this._settings = JSON.parse(wixsettings);
    } catch (e) {
      console.warn('KygoName: Could not parse Wix attributes', e);
    }
  }

  _getSetting(key, fallback) {
    return this._settings[key] || this.getAttribute(key) || fallback;
  }

  render() {
    this.shadowRoot.innerHTML = `<style>/* :host tokens + styles */</style> ...markup...`;
  }

  _attachEventListeners() { /* query shadowRoot, wire handlers */ }
  _setupScrollAnimations() { /* IntersectionObserver on .animate-on-scroll */ }
  _injectStructuredData() { /* JSON-LD into document.head, guarded by a data-* marker */ }
}

customElements.define('kygo-name', KygoName);
```

### Key conventions, and why they exist

- **Shadow DOM (`mode: 'open'`)** isolates component styles from the Wix host page. All
  styles live inside the component's `<style>` block in `render()`; there is no external CSS.
- **`__seo(this, text)`** copies a plain-text summary into the **light DOM** (visually hidden).
  Shadow DOM content is invisible to many crawlers/LLMs, so this is how the page stays
  indexable. Every content page should call it with an accurate, keyword-rich summary.
- **`_injectStructuredData()`** appends JSON-LD (`application/ld+json`) to `document.head`,
  **guarded by a unique `data-kygo-*-ld` marker** so it's only injected once. Common types in
  use: `FAQPage`/`Question`/`Answer`, `BreadcrumbList`, `Organization`, `WebApplication`,
  `HowTo`/`HowToStep`, `ScholarlyArticle`, `ContactPage`. Keep `url` values pointing at the
  real `https://www.kygo.app/...` page.
- **Wix settings bridge**: Wix passes config as the `wixsettings`/`wixconfig` **attributes**
  (JSON strings). Read them via `_getSetting(key, fallback)` so the component still renders
  with sensible defaults when opened standalone.
- **Events to Wix Velo**: dispatch `CustomEvent` with `bubbles: true, composed: true` and a
  **plain-data `detail` only** (no functions — Wix bridges events over postMessage/structured
  clone, which can't serialize functions). The host reports results back by setting an
  attribute (e.g. `data-form-result="success"`), handled in `attributeChangedCallback` — never
  via a callback. See `kygo-contact.js` for the canonical form-submit pattern (including the
  10s safety timeout that surfaces a real error instead of faking success).
- **Scroll animations**: elements get class `animate-on-scroll`, revealed by an
  `IntersectionObserver` that adds `.visible`. Always disconnect observers in
  `disconnectedCallback`.
- **Cleanup**: anything created in `connectedCallback` (observers, timeouts, listeners) must be
  torn down in `disconnectedCallback`.

## Design tokens (documented; keep inline)

Tokens are **intentionally duplicated inline** in each component's `:host` block — there is no
shared stylesheet, and that's deliberate (zero extra network request, no cross-file coupling at
the CDN). When adding a component, copy the token block below rather than importing anything.

**Brand palette (canonical — used by ~20 files):**
```css
:host {
  --dark: #1E293B;
  --light: #F8FAFC;
  --green: #22C55E;          /* Kygo brand green */
  --green-dark: #16A34A;
  --green-light: rgba(34, 197, 94, 0.1);
  --gray-50: #f9fafb;
  --gray-200: #E2E8F0;
  --gray-400: #94A3B8;
  --gray-600: #475569;
  --red: #EF4444;
  display: block;
  font-family: 'DM Sans', -apple-system, BlinkMacSystemFont, sans-serif;
  background: var(--light);
  color: var(--dark);
  line-height: 1.6;
}
```

**Newer semantic palette (used by the comparison pages `kygo-oura-ring-comparison.js`,
`kygo-sensor-comparison.js`):** `--fg-1:#0F172A`, `--fg-2:#475569`, `--fg-3:#94A3B8`,
`--bg-canvas:#FFFFFF`, `--bg-surface:#F8FAFC`, `--bg-raised:#F1F5F9`, `--border-subtle:#E2E8F0`,
`--kygo-green:#22C55E`, `--kygo-green-dark:#16A34A`. The same brand colors, just
semantically named. **Match the palette of whichever file/section you're editing**; for a brand
new page, the canonical palette above is the safe default.

**Fonts** (loaded via `@import` at the top of the `<style>` block):
```css
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Space+Grotesk:wght@500;600;700&display=swap');
```
- Body: `'DM Sans'` · Headings: `'Space Grotesk'` (weight 600).

**Layout conventions:** `.container { max-width: 1200px; margin: 0 auto; padding: 0 20px; }`,
mobile-first with `@media (min-width: 768px)` breakpoints, fluid type via
`clamp(min, vw, max)`, `box-sizing: border-box` reset.

## Previewing a component

There's no dev server. Use a per-component HTML harness (see `test-stress.html` as the model):
it renders the tag and loads the script with a `?v=Date.now()` cache-bust so you always see the
latest commit. Open it in a browser (or via the `run`/`verify` skills). For a live CDN preview,
point the `<script src>` at the jsDelivr branch URL shown in `test-stress.html`.

## Content sources

Page copy is researched/drafted in the Markdown + JSON files at the repo root
(`*_Research_Consolidated.md`, `*_reference.md`, `*-content.md`, `*_tool_data.*`,
`step-count-accuracy-tool-data.json`). When building or updating a content page, treat these as
the source of truth for facts and figures, and keep the component's copy + JSON-LD consistent
with them.

## Adding a new page — checklist

> **Building a full-page tool** (comparison chart, factor explorer, calculator)? Read
> **`docs/tool-page-playbook.md`** first and follow it — it covers the design system, page
> skeleton, reusable modules, mobile gotchas, and the verification checklist for those pages.

Prefer the **`new-page` skill** (`.claude/skills/new-page/`) to scaffold, then fill it in. By hand:

1. Create `kygo-<name>.js` with the header comment (`Tag name: kygo-<name>`) and the anatomy above.
2. Inline the font `@import`, the `:host` token block, and a `*,*::before,*::after` reset.
3. Build markup in `render()` from `_getSetting(...)` values so it works standalone and in Wix.
4. Add an accurate `__seo(this, ...)` summary and a `_injectStructuredData()` block with the
   right schema.org type, guarded by a unique `data-kygo-<name>-ld` marker.
5. Register with `customElements.define('kygo-<name>', KygoName)`.
6. Add a `test-<name>.html` harness and preview it in a browser.
7. Disconnect observers/timeouts in `disconnectedCallback`.
8. Keep `class` and tag names consistent: `KygoName` ↔ `kygo-name`.
9. Add it to `TOOLS` in `scripts/build-seo-markup.js`, run the script, commit `seo/` + `velo/`.
10. End with the **Wix hand-off** (section above): full backend file, full page code, publish,
    then verify with `scripts/check-seo-markup.sh` and a browser render.

## Conventions recap (do / don't)

- **Do** keep everything in one plain script per component; **don't** add imports/exports/build tooling.
- **Do** duplicate tokens inline; **don't** create a shared stylesheet.
- **Do** keep `detail` payloads plain-data; **don't** pass functions to Wix events.
- **Do** verify in a browser before pushing; **don't** assume — there is no CI safety net.
- **Do** match the surrounding file's palette/idiom; **don't** mix the two token naming schemes within one file.

## Git / workflow

- Work on the assigned feature branch; commit with clear messages; push with `git push -u origin <branch>`.
- Do **not** open a PR unless explicitly asked.
