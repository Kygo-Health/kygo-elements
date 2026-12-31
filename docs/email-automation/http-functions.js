import { ok, badRequest, serverError, notFound, response } from 'wix-http-functions';
import wixData from 'wix-data';
import { getSecret } from 'wix-secrets-backend';
import { fetch } from 'wix-fetch';

// POST https://www.kygo.app/_functions/subscribe
// body: { "email": "...", "source": "blog-post" | "tool-<name>" | "footer" }
export async function post_subscribe(request) {
  let body;
  try {
    body = await request.body.json();
  } catch (e) {
    return badRequest({ headers: cors(), body: { error: 'bad json' } });
  }

  const email = (body.email || '').trim().toLowerCase();
  const source = body.source || 'unknown';

  if (!email || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    return badRequest({ headers: cors(), body: { error: 'invalid email' } });
  }

  const row = { email, source, subscribedAt: new Date() };
  // A sign-up that arrives without a source still gets 'unknown', plus a
  // sourceHint naming the page that sent it (referer host + path, no query
  // string, so no utm values or addresses), so the surface can be found.
  if (!body.source) row.sourceHint = sourceHint(request);

  try {
    const inserted = await wixData.insert('Subscribers', row, { suppressAuth: true });
    return ok({ headers: cors(), body: { ok: true, id: inserted._id } });
  } catch (err) {
    return serverError({ headers: cors(), body: { error: String(err) } });
  }
}

function sourceHint(request) {
  const h = (request && request.headers) || {};
  const pick = (k) => String(h[k] || h[k.toLowerCase()] || '');
  let where = '';
  try {
    const u = new URL(pick('referer'));
    where = u.host + u.pathname;
  } catch (e) {
    where = pick('origin') || 'no-referer';
  }
  const type = pick('content-type').split(';')[0];
  return (where + (type ? ' ' + type : '')).replace(/[^\w\-.\/: ]/g, '').slice(0, 120);
}

export function options_subscribe() {
  return ok({ headers: cors() });
}

function cors() {
  return {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type'
  };
}

// ── Kygo Picks: live Amazon product data ────────────────────────────────
// GET https://www.kygo.app/_functions/amazonPicks
// Uses Wix secrets AMZ_CREATOR_ID and AMZ_CREATOR_SECRET (optional AMZ_CREATOR_VERSION).

const PARTNER_TAG = 'kygohealthapp-20';
const MARKETPLACE = 'www.amazon.com';
const API = 'https://creatorsapi.amazon/catalog/v1/getItems';

// Default list. The page sends its own list as ?asins=A,B,... (validated below), so adding a
// product only needs a kygo-picks.js change.
const ASINS = [
  'B0HJ9YNRW7', // Apple Watch Series 12
  'B0HJB6C34Y', // Apple Watch Ultra 4
  'B0GRJVBPH3', // Oura Ring 5
  'B0F8QWPVNK', // Garmin Forerunner 970
  'B0FPML7DJC', // WHOOP 5.0 (One bundle, 12-month membership)
  'B0H7X38W5B', // Google Pixel Watch 5
  'B0H1DG7XRW', // Samsung Galaxy Watch 9
  'B0CXHJRWN9'  // Polar Grit X2 Pro
];

// Amazon allows product data to be cached for up to 24 hours. We refresh hourly.
const TTL_MS = 60 * 60 * 1000;
const cacheByKey = {};
let tokenCache = { at: 0, token: null, version: null };

// Credential versions: 3.x use Login with Amazon, 2.x use Cognito.
const AUTH = {
  '3.1': { url: 'https://api.amazon.com/auth/o2/token', scope: 'creatorsapi::default', lwa: true },
  '2.1': { url: 'https://creatorsapi.auth.us-east-1.amazoncognito.com/oauth2/token', scope: 'creatorsapi/default', lwa: false }
};

async function optionalSecret(name) {
  try { return await getSecret(name); } catch (e) { return null; }
}

async function getToken() {
  if (tokenCache.token && Date.now() - tokenCache.at < 50 * 60 * 1000) return tokenCache;
  const id = await getSecret('AMZ_CREATOR_ID');
  const secret = await getSecret('AMZ_CREATOR_SECRET');
  const pinned = await optionalSecret('AMZ_CREATOR_VERSION');
  const versions = pinned ? [pinned.trim()] : ['3.1', '2.1'];
  let lastErr = '';
  for (const v of versions) {
    const a = AUTH[v] || (v.startsWith('3') ? AUTH['3.1'] : AUTH['2.1']);
    const body = 'grant_type=client_credentials&scope=' + encodeURIComponent(a.scope)
      + (a.lwa ? '&client_id=' + encodeURIComponent(id) + '&client_secret=' + encodeURIComponent(secret) : '');
    const headers = { 'Content-Type': 'application/x-www-form-urlencoded' };
    if (!a.lwa) headers.Authorization = 'Basic ' + Buffer.from(id + ':' + secret).toString('base64');
    const res = await fetch(a.url, { method: 'post', headers, body });
    if (res.ok) {
      const json = await res.json();
      tokenCache = { at: Date.now(), token: json.access_token, version: v };
      return tokenCache;
    }
    lastErr = v + ': ' + res.status + ' ' + (await res.text()).slice(0, 200);
  }
  throw new Error('Token request failed. ' + lastErr);
}

// Field names are lowerCamelCase in the Creators API; tolerate PA-API casing too.
const pick = (o, ...keys) => { for (const k of keys) if (o && o[k] != null) return o[k]; return null; };

async function fetchItems(asins) {
  const t = await getToken();
  const items = {};
  let errors = [];
  for (let i = 0; i < asins.length; i += 10) {
    const part = await fetchBatch(t, asins.slice(i, i + 10));
    Object.assign(items, part.items);
    errors = errors.concat(part.errors || []);
  }
  return { items, errors };
}

async function fetchBatch(t, batch) {
  const auth = t.version.startsWith('2') ? 'Bearer ' + t.token + ', Version ' + t.version : 'Bearer ' + t.token;
  const res = await fetch(API, {
    method: 'post',
    headers: { 'Content-Type': 'application/json', 'Authorization': auth, 'x-marketplace': MARKETPLACE },
    body: JSON.stringify({
      itemIds: batch,
      itemIdType: 'ASIN',
      partnerTag: PARTNER_TAG,
      marketplace: MARKETPLACE,
      resources: ['images.primary.large', 'itemInfo.title', 'offersV2.listings.price']
    })
  });
  const text = await res.text();
  if (!res.ok) throw new Error('getItems ' + res.status + ' ' + text.slice(0, 300));
  const json = JSON.parse(text);
  const list = pick(pick(json, 'itemsResult', 'ItemsResult') || {}, 'items', 'Items') || [];
  const items = {};
  for (const it of list) {
    const asin = pick(it, 'asin', 'ASIN');
    const img = pick(pick(pick(it, 'images', 'Images') || {}, 'primary', 'Primary') || {}, 'large', 'Large') || {};
    const title = pick(pick(pick(it, 'itemInfo', 'ItemInfo') || {}, 'title', 'Title') || {}, 'displayValue', 'DisplayValue');
    // Price: first listing's display amount (Creators API offersV2). Amazon allows showing it only
    // when it comes from the API and is refreshed within 24 h; we refresh hourly.
    const listings = pick(pick(it, 'offersV2', 'OffersV2') || {}, 'listings', 'Listings') || [];
    const pr = listings.length ? pick(listings[0], 'price', 'Price') : null;
    let price = '';
    if (pr) {
      const money = pick(pr, 'money', 'Money') || pr;
      price = pick(money, 'displayAmount', 'DisplayAmount') || '';
      const amt = pick(money, 'amount', 'Amount');
      if (!price && amt != null) price = '$' + Number(amt).toFixed(2);
      price = String(price).replace(/\.00$/, '');
    }
    items[asin] = {
      title: title || '',
      price,
      image: pick(img, 'url', 'URL') || '',
      url: pick(it, 'detailPageURL', 'detailPageUrl', 'DetailPageURL') || ('https://www.amazon.com/dp/' + asin + '?tag=' + PARTNER_TAG)
    };
  }
  const errors = pick(json, 'errors', 'Errors') || [];
  return { items, errors };
}

export async function get_amazonPicks(request) {
  const headers = { 'Content-Type': 'application/json', 'Cache-Control': 'public, max-age=3600' };
  const asked = String((request.query && request.query.asins) || '').split(',').map(a => a.trim().toUpperCase())
    .filter(a => /^[A-Z0-9]{10}$/.test(a)).slice(0, 30);
  const asins = asked.length ? [...new Set(asked)].sort() : ASINS;
  const key = asins.join(',');
  // Bound memory and API use if someone sends many different lists.
  if (!cacheByKey[key] && Object.keys(cacheByKey).length >= 10) delete cacheByKey[Object.keys(cacheByKey)[0]];
  let cache = cacheByKey[key] || { at: 0, items: null };
  try {
    if (!cache.items || Date.now() - cache.at > TTL_MS) {
      const { items, errors } = await fetchItems(asins);
      cache = cacheByKey[key] = { at: Date.now(), items, errors };
    }
    return ok({ headers, body: { updated: new Date(cache.at).toISOString(), items: cache.items, errors: cache.errors } });
  } catch (err) {
    console.error('amazonPicks', err.message);
    // Serve stale data if we have it; the page falls back to static links otherwise.
    if (cache.items) return ok({ headers, body: { updated: new Date(cache.at).toISOString(), items: cache.items, stale: true } });
    return serverError({ headers, body: { error: 'amazon_unavailable' } });
  }
}

// ── State of Wearable Accuracy nurture emails: tracked links ───────────
// GET https://www.kygo.app/_functions/go?id=<row token>&e=<email 1-5>&l=<link key>
// Every link in the nurture emails comes through here. Only the fixed keys below can be
// reached, so this is never an open redirect. The click is logged to the Apps Script web app
// (Wix secrets SOWA_NURTURE_URL and SOWA_NURTURE_SECRET), then a real 302 sends the reader to
// the destination with its UTM parameters unchanged. Keep NURTURE_LINKS identical to LINKS
// in the Apps Script Code.gs.

const NURTURE_UTM = '?utm_source=email&utm_medium=nurture&utm_campaign=sowa-2026&utm_content=';
const NURTURE_LINKS = {
  'e1-img': 'https://www.kygo.app/report-download' + NURTURE_UTM + 'email-1-image',
  'e1': 'https://www.kygo.app/report-download' + NURTURE_UTM + 'email-1',
  'e2-img': 'https://www.kygo.app/tools/wearable-accuracy' + NURTURE_UTM + 'email-2-image',
  'e2': 'https://www.kygo.app/tools/wearable-accuracy' + NURTURE_UTM + 'email-2',
  'e3-img': 'https://www.kygo.app/best-wearables' + NURTURE_UTM + 'email-3-image',
  'e3': 'https://www.kygo.app/best-wearables' + NURTURE_UTM + 'email-3',
  'e4-img': 'https://app.kygo.app/start' + NURTURE_UTM + 'email-4-image',
  'e4': 'https://app.kygo.app/start' + NURTURE_UTM + 'email-4',
  'e5-img': 'https://app.kygo.app/start' + NURTURE_UTM + 'email-5-image',
  'e5-ios': 'https://track.tenjin.com/v0/click/cGxLgiFXo568zuRagtaj4P?site_id=sowa-2026&creative_name=email-5-ios',
  'e5-android': 'https://track.tenjin.com/v0/click/dqOjxxwQjbt0R8i6TJRLpO?site_id=sowa-2026&creative_name=email-5-android',
  'e5-web': 'https://app.kygo.app/start' + NURTURE_UTM + 'email-5-web'
};
// Longest a click waits for the log before redirecting. The log request keeps going after.
const CLICK_WAIT_MS = 1500;

export async function get_go(request) {
  const q = request.query || {};
  const key = String(q.l || '');
  const e = String(q.e || '');
  const id = String(q.id || '');
  const dest = Object.prototype.hasOwnProperty.call(NURTURE_LINKS, key) ? NURTURE_LINKS[key] : null;
  if (!dest || !/^[1-5]$/.test(e) || key.charAt(1) !== e) {
    return notFound({
      headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' },
      body: '<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Link not found</title>'
        + '<p style="font-family:sans-serif;margin:48px auto;max-width:520px;padding:0 20px">That link is not recognized. '
        + '<a href="https://www.kygo.app/">Go to kygo.app</a></p>'
    });
  }
  if (/^[a-f0-9]{32}$/.test(id)) {
    const log = logNurtureClick(id, e, key).catch((err) => {
      console.error('SOWA click log failed:', err && err.message ? err.message : String(err));
    });
    await Promise.race([log, new Promise((resolve) => setTimeout(resolve, CLICK_WAIT_MS))]);
  }
  return response({ status: 302, headers: { Location: dest, 'Cache-Control': 'no-store' } });
}

async function logNurtureClick(id, e, key) {
  const url = await getSecret('SOWA_NURTURE_URL');
  const secret = await getSecret('SOWA_NURTURE_SECRET');
  const res = await fetch(url, {
    method: 'post',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ secret, action: 'click', id, e, l: key })
  });
  if (!res.ok) throw new Error('Apps Script HTTP ' + res.status);
}

// ── One download link for the Instagram bio and anywhere else ─────────
// GET https://www.kygo.app/_functions/app  (kygo.app/get redirects here)
// iPhone/iPad -> App Store, Android -> Google Play, anything else -> kygo.app.
// Optional ?src=<label> is passed on as the App Store campaign token and Play referrer.
const APP_STORE = 'https://apps.apple.com/app/apple-store/id6749870589';
const PLAY_STORE = 'https://play.google.com/store/apps/details?id=com.ryanobzud.foodhealthtracker';

export function get_app(request) {
  const h = (request && request.headers) || {};
  const ua = String(h['user-agent'] || h['User-Agent'] || '');
  const src = String((request.query && request.query.src) || 'ig-bio').replace(/[^\w\-]/g, '').slice(0, 40) || 'ig-bio';
  let dest = 'https://www.kygo.app/?utm_source=' + src + '&utm_medium=social&utm_campaign=download-link';
  if (/android/i.test(ua)) {
    dest = PLAY_STORE + '&referrer=' + encodeURIComponent('utm_source=' + src + '&utm_medium=social');
  } else if (/iphone|ipad|ipod/i.test(ua) || (/macintosh/i.test(ua) && /mobile/i.test(ua))) {
    dest = APP_STORE + '?ct=' + src + '&mt=8';
  }
  return response({ status: 302, headers: { Location: dest, 'Cache-Control': 'no-store', 'Vary': 'User-Agent' } });
}

// ===== QR code on kygo.app ("Get Kygo" popup): straight to the right store =====
// Paste at the very bottom of backend/http-functions.js. Uses `response`, already imported at the top.
// kygo.app/scan -> /_functions/scan. Same store links and tags as kygo-cta.js storeUrl().
const SCAN_T = 'https://track.tenjin.com/v0/click/';
const SCAN_LINKS = {
  'website': { ios: 'cD7zgIPLuiZMMWmWkXLsvy', android: 'eMjS3ZkseCvs2lO9AVESkO' },
  'reddit-organic': { ios: 'TEmyDcRQIVRM8VUAxfh4', android: 'heO9OuoP6tG8lENadDof4n' },
  'deep-sleep-post': { ios: 'gFqSqqW0D7o69kO5yaV7k1', android: 'eQRLQj5018oTQjwGo72WqW' },
  'apple-watch-sleep-post': { ios: 'cn5sS5sp0r3LtQ65D8ihiR', android: 'fd2h8tIhLyB3h0fwIWYElA' },
  'reddit-factor-posts': { ios: 'e2yydW7Anla3ERtPOFVy1v', android: 'fqbmS0etZXkjp75PnUeczn' },
  'index-post': { ios: 'TEmyDcRQIVRM8VUAxfh4', android: 'heO9OuoP6tG8lENadDof4n' }
};

export function get_scan(request) {
  const q = request.query || {};
  const val = (k) => String(q[k] || '').slice(0, 100);
  const h = request.headers || {};
  const ua = String(h['user-agent'] || h['User-Agent'] || '');
  const plat = /iPad|iPhone|iPod/.test(ua) ? 'ios' : /Android/i.test(ua) ? 'android' : '';
  const go = (url) => response({ status: 302, headers: { Location: url, 'Cache-Control': 'no-store', 'Vary': 'User-Agent' } });

  // An iPad calls itself a Mac, so anything that is not clearly a phone gets the page that can tell.
  if (!plat) {
    const rest = ['s', 'p', 'c', 't', 'r'].filter(val).map((k) => k + '=' + encodeURIComponent(val(k))).join('&');
    return go('https://kygo-health.github.io/kygo-elements/get.html' + (rest ? '?' + rest : ''));
  }

  const camp = val('c').toLowerCase();
  const paid = !['', 'website', 'reddit-organic'].includes(camp) && Object.prototype.hasOwnProperty.call(SCAN_LINKS, camp);
  const reddit = !paid && !camp && !val('t') && val('r').charAt(0) === '/' ? val('r').replace(/[^\w\-\/.~%]/g, '') : '';
  const row = SCAN_LINKS[paid ? camp : reddit ? 'reddit-organic' : 'website'];
  const creative = paid ? (val('t') || camp) : reddit || 'qr-' + (val('s') || 'site');
  return go(SCAN_T + row[plat] + '?site_id=' + encodeURIComponent(val('p') || '/') + '&creative_name=' + encodeURIComponent(creative.slice(0, 100)));
}
