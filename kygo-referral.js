/**
 * Kygo Health - Referral pages Custom Elements for Wix
 * Tag names: kygo-refer (/refer), kygo-creators (/creators), kygo-referral-terms (/referral-terms)
 *
 * The three pages share one look and link to each other, so they live in one file.
 * The app links to /referral-terms, so that page has to be live before referrals are switched on.
 *
 * Program rules shown here must match the app (MASTER-REFERRALS.md in the app repo):
 *   friend: 14-day trial instead of 7, yearly plan, code entered while signing up
 *   sharer: 1 free month (30 days) when that friend first pays, up to 6 in any 365 days
 *
 * Creator form: fires `contactSubmit` with the contact form's own fields, so the page code can send it
 * through backend/contactForm.web.js, and reads the answer from `data-form-result`.
 *
 * Attributes (previews only): asset-base.
 */
(() => {
  if (customElements.get('kygo-refer')) return;

  /**
   * Pages waiting for referrals to be switched on in the app. On kygo.app they send visitors to the home
   * page; the Wix editor and preview still show them. To launch: empty this list, take `hold` off the same
   * pages in scripts/build-seo-markup.js, and turn search indexing on for them in Wix.
   */
  const ON_HOLD = ['kygo-refer', 'kygo-creators'];

  const MY_CODE = 'https://app.kygo.app/settings/refer';
  const INVITE = 'https://app.kygo.app/r/';
  const SUPPORT = 'support@kygo.app';
  const TERMS_UPDATED = 'December 29, 2026';

  /** Loads kygo-cta.js, which adds the visit's own campaign tags to every app.kygo.app link. */
  function __ensureKygoCta() {
    if (customElements.get('kygo-cta')) return;
    if (document.querySelector('script[data-kygo-cta-loader]')) return;
    const s = document.createElement('script');
    s.src = 'https://kygo-health.github.io/kygo-elements/kygo-cta.js';
    s.setAttribute('data-kygo-cta-loader', '');
    s.async = true;
    document.head.appendChild(s);
  }

  /** Injects accessible text into light DOM so crawlers and AI tools can read component content */
  function __seo(el, text) {
    if (el.querySelector('[data-seo]')) return;
    const d = document.createElement('div');
    d.setAttribute('data-seo', '');
    d.style.cssText = 'position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0';
    d.textContent = text;
    el.appendChild(d);
  }

  /* ── Look ──────────────────────────────────────────────────────────────── */

  const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&display=swap');
:host{display:block;min-height:0!important;--ink:#0f172a;--grey:#475569;--soft:#f1f5f9;--line:#e2e8f0;--green:#22c55e;--head:#16a34a;--deep:#15803d;--mint:#dcfce7;background:#fff;color:var(--ink);font:400 17px/1.6 'Space Grotesk',-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;overflow-x:clip;-webkit-text-size-adjust:100%;-webkit-font-smoothing:antialiased}
*{box-sizing:border-box;min-width:0}
h1,h2,h3,p,ul,ol,figure{margin:0}
h1{font-size:clamp(37px,5.1vw,58px);line-height:1.07;letter-spacing:-.025em;font-weight:700;text-wrap:balance}
h2{font-size:clamp(28px,3.3vw,40px);line-height:1.14;letter-spacing:-.02em;font-weight:700;text-wrap:balance}
h3{font-size:19px;line-height:1.3;font-weight:600;letter-spacing:-.005em}
em{font-style:normal;color:var(--head)}
a{color:inherit}
img{max-width:100%;display:block}
.wrap{width:100%;max-width:1168px;margin:0 auto;padding:0 24px}
.band{padding:88px 0}
.soft{background:var(--soft)}
.navy{background:var(--ink);color:#fff}
.navy em{color:#4ade80}
.lead{font-size:19px;line-height:1.55;color:var(--grey);max-width:34em;margin-top:20px;text-wrap:pretty}
.navy .lead{color:#cbd5e1}
.sub{color:var(--grey);margin-top:14px;max-width:38em}
.small{font-size:14.5px;color:var(--grey);line-height:1.5}
.navy .small{color:#cbd5e1}
.head{margin-bottom:40px}
.head.mid{text-align:center}.head.mid .sub{margin-inline:auto}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:52px;padding:13px 24px;border:0;border-radius:12px;background:var(--green);color:var(--ink);font:600 17px/1.25 "Space Grotesk",sans-serif;text-decoration:none;cursor:pointer;box-shadow:0 8px 20px -8px rgba(34,197,94,.55);text-align:center}
.btn:hover{background:#2bd168}
.btn.grey{background:#e2e8f0;box-shadow:none}.btn.grey:hover{background:#d5dde7}
.btn svg{flex:none}
:focus-visible{outline:3px solid #16a34a;outline-offset:3px;border-radius:8px}
.cta{display:flex;flex-wrap:wrap;align-items:center;gap:14px 20px;margin-top:30px}
.card{background:#fff;border:1px solid var(--line);border-radius:20px;padding:28px}
.card.soft{background:var(--soft)}
h1 em.l{display:block}
.ic{width:44px;height:44px;border-radius:12px;background:var(--mint);color:var(--deep);display:grid;place-items:center;flex:none}
.grid3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px}
.grid2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:20px}
.split{display:grid;grid-template-columns:minmax(0,1.08fr) minmax(0,.92fr);gap:64px;align-items:center}
.pill{display:inline-flex;align-items:center;gap:8px;background:#e8f8ee;color:var(--deep);font-size:14px;font-weight:600;border-radius:99px;padding:7px 15px;margin-bottom:20px}
.navy .pill{background:rgba(34,197,94,.16);color:#86efac}
.ticks{list-style:none;padding:0;display:grid;gap:14px}
.ticks li{display:grid;grid-template-columns:24px minmax(0,1fr);gap:12px;align-items:start}
.ticks svg{margin-top:3px;color:var(--head)}
.ticks b{font-weight:600}
/* phone */
.phone{width:300px;border-radius:46px;background:#0b0f19;padding:10px;box-shadow:0 30px 60px -24px rgba(15,23,42,.42);margin:0 auto;position:relative;flex:none}
.scr{border-radius:37px;overflow:hidden;background:#f8fafc;color:var(--ink);height:600px;position:relative;font-size:12.5px;line-height:1.45}
.scr:before{content:"";position:absolute;top:10px;left:50%;width:84px;height:24px;margin-left:-42px;border-radius:20px;background:#0b0f19;z-index:3}
.bar{height:84px;padding:44px 16px 0;text-align:center;font-weight:600;font-size:15px;background:#fff;border-bottom:1px solid var(--line);position:relative}
.bar svg{position:absolute;left:14px;top:46px}
.scr .pad{padding:14px}
.scr .c{background:#fff;border:1px solid var(--line);border-radius:16px;padding:16px;margin-bottom:12px;box-shadow:0 2px 6px rgba(15,23,42,.05)}
.scr .t{font-size:17px;font-weight:700;line-height:1.25;margin:10px 0 4px}
.scr .g{color:#64748b}
.codebox{background:var(--soft);border:1px solid var(--line);border-radius:12px;text-align:center;padding:9px;margin:12px 0;color:#64748b;font-size:11.5px}
.codebox b{display:block;color:var(--ink);font-size:21px;letter-spacing:.08em;line-height:1.3;overflow-wrap:anywhere}
.fb{background:var(--green);border-radius:10px;text-align:center;font-weight:600;padding:11px;font-size:13.5px;color:var(--ink)}
.two{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:10px 0}
.two div{background:var(--soft);border:1px solid var(--line);border-radius:11px;padding:8px 11px;font-size:11px;color:#64748b}
.two b{display:block;font-size:20px;color:var(--ink);line-height:1.2}
.scr img.logo{width:24px;height:24px;object-fit:contain}
.brand{display:flex;gap:7px;align-items:center;justify-content:center;font-weight:600;font-size:16px;padding-top:50px}
/* chat */
.chat{display:flex;flex-direction:column;gap:12px;padding:16px 12px;font-family:-apple-system,"SF Pro Text",Roboto,"Helvetica Neue",Arial,sans-serif}
.chat .run{margin-top:-8px}
.chat .b{width:fit-content;max-width:86%;font-size:14.5px;line-height:1.32;padding:9px 13px;text-wrap:balance}
.chat .prev{width:78%}
.b{max-width:84%;padding:10px 13px;border-radius:18px;font-size:14px;line-height:1.42;overflow-wrap:anywhere}
.b.me{align-self:flex-end;background:var(--green);border-bottom-right-radius:5px}
.b.you{align-self:flex-start;background:#e2e8f0;border-bottom-left-radius:5px}
.prev{align-self:flex-end;width:84%;border-radius:16px;overflow:hidden;background:#fff;border:1px solid var(--line)}
.prev .top{background:var(--ink);color:#fff;padding:16px 14px;font-weight:700;font-size:17px;line-height:1.2;display:flex;gap:10px;align-items:center}
.prev .top img{width:30px;height:30px;flex:none;object-fit:contain}
.comp{position:absolute;left:12px;right:12px;bottom:20px;height:38px;border-radius:20px;background:var(--soft);color:#64748b;padding:9px 16px;font-size:13px}
.prev .bot{padding:8px 14px 10px;font-size:12px;color:#64748b}
/* faq */
.faq{background:#fff;border:1px solid var(--line);border-radius:20px;padding:4px 24px}
.faq details+details{border-top:1px solid var(--line)}
.faq summary{list-style:none;cursor:pointer;display:flex;justify-content:space-between;gap:16px;align-items:center;font-weight:600;padding:19px 0;min-height:44px}
.faq summary::-webkit-details-marker{display:none}
.faq summary svg{flex:none;color:#64748b;transition:transform .2s}
.faq details[open] summary svg{transform:rotate(180deg)}
.faq p{color:var(--grey);padding:0 32px 20px 0;max-width:62ch}
/* promo card, same family as Kygo Picks */
.promo{background:var(--ink);color:#fff;border-radius:24px;padding:40px;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:40px;align-items:center}
.promo h2{font-size:clamp(26px,2.9vw,34px)}
.promo p{color:#cbd5e1;margin-top:10px}
.promo .k{color:#4ade80;font-weight:600;font-size:14.5px;margin:0 0 8px}
.rows{display:grid;gap:10px}
.row{background:#fff;color:var(--ink);border-radius:14px;padding:12px 14px;display:grid;grid-template-columns:44px minmax(0,1fr);gap:14px;align-items:center;font-weight:600;line-height:1.3}
.row small{display:block;font-size:13.5px;color:var(--deep);font-weight:600}
/* forms */
label,.lab{font-weight:600;font-size:15px;display:block;margin-bottom:7px}
input[type=text],input[type=email],input[type=url],textarea{width:100%;min-height:50px;border:1px solid #cbd5e1;border-radius:12px;padding:12px 14px;font:400 16px/1.4 "Space Grotesk",sans-serif;color:var(--ink);background:#fff}
textarea{min-height:92px;resize:vertical}
::placeholder{color:#64748b;opacity:1}
.f{display:grid;gap:18px}
.chips{display:flex;flex-wrap:wrap;gap:8px}
.chips label{margin:0;position:relative;cursor:pointer}
.chips input{position:absolute;opacity:0;inset:0;width:100%;height:100%;cursor:pointer;margin:0}
.chips span{display:flex;align-items:center;gap:8px;min-height:44px;background:var(--soft);border-radius:12px;padding:9px 15px;font-weight:500;font-size:15px}
.chips span img{width:24px;height:24px;border-radius:6px}
.chips input:checked+span{background:var(--green)}
.chips input:focus-visible+span{outline:3px solid #16a34a;outline-offset:2px}
.opt{font-weight:400;color:var(--grey)}
.done{display:none}
.sent .f{display:none}.sent .done{display:block}
.codeform{display:flex;gap:10px;margin-top:18px}
.codeform .btn{flex:none}
.codeform input{text-transform:uppercase;letter-spacing:.06em;font-weight:600}
.codeform input::placeholder{text-transform:none;letter-spacing:0;font-weight:400}
/* months strip */
.months{display:grid;grid-template-columns:minmax(0,1fr) 300px;gap:56px;align-items:center}
.pick{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:8px;margin-top:26px}
.pick button{height:58px;border:0;border-radius:12px;background:#e2e8f0;font:600 20px "Space Grotesk",sans-serif;color:var(--ink);cursor:pointer}
.pick button.on{background:var(--green)}
.navy .pick button{background:#1e293b;color:#fff}.navy .pick button.on{background:var(--green);color:var(--ink)}
.leaf{background:#fff;color:var(--ink);border-radius:20px;overflow:hidden;text-align:center;box-shadow:0 24px 50px -24px rgba(15,23,42,.45)}
.leaf .m{background:var(--green);font-weight:600;padding:12px;font-size:18px}
.leaf .d{font-size:112px;line-height:1;font-weight:700;letter-spacing:-.04em;padding:22px 0 8px;font-variant-numeric:tabular-nums}
.leaf .n{color:var(--grey);padding:0 16px 22px;font-size:15px;line-height:1.4}
@media(max-width:860px){
.band{padding:60px 0}.wrap{padding:0 20px}
.split,.months,.promo{grid-template-columns:minmax(0,1fr);gap:40px}
.grid3,.grid2{grid-template-columns:minmax(0,1fr);gap:14px}
.head{margin-bottom:28px}
.lead{font-size:18px}
.promo{padding:28px 22px;gap:26px}
.cta .btn{width:100%}
.leaf{max-width:300px;width:100%;margin:0 auto}
.pick{gap:6px}.pick button{height:52px}
.codeform{flex-direction:column}
.faq{padding:2px 18px}.faq p{padding-right:0}
}
@media(prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important}}
/* shared additions */
.first{padding:72px 0 80px}.last{padding-bottom:88px}.narrow{max-width:860px}.split.top{align-items:start}.nw{white-space:nowrap}
.link{color:var(--deep);font-weight:600}.navy .link{color:#4ade80}
.err{color:#b91c1c;font-size:15px;font-weight:500;margin-top:10px}.f .err{margin:0}
.btn:disabled{background:#e2e8f0;box-shadow:none;cursor:default}
[hidden]{display:none!important}
@media(max-width:860px){.first{padding:56px 0 60px}.last{padding-bottom:60px}}
`;

  const S=(d,s=22,w=1.9)=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const I={
  gift:S('<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v8h14v-8M12 8v12M12 8c-2-5-7-4-6-1 .5 1 2 1 6 1zm0 0c2-5 7-4 6-1-.5 1-2 1-6 1z"/>'),
  arrow:S('<path d="M5 12h14M13 6l6 6-6 6"/>',19,2.2),
  check:S('<path d="M4 12.5l5 5L20 6.5"/>',20,2.6),
  chev:S('<path d="M6 9l6 6 6-6"/>',20,2),
  back:S('<path d="M19 12H5M11 6l-6 6 6 6"/>',18,2.2),
  send:S('<path d="M12 15V3M8 7l4-4 4 4M5 12v8h14v-8"/>'),
  cal:S('<rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M8 3v4M16 3v4M3.5 10.5h17"/>'),
  user:S('<circle cx="12" cy="8" r="4"/><path d="M4 21c1-5 4-6.500 8-6.500s7 1.500 8 6.500"/>'),
  tag:S('<path d="M3 12V4.500A1.500 1.500 0 014.500 3H12l9 9-9 9z"/><circle cx="8" cy="8" r="1.300"/>'),
  key:S('<circle cx="8" cy="15" r="4.500"/><path d="M11.300 11.700L20 3M16 7l3 3"/>'),
  chart:S('<path d="M4 20V4M4 20h16M8 16v-4M12.500 16V8M17 16v-6"/>'),
  heart:S('<path d="M12 20S3.500 15 3.500 9A4.500 4.500 0 0112 7a4.500 4.500 0 018.500 2C20.500 15 12 20 12 20z"/>'),
  chat:S('<path d="M4 5h16v11H10l-5 4v-4H4z"/>'),
  };

  /* ── Shared pieces ─────────────────────────────────────────────────────── */

  const btn = (text, href, cls = '') => `<a class="btn ${cls}" href="${href}">${text}${cls ? '' : I.arrow}</a>`;
  const faq = list => `<div class="faq">${list.map(([q, a], i) => `<details ${i ? '' : 'open'}><summary>${q}${I.chev}</summary><p>${a}</p></details>`).join('')}</div>`;
  const ticks = list => `<ul class="ticks">${list.map(t => `<li>${I.check}<span>${t}</span></li>`).join('')}</ul>`;
  const plain = html => html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();

  class KygoReferralBase extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({ mode: 'open' });
    }

    connectedCallback() {
      if (ON_HOLD.includes(this.localName) && /(^|\.)kygo\.app$/.test(location.hostname)) {
        location.replace('/');
        return;
      }
      __ensureKygoCta();
      if (!this.shadowRoot.childNodes.length) {
        this.shadowRoot.innerHTML = `<style>${CSS}${this._css()}</style>${this._body()}`;
        this.shadowRoot.addEventListener('click', e => this._jump(e));
        this._bindEvents();
      }
      // Wix gives the section the height it had in the editor. Drop it so the footer follows the text.
      const section = this.closest('[data-mesh-id$="gridContainer"]');
      if (section) section.style.minHeight = '0';
      __seo(this, this._seoText());
      this._injectStructuredData();
      if (location.hash.length > 1) this._scrollTo(location.hash.slice(1));
    }

    $(sel) { return this.shadowRoot.querySelector(sel); }
    _img(file) { return (this.getAttribute('asset-base') || 'https://kygo-health.github.io/kygo-elements/assets/referral/') + file; }
    _css() { return ''; }
    _bindEvents() {}

    /** In-page links: the browser can't find an id inside a shadow root by itself. */
    _jump(e) {
      const a = e.target.closest('a[href^="#"]');
      if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault();
      const id = a.getAttribute('href').slice(1);
      const menu = a.closest('details.jump');
      if (menu) menu.open = false;
      history.replaceState(history.state, '', '#' + id);
      this._scrollTo(id);
    }

    _scrollTo(id) {
      const el = this.shadowRoot.getElementById(id);
      if (!el) return;
      const nav = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--kygo-nav-h')) || 65;
      requestAnimationFrame(() => window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - nav - 16));
    }

    /** JSON-LD for this page: what it is, and where it sits. */
    _injectStructuredData() {
      const { name, path, description } = this._page;
      const mark = `data-${this.localName}-ld`;
      if (document.querySelector(`script[${mark}]`)) return;
      const url = 'https://www.kygo.app' + path;
      [{ '@context': 'https://schema.org', '@type': 'WebPage', name, url, description,
        publisher: { '@type': 'Organization', name: 'Kygo Health LLC', url: 'https://www.kygo.app' } },
      { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.kygo.app' },
        { '@type': 'ListItem', position: 2, name, item: url }] }].forEach(data => {
        const s = document.createElement('script');
        s.type = 'application/ld+json';
        s.setAttribute(mark, '');
        s.textContent = JSON.stringify(data);
        document.head.appendChild(s);
      });
    }
  }

  /* ── /refer ────────────────────────────────────────────────────────────── */

  const REFER_FAQ = [
    ['Where do I find my code?','Open Kygo, go to Settings, then Refer a friend. Your code is there with a button to share it.'],
    ['When do I get my free month?','When your friend makes their first payment. We add the month before your plan renews, so your next payment comes later.'],
    ['How many friends can I invite?','As many as you like. You can earn up to 6 free months in any 365 days.'],
    ['What does my friend pay?','The normal price, after a longer trial. The yearly plan is $49.99 in the app stores, and they can cancel before the trial ends. The 14 days come with the yearly plan.'],
    ['Can someone who already has Kygo use my code?','No. Codes are for people who are new to Kygo, and they go in while signing up.'],
    ['What if I’m still in my trial, or I have Lifetime?','In a trial, your free months wait until your paid plan starts. Lifetime has no renewal to move, so you won’t get free months, but your friends still get the longer trial.'],
  ];
  const STEPS = [
    [I.send, 'Share your code', 'Find it in Kygo under Settings, then Refer a friend. Send it any way you like.'],
    [I.gift, 'Your friend gets 14 days free', 'They enter it when they sign up and get double the usual trial.'],
    [I.cal, 'You get a free month', 'When they subscribe, we move your next payment back a month.'],
  ];

  class KygoRefer extends KygoReferralBase {
    get _page() {
      return { name: 'Refer a friend to Kygo', path: '/refer',
        description: 'Give a friend 14 days of Kygo free with your code, and get a free month when they subscribe.' };
    }

    _chat() {
      return `<div class="phone" role="img" aria-label="A text chat: Alex asks which food app Sam uses, Sam sends a Kygo code for 14 days free, and Alex downloads it"><div class="scr" style="background:#fff;height:560px" aria-hidden="true"><div class="bar">${I.back}Alex</div><div class="chat">
        <div class="b you">what food app do you use?</div>
        <div class="b me">Kygo! I’ll send you my code</div>
        <div class="b me run">Try Kygo free for 14 days with my code SAMK7Q</div>
        <div class="prev run"><div class="top"><img src="${this._img('logo.png')}" alt=""><span>Sam gave you <span class="nw">14 days free</span></span></div><div class="bot">app.kygo.app</div></div>
        <div class="b you">oh nice, 2 weeks</div>
        <div class="b you run">downloading it now</div></div><div class="comp">Message</div></div></div>`;
    }

    _body() {
      return `<section class="band first"><div class="wrap split"><div>
        <h1>Give a friend 14 days free. <em class="l">Get a free month.</em></h1>
        <p class="lead">Send your Kygo code. Your friend gets a 14-day trial instead of 7, and when they subscribe, your next payment moves back a month.</p>
        <div class="cta">${btn('Get your code', MY_CODE)}${btn('I have a friend’s code', '#friend-code', 'grey')}</div>
        <p class="small" style="margin-top:16px">Your code is in Kygo, under Settings, then Refer a friend.</p></div>${this._chat()}</div></section>
      <section class="band soft"><div class="wrap"><div class="head"><h2>How it works</h2></div><div class="grid3">${STEPS.map(([i, t, d]) => `<div class="card"><span class="ic">${i}</span><h3 style="margin:18px 0 6px">${t}</h3><p class="small" style="font-size:16px">${d}</p></div>`).join('')}</div></div></section>
      <section class="band navy"><div class="wrap months"><div><h2>Every friend who subscribes <em>moves your next payment back</em></h2>
        <p class="lead" style="margin-top:16px">Tap how many friends you’d bring. You can earn up to 6 free months a year.</p>
        <div class="pick" role="group" aria-label="Friends who subscribe">${[0, 1, 2, 3, 4, 5, 6].map(n => `<button type="button" data-n="${n}">${n}</button>`).join('')}</div></div>
        <div><div class="leaf" aria-live="polite"><div class="m"></div><div class="d"></div><div class="n"></div></div>
        <p class="small" style="text-align:center;margin-top:14px">Example: a plan that renews March 1, 2027</p></div></div></section>
      <section class="band"><div class="wrap split top"><div><h2>Questions</h2><p class="sub">The full rules are in the <a class="link" href="/referral-terms">Referral terms</a>.</p>
        <div class="card soft" id="friend-code" style="margin-top:28px;border:0;padding:30px"><span class="ic">${I.key}</span><h3 style="margin-top:16px;font-size:22px">Got a code from a friend?</h3>
        <p class="small" style="font-size:16px;margin-top:4px">Enter it here and we’ll carry it into sign up, with 14 days free.</p>
        <form class="codeform" novalidate><input type="text" id="code" aria-label="Your friend’s code" aria-describedby="code-err" placeholder="Your friend’s code" autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="200"><button class="btn">Use my code</button></form>
        <p class="err" id="code-err" role="alert" hidden></p></div></div>${faq(REFER_FAQ)}</div></section>
      <section class="last"><div class="wrap"><div class="promo"><div><p class="k">Refer a friend</p><h2>Know someone who wears a tracker?</h2><p>Kygo adds the food side, so they can see which meals help. Text them your code and they get 14 days free.</p><div class="cta" style="margin-top:22px">${btn('Get your code', MY_CODE)}</div></div>
        <div class="rows">${[[I.gift, 'For your friend', '14 days free instead of 7'], [I.cal, 'For you', '1 free month when they subscribe']].map(([i, a, b]) => `<div class="row"><span class="ic">${i}</span><span><small>${a}</small>${b}</span></div>`).join('')}</div></div></div></section>`;
    }

    _bindEvents() {
      this.shadowRoot.querySelectorAll('.pick button').forEach(b => b.addEventListener('click', () => this._months(+b.dataset.n)));
      this._months(3);
      this.$('.codeform').addEventListener('submit', e => { e.preventDefault(); this._useCode(); });
    }

    /** Each free month is 30 days, as in the app. */
    _months(n) {
      const d = new Date(2027, 2, 1);
      d.setDate(d.getDate() + 30 * n);
      this.$('.leaf .m').textContent = d.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
      this.$('.leaf .d').textContent = d.getDate();
      this.$('.leaf .n').textContent = n ? `${n} free month${n > 1 ? 's' : ''} added` : 'Your next payment without invites';
      this.shadowRoot.querySelectorAll('.pick button').forEach(b => {
        const on = +b.dataset.n === n;
        b.classList.toggle('on', on);
        b.setAttribute('aria-pressed', on);
      });
    }

    /** Sends the friend to their invite page. Takes the code alone or a pasted invite link or message. */
    _useCode() {
      const typed = this.$('#code').value.trim();
      const link = typed.match(/\/r\/([A-Za-z0-9]+)/);
      const code = (link ? link[1] : typed).replace(/[\s-]/g, '').toUpperCase();
      const err = this.$('#code-err');
      if (!/^[A-Z0-9]{3,20}$/.test(code)) {
        err.textContent = typed ? 'That doesn’t look like a Kygo code. It’s letters and numbers, like SAMK7Q.' : 'Enter the code your friend sent you.';
        err.hidden = false;
        this.$('#code').focus();
        return;
      }
      err.hidden = true;
      const url = INVITE + code;
      const ka = window.KygoAttribution;
      location.href = ka && ka.decorate ? ka.decorate(url) : url;
    }

    _seoText() {
      return `Refer a friend to Kygo. ${this._page.description} ${STEPS.map(s => `${s[1]}. ${s[2]}`).join(' ')} ${REFER_FAQ.map(f => `${f[0]} ${plain(f[1])}`).join(' ')}`;
    }
  }

  /* ── /creators ─────────────────────────────────────────────────────────── */

  const WEARS = { oura: 'Oura', apple: 'Apple Watch', garmin: 'Garmin', whoop: 'WHOOP', fitbit: 'Fitbit', polar: 'Polar' };
  const SIDES = [
    ['For you', I.user, ['Kygo for free, so you can use it yourself', 'A code with your name on it', 'Your own page to link in your bio', 'Your numbers: sign ups, trials and subscriptions']],
    ['For your audience', I.gift, ['14 days free instead of 7', 'Your name and code at the top of the page', 'Everything in Kygo from the first day', 'The normal price after that, or cancel before it starts']],
  ];
  const HOW = [
    ['Apply', 'Tell us where you post and what you wear. We reply by email.'],
    ['Get set up', 'We turn on Kygo for you and make your code and page.'],
    ['Post and share your code', 'Say you work with Kygo, in your own words. We send you your numbers.'],
  ];
  const FIT = ['You wear a tracker and post about health, food, training or sleep', 'Your audience trusts what you recommend', 'You want to use Kygo yourself before you talk about it', 'Your posts sound like you, not like an ad'];
  const CREATOR_FAQ = [
    ['Is it paid?','It can be. Tell us how you like to work in the form, and we agree the details with you before you post anything.'],
    ['How will I know if my code works?','Every sign up, trial and subscription from your code is counted, and we’ll share the numbers with you.'],
    ['What do I have to say in my posts?','Say clearly that you’re working with Kygo, at the start of the post and out loud in a video. A code on its own isn’t enough. We’ll help with the wording.'],
    ['Can I just share Kygo as a user?','Yes. Every Kygo user has a <a class="link" href="/refer">refer a friend code</a> that earns free months.'],
  ];

  class KygoCreators extends KygoReferralBase {
    static get observedAttributes() { return ['data-form-result']; }

    get _page() {
      return { name: 'Kygo for creators', path: '/creators',
        description: 'Get your own Kygo code and give your audience 14 days free. For creators who wear a tracker and post about food, training, sleep or health.' };
    }

    attributeChangedCallback(name, old, value) {
      if (!value) return;
      clearTimeout(this._timeout);
      if (value === 'success') this._sent();
      else this._fail(value.replace(/^error:/, ''));
      this.removeAttribute('data-form-result');
    }

    disconnectedCallback() { clearTimeout(this._timeout); }

    _css() {
      return `.idea{display:flex;flex-direction:column;border-radius:20px;overflow:hidden;background:#fff;border:1px solid var(--line)}
.idea .pic{height:230px;background:#dcf3e4;overflow:hidden;position:relative}
.idea .pic>img{width:100%;height:100%;object-fit:cover}
.idea .tx{padding:18px 24px 26px}.idea p{color:var(--grey);font-size:16px;margin-top:6px}
.tag{position:absolute;left:14px;bottom:14px;max-width:calc(100% - 28px);background:#fff;border-radius:12px;padding:9px 13px;font-size:14.5px;font-weight:600;line-height:1.3;box-shadow:0 10px 24px -10px rgba(15,23,42,.5)}
.mini{position:absolute;left:22px;right:22px;top:14px;background:#fff;border-radius:18px;padding:16px 18px;box-shadow:0 16px 34px -18px rgba(15,23,42,.45);font-size:14.5px;line-height:1.45}
.mini .r{display:grid;grid-template-columns:74px minmax(0,1fr) 48px;gap:10px;align-items:center;font-size:13.5px;margin-top:10px}
.mini .r i{height:8px;border-radius:9px;background:#e2e8f0;overflow:hidden;display:block}.mini .r i:before{content:"";display:block;height:100%;width:var(--w);background:var(--c);border-radius:9px}
.gets h3{font-size:24px;margin:18px 0 18px;letter-spacing:-.01em}.gets .card{padding:32px}
.how{list-style:none;padding:0;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:36px}
.how b.n{width:48px;height:48px;border-radius:50%;background:var(--green);display:grid;place-items:center;font-size:21px;font-weight:700}
.how li{position:relative}.how li:not(:last-child):after{content:"";position:absolute;left:64px;right:-20px;top:23px;height:2px;background:#cbd5e1}
.how h3{font-size:22px;margin:18px 0 6px}.how p{color:var(--grey)}
.apply .ticks svg{color:#4ade80}.apply .formcard{color:var(--ink)}.apply .formcard .small{color:var(--grey)}
@media(min-width:861px){.apply .f{grid-template-columns:repeat(2,minmax(0,1fr))}.apply .f>*{grid-column:1/-1}.apply .f>:nth-child(1),.apply .f>:nth-child(2){grid-column:auto}}
@media(max-width:860px){
.gets .card{padding:26px 22px}
.how{grid-template-columns:minmax(0,1fr);gap:0}
.how li{padding:0 0 30px 66px}.how li:last-child{padding-bottom:0}.how b.n{position:absolute;left:0;top:0}.how h3{margin-top:9px}
.how li:not(:last-child):after{left:23px;right:auto;top:48px;bottom:0;width:2px;height:auto}
}
.eg{position:absolute;left:20px;bottom:12px;font-size:13.5px;color:#475569}
.hp{position:absolute;left:-9999px;width:1px;height:1px;overflow:hidden}
.done:focus{outline:none}
`;
    }

    _invite() {
      return `<div class="phone" role="img" aria-label="A creator’s invite page: Jordan gave you 14 days free, with the code JORDAN and a button to copy it and get Kygo"><div class="scr" aria-hidden="true"><div class="brand"><img class="logo" src="${this._img('logo.png')}" alt="">Kygo</div><div style="padding:16px 18px;text-align:center">
        <div style="font-size:22px;font-weight:700;line-height:1.2">Jordan gave you <span class="nw">14 days free</span></div>
        <div class="codebox" style="background:#fff">Your code<b>JORDAN</b></div><div class="fb" style="padding:14px">Copy code and get Kygo</div>
        <div class="g" style="margin:14px 4px;font-size:13px">See how your meals affect your sleep, energy and recovery. Enter this code when you sign up.</div></div>
        <img src="${this._img('invite-screen.jpg')}" alt="" style="width:210px;margin:0 auto;border-radius:24px 24px 0 0;border:6px solid #0b0f19;border-bottom:0"></div></div>`;
    }

    _ideas() {
      const card = (pic, title, text) => `<div class="idea"><div class="pic">${pic}</div><div class="tx"><h3>${title}</h3><p>${text}</p></div></div>`;
      const bar = (label, w, c, v) => `<div class="r"><span>${label}</span><i style="--w:${w}%;--c:${c}"></i><b>${v} pts</b></div>`;
      return `<div class="grid3">${
        card(`<img src="${this._img('post-meal.jpg')}" alt="Plate of salmon, rice and asparagus" loading="lazy"><div class="tag">One photo, meal logged</div>`, 'Log your whole day', 'Film every meal with one photo each. Show how little time it takes.')}${
        card(`<div class="mini"><b style="font-size:17px">Magnesium glycinate</b><br>Days you take it, your Sleep Score runs <b style="color:var(--deep)">9 pts higher</b> the next day.${bar('Not taken', 62, '#64748b', 71)}${bar('Taken', 80, '#22c55e', 80)}</div><div class="eg">Example from the Kygo app</div>`, 'Show what your data says', 'Open a pattern Kygo found in your own food and sleep, and react to it.')}${
        card(`<img src="${this._img('post-watch.jpg')}" alt="Hand holding a smartwatch over white sheets" style="object-position:50% 38%" loading="lazy"><div class="tag">So what did you eat?</div>`, 'Fill in what your wearable misses', 'Put last night’s score next to yesterday’s dinner.')}</div>`;
    }

    _form() {
      const chips = (name, label, list) => `<div role="group" aria-label="${label}"><span class="lab">${label}</span><div class="chips">${list.map(([v, html]) => `<label><input type="checkbox" name="${name}" value="${v}"><span>${html || v}</span></label>`).join('')}</div></div>`;
      return `<div class="card formcard"><form class="f" novalidate>
        <div><label for="n">Name</label><input type="text" id="n" autocomplete="name" maxlength="80"></div>
        <div><label for="e">Email</label><input type="email" id="e" autocomplete="email" maxlength="120"></div>
        <div><label for="u">Link to your main account</label><input type="text" id="u" inputmode="url" autocapitalize="none" placeholder="tiktok.com/@you" maxlength="200"></div>
        ${chips('wear', 'What do you wear?', [...Object.keys(WEARS).map(w => [WEARS[w], `<img src="${this._img(w + '.png')}" alt="">${WEARS[w]}`]), ['Something else']])}
        ${chips('work', 'How do you like to work?', [['Try Kygo first'], ['Paid posts'], ['Commission']])}
        <div><label for="c">Code you’d like <span class="opt">(optional)</span></label><input type="text" id="c" placeholder="JORDAN" maxlength="20" autocomplete="off" style="text-transform:uppercase"></div>
        <div class="hp" aria-hidden="true"><label for="w">Leave this empty</label><input type="text" id="w" tabindex="-1" autocomplete="off"></div>
        <p class="err" id="form-err" role="alert" hidden></p>
        <button class="btn" id="send">Send application${I.arrow}</button>
        <p class="small">Next, we reply by email. If it’s a fit, we set up your code and link.</p></form>
        <div class="done" tabindex="-1"><span class="ic">${I.check}</span><h3 style="margin-top:16px;font-size:22px">Thanks, we’ve got it</h3><p style="color:var(--grey);margin-top:6px">We’ll reply to your email. In the meantime, you can try Kygo free for 7 days.</p></div></div>`;
    }

    _body() {
      return `<section class="band first"><div class="wrap split"><div><span class="pill">Kygo for creators</span><h1>Get your own Kygo code. <em class="l">Give your audience 14 days free.</em></h1>
        <p class="lead">For people who wear a tracker and post about food, training, sleep or health.</p>
        <div class="cta">${btn('Apply for a code', '#apply')}${btn('See how it works', '#how', 'grey')}</div></div>${this._invite()}</div></section>
      <section class="band soft"><div class="wrap gets"><div class="head"><h2>What everyone gets</h2></div><div class="grid2">${SIDES.map(([t, i, l]) => `<div class="card"><span class="ic">${i}</span><h3>${t}</h3>${ticks(l)}</div>`).join('')}</div></div></section>
      <section class="band" id="how"><div class="wrap"><div class="head"><h2>How it works</h2></div><ol class="how">${HOW.map(([t, d], n) => `<li><b class="n">${n + 1}</b><h3>${t}</h3><p>${d}</p></li>`).join('')}</ol></div></section>
      <section class="band soft"><div class="wrap"><div class="head"><h2>Three ideas for your first post</h2></div>${this._ideas()}</div></section>
      <section class="band navy apply" id="apply"><div class="wrap split top"><div><h2>Apply for a code</h2><p class="lead" style="margin:14px 0 30px">A real person reads every application. Your audience can be any size. You’re a good fit if:</p>${ticks(FIT)}</div>${this._form()}</div></section>
      <section class="band"><div class="wrap narrow"><div class="head"><h2>Questions</h2></div>${faq(CREATOR_FAQ)}</div></section>`;
    }

    _bindEvents() {
      this.$('form').addEventListener('submit', e => { e.preventDefault(); this._send(); });
    }

    _send() {
      const val = id => this.$('#' + id).value.trim();
      const picked = name => [...this.shadowRoot.querySelectorAll(`input[name=${name}]:checked`)].map(i => i.value).join(', ') || 'not said';
      if (val('w')) { this._sent(); return; }
      const missing = !val('n') ? ['n', 'Add your name.'] : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val('e')) ? ['e', 'Add an email address we can reply to.'] : !val('u') ? ['u', 'Add a link to where you post.'] : null;
      if (missing) { this._fail(missing[1]); this.$('#' + missing[0]).focus(); return; }
      this.$('#form-err').hidden = true;
      this.$('#send').disabled = true;
      this.$('#send').textContent = 'Sending...';
      // The contact form's own fields: its backend needs every one filled in.
      this.dispatchEvent(new CustomEvent('contactSubmit', { bubbles: true, composed: true, detail: {
        firstName: val('n'), lastName: '(creator)', email: val('e'), subject: 'partnership',
        message: `Creator code application\nAccount: ${val('u')}\nWears: ${picked('wear')}\nLikes to work by: ${picked('work')}\nCode they'd like: ${val('c').toUpperCase() || 'no preference'}`,
      } }));
      // No answer from the page: say so, never fake a thank you.
      clearTimeout(this._timeout);
      this._timeout = setTimeout(() => this._fail(`That didn’t send. Try again, or email ${SUPPORT}.`), 10000);
    }

    _fail(text) {
      this.$('#form-err').textContent = text || `That didn’t send. Try again, or email ${SUPPORT}.`;
      this.$('#form-err').hidden = false;
      this.$('#send').disabled = false;
      this.$('#send').innerHTML = `Send application${I.arrow}`;
    }

    _sent() {
      this.$('.formcard').classList.add('sent');
      this.$('.done').focus({ preventScroll: true });
      this._scrollTo('apply');
    }

    _seoText() {
      return `Kygo for creators. ${this._page.description} ${SIDES.map(s => `${s[0]}: ${s[2].join(', ')}.`).join(' ')} How it works: ${HOW.map(h => `${h[0]}. ${h[1]}`).join(' ')} ${CREATOR_FAQ.map(f => `${f[0]} ${plain(f[1])}`).join(' ')}`;
    }
  }

  /* ── /referral-terms ───────────────────────────────────────────────────── */

  const link = (text, href) => `<a class="link" href="${href}">${text}</a>`;
  const ul = list => `<ul>${list.map(x => `<li>${x}</li>`).join('')}</ul>`;
  const FACTS = [['14 days', 'free trial for your friend, instead of 7'], ['1 month', 'free for you when they pay'], ['6 months', 'the most you can earn in 365 days'], ['No cash', 'value, and no selling or swapping']];
  // [id, heading, the short version, the full terms]
  const TERMS = [
    ['about','About these terms','These terms cover sharing a Kygo code and signing up with one.',
    `<p>The Kygo referral program (the “Program”) is run by Kygo Health LLC (“Kygo,” “we,” “us”). By sharing a referral code or signing up with one, you agree to these terms.</p><p>They add to our ${link('Terms and Conditions','/terms-conditions')} and ${link('Privacy Policy','/privacy-policy')}. If these terms and the Terms and Conditions say different things about referrals, these terms apply.</p>`],
    ['who','Who can take part','Anyone with a Kygo account can share. Your friend has to be new to Kygo.',
    `<p>Anyone with a Kygo account can share a code. You’ll find yours in Kygo under Settings, then Refer a friend.</p><p>Your friend must be creating a new Kygo account and must not have had a Kygo trial or subscription before. You can’t use your own code, and each new account can use one code.</p><p>The age rules in our Terms and Conditions apply to both of you.</p>`],
    ['friend','What your friend gets','A 14-day free trial instead of 7, at the normal price.',
    `<p>Your friend enters your code while signing up. We can’t add a code to an account later.</p>`+ul(['The code’s 14-day trial comes with the yearly plan. Other plans keep whatever trial the app shows for them.','The code makes the trial longer. It doesn’t change the price, which is shown before your friend starts.','When the trial ends, the yearly plan starts and your friend is charged the price shown, unless they cancel before then.','Apple, Google or our billing provider decides who can have a free trial. Someone who has already used a Kygo trial may not get another.'])],
    ['you','What you get','One free month for each friend who pays for Kygo.',
    `<p>You earn one free month (30 days) when a friend who signed up with your code makes their first payment to Kygo.</p>`+ul(['Installing Kygo, signing up or starting a free trial doesn’t earn a month. Neither does a plan that was free.','You can earn up to 6 free months in any 365 days. A friend who pays after that still gets the longer trial, but doesn’t earn you a month.','Codes entered before the Program opened don’t count.'])],
    ['added','How free months are added','Your next payment comes later.',
    `<p>We add a free month by moving your renewal date back 30 days. You aren’t charged for that time.</p>`+ul(['We add your months in the last few days before your plan renews, or sooner once you have 3 waiting.','If you’re in a free trial or don’t have a paid plan, your months wait in your account until you do.','A Lifetime plan has no renewal date, so free months can’t be added to it.','Apple, Google and our billing provider control renewal dates, and Apple limits how often one can move in a year. If a change is refused, your months stay in your account and we try again.'])],
    ['refunds','Refunds','If your friend is refunded, a month we haven’t added yet is taken back.',
    `<p>If your friend gets a refund before we’ve added the free month they earned you, we remove that month. A month already added to your plan stays.</p>`],
    ['sharing','Sharing your code','Share with people you know. If you post it publicly, say that you get a reward.',
    `<p>You can share your code with friends and family and on your own social accounts. If you post it publicly, say clearly in the post that you get a free month when someone subscribes.</p><p>Please don’t:</p>`+ul(['send your code in bulk to people who don’t know you','buy ads with your code, or post it on coupon or deal sites','invite yourself or create fake accounts','pretend to be Kygo, or make health claims about it'])+`<p>If you do, we may stop your code, remove free months you haven’t used and end your part in the Program.</p>`],
    ['value','No cash value','Free months can’t be sold, swapped or paid out.',
    `<p>Free months have no cash value. You can’t sell them, transfer them or exchange them for money or credit.</p><p>If you delete your Kygo account, your code and any months we haven’t added are deleted with it.</p>`],
    ['creators','Creator and trainer codes','These give the same trial, but don’t earn free months.',
    `<p>Codes we issue to creators and trainers give new users the same 14-day trial. They don’t earn free months. If we’ve made a separate agreement with you, that agreement applies.</p>`],
    ['privacy','What you see about each other','First names and sign up status. Never food or health data.',
    `<p>Anyone who opens your link or enters your code can see your first name.</p><p>You can see a friend’s first name and where they are: signed up, in their free trial, subscribed or refunded. You can’t see their food, health data or email address, and they can’t see yours.</p>`],
    ['changes','Changes and ending the program','We can change or end it. Months you’ve earned stay yours.',
    `<p>We may change, pause or end the Program or these terms at any time. We’ll update the date at the top, and we’ll tell you about major changes in the app or by email.</p><p>If we end the Program, we’ll still add the months you earned before it ended.</p>`],
    ['rest','The rest','Apple and Google aren’t part of this.',
    `<p>Apple and Google don’t sponsor or run the Program and aren’t responsible for it. The Program isn’t available where the law doesn’t allow it.</p><p>The parts of our Terms and Conditions about disclaimers, liability, disputes and governing law also apply to the Program.</p>`],
    ['contact','Questions','Email us.',`<p>Write to ${link(SUPPORT,'mailto:'+SUPPORT)}.</p><p>Kygo Health LLC, 30 N Gould St Ste N, Sheridan, WY 82801</p>`],
  ];

  class KygoReferralTerms extends KygoReferralBase {
    get _page() {
      return { name: 'Kygo referral program terms', path: '/referral-terms',
        description: 'The rules for sharing a Kygo code and earning free months: who can take part, what each person gets, limits, refunds and privacy.' };
    }

    _css() {
      return `.legal p{color:#334155;margin-top:12px;max-width:66ch}.legal>p:first-child{margin-top:0}
.legal ul{margin-top:12px;padding-left:22px;color:#334155;display:grid;gap:8px;max-width:64ch}
.date{color:var(--grey);margin-top:14px}
.toc a{display:block;text-decoration:none;color:var(--grey);padding:9px 14px;border-radius:10px;font-size:15.5px;font-weight:500;line-height:1.35}
.toc a:hover{background:var(--soft);color:var(--ink)}
.glance{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px;margin-top:36px}.glance div{background:var(--soft);border-radius:16px;padding:20px;font-size:15.5px;color:var(--grey);line-height:1.4}.glance b{display:block;color:var(--ink);font-size:25px;letter-spacing:-.015em;line-height:1.25;margin-bottom:4px}
.side{display:grid;grid-template-columns:260px minmax(0,1fr);gap:44px;align-items:start}.side .toc{position:sticky;top:calc(var(--kygo-nav-h,65px) + 16px);background:#fff;border:1px solid var(--line);border-radius:20px;padding:12px}
.s{background:#fff;border:1px solid var(--line);border-radius:20px;padding:30px 32px;margin-bottom:16px}.s h2{font-size:24px}.s .pl{font-weight:600;color:var(--deep);margin:8px 0 14px;font-size:17.5px;line-height:1.45}.s h2 span{color:#64748b;font-weight:500;margin-right:10px}
details.jump{display:none}
@media(max-width:860px){.glance{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.glance div{padding:16px}.glance b{font-size:21px}.side{grid-template-columns:minmax(0,1fr);gap:16px}.side>.toc{display:none}details.jump{display:block;background:#fff;border:1px solid var(--line);border-radius:16px;padding:0 18px}.jump summary{list-style:none;display:flex;justify-content:space-between;align-items:center;font-weight:600;min-height:54px;cursor:pointer}.jump summary::-webkit-details-marker{display:none}.jump .toc{margin:0 -8px 10px}.s{padding:24px 20px}}`;
    }

    _body() {
      const toc = `<nav class="toc" aria-label="Sections">${TERMS.map(([id, t]) => `<a href="#${id}">${t}</a>`).join('')}</nav>`;
      return `<section style="padding:64px 0 48px"><div class="wrap"><h1>Referral program terms</h1><p class="lead" style="margin-top:16px">The rules for sharing your Kygo code and earning free months. Each part starts with the short version.</p>
        <p class="date">Last updated: ${TERMS_UPDATED}</p><div class="glance">${FACTS.map(([a, b]) => `<div><b>${a}</b>${b}</div>`).join('')}</div></div></section>
      <section class="band soft" style="padding-top:44px"><div class="wrap side"><details class="jump"><summary>Jump to a section${I.chev}</summary>${toc}</details>${toc}
        <div>${TERMS.map(([id, t, short, full], n) => `<div class="s" id="${id}"><h2><span>${n + 1}</span>${t}</h2><p class="pl">${short}</p><div class="legal">${full}</div></div>`).join('')}
        <p class="small" style="padding:8px 4px">The full terms count, not the short versions.</p></div></div></section>`;
    }

    _seoText() {
      return `Kygo referral program terms. ${TERMS.map(([, t, short, full]) => `${t}. ${short} ${plain(full)}`).join(' ')}`;
    }
  }

  customElements.define('kygo-refer', KygoRefer);
  customElements.define('kygo-creators', KygoCreators);
  customElements.define('kygo-referral-terms', KygoReferralTerms);
})();
