/**
 * Kygo Health - Shared conversion CTA Custom Element for Wix
 * Tag name: kygo-cta
 *
 * One element, one destination config, used on the homepage hero, blog CTA
 * blocks, tool page CTA blocks and /faq. It renders the button cluster only
 * (hook line, primary button, secondary buttons, reassurance note) so it drops
 * straight into an existing card or hero without bringing its own chrome.
 *
 * Attributes:
 *   slug    (required) campaign id, used verbatim as utm_campaign on the web
 *           link and as the GA4 / Mixpanel label. Must be unique per placement.
 *   surface home | blog | tool | faq. Used as utm_medium.
 *   content optional utm_content: the button position, when one page has
 *           more than one CTA under the same campaign.
 *   hook    topic-matched line on the reader's payoff, shown above the buttons.
 *   theme   dark (on the navy conversion card) | green (on a Kygo-green
 *           card, where the filled button goes white) | light (default, on white).
 *   align   center (default) | left.
 *   note    reassurance line under the buttons. Pass note="" to hide it.
 *   ios-link / android-link
 *           override the Tenjin click URL for a placement with its own campaign
 *           link. Defaults are the site-wide Website-channel links.
 *   compact thin-bar variant for narrow strips (the FAQ mid-page band, the
 *           homepage inline band): smaller buttons and tighter spacing.
 *   mini    header/sub-nav variant: one nowrap row of small pills, no hook and
 *           no note, labels dropping away as the header narrows. Use it only in
 *           a page header, where the element spans the page width.
 *   single  the button alone, without the web link under it, for a card whose
 *           whole point is one action (a pricing plan). Takes `label` for the
 *           button wording, `block` to fill the card width and
 *           variant="outline" for the quieter of two plan buttons.
 *   apps    app stores only, no web button (blog HTML-embed cards). Phones show
 *           their own store alone; desktop shows iPhone filled plus Android.
 *           Primary label defaults to "Start your free trial" (`label` overrides).
 *
 * Destinations:
 *   Web      -> app.kygo.app/start (onboarding: Welcome, quiz, then account)
 *               with utm_source/medium/campaign[/content]. A visitor who
 *               arrived with their own utm_* keeps those instead, and
 *               fbclid / gclid ride along (see __kygoAttr below).
 *   iOS      -> the Tenjin iOS click URL, which redirects to the App Store.
 *   Android  -> the Tenjin Android click URL, which redirects to Play.
 * Tenjin is the system of record for install attribution, so the store buttons
 * always go through it. Per-campaign overrides: ios-link / android-link for a
 * placement with its own campaign, and CAMPAIGN_STORE_LINKS (see __kygoAttr)
 * for a paid campaign that lands on a shared page: a session whose utm_campaign
 * is listed there gets that campaign's Tenjin links on every store button.
 * Every Tenjin link on the site also leaves tagged with site_id (the link's
 * own, else the page) and creative_name (a paid session's utm_content or
 * utm_campaign; a Reddit-organic visit's landing path, on the Reddit Organic
 * links; otherwise the link's own, else utm_campaign, else "organic"),
 * so Tenjin can split installs by page, card and campaign.
 *
 * One button, matched to the visitor (Ryan, 2026-12-20): an iPhone goes to the
 * App Store and an Android phone to Play, with a small "Or use it on the web"
 * link under the default and compact button. A computer gets the "Get Kygo"
 * popup (kygo-get.js), with "iPhone, Android and web" under the button: a QR code for the phone, or carry on in the web app.
 * Until that file has loaded, or inside a frame, the computer button simply
 * opens the web app. It spans its column when that is under 480px wide.
 *
 * Analytics: fires Mixpanel `cta_clicked` with {slug, surface, destination} on
 * every button click (destination ios | android | web, or popup when a computer
 * opens the popup; the popup sends its own web click), and mirrors the same payload as a bubbling `kygo-cta-click`
 * CustomEvent so Wix Velo and GA4 can listen without a second wiring pass.
 * A default or compact element in the page itself also sends one GA4
 * `cta_view` {cta_label: slug, component: 'kygo-cta', position: surface,
 * page_path} the first time half of it is on screen, when window.gtag exists.
 */

/** Tenjin attribution click URLs (Website channel). They redirect to the App
 *  Store / Play Store, and every store CTA on the site goes through them so
 *  Tenjin sees the click and attributes the install. */
const TENJIN_IOS = 'https://track.tenjin.com/v0/click/cD7zgIPLuiZMMWmWkXLsvy';
const TENJIN_ANDROID = 'https://track.tenjin.com/v0/click/eMjS3ZkseCvs2lO9AVESkO';

/** Attribution for every link into the web app (app.kygo.app), not only the
 *  ones this element renders: the header, the footer and inline links in other
 *  components get it too, through one document-level listener.
 *
 *  - A visitor who arrived with their own utm_* (an ad, a newsletter) keeps
 *    THOSE on the app link; the site's own kygo.app tags are dropped. Only when
 *    the session has no inbound utm_* does the link keep its kygo.app tags.
 *  - fbclid and gclid are always forwarded.
 *  - Both are kept in sessionStorage, so a visitor who lands on a blog post
 *    from an ad and clicks a CTA two pages later still carries the ad campaign.
 *    Storage that throws or is blocked falls back to memory for this page.
 *
 *  Exposed as window.KygoAttribution { capture, decorate, webUrl, storeUrl,
 *  adopt, platformOf } for the Wix header and footer snippets, which load this file for
 *  exactly that. In a cross-origin frame (a blog "HTML code" block) it asks
 *  the top page for the visit's record and adopts it (see adopt below). */
const __kygoAttr = window.KygoAttribution || (function () {
  const KEY = 'kygo_attr';
  const CLICK_IDS = ['fbclid', 'gclid'];
  const APP_ORIGIN = 'https://app.kygo.app';
  let mem = null;
  let adopted = false;

  // A Wix custom element sits in the page document, but read the top window
  // when it is reachable so an iframe embed still sees the landing URL.
  const page = () => {
    try { if (window.top && window.top.location.href) return window.top; } catch (e) { /* cross-origin */ }
    return window;
  };
  const load = () => {
    try { return JSON.parse(page().sessionStorage.getItem(KEY)) || {}; } catch (e) { return {}; }
  };
  const save = (v) => {
    try { page().sessionStorage.setItem(KEY, JSON.stringify(v)); } catch (e) { /* memory only */ }
  };

  /** True for a referrer from Reddit: reddit.com or any subdomain of it,
   *  redd.it, or the Reddit Android app. Host matched exactly or as a dot
   *  suffix, so notreddit.com and reddit.com.evil.io do not count. */
  function isRedditReferrer(ref) {
    if (!ref) return false;
    if (/^android-app:\/\/com\.reddit\.frontpage(\/|$)/i.test(ref)) return true;
    let h;
    try { h = new URL(ref).hostname.toLowerCase(); } catch (e) { return false; }
    return ['reddit.com', 'redd.it'].some((d) => h === d || h.slice(-(d.length + 1)) === '.' + d);
  }

  /** Folds the current page's utm_* and click ids into the session and returns
   *  {utm, click, reddit}. A page with any utm_* replaces the stored set as a
   *  whole (and clears reddit). reddit is the landing path of a visit that came
   *  from Reddit with no utm_* at all (an organic Reddit post links to the page
   *  untagged); it is kept apart from utm so the web app link and RevenueCat
   *  never see invented utm_* values. */
  function capture() {
    // In a cross-origin frame that has adopted the top page's record, this
    // frame's own URL and referrer say nothing about the visit, so the
    // adopted record is the whole answer.
    if (adopted && mem) return mem;
    const stored = mem || load();
    let params;
    try { params = new URLSearchParams(page().location.search); } catch (e) { params = new URLSearchParams(); }
    const utm = {};
    params.forEach((v, k) => { if (/^utm_/.test(k) && v) utm[k] = v; });
    const hasUtm = Object.keys(utm).length > 0;
    const next = { utm: hasUtm ? utm : (stored.utm || null), click: Object.assign({}, stored.click) };
    if (!hasUtm && !next.utm) {
      if (stored.reddit) next.reddit = stored.reddit;
      else {
        let ref = '';
        let path = '/';
        try { ref = page().document.referrer || ''; } catch (e) { /* no referrer */ }
        try { path = page().location.pathname || '/'; } catch (e) { /* keep root */ }
        if (isRedditReferrer(ref)) next.reddit = path.slice(0, 100);
      }
    }
    CLICK_IDS.forEach((k) => { const v = params.get(k); if (v) next.click[k] = v; });
    mem = next;
    save(next);
    return next;
  }

  /** Applies the session's attribution to an app.kygo.app href. Anything else
   *  comes back untouched. Idempotent, so it is safe on every click. */
  function decorate(href) {
    let u;
    try { u = new URL(href); } catch (e) { return href; }
    if (u.origin !== APP_ORIGIN) return href;
    const a = capture();
    const q = new URLSearchParams();
    // utm_* first, then anything else the link carried, then click ids, so a
    // second pass yields the same string.
    const own = Array.from(u.searchParams.entries());
    const utm = a.utm ? Object.keys(a.utm).map((k) => [k, a.utm[k]]) : own.filter((e) => /^utm_/.test(e[0]));
    utm.forEach((e) => q.append(e[0], e[1]));
    own.filter((e) => !/^utm_/.test(e[0]) && CLICK_IDS.indexOf(e[0]) < 0).forEach((e) => q.append(e[0], e[1]));
    CLICK_IDS.forEach((k) => {
      const v = (a.click && a.click[k]) || u.searchParams.get(k);
      if (v) q.set(k, v);
    });
    u.search = q.toString();
    return u.toString();
  }

  /** The signup link: /start (Welcome, then the quiz, then account creation)
   *  with the site's tags, then the session's attribution on top. */
  function webUrl(o) {
    o = o || {};
    const u = new URL(APP_ORIGIN + (o.path || '/start'));
    u.searchParams.set('utm_source', 'kygo.app');
    if (o.medium) u.searchParams.set('utm_medium', o.medium);
    if (o.campaign) u.searchParams.set('utm_campaign', o.campaign);
    if (o.content) u.searchParams.set('utm_content', o.content);
    return decorate(u.toString());
  }

  /** Per-campaign Tenjin links for paid traffic. An ad usually lands on a
   *  page every visitor sees (the homepage), so a fixed per-placement
   *  ios-link / android-link cannot carry its campaign. Instead, when the
   *  session's utm_campaign is listed here, every default Website-channel store
   *  link on the site is swapped for that campaign's own Tenjin link as it is
   *  pressed. Tenjin then attributes the install (and, through RevenueCat ->
   *  Tenjin, the revenue) to the campaign. Unlisted or untagged sessions keep
   *  the Website links. Key: utm_campaign, lowercase. Add a row per paid
   *  campaign, using the links Tenjin generates for it. */
  const CAMPAIGN_STORE_LINKS = {
    'deep-sleep-post': {
      ios: 'https://track.tenjin.com/v0/click/gFqSqqW0D7o69kO5yaV7k1',
      android: 'https://track.tenjin.com/v0/click/eQRLQj5018oTQjwGo72WqW',
    },
    'apple-watch-sleep-post': {
      ios: 'https://track.tenjin.com/v0/click/cn5sS5sp0r3LtQ65D8ihiR',
      android: 'https://track.tenjin.com/v0/click/fd2h8tIhLyB3h0fwIWYElA',
    },
    // Proven organic factor posts promoted in their own communities; utm_content
    // names the post, so Tenjin's creative_name splits installs per post.
    'reddit-factor-posts': {
      ios: 'https://track.tenjin.com/v0/click/e2yydW7Anla3ERtPOFVy1v',
      android: 'https://track.tenjin.com/v0/click/fqbmS0etZXkjp75PnUeczn',
    },
    // Ryan's pinned Reddit profile index post (utm_medium=profile): its tool
    // links carry utm_*, so they would miss the Reddit Organic swap and fall to
    // the Website links. Same Reddit Organic Tenjin links; creative_name =
    // utm_content, else index-post.
    'index-post': {
      ios: 'https://track.tenjin.com/v0/click/TEmyDcRQIVRM8VUAxfh4',
      android: 'https://track.tenjin.com/v0/click/heO9OuoP6tG8lENadDof4n',
    },
  };

  /** Reddit Organic channel links (Tenjin "Reddit Post Link - iOS" / "- Android").
   *  A session that came from Reddit with no utm_* (see capture) and no listed
   *  paid campaign gets these in place of the default Website links. */
  const REDDIT_ORGANIC_STORE_LINKS = {
    ios: 'https://track.tenjin.com/v0/click/TEmyDcRQIVRM8VUAxfh4',
    android: 'https://track.tenjin.com/v0/click/heO9OuoP6tG8lENadDof4n',
  };

  /** Rewrites a Tenjin store link as it is pressed. A default Website-channel
   *  link is first swapped for the session campaign's own link (a placement
   *  that set its own campaign link keeps it). Then every Tenjin link, default
   *  or not, gets the two click dimensions Tenjin reports installs by:
   *    site_id       the link's own site_id if it carries one (the app card
   *                  sets the post), else the kygo.app page it was pressed on
   *    creative_name in a paid session (utm_campaign listed in
   *                  CAMPAIGN_STORE_LINKS): the session's utm_content, else
   *                  its utm_campaign, so Tenjin can tell an ad from a comment
   *                  link under the same campaign. This overrides the link's
   *                  own creative on purpose. Any other session: the link's own
   *                  creative_name (the app card's app-card-<variant>-<position>),
   *                  else the session's utm_campaign, else "organic".
   *                  A Reddit-organic session (Reddit referrer, no utm_*, see
   *                  capture) instead gets the Reddit Organic links in place of
   *                  the default Website links, and creative_name = the page it
   *                  landed on from Reddit, overriding a card's own creative.
   *  Tenjin carries them through to the install (on Android inside the Play
   *  referrer it builds itself, which is why the store URL is never given a
   *  referrer of our own). Anything not on track.tenjin.com comes back
   *  untouched. Every output is remembered against the href it was built
   *  from, so a link pressed again (pointerdown, then click) is rebuilt from
   *  its original href: the result is idempotent, a tag this function added is
   *  never mistaken for the link's own, and a link reused after a Wix page
   *  change reports the current page. */
  const STORE_SRC = new Map();
  function storeUrl(href) {
    let u;
    try { u = new URL(href); } catch (e) { return href; }
    if (u.origin !== 'https://track.tenjin.com' || u.pathname.indexOf('/v0/click/') !== 0) return href;
    const src = STORE_SRC.get(u.toString());
    if (src) u = new URL(src);
    const ownSite = u.searchParams.get('site_id') || '';
    const ownCreative = u.searchParams.get('creative_name') || '';
    const base = u.origin + u.pathname;
    const plat = base === TENJIN_IOS ? 'ios' : base === TENJIN_ANDROID ? 'android' : null;
    const a = capture();
    const camp = a.utm && a.utm.utm_campaign ? String(a.utm.utm_campaign).toLowerCase() : '';
    const content = a.utm && a.utm.utm_content ? String(a.utm.utm_content) : '';
    const paid = !!camp && Object.prototype.hasOwnProperty.call(CAMPAIGN_STORE_LINKS, camp);
    const reddit = !paid && a.reddit ? String(a.reddit) : '';
    const row = plat && paid ? CAMPAIGN_STORE_LINKS[camp] : plat && reddit ? REDDIT_ORGANIC_STORE_LINKS : null;
    const out = new URL((row && row[plat]) || base);
    let path = '/';
    try { path = page().location.pathname || '/'; } catch (e) { /* keep root */ }
    const creative = paid ? (content || camp) : reddit ? reddit : (ownCreative || camp || 'organic');
    out.searchParams.set('site_id', (ownSite || path).slice(0, 100));
    out.searchParams.set('creative_name', creative.slice(0, 100));
    const res = out.toString();
    STORE_SRC.set(res, src || u.toString());
    return res;
  }

  // Rewrite an app or store link the moment it is pressed, wherever it lives
  // (light DOM or an open shadow root), so a link rendered before this file
  // loaded, or on a page the visitor reached after landing, still leaves with
  // the right tags. pointerdown also covers a copied link and a middle click.
  const onPress = (e) => {
    const path = e.composedPath ? e.composedPath() : [e.target];
    const link = path.filter((n) => n && n.tagName === 'A' && n.href)[0];
    if (!link) return;
    const next = link.href.indexOf(APP_ORIGIN) === 0 ? decorate(link.href) : storeUrl(link.href);
    if (next !== link.href) link.href = next;
  };
  ['pointerdown', 'click', 'auxclick'].forEach((t) => document.addEventListener(t, onPress, true));

  /** Seeds this window's record from the top page's, for a copy of this file
   *  running in a cross-origin frame (a Wix Blog "HTML code" block, where
   *  <kygo-app-card> lives). Such a frame cannot read the landing URL or the
   *  referrer, so without this a paid or Reddit visitor's press would leave
   *  with the default Website links. attr is the {utm, click, reddit} that
   *  kygo-tracking.js sends in its {kygo:'embed', type:'attr'} reply; it
   *  REPLACES this window's record, so the frame never holds a utm_* value the
   *  top page did not have, and an organic top page clears anything the frame
   *  stored earlier. Only utm_* keys, fbclid / gclid and a path-shaped reddit
   *  string are kept. Returns true when the record was taken. Links are
   *  rewritten as they are pressed, so adopting before the first press is
   *  enough; a link already pressed is rebuilt from its original href. */
  function adopt(attr) {
    if (!attr || typeof attr !== 'object') return false;
    const str = (v, max) => (typeof v === 'string' ? v.slice(0, max) : '');
    let utm = null;
    if (attr.utm && typeof attr.utm === 'object') {
      Object.keys(attr.utm).forEach((k) => {
        const v = str(attr.utm[k], 200);
        if (/^utm_[a-z_]{1,30}$/.test(k) && v) (utm = utm || {})[k] = v;
      });
    }
    const click = {};
    if (attr.click && typeof attr.click === 'object') {
      CLICK_IDS.forEach((k) => {
        const v = str(attr.click[k], 300).replace(/[^\w\-.~]/g, '');
        if (v) click[k] = v;
      });
    }
    const next = { utm, click };
    const reddit = str(attr.reddit, 100).replace(/[^\w\-\/.~%]/g, '');
    if (!utm && reddit && reddit.charAt(0) === '/') next.reddit = reddit;
    mem = next;
    adopted = true;
    save(next);
    return true;
  }

  // A copy running in a cross-origin frame asks the top page for the visit's
  // attribution (kygo-tracking.js answers) and adopts the reply. Only a reply
  // from the top window in the exact {kygo:'embed', type:'attr'} shape counts.
  const framed = (() => { try { return window.top !== window && page() === window; } catch (e) { return false; } })();
  if (framed) {
    const ATTR_KEYS = ['kygo', 'type', 'utm', 'click', 'reddit'];
    window.addEventListener('message', (e) => {
      const d = e.data;
      if (e.source !== window.top || !d || typeof d !== 'object' || d.kygo !== 'embed' || d.type !== 'attr') return;
      if (Object.keys(d).some((k) => ATTR_KEYS.indexOf(k) < 0)) return;
      if (d.utm !== null && d.utm !== undefined && typeof d.utm !== 'object') return;
      if (d.reddit !== undefined && typeof d.reddit !== 'string') return;
      adopt(d);
    });
    const hello = () => {
      if (adopted) return;
      try { window.top.postMessage({ kygo: 'embed', type: 'hello' }, '*'); } catch (e) { /* no page to ask */ }
    };
    hello();
    [700, 2000, 5000].forEach((t) => setTimeout(hello, t));
  }

  /** Every Tenjin click id the site knows, by platform, so a tracker can tell
   *  which store a swapped-in link goes to without a data-destination on it
   *  (kygo-tracking.js reads it for the header / footer store buttons). Built
   *  from the tables above plus the email sequence's links
   *  (velo/http-functions.js e5-ios / e5-android). Add a row whenever a new
   *  Tenjin link goes on the site. */
  const STORE_PLATFORM = {};
  const addPlatform = (url, plat) => {
    const id = String(url || '').split('/v0/click/')[1];
    if (id) STORE_PLATFORM[id.split(/[?#]/)[0]] = plat;
  };
  addPlatform(TENJIN_IOS, 'ios');
  addPlatform(TENJIN_ANDROID, 'android');
  Object.keys(CAMPAIGN_STORE_LINKS).forEach((k) => {
    addPlatform(CAMPAIGN_STORE_LINKS[k].ios, 'ios');
    addPlatform(CAMPAIGN_STORE_LINKS[k].android, 'android');
  });
  addPlatform(REDDIT_ORGANIC_STORE_LINKS.ios, 'ios');
  addPlatform(REDDIT_ORGANIC_STORE_LINKS.android, 'android');
  addPlatform('https://track.tenjin.com/v0/click/cGxLgiFXo568zuRagtaj4P', 'ios');      // Email (e5-ios)
  addPlatform('https://track.tenjin.com/v0/click/dqOjxxwQjbt0R8i6TJRLpO', 'android');  // Email (e5-android)

  /** 'ios' | 'android' for a known Tenjin click URL, else null. Read only. */
  function platformOf(url) {
    let u;
    try { u = new URL(url); } catch (e) { return null; }
    if (u.origin !== 'https://track.tenjin.com' || u.pathname.indexOf('/v0/click/') !== 0) return null;
    const id = u.pathname.slice('/v0/click/'.length).replace(/\/+$/, '');
    return Object.prototype.hasOwnProperty.call(STORE_PLATFORM, id) ? STORE_PLATFORM[id] : null;
  }

  capture();
  return (window.KygoAttribution = { capture, decorate, webUrl, storeUrl, adopt, platformOf });
})();

/** 'ios' | 'android' | 'desktop' for this visitor. Anything unrecognised is
 *  treated as a computer, where the popup offers both ways in. */
function __kygoPlatform() {
  try {
    const ua = (navigator && navigator.userAgent) || '';
    const touch = (navigator && navigator.maxTouchPoints) || 0;
    if (/iPad|iPhone|iPod/.test(ua) || (/Macintosh/.test(ua) && touch > 1)) return 'ios';
    if (/Android/i.test(ua)) return 'android';
  } catch (e) { /* fall through to desktop */ }
  return 'desktop';
}

/** The popup for computers lives in its own file, so phones never download it.
 *  Any link with data-destination="popup" (this element's, the header's) opens
 *  it; the link's own href is the web app, so a click before the file arrives,
 *  a modified click or a failed load still leads somewhere. */
(function () {
  if (window.__kygoPopup || __kygoPlatform() !== 'desktop') return;
  let framed = true;
  try { framed = window.top !== window; } catch (e) { /* cross-origin frame */ }
  window.__kygoPopup = true;
  const popupLink = (e) => e.composedPath().filter((n) => n && n.tagName === 'A' && n.getAttribute('data-destination') === 'popup')[0];
  const plain = (e) => !(e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey);

  // In a blog iframe (the app card) the popup has to open on the page around
  // it. The frame asks first whether the page can (popup? -> popup-ready); with
  // no answer the link opens the web app as usual.
  if (framed) {
    let ready = false;
    const post = (msg) => { try { window.top.postMessage(Object.assign({ kygo: 'embed' }, msg), '*'); } catch (e) { /* no page */ } };
    window.addEventListener('message', (e) => {
      const d = e.data;
      if (e.source === window.top && d && d.kygo === 'embed' && d.type === 'popup-ready') ready = true;
    });
    ['pointerover', 'focusin'].forEach((t) => document.addEventListener(t, (e) => { if (!ready && popupLink(e)) post({ type: 'popup?' }); }));
    document.addEventListener('click', (e) => {
      const link = ready && plain(e) ? popupLink(e) : null;
      if (!link) return;
      const root = link.getRootNode();
      const cta = root && root.host && root.host.tagName === 'KYGO-CTA' ? root.host : null;
      e.preventDefault();
      post({ type: 'popup-open',
        slug: cta ? cta._slug : link.getAttribute('data-track-label'),
        content: cta ? cta._content : link.getAttribute('data-track-content') });
    });
    return;
  }
  window.addEventListener('message', (e) => {
    const d = e.data;
    if (!window.KygoGet || !e.source || e.source === window || !d || typeof d !== 'object' || d.kygo !== 'embed') return;
    if (d.type === 'popup?') {
      try { e.source.postMessage({ kygo: 'embed', type: 'popup-ready' }, '*'); } catch (err) { /* frame went away */ }
    } else if (d.type === 'popup-open') {
      const word = (v) => (typeof v === 'string' ? v.replace(/[^\w-]/g, '').slice(0, 40) : '');
      window.KygoGet.open({ slug: word(d.slug) || 'blog-embed', surface: 'blog', content: word(d.content) });
    }
  });
  // A click that comes before kygo-get.js has arrived waits for it (usually a
  // moment) instead of falling through to the web app; if the file fails to
  // load, the web app opens in this tab.
  let waiting = null;
  let failed = false;
  const s = document.createElement('script');
  s.src = 'https://kygo-health.github.io/kygo-elements/kygo-get.js';
  s.async = true;
  s.onload = () => { const w = waiting; waiting = null; if (w) w(); };
  s.onerror = () => { failed = true; const w = waiting; waiting = null; if (w) w(); };
  document.head.appendChild(s);
  const openFor = (link) => {
    const root = link.getRootNode();
    const cta = root && root.host && root.host.tagName === 'KYGO-CTA' ? root.host : null;
    const card = root && root.host && root.host.tagName === 'KYGO-APP-CARD';
    return window.KygoGet.open(cta
      ? { slug: cta._slug, surface: cta._surface, content: cta._content, webUrl: link.href }
      : { slug: link.getAttribute('data-track-label') || 'site', surface: link.getAttribute('data-track-position') || 'home', content: link.getAttribute('data-track-content') || '', webUrl: link.href, mpSlug: card ? '' : 'nav' });
  };
  document.addEventListener('click', (e) => {
    if (!plain(e) || failed) return;
    const link = popupLink(e);
    if (!link) return;
    if (window.KygoGet) {
      if (!openFor(link)) return;
    } else {
      waiting = () => { if (window.KygoGet && openFor(link)) return; window.location.href = link.href; };
    }
    // Wix's own link handler runs after this one (on window) and opens the
    // link itself whatever preventDefault says, so the click stops here.
    e.preventDefault();
    e.stopPropagation();
  });
})();

/** Injects accessible text into light DOM so crawlers and AI tools can read component content */
function __ctaSeo(el, text) {
  if (el.querySelector('[data-seo]')) return;
  const d = document.createElement('div');
  d.setAttribute('data-seo', '');
  d.style.cssText = 'position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0';
  d.textContent = text;
  el.appendChild(d);
}

class KygoCta extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this._settings = {};
    this._onClick = this._onClick.bind(this);
  }

  static get observedAttributes() { return ['wixsettings', 'slug', 'surface', 'hook', 'theme', 'align', 'note', 'compact', 'mini', 'single', 'block', 'variant', 'label', 'content', 'ios-link', 'android-link', 'apps']; }

  connectedCallback() {
    this._parseWixAttributes();
    this.render();
    this._attachEventListeners();
    this._observeSize();
    this._watchView();
    // The header pill row repeats what the page's main CTA already spells out
    // for crawlers, so mini does not add a second copy of it.
    if (!this.hasAttribute('mini')) {
      try { __ctaSeo(this, this._seoText()); } catch (e) { /* SEO text is not worth failing over */ }
    }
  }

  disconnectedCallback() {
    if (this._root) this._root.removeEventListener('click', this._onClick);
    if (this._ro) { this._ro.disconnect(); this._ro = null; }
    if (this._io) { this._io.disconnect(); this._io = null; }
  }

  attributeChangedCallback(name, oldValue, newValue) {
    if (oldValue === newValue || !this.shadowRoot) return;
    if (name === 'wixsettings') this._parseWixAttributes();
    if (!this.isConnected) return;
    this.render();
    this._attachEventListeners();
  }

  _parseWixAttributes() {
    try {
      const wixconfig = this.getAttribute('wixconfig');
      const wixsettings = this.getAttribute('wixsettings');
      if (wixconfig) this._config = JSON.parse(wixconfig);
      if (wixsettings) this._settings = JSON.parse(wixsettings);
    } catch (e) {
      console.warn('KygoCta: Could not parse Wix attributes', e);
    }
  }

  _getSetting(key, fallback) {
    const v = this._settings[key] != null ? this._settings[key] : this.getAttribute(key);
    return v == null ? fallback : v;
  }

  /* ── Destinations ─────────────────────────────────────────────────────── */

  get _slug() {
    // Slug doubles as utm_campaign, so keep it to safe URL characters.
    return String(this._getSetting('slug', 'kygo') || 'kygo')
      .toLowerCase().replace(/[^a-z0-9-]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60) || 'kygo';
  }

  get _surface() {
    const s = String(this._getSetting('surface', 'home') || 'home').toLowerCase();
    return ['home', 'blog', 'tool', 'faq'].indexOf(s) > -1 ? s : 'home';
  }

  /** Optional utm_content, for the button position on a page that carries
   *  more than one CTA under the same campaign. */
  get _content() {
    return String(this._getSetting('content', '') || '')
      .toLowerCase().replace(/[^a-z0-9-]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60);
  }

  _webUrl() {
    return __kygoAttr.webUrl({ medium: this._surface, campaign: this._slug, content: this._content });
  }

  /** Both store buttons go through Tenjin (Website channel), which redirects to
   *  the store and attributes the install. Tenjin is the system of record for
   *  installs across the whole site, so these are the only store URLs any
   *  component should ever point at — direct App Store / Play URLs belong in
   *  JSON-LD and nowhere else. Overridable per placement via the ios-link /
   *  android-link attributes, for a campaign with its own Tenjin link. A
   *  default link is swapped at press time for a paid session's campaign link
   *  (KygoAttribution.storeUrl / CAMPAIGN_STORE_LINKS), and every store link
   *  is tagged with site_id / creative_name for Tenjin as it is pressed. */
  get _iosUrl() { return this._getSetting('ios-link', TENJIN_IOS); }

  get _androidUrl() { return this._getSetting('android-link', TENJIN_ANDROID); }

  _platform() { return __kygoPlatform(); }

  /* ── Analytics ────────────────────────────────────────────────────────── */

  /** Mixpanel may live on the page or, inside a Wix custom-element iframe, on the parent. */
  _mixpanel() {
    if (window.mixpanel && typeof window.mixpanel.track === 'function') return window.mixpanel;
    try {
      if (window.parent && window.parent !== window && window.parent.mixpanel &&
          typeof window.parent.mixpanel.track === 'function') return window.parent.mixpanel;
    } catch (e) { /* cross-origin parent, nothing to do */ }
    return null;
  }

  _onClick(e) {
    const path = e.composedPath().filter(n => n.nodeType === 1);
    const link = path.filter(n => n.tagName === 'A')[0];
    if (!link || !link.dataset.destination) return;
    const payload = { slug: this._slug, surface: this._surface, destination: link.dataset.destination };
    const mp = this._mixpanel();
    if (mp) {
      try { mp.track('cta_clicked', payload); } catch (err) { /* never block the click */ }
    }
    this.dispatchEvent(new CustomEvent('kygo-cta-click', { detail: payload, bubbles: true, composed: true }));
  }

  /** One GA4 cta_view per element, the first time half of it is on screen,
   *  for the default and compact clusters in the page itself (not mini or
   *  single, and not inside a frame, where the card posts its own view). Sent
   *  only when the page's gtag (kygo-tracking.js) is there. */
  _watchView() {
    if (this._io || this._viewed || typeof IntersectionObserver === 'undefined') return;
    if (this.hasAttribute('mini') || String(this._getSetting('mini', '')) === 'true') return;
    if (this.hasAttribute('single') || String(this._getSetting('single', '')) === 'true') return;
    try { if (window.top !== window) return; } catch (e) { return; }
    this._io = new IntersectionObserver((entries) => {
      if (!entries.some((x) => x.isIntersecting)) return;
      this._io.disconnect();
      this._io = null;
      this._viewed = true;
      if (typeof window.gtag !== 'function') return;
      try {
        window.gtag('event', 'cta_view', {
          cta_label: this._slug,
          component: 'kygo-cta',
          position: this._surface,
          page_path: window.location.pathname
        });
      } catch (err) { /* never break the page over analytics */ }
    }, { threshold: 0.5 });
    this._io.observe(this);
  }

  _attachEventListeners() {
    if (this._root) this._root.removeEventListener('click', this._onClick);
    this._root = this.shadowRoot.querySelector('.cta');
    if (this._root) this._root.addEventListener('click', this._onClick);
  }

  /* ── Render ───────────────────────────────────────────────────────────── */

  _seoText() {
    const hook = this._getSetting('hook', '');
    return (hook ? hook + ' ' : '') +
      'Start on the web at https://app.kygo.app/start, or get Kygo on iPhone and Android. ' +
      'One account and one plan cover iOS, Android and web.';
  }

  render() {
    const platform = this._platform();
    const hook = this._getSetting('hook', '');
    const note = this._getSetting('note', '7-day free trial, then $49.99/year. Cancel anytime.');
    // light = on white, dark = on the navy card, green = on a Kygo-green card
    // (there the filled button has to go white, or it disappears into the card).
    const themeName = String(this._getSetting('theme', 'light')).toLowerCase();
    const theme = ['dark', 'green'].indexOf(themeName) > -1 ? themeName : 'light';
    const palette = {
      light: { hook: 'var(--gray-600)', note: 'var(--gray-600)', outline: 'var(--green-dark)',
               pBg: 'var(--green)', pFg: '#0F172A', pShadow: '0 8px 20px rgba(34,197,94,.25)', pHover: 'var(--green-dark)',
               sBg: '#fff', sFg: 'var(--dark)', sBorder: '#E2E8F0', sHoverFg: 'var(--green-dark)', sHoverBorder: 'var(--green)' },
      dark:  { hook: 'rgba(255,255,255,.72)', note: 'rgba(255,255,255,.72)', outline: '#fff',
               pBg: 'var(--green)', pFg: '#0F172A', pShadow: '0 8px 20px rgba(34,197,94,.25)', pHover: 'var(--green-dark)',
               sBg: 'rgba(255,255,255,.08)', sFg: '#fff', sBorder: 'rgba(255,255,255,.22)', sHoverFg: '#fff', sHoverBorder: 'var(--green)' },
      green: { hook: 'rgba(255,255,255,.9)', note: 'rgba(255,255,255,.9)', outline: '#fff',
               pBg: '#fff', pFg: 'var(--green-dark)', pShadow: '0 8px 20px rgba(15,23,42,.14)', pHover: '#F0FDF4',
               sBg: 'rgba(255,255,255,.12)', sFg: '#fff', sBorder: 'rgba(255,255,255,.55)', sHoverFg: '#fff', sHoverBorder: '#fff' }
    }[theme];
    const align = String(this._getSetting('align', 'center')).toLowerCase() === 'left' ? 'left' : 'center';
    // `compact` and `mini` are bare attributes, so their presence is the signal.
    const compact = this.hasAttribute('compact') || String(this._getSetting('compact', '')) === 'true';
    const mini = this.hasAttribute('mini') || String(this._getSetting('mini', '')) === 'true';
    const single = this.hasAttribute('single') || String(this._getSetting('single', '')) === 'true';
    const block = this.hasAttribute('block') || String(this._getSetting('block', '')) === 'true';
    const outline = String(this._getSetting('variant', '')).toLowerCase() === 'outline';
    const label = this._getSetting('label', '');

    // One arrow on every device (Ryan, 2026-12-20): no Apple or Android logos.
    const arrow = mini ? '' : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

    // aria-label carries the full wording even where the visible label is
    // dropped for width, so an icon-only pill still announces itself.
    const ios = (cls, label) =>
      `<a class="${cls}" href="${this._iosUrl}" data-destination="ios" target="_blank" rel="noopener" aria-label="Get Kygo on the App Store"><span class="lbl">${label}</span>${arrow}</a>`;
    const play = (cls, label) =>
      `<a class="${cls}" href="${this._androidUrl}" data-destination="android" target="_blank" rel="noopener" aria-label="Get Kygo on Google Play"><span class="lbl">${label}</span>${arrow}</a>`;

    // One button for the visitor's own device. A phone also gets a quiet link
    // to the web app; a computer's popup already offers it.
    let primary, alts = '';
    const apps = this.hasAttribute('apps') || String(this._getSetting('apps', '')) === 'true';
    const primaryCls = 'btn ' + (outline ? 'secondary' : 'primary');
    const text = label || (mini ? 'Start free' : 'Start your free trial');
    if (platform === 'ios') primary = ios(primaryCls, text);
    else if (platform === 'android') primary = play(primaryCls, text);
    else {
      primary = `<a class="${primaryCls}" href="${this._webUrl()}" data-destination="popup" target="_blank" rel="noopener"><span class="lbl">${text}</span>${arrow}</a>`;
    }
    const webLink = apps || mini || single ? ''
      : platform === 'desktop' ? '<p class="note">iPhone, Android and web</p>'
      : `<a class="weblink" href="${this._webUrl()}" data-destination="web" target="_blank" rel="noopener">Or use it on the web</a>`;
    // apps: app stores only, no web button (blog cards). Phones get their own
    // store alone, full width; desktop gets both stores filled.
    if (apps) {
      const trial = label || 'Start your free trial';
      if (platform === 'ios') { primary = ios(primaryCls, trial); alts = ''; }
      else if (platform === 'android') { primary = play(primaryCls, trial); alts = ''; }
      else {
        primary = ios(primaryCls, trial);
        alts = play('btn secondary', 'Android');
      }
    }

    this.shadowRoot.innerHTML = `
      <style>
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&display=swap');
        *,*::before,*::after{margin:0;padding:0;box-sizing:border-box}
        :host{--green:#22C55E;--green-dark:#16A34A;--dark:#0F172A;--gray-600:#475569;--gray-400:#94A3B8;display:block;min-width:0;font-family:'Space Grotesk',-apple-system,BlinkMacSystemFont,sans-serif;line-height:1.6}
        .cta{display:flex;flex-direction:column;gap:14px;align-items:${align === 'left' ? 'flex-start' : 'center'};text-align:${align};width:100%;max-width:720px;margin:0 auto}
        .hook{font-size:clamp(14px,1.7vw,16px);line-height:1.55;max-width:56ch;color:${palette.hook}}
        .btns{display:flex;flex-wrap:wrap;align-items:center;gap:12px;justify-content:${align === 'left' ? 'flex-start' : 'center'};width:100%;max-width:100%;min-width:0}
        .alts{display:flex;flex-wrap:wrap;gap:12px;max-width:100%;min-width:0}
        .btn{display:inline-flex;align-items:center;justify-content:center;gap:9px;padding:14px 24px;border-radius:12px;font-weight:600;font-size:15px;text-decoration:none;white-space:nowrap;min-width:0;max-width:100%;transition:background .2s ease,transform .2s ease,box-shadow .2s ease,border-color .2s ease}
        .btn svg{width:18px;height:18px;flex:none}
        .btn.primary{background:${palette.pBg};color:${palette.pFg};box-shadow:${palette.pShadow}}
        .btn.primary:hover{background:${palette.pHover};color:${palette.pFg};transform:translateY(-1px)}
        .btn.secondary{background:${palette.sBg};color:${palette.sFg};border:1px solid ${palette.sBorder}}
        .btn.secondary:hover{border-color:${palette.sHoverBorder};color:${palette.sHoverFg};transform:translateY(-1px)}
        .btn:focus-visible{outline:2px solid ${palette.outline};outline-offset:3px}
        .note{font-size:13px;line-height:1.5;color:${palette.note}}
        .weblink{font-size:15px;font-weight:500;color:${palette.hook};text-decoration:underline;text-underline-offset:3px;padding:6px 0}
        .weblink:focus-visible{outline:2px solid ${palette.outline};outline-offset:3px;border-radius:4px}
        /* Layout is driven by the element's own width, not the viewport: the
           same CTA sits in a full-width hero and in a thin band beside a
           headline, and only its own box tells it which. The stack class is
           set by _applyLayout(). */
        .cta.stack .btns{flex-direction:column;align-items:stretch;gap:10px}
        .cta.stack .btn.primary{width:100%}
        .cta.stack .weblink{align-self:center}
        .cta.stack .alts{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;width:100%}
        .cta.stack .alts .btn{width:100%}
        ${compact ? `
        .cta{gap:10px}
        .btn{padding:10px 16px;font-size:14px}
        .btn svg{width:16px;height:16px}
        .note{font-size:12px}
        .hook{font-size:14px}
        .btns{gap:10px}
        .alts{gap:10px}
        ` : ''}
        ${single ? `
        .cta{max-width:none;margin:0}
        ${block ? '.btn{width:100%}' : ''}
        ` : ''}
        ${mini ? `
        /* Header pills. A page header spans the page, so here the viewport is
           the right thing to measure: the labels drop away as the header runs
           out of room, the row never wraps and never stacks. */
        .cta{gap:0;width:auto;max-width:none;margin:0}
        .btns{flex-wrap:nowrap;gap:8px;width:auto}
        .alts{flex-wrap:nowrap;gap:8px}
        .btn{padding:8px 12px;border-radius:12px;font-size:13px;gap:6px;line-height:1}
        .btn svg{width:15px;height:15px}
        .btn.primary{box-shadow:none}
        .btn.primary:hover,.btn.secondary:hover{transform:none}
        ` : ''}
      </style>
      <div class="cta">
        ${hook && !mini ? `<p class="hook">${hook}</p>` : ''}
        <div class="btns">
          ${primary}
          ${alts ? `<div class="alts">${alts}</div>` : ''}
        </div>
        ${webLink}
        ${note && !mini ? `<p class="note">${note}</p>` : ''}
      </div>`;

    this._applyLayout();
  }

  /* ── Responsive layout ────────────────────────────────────────────────── */

  /** The button fills its column when the space this element was given is
   *  phone sized, and keeps its natural width when there is more room. */
  _applyLayout() {
    const root = this.shadowRoot && this.shadowRoot.querySelector('.cta');
    if (!root) return;
    if (this.hasAttribute('mini') || this.hasAttribute('single')) { root.classList.remove('stack'); return; }
    const width = root.getBoundingClientRect().width;
    if (!width) return; // not laid out yet; the ResizeObserver will call back
    root.classList.toggle('stack', width < 480);
  }

  _observeSize() {
    if (this._ro || typeof ResizeObserver === 'undefined') return;
    this._ro = new ResizeObserver(() => this._applyLayout());
    this._ro.observe(this);
  }
}

if (!customElements.get('kygo-cta')) customElements.define('kygo-cta', KygoCta);
