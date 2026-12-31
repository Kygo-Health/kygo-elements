/**
 * Guides the website has and the app's own Help does not, used by sync-help.mjs.
 * Each is added to the end of the named topic, in the app's guide shape (steps need no picture).
 * When the app gets a guide with the same id, the sync stops: delete the one here.
 */
export default {
  account: [
    {
      id: 'refer-a-friend',
      title: 'Refer a friend',
      summary: 'Share your code and get free months',
      intro: 'Share your code with someone new to Kygo. They get a longer free trial on the annual plan, and you get a free month when they first pay.',
      steps: [
        { title: 'Tap the gear on Today', text: 'It’s at the top right and opens Settings.' },
        { title: 'Tap Refer a friend', text: 'Your code is at the top. Don’t see it? Update Kygo first.' },
        { title: 'Tap Share invite', text: 'Send it any way you like. Your friend gets a link with your code in it. On the web, tap Copy invite.' },
      ],
      after: [
        { icon: 'calendar-outline', title: 'How you get your free month', text: 'We move your next payment back by 30 days. You can earn up to 6 free months in any 365 days.' },
        { icon: 'people-outline', title: 'See who joined', text: 'The same screen shows the friends who signed up and the months you’ve earned.' },
        { icon: 'time-outline', title: 'Still in your trial?', text: 'Your free months wait until your paid plan starts.' },
        { icon: 'infinite-outline', title: 'Have Lifetime?', text: 'There’s no payment to move, so you won’t get free months. Your friends still get the longer trial.' },
        { icon: 'key-outline', title: 'Got a code from a friend?', text: 'Open their link, or enter the code while you sign up. It can’t be added to an account later.' },
        { icon: 'document-text-outline', title: 'The full rules', text: 'They’re in the [Referral terms](https://www.kygo.app/referral-terms).' },
      ],
      next: ['kygo-pro', 'billing'],
      search: 'referral invite code share friend free month reward earn promo creator',
    },
  ],
};
