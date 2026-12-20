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
  const ua = String((request.headers && request.headers['user-agent']) || '');
  const plat = /iPad|iPhone|iPod/.test(ua) ? 'ios' : /Android/i.test(ua) ? 'android' : '';
  const go = (url) => response({ status: 302, headers: { Location: url, 'Cache-Control': 'no-store' } });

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
