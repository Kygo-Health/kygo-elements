# Referral pages: putting them live in Wix

`kygo-referral.js` holds three pages: `/referral-terms` (`kygo-referral-terms`), `/refer` (`kygo-refer`) and
`/creators` (`kygo-creators`). Preview: `test-referral.html?page=refer`.

**Order.** The app links to `/referral-terms`, so that page goes live first, with `/creators` (its form works without
the app). `/refer` waits until referrals are switched on in the app: until then "Get your code" and invite links have
nothing behind them.

**On hold.** Wix publishes every page at once, so `/refer` is held in the code: `ON_HOLD` in `kygo-referral.js` sends
visitors on kygo.app to the home page and hides the question on `/creators` that links to it, and `hold` in
`scripts/build-seo-markup.js` leaves it without crawler markup. In Wix it has search indexing off and is not in the menu.
**To launch it:** empty `ON_HOLD`, remove the `hold`, push to `main`, then turn search indexing on for it in Wix and publish.

1. Merge this branch to `main` (the pages load from GitHub Pages).
2. Backend file `backend/seoMarkup.web.js`: select all, delete, paste the whole of `velo/seoMarkup.web.js`.
3. For each page: duplicate the Help page, rename it, set its URL, then on its custom element set the server URL to
   `https://kygo-health.github.io/kygo-elements/kygo-referral.js` and the tag name from the table. Keep it out of the menu.
4. Page code: `/referral-terms` and `/refer` use `velo/page-seo-snippet.js` as it is (a copy of the Help page
   already has it). `/creators` uses the whole of `velo/creators-page.js`.
5. Set the title and description from the table, then publish.

| URL | Tag name | Title | Description |
|---|---|---|---|
| `/referral-terms` | `kygo-referral-terms` | Kygo Referral Program Terms | The rules for sharing your Kygo code and earning free months: who can take part, what each of you gets, limits, refunds and privacy. |
| `/refer` | `kygo-refer` | Refer a Friend to Kygo: They Get 14 Days, You Get a Month | Send a friend your Kygo code. They get 14 days free instead of 7, and you get a free month when they subscribe, up to 6 a year. |
| `/creators` | `kygo-creators` | Kygo for Creators: Your Own Code, 14 Days Free | Wear a tracker and post about food, sleep or training? Get your own Kygo code and give your audience 14 days free. |

**Before the terms count:** they promise that earned months are still added if the program ends. In the app,
`REFERRALS_ENABLED=false` also stops the job that adds them, so that needs changing before the switch is ever turned off.

**Check after publishing:** `scripts/check-seo-markup.sh https://www.kygo.app/refer kygo-refer "moves your next payment back"`,
send one test application on `/creators`, and open each page on a phone and a computer.

**Undo:** hide or delete the page in Wix and publish.
