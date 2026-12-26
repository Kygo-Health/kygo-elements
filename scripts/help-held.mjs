/**
 * Help wording for the app people have today (1.9.9.2), used by sync-help.mjs in place of the app
 * repo's text, which describes the next update: new Devices pages, the support chat, the Help
 * screen, Undo after deleting one food, and "eggs for dinner yesterday".
 *
 * When that update is out for everyone: empty this object, run the sync, push.
 *
 * steps / intro / cover / next replace the app's. before / after change rows by title: null drops the row.
 * A title that no longer exists stops the sync.
 */
const GEAR = 'connect-a-device-1.jpg'; // Today with the gear lit up: the same in both versions
const gear = { title: 'Tap the gear on Today', text: 'It’s at the top right and opens Settings.' };

export default {
  'first-steps': {
    steps: { 'Connect what you wear': { text: 'Tap the gear on Today, then pick your watch, ring or health app under Device Connections.', image: GEAR } },
    after: { 'Lost?': null },
  },
  'log-a-meal': {
    steps: { 'Check the meal and time': { text: 'Kygo goes by the clock. Tap here to change it.' } },
  },
  'log-another-day': {
    after: { 'Or say the day': { text: 'Send just “yesterday” or “lunch” as its own message, and the list moves there.' } },
  },
  'move-or-delete': {
    after: { 'Moved or deleted the wrong one?': { title: 'Moved the wrong one?', text: 'Tap Undo in the message that shows up. It stays for a few seconds.' } },
  },
  'food-from-other-apps': {
    after: {
      'Turn it on': { text: 'In **Settings → Device Connections**, open Apple Health or Health Connect, then tap Enable Nutrition Import.' },
      'To stop': { text: 'Tap Disable Nutrition Import on the same page. What’s already in your log stays.' },
    },
  },
  'connect-a-device': {
    cover: GEAR,
    steps: [
      gear,
      { title: 'Pick yours under Device Connections', text: 'Fitbit is under Google Health. Apple Watch uses Apple Health, and Samsung uses Health Connect.' },
      { title: 'Tap the green Connect button', text: 'Sign in on the page that opens and leave every box ticked. What you turn off there never reaches Kygo.' },
    ],
    after: { 'To disconnect': { text: 'Open the device and tap the button next to Sync Now. What’s already in Kygo stays.' } },
  },
  'check-your-sync': {
    cover: GEAR,
    intro: 'Every device has its own page in Kygo that shows the newest data that came in. Look there when a night, a workout or your steps are missing.',
    steps: [
      gear,
      { title: 'Tap your device', text: 'They’re under Device Connections.' },
      { title: 'Look at the date', text: 'Last data is the newest day your device sent. Apple Health and Health Connect show when Kygo last checked.' },
      { title: 'Tap Sync Now', text: 'New data usually shows on Trends within a few minutes.' },
    ],
    after: {
      'Still missing?': { text: 'Open your device’s own app and let it sync. If it isn’t there, Kygo can’t get it. Then tap Sync Now again.' },
      'When it comes in by itself': { text: 'Garmin, Polar and WHOOP send new data soon after they sync. Oura and Google Health come in once a day, and when you pull down on **Trends**.' },
      'For your own device': null,
    },
  },
  'connect-apple-health': {
    after: {
      'Connect it': { text: 'Go to **Settings → Device Connections**, tap Apple Health, then the green Connect button. Turn on every switch on Apple’s page and tap Allow.' },
    },
  },
  'connect-health-connect': {
    after: {
      'Then connect it': { text: 'Go to **Settings → Device Connections**, tap Health Connect, then Connect Health Connect. Allow everything on the page that opens.' },
      'Change what Kygo reads': { text: 'In the Health Connect app, open App permissions, then Kygo.' },
    },
  },
  'several-devices': {
    after: { 'A number looks different': { text: 'Devices often correct a night or a day later. Open the device in **Settings → Device Connections** and tap Sync Now.' } },
  },
  'reconnect-a-device': {
    cover: GEAR,
    intro: 'Sometimes a device signs you out, often after a new password. Its page in Settings then says so in red. Sign in again and your data comes back.',
    steps: [
      gear,
      { title: 'Tap the device that stopped', text: 'It’s under Device Connections. A message at the top of its page tells you what’s wrong.' },
      { title: 'Tap Reconnect', text: 'Sign in with the account your device uses, and leave every box ticked.' },
    ],
    after: {
      'Asked to finish Google Health setup?': { text: 'Tap Set up with Google and use the same Google account. Then come back and tap Sync Now.' },
      'Red, but not signed out?': { title: 'It says No new data?', text: 'Nothing new came in for a while. Charge your device and open its own app so it can sync.' },
    },
  },
  'send-food-to-health': {
    after: {
      'Turn it on': { text: 'In **Settings → Device Connections**, open Apple Health or Health Connect. Tap Enable Write to Apple Health, or to Health Connect, and allow every switch.' },
      'Kygo can’t send?': { text: 'Food needs its own permission. In Apple Health or Health Connect, turn on Write for Kygo, then tap Sync Now on the same page in Kygo.' },
      'To stop': { text: 'Tap Stop Writing. What was already sent stays until you delete it in Health or Health Connect.' },
    },
  },
  'message-us': {
    cover: 'message-us-1.jpg',
    steps: [
      { title: 'Tap the chat button on Today', text: 'It’s at the top right, next to the gear. It’s in Settings too, as Contact Support.' },
      { title: 'Pick what it’s about', text: 'Bug, Question, Feature or Other.' },
      { title: 'Write what happened', text: 'Say which screen you were on, what you tapped and what you expected. You can add up to 3 photos, and a screenshot often gets you an answer sooner.' },
      { title: 'Tap Send Message', text: 'You’ll find it under Your requests on the same page.' },
    ],
    after: {
      'Find our answer': { text: 'Tap the chat button, then your message under Your requests. The chat button gets a red dot when there’s something new.' },
      'We let you know': { text: 'You get a notification when we reply, if you allow them for Kygo.' },
      'Forgot something?': { text: 'Open your message and write another one below it.' },
      'Not finished?': null,
    },
  },
};
