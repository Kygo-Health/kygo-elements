// Wix Velo page code for /creators: the application form plus the crawler markup snippet.
import wixWindowFrontend from 'wix-window-frontend';
import wixLocationFrontend from 'wix-location-frontend';
import { getSeoMarkup } from 'backend/seoMarkup.web';
import { submitContactForm } from 'backend/contactForm.web';

$w.onReady(function () {
  const page = $w('CustomElement');

  // Crawlers always get a server render; browsers don't need the markup.
  if (wixWindowFrontend.rendering.env === 'backend') {
    const path = '/' + wixLocationFrontend.path.join('/');
    return getSeoMarkup(path).then((html) => {
      if (html) page.seoMarkup = html;
    });
  }

  // Applications land with your contact form messages, as a partnership inquiry.
  page.on('contactSubmit', async (event) => {
    try {
      const result = await submitContactForm(event.detail);
      page.setAttribute('data-form-result', result.success ? 'success' : 'error:' + (result.error || ''));
    } catch (error) {
      page.setAttribute('data-form-result', 'error:');
    }
  });
});
