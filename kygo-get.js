/**
 * Kygo Health - "Get Kygo" popup for computers.
 *
 * kygo-cta.js loads this file on computers only (never on a phone, never in a
 * frame). Pressing any single "Start your free trial" button there opens this
 * popup: a QR code for the phone, and a button that carries on in the web app.
 *
 *   window.KygoGet.open({ slug, surface, content })  -> true when it opened
 *   window.KygoGet.scanUrl({ slug })                 -> the address in the QR
 *
 * The QR holds https://www.kygo.app/scan?..., a Wix redirect to get.html in
 * this repo. get.html sends the phone to the right store through the same
 * Tenjin links as every other button, so a scanned install keeps its page
 * (site_id), placement (creative_name qr-<slug>) and paid campaign.
 *
 * Tracking: "Continue on the web" carries data-destination="web", so
 * kygo-tracking.js files it as web_signup, and it sends Mixpanel cta_clicked
 * {slug, surface, destination:'web'} like the button that opened the popup.
 */
(function () {
  if (window.KygoGet) return;
  const SCAN = 'https://www.kygo.app/scan';
  const LOGO = 'https://static.wixstatic.com/media/273a63_d0b94a6b9cb54aff93a61cb4f2229b21~mv2.png/v1/crop/x_138,y_134,w_720,h_720/fill/w_160,h_160,al_c/kygo-logo.png';

  /* ── QR encoder: byte mode, level L, versions 3 to 6 (up to 134 bytes) ── */
  // version: [data codewords, error codewords per block, blocks]
  const V = { 3: [55, 15, 1], 4: [80, 20, 1], 5: [108, 26, 1], 6: [136, 18, 2] };
  const MAX_BYTES = 134;
  const EXP = [], LOG = [];
  for (let i = 0, x = 1; i < 255; i++) { EXP[i] = x; LOG[x] = i; x <<= 1; if (x & 256) x ^= 285; }
  const mul = (a, b) => (a && b ? EXP[(LOG[a] + LOG[b]) % 255] : 0);

  function ecc(data, n) {
    let g = [1];
    for (let i = 0; i < n; i++) {
      const next = new Array(g.length + 1).fill(0);
      g.forEach((c, j) => { next[j] ^= c; next[j + 1] ^= mul(c, EXP[i]); });
      g = next;
    }
    const r = new Array(n).fill(0);
    data.forEach((d) => {
      const f = d ^ r.shift();
      r.push(0);
      for (let j = 0; j < n; j++) r[j] ^= mul(g[j + 1], f);
    });
    return r;
  }

  /** Returns a square array of booleans (true = dark), or null if too long. */
  function qr(text) {
    const bytes = Array.from(new TextEncoder().encode(text));
    const ver = [3, 4, 5, 6].find((v) => bytes.length + 2 <= V[v][0]);
    if (!ver) return null;
    const [total, en, nb] = V[ver];
    const bits = [];
    const put = (v, n) => { for (let i = n - 1; i >= 0; i--) bits.push((v >> i) & 1); };
    put(4, 4); put(bytes.length, 8);
    bytes.forEach((b) => put(b, 8));
    put(0, Math.min(4, total * 8 - bits.length));
    while (bits.length % 8) bits.push(0);
    const data = [];
    for (let i = 0; i < bits.length; i += 8) data.push(parseInt(bits.slice(i, i + 8).join(''), 2));
    for (let p = 0; data.length < total; p++) data.push(p % 2 ? 17 : 236);
    const len = total / nb, blocks = [], ecs = [], words = [];
    for (let i = 0; i < nb; i++) { blocks.push(data.slice(i * len, (i + 1) * len)); ecs.push(ecc(blocks[i], en)); }
    for (let i = 0; i < len; i++) blocks.forEach((b) => words.push(b[i]));
    for (let i = 0; i < en; i++) ecs.forEach((b) => words.push(b[i]));

    const n = 17 + 4 * ver;
    const m = Array.from({ length: n }, () => new Array(n).fill(null));
    const set = (r, c, v) => { if (r >= 0 && c >= 0 && r < n && c < n) m[r][c] = !!v; };
    const finder = (r, c) => {
      for (let y = -1; y < 8; y++) for (let x = -1; x < 8; x++) {
        const d = Math.max(Math.abs(y - 3), Math.abs(x - 3));
        set(r + y, c + x, d !== 2 && d < 4);
      }
    };
    finder(0, 0); finder(0, n - 7); finder(n - 7, 0);
    for (let y = -2; y < 3; y++) for (let x = -2; x < 3; x++) set(n - 7 + y, n - 7 + x, Math.max(Math.abs(y), Math.abs(x)) !== 1);
    for (let i = 8; i < n - 8; i++) { set(6, i, i % 2 === 0); set(i, 6, i % 2 === 0); }
    // Format bits for level L, mask 0.
    const fmt = 0x77C4;
    for (let i = 0; i < 15; i++) {
      const b = (fmt >> i) & 1;
      if (i < 6) set(i, 8, b); else if (i < 8) set(i + 1, 8, b); else set(n - 15 + i, 8, b);
      if (i < 8) set(8, n - 1 - i, b); else if (i === 8) set(8, 7, b); else set(8, 14 - i, b);
    }
    set(n - 8, 8, 1);
    let k = 0;
    for (let c = n - 1, up = true; c > 0; c -= 2, up = !up) {
      if (c === 6) c--;
      for (let i = 0; i < n; i++) {
        const r = up ? n - 1 - i : i;
        for (let j = 0; j < 2; j++) {
          if (m[r][c - j] !== null) continue;
          const bit = k < words.length * 8 ? (words[k >> 3] >> (7 - (k & 7))) & 1 : 0;
          k++;
          m[r][c - j] = !!(bit ^ ((r + c - j) % 2 === 0 ? 1 : 0));
        }
      }
    }
    return m;
  }

  function qrSvg(text) {
    const m = qr(text);
    if (!m) return '';
    const n = m.length;
    let d = '';
    m.forEach((row, y) => row.forEach((on, x) => { if (on) d += `M${x + 4} ${y + 4}h1v1h-1z`; }));
    return `<svg viewBox="0 0 ${n + 8} ${n + 8}" role="img" aria-label="QR code to get Kygo on your phone" shape-rendering="crispEdges"><path fill="#fff" d="M0 0h${n + 8}v${n + 8}H0z"/><path fill="#0F172A" d="${d}"/></svg>`;
  }

  /* ── The address in the QR ────────────────────────────────────────────── */

  /** s = placement, p = page, c / t = the visit's utm_campaign / utm_content,
   *  r = the landing path of a Reddit visit. The least important go first if
   *  the address would not fit the code. */
  function scanUrl(o) {
    let a = {};
    try { a = (window.KygoAttribution && window.KygoAttribution.capture()) || {}; } catch (e) { /* untagged */ }
    const utm = a.utm || {};
    const all = [
      ['s', String((o && o.slug) || 'site').slice(0, 40)],
      ['c', String(utm.utm_campaign || '').slice(0, 40)],
      ['r', String(a.reddit || '').slice(0, 50)],
      ['p', window.location.pathname.slice(0, 50)],
      ['t', String(utm.utm_content || '').slice(0, 40)]
    ].filter((e) => e[1]);
    const build = (list) => SCAN + '?' + list.map((e) => e[0] + '=' + encodeURIComponent(e[1]).replace(/%2F/g, '/')).join('&');
    while (all.length > 1 && build(all).length > MAX_BYTES) all.pop();
    const url = build(all);
    return url.length > MAX_BYTES ? SCAN : url;
  }

  /* ── Popup ────────────────────────────────────────────────────────────── */

  class KygoGetApp extends HTMLElement {
    constructor() { super(); this.attachShadow({ mode: 'open' }); }

    show(o) {
      const slug = o.slug || 'site';
      const surface = o.surface || 'home';
      // kygo-tracking.js reads these off the host, as it does for <kygo-cta>.
      this.setAttribute('slug', slug);
      this.setAttribute('surface', surface);
      const web = o.webUrl || (window.KygoAttribution
        ? window.KygoAttribution.webUrl({ medium: surface, campaign: slug, content: o.content })
        : 'https://app.kygo.app/start');
      this.shadowRoot.innerHTML = `
        <style>
          *,*::before,*::after{margin:0;padding:0;box-sizing:border-box}
          dialog{margin:auto;width:min(400px,calc(100vw - 32px));max-height:calc(100vh - 32px);overflow:auto;border:0;border-radius:20px;background:#fff;color:#0F172A;font-family:'Space Grotesk',-apple-system,BlinkMacSystemFont,sans-serif;line-height:1.5;box-shadow:0 32px 80px -16px rgba(15,23,42,.45)}
          dialog::backdrop{background:rgba(15,23,42,.6)}
          .in{position:relative;padding:32px 32px 28px;text-align:center}
          .x{position:absolute;top:14px;right:14px;width:36px;height:36px;border:0;border-radius:12px;background:#F1F5F9;color:#475569;cursor:pointer;display:flex;align-items:center;justify-content:center}
          .x:hover{color:#0F172A;background:#E2E8F0}
          .x svg{width:16px;height:16px}
          .logo{width:48px;height:48px;display:block;margin:0 auto 12px}
          h2{font-size:24px;font-weight:700;line-height:1.15;letter-spacing:-.02em}
          .sub{margin-top:8px;font-size:15px;color:#475569}
          .qr{width:224px;margin:20px auto 0;padding:0;overflow:hidden;border:1px solid #E2E8F0;border-radius:20px;background:#fff}
          .qr svg{display:block;width:100%;height:auto}
          .or{display:flex;align-items:center;gap:12px;margin:22px 0 16px;font-size:13px;color:#475569}
          .or::before,.or::after{content:'';flex:1;height:1px;background:#E2E8F0}
          .web{display:flex;align-items:center;justify-content:center;min-height:50px;padding:0 20px;border-radius:12px;background:#22C55E;color:#0F172A;font-size:15px;font-weight:600;text-decoration:none}
          .web:hover{background:#16A34A}
          .note{margin-top:12px;font-size:13px;color:#475569}
          .x:focus-visible,.web:focus-visible{outline:2px solid #16A34A;outline-offset:3px}
          @media(prefers-reduced-motion:no-preference){dialog[open]{animation:in .18s ease-out}}
          @keyframes in{from{opacity:0;transform:translateY(8px)}}
        </style>
        <dialog aria-labelledby="t">
          <div class="in">
            <button class="x" type="button" aria-label="Close"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg></button>
            <img class="logo" src="${LOGO}" alt="" />
            <h2 id="t">Get Kygo on your phone</h2>
            <p class="sub">Scan with your camera. It opens the right store for iPhone or Android.</p>
            <div class="qr">${qrSvg(scanUrl({ slug }))}</div>
            <div class="or">or</div>
            <a class="web" data-destination="web" target="_blank" rel="noopener">Continue on the web</a>
            <p class="note">7-day free trial. Cancel anytime.</p>
          </div>
        </dialog>`;
      const dlg = this.shadowRoot.querySelector('dialog');
      const link = this.shadowRoot.querySelector('.web');
      link.href = web;
      link.addEventListener('click', () => {
        try { if (window.mixpanel) window.mixpanel.track('cta_clicked', { slug: o.mpSlug || slug, surface: o.mpSurface || surface, destination: 'web' }); } catch (e) { /* never block the click */ }
      });
      this.shadowRoot.querySelector('.x').addEventListener('click', () => dlg.close());
      // A press on the dark area around the card closes it.
      dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
      dlg.showModal();
    }
  }
  if (!customElements.get('kygo-get-app')) customElements.define('kygo-get-app', KygoGetApp);

  function open(o) {
    if (typeof HTMLDialogElement === 'undefined' || !HTMLDialogElement.prototype.showModal) return false;
    try {
      let el = document.querySelector('kygo-get-app');
      if (!el) { el = document.createElement('kygo-get-app'); document.body.appendChild(el); }
      el.show(o || {});
      return true;
    } catch (e) { return false; }
  }

  window.KygoGet = { open, scanUrl, qr };
})();
