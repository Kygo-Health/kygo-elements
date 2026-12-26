/**
 * Kygo Health - FAQ Section Custom Element for Wix
 * Tag name: kygo-faq-section
 *
 * The element lives in kygo-help-center.js with its other half, /help. This file only loads
 * that one from the same place, so the Wix element on /faq keeps this script URL.
 */
(() => {
  if (customElements.get('kygo-faq-section') || document.querySelector('script[data-kygo-help-loader]')) return;
  const here = document.currentScript && document.currentScript.src;
  const s = document.createElement('script');
  s.src = here ? new URL('kygo-help-center.js' + new URL(here).search, here).href
    : 'https://kygo-health.github.io/kygo-elements/kygo-help-center.js';
  s.setAttribute('data-kygo-help-loader', '');
  document.head.appendChild(s);
})();
