/**
 * Kygo Health - Help center and FAQ Custom Elements for Wix
 * Tag names: kygo-help-center (/help, "Using Kygo") and kygo-faq-section (/faq, "About Kygo")
 *
 * One page in two halves: both share the search, the tabs and the look, so both live here.
 * kygo-faq-section.js only loads this file, so the element already on /faq keeps its script URL.
 *
 *   ABOUT  the FAQ, written by hand below. Questions people ask before they start.
 *          Its FAQPage JSON-LD is pasted in Wix: rebuild it with scripts/sync-help.mjs.
 *   HELP   the app's own help. Never edit it here: scripts/sync-help.mjs copies it from the app repo.
 *
 * Every answer has its own link: /help#save-a-meal, /faq#about-cost.
 *
 * Attributes (previews only): faq-url, help-url, asset-base.
 */
(() => {
  if (customElements.get('kygo-help-center')) return;

  const ABOUT = [
    { id: 'about-kygo', icon: 'information-circle-outline', title: 'What Kygo is', questions: [
      { id: 'about-what', question: 'What is Kygo?', answer: "Kygo is the food tracker for people who wear a tracker. You log what you eat, Kygo brings in your sleep, heart rate and recovery from your wearable, and it shows you which foods and habits help or hurt them.\n\nIt works on iPhone, Android and the web, with one account." },
      { id: 'about-different', question: "How is Kygo different from MyFitnessPal, Cronometer or my wearable's app?", answer: "Food trackers stop at what you ate. Wearable apps stop at what your body did. Kygo puts the two side by side and looks for patterns that are yours, such as late caffeine pushing back when you fall asleep." },
      { id: 'about-need-wearable', question: 'Do I need a wearable to use Kygo?', answer: "No. Logging food, targets, vitamins and minerals, water and weight all work without one.\n\nYou need one to see how food lines up with your sleep, heart rate and recovery. Still choosing? Compare them with our free [wearable accuracy tool](https://www.kygo.app/tools/wearable-accuracy)." },
      { id: 'about-wearables', question: 'Which wearables and apps work with Kygo?', more: 'connect-a-device', answer: "**Oura**, **Garmin**, **WHOOP**, **Polar**, **Google Health** (Fitbit), **Apple Health** on iPhone and **Health Connect** on Android. Apple Watch comes in through Apple Health, and Samsung Health through Health Connect." },
      { id: 'about-oura-food', question: 'Can I track food with my Oura Ring, WHOOP or Garmin?', more: 'connect-a-device', answer: "Yes. Connect your Oura Ring, WHOOP or Garmin to Kygo and log your food in Kygo. It shows how what you eat lines up with your sleep, HRV and recovery." },
      { id: 'about-several', question: 'Can I connect more than one wearable to Kygo?', more: 'several-devices', answer: "Yes. Kygo works with several at once and uses one source for each number, so nothing is counted twice." },
      { id: 'about-platforms', question: 'Does Kygo work on iPhone, Android and a computer?', more: 'other-phones-and-web', answer: "Yes, Kygo works on iPhone, Android and the web. Sign in with the same account and everything stays in step.\n\nA few things need the phone app: Apple Health, Health Connect, reminders and widgets." },
      { id: 'about-medical', question: 'Is Kygo a medical device?', answer: "No. Kygo is for general wellness. It doesn't diagnose, treat or prevent any disease, and it doesn't replace advice from your doctor." },
      { id: 'about-who', question: 'Who makes Kygo?', answer: "Kygo Health LLC, a one-person company in the New York area. The founder wanted to know why his own sleep and HRV moved, and no app could tell him. Read [why I built Kygo](https://www.kygo.app/post/why-i-built-kygo-health-app)." } ] },
    { id: 'about-logging', icon: 'restaurant-outline', title: 'Logging food', questions: [
      { id: 'about-quit', question: "I've quit food logging before. Why would this be different?", answer: "Most people quit because logging is slow and all they get is a number they already knew.\n\nIn Kygo you can say it, snap it, scan it or tap a saved meal. What you get back is something you didn't know about your own body." },
      { id: 'about-how-log', question: 'How do I log food in Kygo?', more: 'log-a-meal', answer: "Type it, say it, take a photo, scan a barcode, search, or tap a food or meal you saved. You check the foods and amounts, then log them." },
      { id: 'about-accuracy', question: 'How accurate are the calories and nutrients in Kygo?', more: 'set-the-amount', answer: "Most foods come from Nutritionix, a database checked by dietitians. Kygo compares it with Edamam, USDA and Open Food Facts, and uses USDA to fill in missing vitamins and minerals.\n\nYou see every food and amount before you log it, and you can change either one." },
      { id: 'about-miss', question: 'What if I miss days of food logging?', more: 'how-often-to-log', answer: "That's fine. Kygo works with the days you have, and a rough guess is better than an empty day. More days mean clearer patterns." } ] },
    { id: 'about-insights', icon: 'analytics-outline', title: "What you'll see", questions: [
      { id: 'about-finding', question: 'What does a finding look like in Kygo?', more: 'read-a-finding', answer: "A short sentence about you, such as \"you sleep deeper on nights you get enough magnesium\".\n\nTap it to see the foods behind it, how sure Kygo is, and something to try." },
      { id: 'about-how-long', question: 'How long until Kygo finds patterns?', more: 'when-findings-appear', answer: "- **Day 1**: your food, nutrients and wearable data in one place\n- **Day 4**: your first patterns\n- **Day 7**: vitamins, minerals and meal timing join in\n- **Day 15**: more of your wearable's metrics\n\nEarly patterns are hints. They get stronger as they keep holding up." },
      { id: 'about-patterns', question: 'What kinds of patterns can Kygo find?', answer: "Links between what you log (foods, nutrients, caffeine, alcohol, meal timing, supplements) and what your wearable measures (sleep, HRV, resting heart rate, recovery). It checks the same day, the next day and later.\n\nCurious what studies say? See our free [HRV](https://www.kygo.app/tools/hrv-factors) and [deep sleep](https://www.kygo.app/tools/deep-sleep-factors) tools." },
      { id: 'about-real', question: 'How do I know a pattern in Kygo is real?', more: 'read-a-finding', answer: "Each finding has a part called **How sure is this**. It shows how well the pattern holds up in your own days and what studies say.\n\nThe best way to check one is to test it with an experiment." },
      { id: 'about-experiments', question: 'What are experiments in Kygo?', more: 'run-an-experiment', answer: "One small change to try, like a 10 minute walk after lunch. Most run 4 days. Kygo then shows what it did for you." },
      { id: 'about-change', question: 'Do my Kygo findings change over time?', answer: "Yes. Kygo checks again as new days come in, so a new training plan, travel or a busy month can change what matters most." } ] },
    { id: 'about-price', icon: 'card-outline', title: 'Price and free trial', questions: [
      { id: 'about-cost', question: 'What does Kygo cost?', answer: "Kygo is free to download. The annual plan starts with a 7-day free trial, then costs $49.99 a year. There is also a monthly plan, and a lifetime plan you pay for once.\n\nEvery plan has everything: all the ways to log, all wearable connections, correlations and experiments." },
      { id: 'about-trial', question: 'Does Kygo have a free trial?', answer: "Yes, 7 days on the annual plan for new customers. Cancel before it ends and you won't be charged. The monthly plan has no trial." },
      { id: 'about-cancel', question: 'Can I cancel Kygo anytime?', more: 'billing', answer: "Yes. Cancel in the App Store, in Google Play or on the web, wherever you subscribed. You keep Pro until the end of the time you paid for." },
      { id: 'about-refer', question: 'Can I get free months for inviting friends?', more: 'refer-a-friend', answer: "Yes. Share your code from Settings, then Refer a friend. A friend who is new to Kygo gets a 14-day free trial on the annual plan instead of 7, and you get a free month when they first pay. You can earn up to 6 in any 365 days.\n\nSee [how it works](https://www.kygo.app/refer) or read the [referral terms](https://www.kygo.app/referral-terms)." } ] },
    { id: 'about-privacy', icon: 'shield-checkmark-outline', title: 'Privacy', questions: [
      { id: 'about-sell', question: 'Does Kygo sell my health data?', more: 'your-privacy', answer: "No. We never sell your data, and your health, food and wearable data never goes to advertisers. You choose what each device shares and can disconnect it any time." },
      { id: 'about-sees', question: 'Who can see my data in Kygo?', answer: "Some services help us run the app. The [Privacy Policy](https://www.kygo.app/privacy-policy) lists each one and what it gets." },
      { id: 'about-export', question: 'Can I export or delete my Kygo data?', more: 'export-your-data', answer: "Yes to both. Save a PDF health report in the app, or ask us for a full export of your account.\n\nDelete your account in Settings and we remove all your data within 30 days." } ] },
  ];

  /* HELP:START (written by scripts/sync-help.mjs) */
  const UPDATED = '2026-12-31';

  const HELP = [
   {
    "id": "getting-started",
    "icon": "rocket-outline",
    "title": "Start here",
    "questions": [
     {
      "id": "first-steps",
      "title": "Your first days",
      "summary": "What to do first, in order",
      "intro": "Kygo compares what you eat with how you sleep, recover and feel. It needs some of your meals and some of your nights first, so start with these four things.",
      "cover": "first-steps-cover.jpg",
      "steps": [
       {
        "title": "Log your next meal",
        "text": "Tap “What did you eat?” on Today and type it the way you’d say it. A rough amount is fine.",
        "image": "first-steps-1.jpg"
       },
       {
        "title": "Connect what you wear",
        "text": "Tap the gear on Today, then pick your watch, ring or health app under Devices.",
        "image": "first-steps-2.jpg"
       },
       {
        "title": "Keep logging",
        "text": "Aim for whole days. On the Food tab, a green dot marks the days with food in them.",
        "image": "first-steps-3.jpg"
       },
       {
        "title": "Look at Correlation",
        "text": "After some days, open this tab to see which habits line up with better or worse nights.",
        "image": "first-steps-4.jpg"
       }
      ],
      "after": [
       {
        "icon": "watch-outline",
        "title": "No watch or ring?",
        "text": "Skip that step. Food, nutrients, weight and targets all work without one."
       },
       {
        "icon": "time-outline",
        "title": "Findings take a little while",
        "text": "The more whole days you log, the sooner they show up."
       },
       {
        "icon": "help-circle-outline",
        "title": "Lost?",
        "text": "Look for the ? on a screen, or come back to Help from Settings."
       }
      ],
      "next": [
       "log-a-meal",
       "connect-a-device",
       "when-findings-appear"
      ],
      "search": "start begin new getting started setup first how it works tutorial",
      "was": [
       "first-steps"
      ]
     },
     {
      "id": "find-your-way",
      "title": "Find your way around",
      "summary": "What each tab and the green + is for",
      "intro": "The bar at the bottom takes you everywhere. Here is what you’ll find behind each button.",
      "cover": "find-your-way-cover.jpg",
      "steps": [
       {
        "title": "Today: your day so far",
        "text": "Log from the top, then scroll for your calories, meals, workouts, weight and water.",
        "image": "find-your-way-1.jpg"
       },
       {
        "title": "Food: your food log",
        "text": "Pick a day at the top to see or change what you ate, with every nutrient below.",
        "image": "find-your-way-2.jpg"
       },
       {
        "title": "The green +: log food",
        "text": "It opens Log food from any tab. Type, talk, or tap the small + there for more ways.",
        "image": "find-your-way-3.jpg"
       },
       {
        "title": "Trends: your numbers over time",
        "text": "Charts of your food and health over 7, 30 or 90 days. Tap one to open it.",
        "image": "find-your-way-4.jpg"
       },
       {
        "title": "Correlation: what helps you",
        "text": "What lines up with better or worse sleep, energy and recovery for you.",
        "image": "find-your-way-5.jpg"
       }
      ],
      "after": [
       {
        "icon": "settings-outline",
        "title": "Settings is the gear",
        "text": "At the top right of Today, Food and Trends. Devices, targets and reminders are there."
       },
       {
        "icon": "chatbubble-ellipses-outline",
        "title": "The speech bubble is support",
        "text": "It sits next to the gear. Write to us there and read our answers."
       }
      ],
      "next": [
       "quick-buttons",
       "log-a-meal",
       "read-trends"
      ],
      "search": "tabs navigation menu bottom bar home screen where is plus button settings gear",
      "was": [
       "bottom-tabs"
      ]
     },
     {
      "id": "quick-buttons",
      "title": "Change your quick buttons",
      "summary": "Pick what you can tap on Today",
      "intro": "The buttons under “What did you eat?” are shortcuts, like Barcode or Water. Keep the ones you use and put them in the order you like.",
      "cover": "quick-buttons-cover.jpg",
      "steps": [
       {
        "title": "Hold any button",
        "text": "On Today, keep your finger on it until a small menu opens.",
        "image": "quick-buttons-1.jpg"
       },
       {
        "title": "Tap “Edit buttons”",
        "text": "Or tap Replace to swap only that one for another.",
        "image": "quick-buttons-2.jpg"
       },
       {
        "title": "Remove, move or add",
        "text": "Tap − to remove one and drag to move one. An empty space shows a + to add another.",
        "image": "quick-buttons-3.jpg"
       },
       {
        "title": "Tap “Done”",
        "text": "It’s at the top right of the card. Your buttons stay this way.",
        "image": "quick-buttons-4.jpg"
       }
      ],
      "after": [
       {
        "icon": "grid-outline",
        "title": "Today has room for 8",
        "text": "No empty space? Remove a button first, then tap the + in its place."
       },
       {
        "icon": "restaurant-outline",
        "title": "Food has its own 4",
        "text": "Hold a button on the **Food** tab to change those. They only log food."
       },
       {
        "icon": "arrow-undo-outline",
        "title": "Removed one by mistake?",
        "text": "Add it back the same way. Removing a button never deletes anything you logged."
       }
      ],
      "search": "shortcuts customize edit rearrange reorder add remove water weight workout supplements repeat label",
      "was": [
       "quick-buttons"
      ]
     },
     {
      "id": "how-often-to-log",
      "title": "How often to log",
      "summary": "You don’t need every bite, every day",
      "intro": "A rough log beats an empty day, so a quick guess is fine. What helps most is finishing the days you start.",
      "cover": "how-often-to-log-cover.jpg",
      "after": [
       {
        "icon": "checkmark-done-outline",
        "title": "Finish the day you started",
        "text": "A day with only breakfast looks like a day you ate very little."
       },
       {
        "icon": "calendar-clear-outline",
        "title": "Skipped a whole day?",
        "text": "That’s fine. Averages on **Trends** leave out days with no food."
       },
       {
        "icon": "create-outline",
        "title": "Forgot a meal?",
        "text": "Go back to that day on the **Food** tab and add it. A guess is better than a gap."
       },
       {
        "icon": "repeat-outline",
        "title": "Eat the same things a lot?",
        "text": "Save the meal or set it to repeat, and logging takes a tap or two."
       }
      ],
      "next": [
       "log-another-day",
       "save-a-meal",
       "repeat-a-food"
      ],
      "search": "every day skip miss missed day everything forget streak estimate guess",
      "was": [
       "log-every-day"
      ]
     },
     {
      "id": "other-phones-and-web",
      "title": "Other phones and computers",
      "summary": "And using Kygo without a wearable",
      "intro": "Your log belongs to your account, not to this phone. Sign in with the same account somewhere else, and you’ll see the same days.",
      "after": [
       {
        "icon": "laptop-outline",
        "title": "On a computer",
        "text": "Open app.kygo.app in your browser and sign in the way you do on your phone."
       },
       {
        "icon": "phone-portrait-outline",
        "title": "On a new or second phone",
        "text": "Install Kygo and choose Sign In, not a new account. iPhone and Android both work."
       },
       {
        "icon": "notifications-outline",
        "title": "What needs the phone app",
        "text": "Apple Health (iPhone), Health Connect (Android), reminders and widgets."
       },
       {
        "icon": "watch-outline",
        "title": "No watch or ring?",
        "text": "You can still log food, track your weight and follow your targets. A device adds sleep, heart rate and recovery."
       },
       {
        "icon": "alert-circle-outline",
        "title": "Your log looks empty?",
        "text": "You’re probably in a second account. Sign out, then sign in the way you did the first time."
       }
      ],
      "next": [
       "connect-a-device"
      ],
      "search": "web website browser laptop desktop mac pc ipad tablet switch transfer sync android iphone wearable without",
      "was": [
       "web-app",
       "do-i-need-wearable"
      ]
     }
    ]
   },
   {
    "id": "log-food",
    "icon": "restaurant-outline",
    "title": "Log food",
    "questions": [
     {
      "id": "log-a-meal",
      "title": "Log a meal",
      "summary": "Type it or say it, check it, log it",
      "intro": "Tell Kygo what you ate in your own words, and it finds the foods and their nutrition. Do it from Today, Food or the green + on any tab.",
      "cover": "log-a-meal-cover.jpg",
      "steps": [
       {
        "title": "Tap “What did you eat?”",
        "text": "It’s at the top of Today. To talk instead, tap the mic next to it.",
        "image": "log-a-meal-1.jpg"
       },
       {
        "title": "Say what you had",
        "text": "Put the whole meal in one line, with amounts if you know them, then send it.",
        "image": "log-a-meal-2.jpg"
       },
       {
        "title": "Check the amounts",
        "text": "Tap − or +, or the amount itself to change the unit. Wrong food? Tap its name.",
        "image": "log-a-meal-3.jpg"
       },
       {
        "title": "Check the meal and time",
        "text": "Kygo goes by the clock, or by your words, like “eggs for dinner”. Tap here to change it.",
        "image": "log-a-meal-4.jpg"
       },
       {
        "title": "Tap the green Log button",
        "text": "Missed something? Type it under “Add more” first. Nothing is saved until you tap Log.",
        "image": "log-a-meal-5.jpg"
       }
      ],
      "after": [
       {
        "icon": "arrow-undo-outline",
        "title": "Logged it by mistake?",
        "text": "Tap Undo in the message that shows right after."
       },
       {
        "icon": "create-outline",
        "title": "To change it later",
        "text": "Open the meal on Today or **Food** and tap the food. You can change its amount and its numbers."
       },
       {
        "icon": "trash-outline",
        "title": "To move, copy or delete it",
        "text": "Open the meal, swipe left on the food and pick one. Delete takes it out right away."
       },
       {
        "icon": "apps-outline",
        "title": "Other ways to log",
        "text": "Photo, Barcode, Search and Saved are on Today, or behind the small + in Log food."
       }
      ],
      "next": [
       "change-a-food",
       "move-or-delete",
       "log-another-day"
      ],
      "search": "add food track eat enter type voice speak talk say mic breakfast lunch dinner snack calories how to log",
      "was": [
       "how-to-log"
      ]
     },
     {
      "id": "log-with-photo",
      "title": "Log with a photo",
      "summary": "Your plate, a label or a saved picture",
      "intro": "Good for a plate of food you’d rather not describe. Kygo names the foods and works out the amounts, and you check them before anything is logged.",
      "before": [
       {
        "icon": "ribbon-outline",
        "title": "Photos of food need Kygo Pro",
        "text": "Some accounts start with 10 free ones, and many older accounts keep them free."
       },
       {
        "icon": "camera-outline",
        "title": "Let Kygo use the camera",
        "text": "Your phone asks the first time. Said no? Tap Open Settings on the camera screen."
       }
      ],
      "cover": "log-with-photo-cover.jpg",
      "steps": [
       {
        "title": "Tap the green camera",
        "text": "Fit the whole plate in the frame and take the photo. Or tap Library to use one you have.",
        "image": "log-with-photo-1.jpg"
       },
       {
        "title": "Check the amounts",
        "text": "A photo can’t weigh your food, so look here first. Tap − or +, or tap the amount.",
        "image": "log-with-photo-2.jpg"
       },
       {
        "title": "Tap the green Log button",
        "text": "Add what the photo missed under “Add more” first, like oil or a sauce.",
        "image": "log-with-photo-3.jpg"
       }
      ],
      "after": [
       {
        "icon": "swap-horizontal-outline",
        "title": "It got a food wrong?",
        "text": "Tap the food’s name. Type what it was under “What was it?”, or pick another guess."
       },
       {
        "icon": "document-text-outline",
        "title": "In a package? Use its label",
        "text": "On the camera screen, switch to Label and take the nutrition label. Reading a label doesn’t need Pro."
       },
       {
        "icon": "time-outline",
        "title": "Photos you took earlier",
        "text": "One from today or yesterday is logged at the time you took it. Tap the time to change it."
       },
       {
        "icon": "trash-outline",
        "title": "To take a food out",
        "text": "Swipe it left and tap Delete. This works before you log, and later in its meal."
       }
      ],
      "next": [
       "set-the-amount",
       "change-a-food",
       "kygo-pro"
      ],
      "search": "picture camera image snap scan gallery library upload plate label nutrition facts screenshot",
      "was": [
       "photo-logging",
       "upload-from-gallery"
      ]
     },
     {
      "id": "scan-a-barcode",
      "title": "Scan a barcode",
      "summary": "The fastest way to log packaged food",
      "intro": "Scan the package and Kygo fills in the product and its nutrition. You only say how much you had.",
      "before": [
       {
        "icon": "camera-outline",
        "title": "Let Kygo use the camera",
        "text": "Your phone asks the first time. Said no? Tap Open Settings on the camera screen."
       }
      ],
      "cover": "scan-a-barcode-cover.jpg",
      "steps": [
       {
        "title": "Tap “Barcode” and scan",
        "text": "Hold the code in the frame. It scans on its own. Scan more if you like, then tap Done.",
        "image": "scan-a-barcode-1.jpg"
       },
       {
        "title": "Set how much you had",
        "text": "It starts at one serving from the label. Tap − or +, or the amount for grams.",
        "image": "scan-a-barcode-2.jpg"
       },
       {
        "title": "Tap the green Log button",
        "text": "The meal and time are at the top of the sheet if you need another.",
        "image": "scan-a-barcode-3.jpg"
       }
      ],
      "after": [
       {
        "icon": "sunny-outline",
        "title": "Won’t scan?",
        "text": "Use more light, flatten the package and move back a little. The flash is at the top right."
       },
       {
        "icon": "help-circle-outline",
        "title": "Barcode not found?",
        "text": "Take a photo of the nutrition label instead, or enter it yourself. See the guide below."
       },
       {
        "icon": "construct-outline",
        "title": "Numbers don’t match the package?",
        "text": "Fix them once, and Kygo uses your numbers every time you scan it."
       },
       {
        "icon": "arrow-undo-outline",
        "title": "Scanned the wrong thing?",
        "text": "Tap Undo on the scan screen, or swipe the food left in Log food to delete it."
       }
      ],
      "next": [
       "barcode-not-found",
       "fix-a-product",
       "set-the-amount"
      ],
      "search": "upc ean package packaged product code scanner grocery flash light",
      "was": [
       "barcode-scanning"
      ]
     },
     {
      "id": "barcode-not-found",
      "title": "Barcode not found",
      "summary": "Add the product once, then it scans",
      "intro": "Some products aren’t in the database yet. Add yours from its nutrition label, and the same barcode works the next time you scan it.",
      "cover": "barcode-not-found-cover.jpg",
      "steps": [
       {
        "title": "Scan the nutrition label",
        "text": "Take a straight, well lit photo of it. Kygo reads the numbers and puts the food in Log food.",
        "image": "barcode-not-found-1.jpg"
       },
       {
        "title": "Or type it in yourself",
        "text": "No label? Tap “Create custom food” and enter the name, the serving and the numbers you know.",
        "image": "barcode-not-found-2.jpg"
       }
      ],
      "after": [
       {
        "icon": "checkmark-circle-outline",
        "title": "Then log it as usual",
        "text": "Check the amount in Log food and tap Log."
       },
       {
        "icon": "link-outline",
        "title": "Already have it saved?",
        "text": "Pick it under “Or attach to a saved food”, and this barcode opens it from now on."
       },
       {
        "icon": "pricetag-outline",
        "title": "Store scale or shipping labels",
        "text": "Those aren’t product barcodes. Look for the 12 or 13 digit code printed on the package."
       }
      ],
      "next": [
       "fix-a-product",
       "enter-a-food"
      ],
      "search": "missing product unknown upc not in database new product add label attach"
     },
     {
      "id": "fix-a-product",
      "title": "Fix a scanned product",
      "summary": "When the numbers don’t match the label",
      "intro": "Brands change recipes and serving sizes, so a scan can be out of date. Correct it once, and Kygo uses your version each time you scan that barcode.",
      "before": [
       {
        "icon": "cube-outline",
        "title": "Keep the package at hand",
        "text": "Scan it first, so it’s open in Log food."
       }
      ],
      "cover": "fix-a-product-cover.jpg",
      "steps": [
       {
        "title": "Tap the food’s name",
        "text": "It’s on the card in Log food, after you scan.",
        "image": "fix-a-product-1.jpg"
       },
       {
        "title": "Tap “Fix this product”",
        "text": "You’ll see it for foods that came from a barcode.",
        "image": "fix-a-product-2.jpg"
       },
       {
        "title": "Correct the numbers",
        "text": "Match them to the label for the serving shown above them. “Scan label” can fill them in for you.",
        "image": "fix-a-product-3.jpg"
       },
       {
        "title": "Tap the green button",
        "text": "It names the meal, like “Add to lunch”. You’re back in Log food, where you tap Log.",
        "image": "fix-a-product-4.jpg"
       }
      ],
      "after": [
       {
        "icon": "bookmark-outline",
        "title": "Your version is saved",
        "text": "It’s under Saved, in Favorites, and only you see it."
       },
       {
        "icon": "time-outline",
        "title": "Days you already logged",
        "text": "They keep the old numbers. Tap the food in that day to change them."
       }
      ],
      "next": [
       "change-a-food",
       "saved-foods"
      ],
      "search": "wrong nutrition incorrect calories outdated product edit barcode serving size label"
     },
     {
      "id": "search-a-food",
      "title": "Search for a food",
      "summary": "Find a food, brand or restaurant by name",
      "intro": "Best when you want one exact item, like a brand or something off a menu.",
      "cover": "search-a-food-cover.jpg",
      "steps": [
       {
        "title": "Tap “Search”",
        "text": "It’s with the buttons on Today and Food, and behind the small + in Log food.",
        "image": "search-a-food-1.jpg"
       },
       {
        "title": "Type a word or two",
        "text": "Add the brand or restaurant if there is one, like “chobani yogurt”.",
        "image": "search-a-food-2.jpg"
       },
       {
        "title": "Tap the one you had",
        "text": "You can pick several. Tap one again if you didn’t mean to add it.",
        "image": "search-a-food-3.jpg"
       },
       {
        "title": "Tap “Done”",
        "text": "This takes your picks to Log food. They aren’t logged yet.",
        "image": "search-a-food-4.jpg"
       },
       {
        "title": "Set the amount and tap Log",
        "text": "Check the amount on each card, and the meal at the top, before you tap Log.",
        "image": "search-a-food-5.jpg"
       }
      ],
      "after": [
       {
        "icon": "search-outline",
        "title": "Not in the list?",
        "text": "Use fewer words, or scroll to the end and tap “Enter it yourself”."
       },
       {
        "icon": "time-outline",
        "title": "Foods you had before",
        "text": "Open Search without typing to see your recent foods. Your own matches also come first."
       }
      ],
      "next": [
       "enter-a-food",
       "cant-find-a-food",
       "saved-foods"
      ],
      "search": "find look up lookup brand restaurant menu database chain"
     },
     {
      "id": "enter-a-food",
      "title": "Enter a food yourself",
      "summary": "For recipes and foods Kygo can’t find",
      "intro": "Use this when you already know the numbers: a homemade recipe, a local bakery, a menu that lists calories. You enter it once and reuse it after that.",
      "cover": "enter-a-food-cover.jpg",
      "steps": [
       {
        "title": "Tap “Custom”",
        "text": "It’s with the buttons on Today and Food. In Search, it’s “Enter it yourself”.",
        "image": "enter-a-food-1.jpg"
       },
       {
        "title": "Name it and set the serving",
        "text": "Your numbers will be for this serving. Add its weight if you want to log it in grams later.",
        "image": "enter-a-food-2.jpg"
       },
       {
        "title": "Fill in what you know",
        "text": "Start with calories. Scroll down for fiber, sodium, vitamins and more, or leave them empty.",
        "image": "enter-a-food-3.jpg"
       },
       {
        "title": "Tap the green button",
        "text": "It names the meal, like “Add to lunch”. Then tap Log in Log food.",
        "image": "enter-a-food-4.jpg"
       }
      ],
      "after": [
       {
        "icon": "bookmark-outline",
        "title": "To use it again",
        "text": "Tap Saved and open Favorites. Your food is there."
       },
       {
        "icon": "camera-outline",
        "title": "Have the package?",
        "text": "“Scan label” at the top of the page fills in the numbers from a photo."
       },
       {
        "icon": "create-outline",
        "title": "Got a number wrong?",
        "text": "Tap the food in its meal to change that day. To fix it for next time, edit it in Saved."
       }
      ],
      "next": [
       "saved-foods",
       "change-a-food"
      ],
      "search": "custom create own manual homemade recipe macros nutrition by hand quick add calories",
      "was": [
       "custom-food"
      ]
     },
     {
      "id": "set-the-amount",
      "title": "Set the right amount",
      "summary": "Grams, cups, ounces and better accuracy",
      "intro": "The amount changes your numbers more than anything else, so it’s worth a second look. You can use grams, ounces, cups, slices and more.",
      "cover": "set-the-amount-cover.jpg",
      "steps": [
       {
        "title": "Tap the amount on the food",
        "text": "It’s between − and + on each card in Log food, before you log.",
        "image": "set-the-amount-1.jpg"
       },
       {
        "title": "Pick a unit",
        "text": "Each food has its own list. Tap “Show all” under it if yours isn’t there.",
        "image": "set-the-amount-2.jpg"
       },
       {
        "title": "Enter how much you had",
        "text": "Tap the number to type it. The calories at the top change with it.",
        "image": "set-the-amount-3.jpg"
       },
       {
        "title": "Tap “Done”",
        "text": "Then log the food as usual.",
        "image": "set-the-amount-4.jpg"
       }
      ],
      "after": [
       {
        "icon": "scale-outline",
        "title": "Weigh it when you can",
        "text": "Grams beat cups. You can also say it as you log: “39 g of cereal”."
       },
       {
        "icon": "flame-outline",
        "title": "Say cooked or raw",
        "text": "100 g of dry rice is far more food than 100 g of cooked rice."
       },
       {
        "icon": "water-outline",
        "title": "Name the extras",
        "text": "Oil, butter, sauces and the brand all count, and they’re easy to forget."
       },
       {
        "icon": "help-circle-outline",
        "title": "No grams in the list?",
        "text": "Tap “Add a weight” under the units and enter what one serving weighs."
       },
       {
        "icon": "create-outline",
        "title": "Already logged it?",
        "text": "Open the meal and use − and + there, or tap the food."
       }
      ],
      "next": [
       "change-a-food",
       "fix-a-product"
      ],
      "search": "units grams cups ounces oz ml tablespoon portion serving size weigh scale accurate accuracy cooked raw",
      "was": [
       "change-units",
       "accuracy-tips"
      ]
     },
     {
      "id": "cant-find-a-food",
      "title": "Can’t find a food?",
      "summary": "What to try, in order",
      "intro": "Most foods turn up with other words. If yours doesn’t, you can add it yourself in under a minute.",
      "cover": "cant-find-a-food-cover.jpg",
      "steps": [
       {
        "title": "Try fewer words",
        "text": "“Chicken breast” finds more than “organic free range chicken breast”. Then add the brand or restaurant.",
        "image": "cant-find-a-food-1.jpg"
       },
       {
        "title": "Still nothing? Enter it yourself",
        "text": "It’s at the end of the results. You need the name and the calories; the rest is up to you.",
        "image": "cant-find-a-food-2.jpg"
       }
      ],
      "after": [
       {
        "icon": "barcode-outline",
        "title": "It’s in a package",
        "text": "Scan the barcode, or take a photo of the nutrition label."
       },
       {
        "icon": "restaurant-outline",
        "title": "It’s homemade",
        "text": "Log what went into it: “chicken, rice, a tablespoon of oil”. Save it as a meal for next time."
       },
       {
        "icon": "storefront-outline",
        "title": "It’s from a small restaurant",
        "text": "Log a similar dish from a bigger one, then change the amount until it looks right."
       }
      ],
      "next": [
       "enter-a-food",
       "scan-a-barcode",
       "save-a-meal"
      ],
      "search": "missing no results not found search restaurant homemade recipe wrong match",
      "was": [
       "cant-find-food"
      ]
     },
     {
      "id": "mic-not-working",
      "title": "The mic isn’t working",
      "summary": "When Kygo can’t hear you",
      "intro": "Logging by voice needs your phone’s OK to use the microphone. Try these in order.",
      "after": [
       {
        "icon": "logo-apple",
        "title": "On iPhone",
        "text": "Open the Settings app, find Kygo, and turn on Microphone and Speech Recognition."
       },
       {
        "icon": "logo-android",
        "title": "On Android",
        "text": "Open the Settings app, then Apps, Kygo, Permissions, Microphone, and allow it."
       },
       {
        "icon": "refresh-outline",
        "title": "Close Kygo and open it again",
        "text": "Do this after you change the setting."
       },
       {
        "icon": "call-outline",
        "title": "Couldn’t start?",
        "text": "Another app may be using the mic. End the call or recording, then try again."
       },
       {
        "icon": "volume-high-outline",
        "title": "“Didn’t catch that”?",
        "text": "Hold the phone closer and start talking right after you tap the mic. Voice also needs a connection."
       }
      ],
      "next": [
       "log-a-meal"
      ],
      "search": "voice microphone speech recognition talk speak say hear listening permission dictation",
      "was": [
       "voice-not-working"
      ]
     },
     {
      "id": "food-from-other-apps",
      "title": "Food from other apps",
      "summary": "Cronometer, MyFitnessPal, Lose It",
      "intro": "Already log food somewhere else? Kygo can bring it in through Apple Health or Health Connect, so you don’t enter it twice.",
      "before": [
       {
        "icon": "share-outline",
        "title": "Your other app has to share it",
        "text": "In its settings, turn on sharing nutrition with Apple Health (iPhone) or Health Connect (Android)."
       }
      ],
      "after": [
       {
        "icon": "toggle-outline",
        "title": "Turn it on",
        "text": "In **Settings → Devices**, open Apple Health or Health Connect, then turn on “Bring in food from other apps”."
       },
       {
        "icon": "calendar-outline",
        "title": "Your last 30 days come in",
        "text": "Keep Kygo open until it’s finished. After that, new food comes in on its own."
       },
       {
        "icon": "restaurant-outline",
        "title": "Where to find it",
        "text": "In your day, with the other app’s name. Apple Health gives one total a day. Health Connect can say which meal."
       },
       {
        "icon": "eye-off-outline",
        "title": "Counted twice?",
        "text": "Swipe that entry left and tap Hide, and it stops counting. Swipe again and tap Restore to bring it back."
       },
       {
        "icon": "stop-circle-outline",
        "title": "To stop",
        "text": "Turn the same switch off. What’s already in your log stays."
       }
      ],
      "next": [
       "connect-a-device"
      ],
      "search": "import cronometer myfitnesspal mfp lose it macrofactor yazio apple health health connect sync duplicate hide restore",
      "was": [
       "import-from-apple-health",
       "hide-imported-day"
      ]
     }
    ]
   },
   {
    "id": "your-log",
    "icon": "create-outline",
    "title": "Change and reuse your food",
    "questions": [
     {
      "id": "change-a-food",
      "title": "Change a food you logged",
      "summary": "Its amount, its numbers or the food itself",
      "intro": "Logged two eggs but had three? Or the numbers look off? You can fix any food after you log it, today or on a past day. Your totals update right away.",
      "cover": "change-a-food-cover.jpg",
      "steps": [
       {
        "title": "Tap the meal to open it",
        "text": "Your meals are on Today and Food. Tap the meal’s name, and its foods open below.",
        "image": "change-a-food-1.jpg"
       },
       {
        "title": "Fix the amount right there",
        "text": "Tap − or +, or tap the number to type it. The unit next to it opens the other units.",
        "image": "change-a-food-2.jpg"
       },
       {
        "title": "Tap the food’s name for more",
        "text": "Its page opens, with everything that’s in it.",
        "image": "change-a-food-3.jpg"
       },
       {
        "title": "Tap Edit values",
        "text": "Use this when the name or the nutrition is wrong. It’s next to Nutrition.",
        "image": "change-a-food-4.jpg"
       },
       {
        "title": "Fix the numbers, then Save",
        "text": "Tap a number and type what the label says. Save is at the bottom.",
        "image": "change-a-food-5.jpg"
       }
      ],
      "after": [
       {
        "icon": "swap-horizontal-outline",
        "title": "It’s the wrong food",
        "text": "Swipe left on it, tap Delete, then log the right one."
       },
       {
        "icon": "search-outline",
        "title": "Catch it before you log",
        "text": "In the list you’re about to log, tap a food’s name to see other matches, search or enter it yourself."
       },
       {
        "icon": "barcode-outline",
        "title": "A scanned product is wrong",
        "text": "Before you log it, tap its name, then Fix this product. We use your version from then on."
       },
       {
        "icon": "trash-outline",
        "title": "Remove it",
        "text": "Swipe left on the food and tap Delete, or tap Delete food at the bottom of Edit values."
       },
       {
        "icon": "lock-closed-outline",
        "title": "It won’t let you edit?",
        "text": "Foods from another app are changed in that app. Here you can swipe left to hide them."
       }
      ],
      "next": [
       "move-or-delete",
       "set-the-amount",
       "enter-a-food"
      ],
      "search": "edit fix correct wrong calories portion quantity unit serving swap replace mistake ai nutrition macros",
      "was": [
       "edit-delete-entry",
       "ai-got-it-wrong"
      ]
     },
     {
      "id": "move-or-delete",
      "title": "Move or delete a food",
      "summary": "Wrong meal, wrong day or not eaten",
      "intro": "Put a food in the right meal, change when you ate it, or take it out. Everything is behind one swipe. Open the meal first: tap its name on Today or Food.",
      "cover": "move-or-delete-cover.jpg",
      "steps": [
       {
        "title": "Swipe left on the food",
        "text": "Copy, Move, Favorite and Delete slide out.",
        "image": "move-or-delete-1.jpg"
       },
       {
        "title": "Tap Move, or Delete",
        "text": "Delete takes the food out right away, without asking first.",
        "image": "move-or-delete-2.jpg"
       },
       {
        "title": "Moving? Pick where it goes",
        "text": "Choose the meal here. The Time and Day tabs above change when you ate it.",
        "image": "move-or-delete-3.jpg"
       },
       {
        "title": "Tap the green button",
        "text": "It says where the food is going, so check it there.",
        "image": "move-or-delete-4.jpg"
       }
      ],
      "after": [
       {
        "icon": "arrow-undo-outline",
        "title": "Moved or deleted the wrong one?",
        "text": "Tap Undo in the message that shows up. It stays for a few seconds."
       },
       {
        "icon": "eye-off-outline",
        "title": "Foods from another app",
        "text": "Those can only be hidden. Swipe left and tap Hide, and they stop counting. Restore brings them back."
       }
      ],
      "next": [
       "select-several",
       "copy-food",
       "saved-foods"
      ],
      "search": "remove undo swipe wrong meal change time day lunch dinner hide restore duplicate",
      "was": []
     },
     {
      "id": "select-several",
      "title": "Change several at once",
      "summary": "Copy, move or delete foods together",
      "intro": "When a few foods landed in the wrong meal, or you had the same lunch again, pick them all and do it in one go. Open the meal first: tap its name on Today or Food.",
      "cover": "select-several-cover.jpg",
      "steps": [
       {
        "title": "Hold one of the foods",
        "text": "Keep your finger on it until it’s ticked.",
        "image": "select-several-1.jpg"
       },
       {
        "title": "Tap the others",
        "text": "Want the whole meal? Tick the box next to its name.",
        "image": "select-several-2.jpg"
       },
       {
        "title": "Tap Copy, Move or Delete",
        "text": "They’re in the bar at the bottom, next to how many you picked.",
        "image": "select-several-3.jpg"
       }
      ],
      "after": [
       {
        "icon": "arrow-undo-outline",
        "title": "Changed your mind?",
        "text": "Tap Undo in the message that shows up. It works after a copy, a move and a delete."
       },
       {
        "icon": "close-outline",
        "title": "Stop without a change",
        "text": "Tap Cancel at the top of your meals, or the X in the bar."
       }
      ],
      "next": [
       "copy-food",
       "move-or-delete",
       "save-a-meal"
      ],
      "search": "multiple select bulk many all whole meal hold long press remove",
      "was": []
     },
     {
      "id": "log-another-day",
      "title": "Log for another day or time",
      "summary": "Yesterday’s dinner, or lunch at 1 PM",
      "intro": "Forgot to log last night, or logging lunch in the afternoon? Pick the day and the time. The right time matters: Kygo compares when you ate with how you slept.",
      "cover": "log-another-day-cover.jpg",
      "steps": [
       {
        "title": "On Food, tap the day",
        "text": "The arrows go back a week. The calendar goes further. A green dot means that day has food.",
        "image": "log-another-day-1.jpg"
       },
       {
        "title": "Log as you always do",
        "text": "Type, speak, scan or take a photo. It goes to the day you picked.",
        "image": "log-another-day-2.jpg"
       },
       {
        "title": "Check the meal, time and day",
        "text": "They’re at the top of the list you’re about to log. Tap there to change them.",
        "image": "log-another-day-3.jpg"
       },
       {
        "title": "Pick what’s wrong, then Done",
        "text": "Under Day you can tick more than one, and the food goes to each of them.",
        "image": "log-another-day-4.jpg"
       }
      ],
      "after": [
       {
        "icon": "chatbubble-outline",
        "title": "Or say the day",
        "text": "Type or say it with the food: “eggs for dinner yesterday”. Forgot to? Send just “yesterday” or “lunch” and the list moves there."
       },
       {
        "icon": "image-outline",
        "title": "Using a photo you already took",
        "text": "A photo from today or yesterday comes in with the time you took it."
       },
       {
        "icon": "swap-horizontal-outline",
        "title": "Already logged it on the wrong day?",
        "text": "Swipe left on it, tap Move and pick the day."
       },
       {
        "icon": "today-outline",
        "title": "Get back to today",
        "text": "Tap Go to Today under the date."
       }
      ],
      "next": [
       "move-or-delete",
       "copy-food",
       "meal-times"
      ],
      "search": "past yesterday earlier forgot late date calendar backdate previous last night missed",
      "was": [
       "log-past-food"
      ]
     },
     {
      "id": "copy-food",
      "title": "Copy a food or meal",
      "summary": "To another meal, or to other days",
      "intro": "Had the same thing again? Copy it and skip the typing. The one you copy from stays where it is. Open the meal first: tap its name on Today or Food.",
      "cover": "copy-food-cover.jpg",
      "steps": [
       {
        "title": "Swipe left, then tap Copy",
        "text": "For several foods, hold one, tap the others, then Copy in the bar below.",
        "image": "copy-food-1.jpg"
       },
       {
        "title": "Pick the days",
        "text": "Tap Day at the top. You can tick more than one. Meal and Time are next to it.",
        "image": "copy-food-2.jpg"
       },
       {
        "title": "Tap the green button",
        "text": "It says where the copy goes, like the meal and how many days.",
        "image": "copy-food-3.jpg"
       },
       {
        "title": "Or bring back a whole meal",
        "text": "A meal that’s still empty today offers its last one, up to 7 days back. One tap logs all of it.",
        "image": "copy-food-4.jpg"
       }
      ],
      "after": [
       {
        "icon": "arrow-undo-outline",
        "title": "Copied the wrong thing?",
        "text": "Tap Undo in the message that shows up."
       },
       {
        "icon": "create-outline",
        "title": "Had a bit more this time?",
        "text": "Change the copy. The first one stays as it was."
       },
       {
        "icon": "help-circle-outline",
        "title": "No “Copy from” under a meal?",
        "text": "It needs that meal logged in the last 7 days, and it’s there for today only."
       },
       {
        "icon": "repeat",
        "title": "Same thing every week?",
        "text": "Set up a **repeat**, and it waits for you on those days."
       }
      ],
      "next": [
       "repeat-a-food",
       "save-a-meal",
       "select-several"
      ],
      "search": "duplicate again same yesterday leftovers meal prep several days",
      "was": [
       "copy-meals-days"
      ]
     },
     {
      "id": "save-a-meal",
      "title": "Save a meal",
      "summary": "Log your usual meals all at once",
      "intro": "Give a meal you make often a name, then log all of its foods together next time.",
      "before": [
       {
        "icon": "restaurant-outline",
        "title": "Log the meal once",
        "text": "It needs at least two foods."
       }
      ],
      "cover": "save-a-meal-cover.jpg",
      "steps": [
       {
        "title": "Tap Save meal",
        "text": "It’s at the top of your meals, on Today and Food. If it asks, tap the bookmark next to the meal you want.",
        "image": "save-a-meal-1.jpg"
       },
       {
        "title": "Name it, then Save meal",
        "text": "You can change amounts or add a food here first.",
        "image": "save-a-meal-2.jpg"
       },
       {
        "title": "Next time, tap Saved",
        "text": "It’s in the buttons under the box where you type your food.",
        "image": "save-a-meal-3.jpg"
       },
       {
        "title": "Under Meals, tap your meal",
        "text": "Had two? Tap + next to it. New meal, below, makes one from scratch.",
        "image": "save-a-meal-4.jpg"
       },
       {
        "title": "Tap Log now",
        "text": "The button counts what you picked. The meal and time are at the top if you need to change them.",
        "image": "save-a-meal-5.jpg"
       }
      ],
      "after": [
       {
        "icon": "list-outline",
        "title": "It shows as one row in your day",
        "text": "Tap the row to see its foods and change them. That changes this day only."
       },
       {
        "icon": "create-outline",
        "title": "Change the saved meal",
        "text": "Tap Saved, then Meals. Swipe left on it and tap Edit."
       },
       {
        "icon": "trash-outline",
        "title": "Delete a saved meal",
        "text": "Swipe left on it there and tap Delete. What you logged stays."
       },
       {
        "icon": "add-outline",
        "title": "Build one without logging it",
        "text": "Under Meals, tap New meal and add its foods."
       }
      ],
      "next": [
       "saved-foods",
       "repeat-a-food",
       "copy-food"
      ],
      "search": "recipe template bookmark usual favorite meal prep group combine",
      "was": [
       "saved-meals"
      ]
     },
     {
      "id": "saved-foods",
      "title": "Log it again from Saved",
      "summary": "Recent, Frequent, Favorites and Meals",
      "intro": "Most of what you eat, you’ve had before. Saved keeps it all in one place, with the amount you had last time.",
      "cover": "saved-foods-cover.jpg",
      "steps": [
       {
        "title": "Tap Saved",
        "text": "It’s on Today and Food, under the box where you type your food.",
        "image": "saved-foods-1.jpg"
       },
       {
        "title": "Pick a list",
        "text": "Recent is newest first, and Frequent is what you log most. Favorites and Meals are the ones you saved.",
        "image": "saved-foods-2.jpg"
       },
       {
        "title": "Tap what you had",
        "text": "Pick as many as you like, then use − and + if you had less or more.",
        "image": "saved-foods-3.jpg"
       },
       {
        "title": "Tap Log now",
        "text": "The button counts your foods. Review shows them first.",
        "image": "saved-foods-4.jpg"
       }
      ],
      "after": [
       {
        "icon": "search-outline",
        "title": "Can’t find it?",
        "text": "Tap the magnifier to search your foods. All meals, on the right, narrows the list to one meal."
       },
       {
        "icon": "resize-outline",
        "title": "Need another amount or unit?",
        "text": "Hold the food to set it before you log."
       },
       {
        "icon": "time-outline",
        "title": "For another meal or time",
        "text": "Tap the meal and time at the top before you log."
       }
      ],
      "next": [
       "favorite-a-food",
       "save-a-meal",
       "repeat-a-food"
      ],
      "search": "recent frequent history quick add your foods again library list",
      "was": [
       "quick-add-tabs"
      ]
     },
     {
      "id": "favorite-a-food",
      "title": "Favorite a food",
      "summary": "Your go-to foods in one list",
      "intro": "Favorites keeps the foods you come back to in their own list, with your amount and your numbers.",
      "cover": "favorite-a-food-cover.jpg",
      "steps": [
       {
        "title": "Swipe left on the food",
        "text": "In your log or in the lists under Saved. In your log, tap the meal’s name first to open it.",
        "image": "favorite-a-food-1.jpg"
       },
       {
        "title": "Tap Favorite",
        "text": "It’s the bookmark. On a food’s own page, it’s next to Nutrition.",
        "image": "favorite-a-food-2.jpg"
       },
       {
        "title": "Find it under Saved",
        "text": "Tap Saved on Today or Food, then the Favorites tab.",
        "image": "favorite-a-food-3.jpg"
       }
      ],
      "after": [
       {
        "icon": "create-outline",
        "title": "Change a favorite",
        "text": "Under Favorites, swipe left on it and tap Edit."
       },
       {
        "icon": "trash-outline",
        "title": "Remove it",
        "text": "Swipe left on it there and tap Delete. What you logged stays in your day."
       }
      ],
      "next": [
       "saved-foods",
       "repeat-a-food",
       "save-a-meal"
      ],
      "search": "star bookmark heart unfavorite favourite save food keep",
      "was": [
       "favorite-a-food"
      ]
     },
     {
      "id": "repeat-a-food",
      "title": "Repeat a food on set days",
      "summary": "For your everyday oatmeal or coffee",
      "intro": "Eat the same thing on the same days? Set it once. On those days it waits in its meal, and you tick it when you’ve had it. It works for saved meals too.",
      "before": [
       {
        "icon": "restaurant-outline",
        "title": "Log the food once",
        "text": "Then open its meal on Today or Food by tapping the meal’s name."
       }
      ],
      "cover": "repeat-a-food-cover.jpg",
      "steps": [
       {
        "title": "Tap the food’s name",
        "text": "Its page opens.",
        "image": "repeat-a-food-1.jpg"
       },
       {
        "title": "Tap Repeat",
        "text": "It’s right below the amount.",
        "image": "repeat-a-food-2.jpg"
       },
       {
        "title": "Set the meal and the days",
        "text": "Green days are on. Tap a day to turn it off.",
        "image": "repeat-a-food-3.jpg"
       },
       {
        "title": "Tap Add repeat",
        "text": "Want it logged without a tick? Turn on Log it for me first. Kygo then adds it at its time.",
        "image": "repeat-a-food-4.jpg"
       },
       {
        "title": "Tick it when you’ve had it",
        "text": "It waits in its meal on Today and Food, and counts once you tick it. Had less? Tap the amount first.",
        "image": "repeat-a-food-5.jpg"
       }
      ],
      "after": [
       {
        "icon": "play-skip-forward-outline",
        "title": "Skip it for a day",
        "text": "Swipe left on it in the meal and tap Delete. It’s back on the next day you set."
       },
       {
        "icon": "create-outline",
        "title": "Change it",
        "text": "Swipe left on it in the meal and tap Edit. The new days and amount count from then on."
       },
       {
        "icon": "pause-outline",
        "title": "Take a break, or stop",
        "text": "Under Edit, turn on Pause, or tap Delete repeat. What it already logged stays."
       },
       {
        "icon": "list-outline",
        "title": "Not due today?",
        "text": "Open the food again and tap Repeat to change it."
       }
      ],
      "next": [
       "saved-foods",
       "save-a-meal",
       "reminders"
      ],
      "search": "recurring schedule automatic auto log daily every day weekday routine habit pause",
      "was": [
       "repeat-foods"
      ]
     }
    ]
   },
   {
    "id": "devices",
    "icon": "watch-outline",
    "title": "Devices and sync",
    "questions": [
     {
      "id": "connect-a-device",
      "title": "Connect a device",
      "summary": "Your ring, watch, band or health app",
      "intro": "Connect what you already wear, and Kygo shows how what you eat lines up with your sleep, heart rate and recovery. It takes about a minute, and you only do it once.",
      "before": [
       {
        "icon": "phone-portrait-outline",
        "title": "Your device works in its own app",
        "text": "Kygo gets your data from there, so keep apps like Oura or Garmin Connect installed."
       },
       {
        "icon": "key-outline",
        "title": "You know that app’s sign-in",
        "text": "It’s the one you use there, not your Kygo one. Fitbit uses your Google account."
       }
      ],
      "cover": "connect-a-device-cover.jpg",
      "steps": [
       {
        "title": "Tap the gear on Today",
        "text": "It’s at the top right and opens Settings.",
        "image": "connect-a-device-1.jpg"
       },
       {
        "title": "Pick yours under Devices",
        "text": "Fitbit is under Google Health. Apple Watch uses Apple Health, and Samsung uses Health Connect.",
        "image": "connect-a-device-2.jpg"
       },
       {
        "title": "Tap Connect",
        "text": "Sign in on the page that opens and leave every box ticked. What you turn off there never reaches Kygo.",
        "image": "connect-a-device-3.jpg"
       }
      ],
      "after": [
       {
        "icon": "calendar-outline",
        "title": "Your last month comes in first",
        "text": "Usually within a few minutes. Then look for your numbers on **Trends**."
       },
       {
        "icon": "sync-outline",
        "title": "New data comes in on its own",
        "text": "Your device has to sync with its own app first."
       },
       {
        "icon": "alert-circle-outline",
        "title": "Nothing came in?",
        "text": "The usual reason is a second account. Disconnect, then connect with the one your device uses."
       },
       {
        "icon": "shield-checkmark-outline",
        "title": "Polar shows a consent error?",
        "text": "Accept Polar’s data sharing consents in your Polar account, then connect again."
       },
       {
        "icon": "unlink-outline",
        "title": "To disconnect",
        "text": "Open the device and tap Disconnect at the bottom. What’s already in Kygo stays."
       }
      ],
      "next": [
       "check-your-sync",
       "several-devices"
      ],
      "search": "oura garmin polar whoop fitbit google samsung apple pair link disconnect",
      "was": [
       "connect-device",
       "supported-devices",
       "disconnect-device",
       "wearable-wont-connect"
      ]
     },
     {
      "id": "check-your-sync",
      "title": "Check your sync",
      "summary": "See what came in, and get the latest",
      "intro": "Every device has its own page in Kygo that shows what came in and when. Look there when a night, a workout or your steps are missing.",
      "cover": "check-your-sync-cover.jpg",
      "steps": [
       {
        "title": "Tap the gear on Today",
        "text": "It’s at the top right and opens Settings.",
        "image": "check-your-sync-1.jpg"
       },
       {
        "title": "Tap your device",
        "text": "They’re under Devices. The small line shows the last thing that came in.",
        "image": "check-your-sync-2.jpg"
       },
       {
        "title": "Read the two dates",
        "text": "Last sync is when Kygo last checked. Newest data is the latest thing your device sent.",
        "image": "check-your-sync-3.jpg"
       },
       {
        "title": "Tap Sync now",
        "text": "New data shows under What came in, usually within a minute or two.",
        "image": "check-your-sync-4.jpg"
       }
      ],
      "after": [
       {
        "icon": "phone-portrait-outline",
        "title": "Still missing?",
        "text": "Open your device’s own app and let it sync. If it isn’t there, Kygo can’t get it. Then tap Sync now again."
       },
       {
        "icon": "time-outline",
        "title": "When it comes in by itself",
        "text": "Garmin, Polar and WHOOP send new data soon after they sync. Oura and Google Health come in when you open Kygo and once a day."
       },
       {
        "icon": "heart-outline",
        "title": "Apple Health and Health Connect",
        "text": "They come in when you open Kygo, and through the day when your phone allows it."
       },
       {
        "icon": "list-outline",
        "title": "For your own device",
        "text": "Tap When data comes in on its page to see its times."
       }
      ],
      "next": [
       "reconnect-a-device",
       "several-devices"
      ],
      "search": "sync refresh update missing sleep steps not showing late delay oura garmin polar whoop fitbit",
      "was": [
       "sync-frequency",
       "data-not-showing"
      ]
     },
     {
      "id": "connect-apple-health",
      "title": "Connect Apple Health",
      "summary": "For Apple Watch and other iPhone apps",
      "intro": "Apple Health is where your iPhone keeps numbers from your Apple Watch and other apps. Connect it once and Kygo can read your sleep, heart rate, steps, workouts and weight.",
      "before": [
       {
        "icon": "phone-portrait-outline",
        "title": "You need your iPhone",
        "text": "Apple Health is only on the iPhone, so connect it in the Kygo app there."
       }
      ],
      "after": [
       {
        "icon": "link-outline",
        "title": "Connect it",
        "text": "Go to **Settings → Devices**, tap Apple Health, then Connect. Turn on every switch on Apple’s page and tap Allow."
       },
       {
        "icon": "options-outline",
        "title": "Change what Kygo reads",
        "text": "In your iPhone’s Settings, open Privacy & Security, then Health, then Kygo. Read brings data in. Write sends food out."
       },
       {
        "icon": "watch-outline",
        "title": "Another app’s data is missing",
        "text": "That app has to save to Apple Health first. Look in its settings for Apple Health and turn it on."
       },
       {
        "icon": "lock-closed-outline",
        "title": "It can wait for you",
        "text": "Your iPhone keeps health data locked while the screen is. Unlock it and open Kygo to bring in the latest."
       },
       {
        "icon": "restaurant-outline",
        "title": "Food works too",
        "text": "On the same page you can bring in food from other apps, or send your Kygo food to Health."
       }
      ],
      "next": [
       "check-your-sync",
       "food-from-other-apps",
       "send-food-to-health"
      ],
      "search": "apple watch iphone healthkit permission allow access"
     },
     {
      "id": "connect-health-connect",
      "title": "Connect Health Connect",
      "summary": "For Samsung and other Android apps",
      "intro": "Health Connect is Android’s shared place for health data. Samsung Health and other apps save to it, and Kygo reads your sleep, steps, resting heart rate and weight from there.",
      "before": [
       {
        "icon": "phone-portrait-outline",
        "title": "You need your Android phone",
        "text": "It’s built in from Android 14. On older phones it’s a free app on Google Play."
       }
      ],
      "after": [
       {
        "icon": "share-social-outline",
        "title": "Turn on sharing first",
        "text": "In Samsung Health or your other app, open its settings, find Health Connect and allow it. Many apps leave this off."
       },
       {
        "icon": "link-outline",
        "title": "Then connect it",
        "text": "Go to **Settings → Devices**, tap Health Connect, then Connect. Allow everything on the page that opens."
       },
       {
        "icon": "options-outline",
        "title": "Change what Kygo reads",
        "text": "Open Health Connect from **Settings → Devices** and tap Choose what Kygo can read."
       },
       {
        "icon": "help-circle-outline",
        "title": "Something is missing",
        "text": "In the Health Connect app, check that your other app shares that number. Some leave things out, like WHOOP with HRV."
       },
       {
        "icon": "watch-outline",
        "title": "Get more from your device",
        "text": "All-day heart rate, blood oxygen and VO2 max don’t come through here. Connect Oura, Garmin, Fitbit, Polar or WHOOP directly."
       }
      ],
      "next": [
       "connect-a-device",
       "check-your-sync",
       "food-from-other-apps"
      ],
      "search": "samsung galaxy android pixel permission allow access missing",
      "was": [
       "what-is-health-connect",
       "health-connect-missing-data"
      ]
     },
     {
      "id": "several-devices",
      "title": "Use several devices",
      "summary": "Which one Kygo uses for each number",
      "intro": "Wear a ring and a watch? Connect both. Kygo picks one device for each number, so nothing gets counted twice.",
      "cover": "several-devices-cover.jpg",
      "steps": [
       {
        "title": "Look for the logo on Trends",
        "text": "The logo at the top of a tile is the device that number came from.",
        "image": "several-devices-1.jpg"
       },
       {
        "title": "Tap the tile",
        "text": "Under the big number you see the day it’s from and the device’s name.",
        "image": "several-devices-2.jpg"
       },
       {
        "title": "Tap Add to Health",
        "text": "It’s under your Health tiles on Trends.",
        "image": "several-devices-3.jpg"
       },
       {
        "title": "See what each device gives",
        "text": "This card counts the numbers from each. When one has nothing new, the next one fills in.",
        "image": "several-devices-4.jpg"
       }
      ],
      "after": [
       {
        "icon": "swap-vertical-outline",
        "title": "You can’t change the order",
        "text": "Kygo sets it for each number. To stop using a device, disconnect it. What came in stays."
       },
       {
        "icon": "git-compare-outline",
        "title": "A number looks different",
        "text": "Devices often correct a night or a day later. Open the device in **Settings → Devices** and tap Sync now."
       },
       {
        "icon": "moon-outline",
        "title": "Sleep scores won’t match",
        "text": "Each company works out its own. When yours has none, Kygo works one out and the tile says Calculated."
       },
       {
        "icon": "pulse-outline",
        "title": "Readiness with Polar",
        "text": "Polar has no readiness score, so Kygo works it out from your Nightly Recharge."
       }
      ],
      "next": [
       "read-trends",
       "check-your-sync"
      ],
      "search": "two devices priority duplicate double wrong number different score readiness polar loop 360",
      "was": [
       "multiple-devices",
       "numbers-differ",
       "polar-devices"
      ]
     },
     {
      "id": "reconnect-a-device",
      "title": "Reconnect a device",
      "summary": "When it signed you out or stopped",
      "intro": "Sometimes a device signs you out, often after a new password. Its line in Settings turns red. Sign in again and your data comes back.",
      "cover": "reconnect-a-device-cover.jpg",
      "steps": [
       {
        "title": "Tap the gear on Today",
        "text": "It’s at the top right and opens Settings.",
        "image": "reconnect-a-device-1.jpg"
       },
       {
        "title": "Tap the one in red",
        "text": "It’s under Devices and tells you what’s wrong.",
        "image": "reconnect-a-device-2.jpg"
       },
       {
        "title": "Tap Reconnect",
        "text": "Sign in with the account your device uses, and leave every box ticked.",
        "image": "reconnect-a-device-3.jpg"
       }
      ],
      "after": [
       {
        "icon": "checkmark-circle-outline",
        "title": "You keep everything",
        "text": "What was already in Kygo stays, and the newest days come in after you sign in."
       },
       {
        "icon": "logo-google",
        "title": "Fitbit is now Google Health",
        "text": "Fitbit moved to Google. Tap Google Health, then sign in with the Google account tied to your Fitbit."
       },
       {
        "icon": "settings-outline",
        "title": "Asked to finish Google Health setup?",
        "text": "Tap Set up with Google and use the same Google account. Then come back and tap Sync now."
       },
       {
        "icon": "battery-half-outline",
        "title": "Red, but not signed out?",
        "text": "Nothing new came in for a while. Charge your device and open its own app so it can sync."
       }
      ],
      "next": [
       "check-your-sync",
       "message-us"
      ],
      "search": "signed out login expired red error stopped working fitbit google migration password",
      "was": [
       "fitbit-google-transition"
      ]
     },
     {
      "id": "send-food-to-health",
      "title": "Send food to Health",
      "summary": "Your Kygo food in other health apps",
      "intro": "Kygo can save what you eat to Apple Health or Health Connect, so your other apps can use it too. You turn it on once.",
      "before": [
       {
        "icon": "phone-portrait-outline",
        "title": "You need the phone app",
        "text": "Connect Apple Health or Health Connect first. On newer accounts this is part of **Kygo Pro**."
       }
      ],
      "after": [
       {
        "icon": "toggle-outline",
        "title": "Turn it on",
        "text": "In **Settings → Devices**, open Apple Health or Health Connect. Turn on Send my Kygo food and allow every switch."
       },
       {
        "icon": "today-outline",
        "title": "What gets sent",
        "text": "One total a day: calories, protein, carbs, fat, fiber and water. Your last 7 days go first."
       },
       {
        "icon": "swap-horizontal-outline",
        "title": "Food from other apps",
        "text": "It isn’t sent back, so nothing counts twice."
       },
       {
        "icon": "alert-circle-outline",
        "title": "Kygo can’t send?",
        "text": "Food needs its own permission. Tap Check access on the same page and turn on Write for Kygo."
       },
       {
        "icon": "close-circle-outline",
        "title": "To stop",
        "text": "Turn the switch off. What was already sent stays until you delete it in Health or Health Connect."
       }
      ],
      "next": [
       "food-from-other-apps",
       "connect-apple-health",
       "connect-health-connect"
      ],
      "search": "export write apple health health connect calories macros share nutrition",
      "was": [
       "nutrition-writeback"
      ]
     }
    ]
   },
   {
    "id": "insights",
    "icon": "analytics-outline",
    "title": "Trends and Correlations",
    "questions": [
     {
      "id": "read-trends",
      "title": "Read your Trends",
      "summary": "Your week, and every number over time",
      "intro": "Trends puts your food and your body side by side. See how your week went, then follow any number over 7, 30 or 90 days.",
      "cover": "read-trends-cover.jpg",
      "steps": [
       {
        "title": "Tap Trends",
        "text": "It’s in the bar at the bottom.",
        "image": "read-trends-1.jpg"
       },
       {
        "title": "Start with your week",
        "text": "Your last 7 full days against the 7 before. Tap a line to see more about it.",
        "image": "read-trends-2.jpg"
       },
       {
        "title": "Pick 7, 30 or 90 days",
        "text": "This changes the chart on every tile. Food tiles show your average for those days.",
        "image": "read-trends-3.jpg"
       },
       {
        "title": "Read a tile",
        "text": "On a Health tile, the big number is the latest one. The dashed line is your usual.",
        "image": "read-trends-4.jpg"
       },
       {
        "title": "Tap a tile to open it",
        "text": "See each day, your high and low, and what affected it.",
        "image": "read-trends-5.jpg"
       }
      ],
      "after": [
       {
        "icon": "calendar-clear-outline",
        "title": "Gaps in a chart",
        "text": "A dashed, empty bar means nothing came in that day."
       },
       {
        "icon": "time-outline",
        "title": "Today isn’t finished",
        "text": "Today’s bar is lighter and still fills up as you log and move."
       },
       {
        "icon": "hourglass-outline",
        "title": "No weekly comparison yet?",
        "text": "It needs at least 4 days with data in the week."
       },
       {
        "icon": "watch-outline",
        "title": "Health tiles are empty",
        "text": "They need a connected device. Yours is connected? Check its sync."
       }
      ],
      "next": [
       "trends-colors",
       "change-trends-tiles",
       "check-your-sync"
      ],
      "search": "chart graph history average week 7 30 90 days stats progress",
      "was": [
       "trends-screen"
      ]
     },
     {
      "id": "change-trends-tiles",
      "title": "Change your Trends tiles",
      "summary": "Add, remove, move and resize",
      "intro": "Keep the numbers you care about on Trends, in the order you like. Nutrition and Health each have their own Edit button.",
      "cover": "change-trends-tiles-cover.jpg",
      "steps": [
       {
        "title": "Tap Edit",
        "text": "It’s at the top of Nutrition and of Health.",
        "image": "change-trends-tiles-1.jpg"
       },
       {
        "title": "Tap a corner",
        "text": "The minus takes a tile off. The arrows make it bigger or smaller.",
        "image": "change-trends-tiles-2.jpg"
       },
       {
        "title": "Drag a tile to move it",
        "text": "Hold it, then drag it to its new place in the same section. Tap Done when it looks right.",
        "image": "change-trends-tiles-3.jpg"
       },
       {
        "title": "Tap Add to Nutrition",
        "text": "It’s under your tiles. Health has its own.",
        "image": "change-trends-tiles-4.jpg"
       },
       {
        "title": "Pick your tiles, then save",
        "text": "Tap the ones you want, or search. Then tap Save at the bottom.",
        "image": "change-trends-tiles-5.jpg"
       }
      ],
      "after": [
       {
        "icon": "arrow-undo-outline",
        "title": "Took off the wrong one?",
        "text": "Tap Undo right after, or add it back. Taking off a tile never deletes your data."
       },
       {
        "icon": "hand-left-outline",
        "title": "A quicker way",
        "text": "Hold any tile to replace it, resize it or remove it."
       },
       {
        "icon": "ellipsis-horizontal-outline",
        "title": "“No recent readings”",
        "text": "You can add that tile, but it stays empty until a device sends that number."
       }
      ],
      "next": [
       "read-trends",
       "trends-colors"
      ],
      "search": "customize edit add remove reorder move resize pin metric replace"
     },
     {
      "id": "trends-colors",
      "title": "Colors on Trends",
      "summary": "What green, red and the arrows mean",
      "intro": "Most days on Trends have no color. That’s a normal day for you. Color shows up when a number is clearly different from your usual.",
      "cover": "trends-colors-cover.jpg",
      "steps": [
       {
        "title": "Green is better than usual",
        "text": "That day was clearly on the good side for you, like more deep sleep.",
        "image": "trends-colors-1.jpg"
       },
       {
        "title": "Red is worse than usual",
        "text": "That day was clearly on the other side. One red day is nothing to worry about.",
        "image": "trends-colors-2.jpg"
       },
       {
        "title": "The arrow shows the direction",
        "text": "Your latest number is clearly above or below your usual.",
        "image": "trends-colors-3.jpg"
       },
       {
        "title": "The dashed line is your usual",
        "text": "It comes from your last 30 days.",
        "image": "trends-colors-4.jpg"
       }
      ],
      "after": [
       {
        "icon": "hourglass-outline",
        "title": "No colors yet?",
        "text": "Kygo needs 21 days of readings to know your usual."
       },
       {
        "icon": "today-outline",
        "title": "Today’s totals stay gray",
        "text": "Steps and food are still adding up, so they get no color until the day is over."
       },
       {
        "icon": "remove-outline",
        "title": "Some never get a color",
        "text": "Things like bedtime have no better or worse side."
       },
       {
        "icon": "watch-outline",
        "title": "An outlined bar",
        "text": "That day came from another device than the rest of the chart."
       }
      ],
      "next": [
       "read-trends",
       "several-devices"
      ],
      "search": "color green red gray arrow dashed line meaning usual typical baseline"
     },
     {
      "id": "how-correlations-work",
      "title": "How Correlations work",
      "summary": "What helps and hurts, from your own days",
      "intro": "Kygo compares your days: the ones with a food or habit, and the ones without. When your sleep, energy or recovery keeps changing with it, you see it here.",
      "before": [
       {
        "icon": "restaurant-outline",
        "title": "Log what you eat",
        "text": "Rough is fine. Days with both food and health data count."
       },
       {
        "icon": "watch-outline",
        "title": "Connect a device",
        "text": "That’s where your sleep, heart rate and recovery come from."
       }
      ],
      "cover": "how-correlations-work-cover.jpg",
      "steps": [
       {
        "title": "Tap Correlation",
        "text": "It’s in the bar at the bottom.",
        "image": "how-correlations-work-1.jpg"
       },
       {
        "title": "Start with the top card",
        "text": "It has your experiment, its result, or a new finding.",
        "image": "how-correlations-work-2.jpg"
       },
       {
        "title": "See what helps and hurts",
        "text": "Pick a goal, then a number. Green bars help, red bars hurt. Tap one to see why.",
        "image": "how-correlations-work-3.jpg"
       },
       {
        "title": "Open All findings",
        "text": "Everything Kygo has found, by sleep, recovery and activity. A sparkle means it’s new.",
        "image": "how-correlations-work-4.jpg"
       }
      ],
      "after": [
       {
        "icon": "chatbubble-ellipses-outline",
        "title": "The question with 1 to 5",
        "text": "Rate how you feel with one tap. It works without a device too."
       },
       {
        "icon": "flag-outline",
        "title": "Choose your goals",
        "text": "Tap Progress to see how each goal is going and pick which ones show."
       },
       {
        "icon": "star-outline",
        "title": "What’s in Kygo Pro",
        "text": "The days and foods behind each finding are part of **Kygo Pro**."
       },
       {
        "icon": "bulb-outline",
        "title": "A finding is a hint",
        "text": "Two things can happen together by chance. An **experiment** is a good way to check."
       }
      ],
      "next": [
       "when-findings-appear",
       "read-a-finding",
       "run-an-experiment"
      ],
      "search": "insights patterns relationship cause food sleep goal progress",
      "was": [
       "what-are-correlations",
       "correlation-screen"
      ]
     },
     {
      "id": "when-findings-appear",
      "title": "When findings appear",
      "summary": "The first ones, and why you see none yet",
      "intro": "Your first findings need 4 days that have both food and health data. The more days you log, the more Kygo can check.",
      "before": [
       {
        "icon": "restaurant-outline",
        "title": "Log most of what you eat",
        "text": "A rough log every day helps more than a few perfect days."
       },
       {
        "icon": "watch-outline",
        "title": "Wear your device",
        "text": "Sleep with it on too. Most findings are about your nights."
       }
      ],
      "cover": "when-findings-appear-cover.jpg",
      "steps": [
       {
        "title": "Before day 4: filling up",
        "text": "Kygo counts down the days until it knows your usual.",
        "image": "when-findings-appear-1.jpg"
       },
       {
        "title": "From day 4: first patterns",
        "text": "Things like alcohol, caffeine, protein and fiber. Vitamins and meal times join from day 7.",
        "image": "when-findings-appear-2.jpg"
       },
       {
        "title": "From day 14: helps and hurts",
        "text": "The findings that hold up get a bar here. They get stronger as you add days.",
        "image": "when-findings-appear-3.jpg"
       }
      ],
      "after": [
       {
        "icon": "help-circle-outline",
        "title": "Past day 4 and still nothing?",
        "text": "Check that your meals are on **Food** and your device’s numbers are on **Trends**. Both are needed for the same days."
       },
       {
        "icon": "git-compare-outline",
        "title": "It needs days that differ",
        "text": "If you eat the same thing every day, Kygo has nothing to compare."
       },
       {
        "icon": "scale-outline",
        "title": "Weight takes longer",
        "text": "About 3 weeks of weigh-ins and meals."
       },
       {
        "icon": "refresh-outline",
        "title": "Findings can change",
        "text": "New days can make one stronger, weaker or take it off your list."
       }
      ],
      "next": [
       "how-often-to-log",
       "check-your-sync",
       "message-us"
      ],
      "search": "no correlations none empty how long wait days nothing missing insights",
      "was": [
       "when-insights-appear",
       "no-correlations-yet"
      ]
     },
     {
      "id": "read-a-finding",
      "title": "Read a finding",
      "summary": "What it does, and how sure it is",
      "intro": "A finding is something in your days that goes along with better or worse sleep, energy or recovery. Open one to see the days behind it.",
      "cover": "read-a-finding-cover.jpg",
      "steps": [
       {
        "title": "Tap a finding",
        "text": "They’re under What helps and hurts on the Correlation tab.",
        "image": "read-a-finding-1.jpg"
       },
       {
        "title": "Compare the two numbers",
        "text": "Your average on days with it, next to your other days.",
        "image": "read-a-finding-2.jpg"
       },
       {
        "title": "Look at your own days",
        "text": "Each dot is one day. The dashed line is your average without it.",
        "image": "read-a-finding-3.jpg"
       },
       {
        "title": "See what’s behind it",
        "text": "The foods, supplements or workouts it came from in the last 14 days.",
        "image": "read-a-finding-4.jpg"
       },
       {
        "title": "Check how sure it is",
        "text": "Early means few days so far. Strong means it kept holding up. Tap The numbers for more.",
        "image": "read-a-finding-5.jpg"
       }
      ],
      "after": [
       {
        "icon": "flask-outline",
        "title": "Want to be sure?",
        "text": "Tap Test it when you see it, or start an **experiment** from the Correlation tab."
       },
       {
        "icon": "git-network-outline",
        "title": "It can touch more",
        "text": "Further down you see what else goes up or down with it."
       },
       {
        "icon": "refresh-outline",
        "title": "It’s gone from your list?",
        "text": "Your newer days no longer show it. It can come back."
       },
       {
        "icon": "medkit-outline",
        "title": "It’s not medical advice",
        "text": "Talk to your doctor before you change a medicine or a diet you need."
       }
      ],
      "next": [
       "run-an-experiment",
       "when-findings-appear"
      ],
      "search": "insight meaning strong likely early evidence dots days foods behind",
      "was": [
       "how-to-use-insights"
      ]
     },
     {
      "id": "run-an-experiment",
      "title": "Run an experiment",
      "summary": "Try one small change and see what it did",
      "intro": "Pick one small change, like no caffeine after 2 PM. Do it for a few days, and Kygo compares them with your usual days.",
      "cover": "run-an-experiment-cover.jpg",
      "steps": [
       {
        "title": "Tap Try a different experiment",
        "text": "It’s on the Correlation tab. Like the one you see? Start it right there.",
        "image": "run-an-experiment-1.jpg"
       },
       {
        "title": "Pick one and start",
        "text": "Each one shows how long it takes and when your result is in.",
        "image": "run-an-experiment-2.jpg"
       },
       {
        "title": "Say if you did it",
        "text": "Tap Yes or No each day. Kygo fills it in when your log or device already shows it.",
        "image": "run-an-experiment-3.jpg"
       },
       {
        "title": "Read your result",
        "text": "The bars compare your usual days with the experiment. Tap Add routine to keep doing it.",
        "image": "run-an-experiment-4.jpg"
       }
      ],
      "after": [
       {
        "icon": "calendar-outline",
        "title": "Missed a day?",
        "text": "Tap No. For most experiments, tomorrow takes its place and your result comes a day later."
       },
       {
        "icon": "pause-outline",
        "title": "Pause or stop",
        "text": "Tap Pause on the card. Then tap Resume to go on, or End it to stop."
       },
       {
        "icon": "add-outline",
        "title": "Not sure about the result?",
        "text": "Tap Test longer to add 4 days."
       },
       {
        "icon": "albums-outline",
        "title": "Run more than one",
        "text": "Up to 3 at once, as long as they don’t measure the same thing."
       },
       {
        "icon": "time-outline",
        "title": "Find old ones",
        "text": "They’re under Past experiments on the Correlation tab."
       }
      ],
      "next": [
       "read-a-finding",
       "how-correlations-work"
      ],
      "search": "test challenge habit routine pause stop end missed day result",
      "was": [
       "what-are-experiments"
      ]
     }
    ]
   },
   {
    "id": "body-logging",
    "icon": "medkit-outline",
    "title": "Supplements, water, workouts",
    "questions": [
     {
      "id": "add-a-supplement",
      "title": "Add a supplement",
      "summary": "Put what you take on your list",
      "intro": "Add each supplement once, with how much you take and when. After that, logging it is one tap a day. Have the bottle next to you, it goes faster.",
      "before": [
       {
        "icon": "star-outline",
        "title": "Part of Kygo Pro on newer accounts",
        "text": "If it’s locked for you, see what comes with **Kygo Pro**."
       }
      ],
      "cover": "add-a-supplement-cover.jpg",
      "steps": [
       {
        "title": "Tap Supplements on Today",
        "text": "It’s in the buttons under the box where you type your food.",
        "image": "add-a-supplement-1.jpg"
       },
       {
        "title": "Tap Add a supplement",
        "text": "It’s at the bottom, below the ones you already have.",
        "image": "add-a-supplement-2.jpg"
       },
       {
        "title": "Scan it, or type its name",
        "text": "Scan the bottle’s barcode, take a photo of the label, or type the name and pick what it comes as.",
        "image": "add-a-supplement-3.jpg"
       },
       {
        "title": "Set the strength and amount",
        "text": "The strength is on the label. The amount is what you take each time, like 2 capsules.",
        "image": "add-a-supplement-4.jpg"
       },
       {
        "title": "Say when you take it, and save",
        "text": "Pick how often and what time. Remind me sends a nudge, and Also log it now ticks today’s.",
        "image": "add-a-supplement-5.jpg"
       }
      ],
      "after": [
       {
        "icon": "checkmark-circle-outline",
        "title": "Next, tick it when you take it",
        "text": "Tap Supplements on Today, then the circle next to its name."
       },
       {
        "icon": "create-outline",
        "title": "Change the amount, days or times",
        "text": "Tap its name in Supplements, change it and tap Save."
       },
       {
        "icon": "pause-outline",
        "title": "Stopped for a while?",
        "text": "Tap its name and turn on Pause. It leaves your daily list, and what you logged stays."
       },
       {
        "icon": "trash-outline",
        "title": "Take it off your list",
        "text": "Tap its name in Supplements, then the trash at the top. What you logged stays."
       }
      ],
      "next": [
       "log-supplements",
       "supplements-and-nutrients",
       "reminders"
      ],
      "search": "vitamin pill capsule stack medication new scan bottle label barcode creatine magnesium pause remove",
      "was": []
     },
     {
      "id": "log-supplements",
      "title": "Log your supplements",
      "summary": "Tick what you took, fix it, look back",
      "intro": "Tick each supplement when you take it, or all of them at once. Nothing on your list yet? Start with the guide Add a supplement.",
      "before": [
       {
        "icon": "star-outline",
        "title": "Part of Kygo Pro on newer accounts",
        "text": "If it’s locked for you, see what comes with **Kygo Pro**."
       }
      ],
      "cover": "log-supplements-cover.jpg",
      "steps": [
       {
        "title": "Tap Supplements on Today",
        "text": "Your list opens, in the order you take them.",
        "image": "log-supplements-1.jpg"
       },
       {
        "title": "Tap the circle",
        "text": "That logs it. Took them all? The Take button at the top ticks the whole group.",
        "image": "log-supplements-2.jpg"
       },
       {
        "title": "Took more or less? Tap the amount",
        "text": "That changes this one time, not your usual amount.",
        "image": "log-supplements-3.jpg"
       },
       {
        "title": "Missed a day? Tap Today",
        "text": "Pick the day and tick what you took then.",
        "image": "log-supplements-4.jpg"
       }
      ],
      "after": [
       {
        "icon": "arrow-undo-outline",
        "title": "Ticked by mistake?",
        "text": "Tap the circle again and it’s taken off the day."
       },
       {
        "icon": "time-outline",
        "title": "Took it at another time?",
        "text": "Tap the time on the ticked row to change it, or to log a second one."
       },
       {
        "icon": "create-outline",
        "title": "Your usual amount or times changed",
        "text": "Tap the supplement’s name. Reminders and Pause are in there too."
       },
       {
        "icon": "reorder-three-outline",
        "title": "Change the order, or remove one",
        "text": "Tap the pencil next to the title Supplements, then Save when you’re done."
       },
       {
        "icon": "calendar-outline",
        "title": "See past weeks",
        "text": "Tap History at the top right."
       }
      ],
      "next": [
       "add-a-supplement",
       "supplements-and-nutrients",
       "reminders"
      ],
      "search": "vitamin pill take tick check dose amount undo history missed yesterday reminder stack as needed",
      "was": [
       "track-supplements"
      ]
     },
     {
      "id": "supplements-and-nutrients",
      "title": "Supplements and nutrients",
      "summary": "What your pills add to your day",
      "intro": "Yes, supplements count. Your vitamins and minerals add up what you ate and what you took. Correlations use both too. Your calories, protein, carbs and fat come from food only.",
      "cover": "supplements-and-nutrients-cover.jpg",
      "steps": [
       {
        "title": "On Food, open Vitamins",
        "text": "It’s at the bottom, under Nutrition Detail. Minerals & Electrolytes is right above it.",
        "image": "supplements-and-nutrients-1.jpg"
       },
       {
        "title": "Tap one to see where it’s from",
        "text": "If supplements added to it, the line under it says how much.",
        "image": "supplements-and-nutrients-2.jpg"
       },
       {
        "title": "Check the list",
        "text": "Every food and supplement that added to it, with its amount.",
        "image": "supplements-and-nutrients-3.jpg"
       }
      ],
      "after": [
       {
        "icon": "checkmark-circle-outline",
        "title": "Only ticked supplements count",
        "text": "One that’s on your list but not ticked adds nothing to the day."
       },
       {
        "icon": "help-circle-outline",
        "title": "Yours isn’t showing up?",
        "text": "Kygo needs its strength. Tap Supplements on Today, tap its name and check what’s in it."
       }
      ],
      "next": [
       "nutrient-sources",
       "log-supplements",
       "daily-targets"
      ],
      "search": "vitamins minerals micros micronutrients count total magnesium vitamin d correlations",
      "was": [
       "supplements-in-micros"
      ]
     },
     {
      "id": "log-water",
      "title": "Log water",
      "summary": "Your glasses, your goal, your units",
      "intro": "Log a glass or a bottle in two taps and see how far you are from your goal. Coffee, tea, milk and juice you log as food count too, so don’t add those again.",
      "cover": "log-water-cover.jpg",
      "steps": [
       {
        "title": "Tap Water on Today",
        "text": "It’s in the buttons under the box where you type your food.",
        "image": "log-water-1.jpg"
       },
       {
        "title": "Pick a size",
        "text": "Or slide the ruler to the exact amount. The time at the top is for water you had earlier.",
        "image": "log-water-2.jpg"
       },
       {
        "title": "Tap Log",
        "text": "The button shows the amount, so check it there.",
        "image": "log-water-3.jpg"
       },
       {
        "title": "Wrong one? Delete it",
        "text": "Tap Water again, open the day’s logs below the ruler and tap the trash. Then log the right amount.",
        "image": "log-water-4.jpg"
       }
      ],
      "after": [
       {
        "icon": "arrow-undo-outline",
        "title": "Noticed it right away?",
        "text": "Tap Undo in the message that shows up."
       },
       {
        "icon": "flash-outline",
        "title": "Even faster",
        "text": "The Hydration card on Today and Food has buttons that add a cup or a glass in one tap."
       },
       {
        "icon": "flag-outline",
        "title": "Change your goal, or switch oz and ml",
        "text": "Go to **Settings → Food & Body → Daily targets**. Both are under Water."
       },
       {
        "icon": "cafe-outline",
        "title": "A drink you logged as food",
        "text": "Change or delete it in its meal. Your water total follows."
       }
      ],
      "next": [
       "daily-targets",
       "log-a-meal",
       "read-trends"
      ],
      "search": "hydration drink ounces milliliters glass bottle goal delete coffee tea fluid",
      "was": [
       "hydration-tracking"
      ]
     },
     {
      "id": "log-weight",
      "title": "Log your weight",
      "summary": "Weigh-ins, your trend and your goal",
      "intro": "Weight jumps around from day to day. Log it when you weigh yourself, and the Weight card on Today draws the trend behind it.",
      "cover": "log-weight-cover.jpg",
      "steps": [
       {
        "title": "Tap Weight on Today",
        "text": "It’s in the buttons under the box where you type your food.",
        "image": "log-weight-1.jpg"
       },
       {
        "title": "Slide to your weight",
        "text": "It starts at your last one. Tap the time at the top for a weigh-in from another day.",
        "image": "log-weight-2.jpg"
       },
       {
        "title": "Tap Log",
        "text": "The button shows the number, so check it there.",
        "image": "log-weight-3.jpg"
       },
       {
        "title": "Wrong one? Tap its dot",
        "text": "On the Weight card, further down on Today. The pencil changes it and the trash deletes it.",
        "image": "log-weight-4.jpg"
       }
      ],
      "after": [
       {
        "icon": "arrow-undo-outline",
        "title": "Noticed it right away?",
        "text": "Tap Undo in the message that shows up."
       },
       {
        "icon": "sync-outline",
        "title": "Your scale can do it for you",
        "text": "Weight from Apple Health, Health Connect and Garmin comes in on its own."
       },
       {
        "icon": "person-outline",
        "title": "Two weights on one day?",
        "text": "The one you log yourself counts for that day, not the one from your scale."
       },
       {
        "icon": "calendar-outline",
        "title": "Look further back",
        "text": "The menu on the Weight card shows 7, 30 or 90 days, or all of it."
       },
       {
        "icon": "flag-outline",
        "title": "Change your goal weight",
        "text": "Tap Goal at the bottom of the Weight card."
       }
      ],
      "next": [
       "connect-a-device",
       "daily-targets",
       "read-trends"
      ],
      "search": "weigh in scale kg lbs pounds kilograms body goal chart edit delete history smart scale",
      "was": [
       "log-weight"
      ]
     },
     {
      "id": "log-a-workout",
      "title": "Log a workout",
      "summary": "Add one, change it or remove a double",
      "intro": "Log what your watch didn’t catch. Workouts from a device you’ve connected show up on their own, so you don’t need to add those.",
      "cover": "log-a-workout-cover.jpg",
      "steps": [
       {
        "title": "Tap Workout on Today",
        "text": "It’s in the buttons under the box where you type your food.",
        "image": "log-a-workout-1.jpg"
       },
       {
        "title": "Type it, then tap the arrow",
        "text": "Something like “30 min run, 20 min weights”. Or pick an activity from the list below.",
        "image": "log-a-workout-2.jpg"
       },
       {
        "title": "Check it, then log it",
        "text": "Change the minutes or the calories if they’re off. The time at the top is when you did it.",
        "image": "log-a-workout-3.jpg"
       },
       {
        "title": "To change it, tap it on Today",
        "text": "It’s on the Exercise card, further down.",
        "image": "log-a-workout-4.jpg"
       },
       {
        "title": "Tap Edit or Delete",
        "text": "For a workout that came from a device, you’ll see Remove from my day instead.",
        "image": "log-a-workout-5.jpg"
       }
      ],
      "after": [
       {
        "icon": "arrow-undo-outline",
        "title": "Logged the wrong thing?",
        "text": "Tap Undo in the message that shows up."
       },
       {
        "icon": "copy-outline",
        "title": "One workout shows twice",
        "text": "That can happen when two apps record it. Tap the extra one, then Remove from my day. It stays gone after the next sync."
       },
       {
        "icon": "refresh-outline",
        "title": "Removed one by mistake?",
        "text": "Tap Show next to Removed at the bottom of the Exercise card, then Restore."
       },
       {
        "icon": "watch-outline",
        "title": "A workout from your watch is missing",
        "text": "Sync the watch with its own app first. Then pull down on Today."
       }
      ],
      "next": [
       "connect-a-device",
       "daily-targets",
       "read-trends"
      ],
      "search": "exercise activity run walk gym calories burned earned duplicate double twice remove strava watch training",
      "was": [
       "track-workouts",
       "workout-twice"
      ]
     },
     {
      "id": "fasting-schedule",
      "title": "Set a fasting schedule",
      "summary": "See when your eating window opens",
      "intro": "If you eat within set hours, tell Kygo which ones. Today and Food then show if your window is open and how long is left. You can still log food at any time.",
      "cover": "fasting-schedule-cover.jpg",
      "steps": [
       {
        "title": "In Settings, tap Meal times",
        "text": "The gear at the top right of Today opens Settings. Meal times is under Food & Body.",
        "image": "fasting-schedule-1.jpg"
       },
       {
        "title": "Under Fasting, pick yours",
        "text": "The first number is the hours you fast. With 16:8, you fast 16 hours and eat within 8.",
        "image": "fasting-schedule-2.jpg"
       },
       {
        "title": "Set when your window opens",
        "text": "Kygo works out when it closes. It saves on its own.",
        "image": "fasting-schedule-3.jpg"
       },
       {
        "title": "Follow it above your meals",
        "text": "The bar on Today and Food shows if you’re fasting or eating, and how long is left.",
        "image": "fasting-schedule-4.jpg"
       }
      ],
      "after": [
       {
        "icon": "create-outline",
        "title": "Change it or turn it off",
        "text": "Go back to the same place and pick another one, or Off."
       },
       {
        "icon": "calendar-outline",
        "title": "It’s the same every day",
        "text": "There’s one schedule for the whole week. Turn it off on days you don’t fast."
       }
      ],
      "next": [
       "meal-times",
       "log-another-day",
       "reminders"
      ],
      "search": "intermittent fast 16:8 18:6 omad eating window hours timer one meal",
      "was": [
       "fasting"
      ]
     }
    ]
   },
   {
    "id": "goals",
    "icon": "flag-outline",
    "title": "Goals and nutrients",
    "questions": [
     {
      "id": "daily-targets",
      "title": "See your daily targets",
      "summary": "Where they come from, and if they fit",
      "intro": "Your targets are the calories, protein, carbs and fat to aim for each day. Kygo works them out from your body, your workouts, your weight goal and your diet. Come here to see them, or to check they fit you.",
      "cover": "daily-targets-cover.jpg",
      "steps": [
       {
        "title": "Tap the gear on Today",
        "text": "It’s at the top right and opens Settings.",
        "image": "daily-targets-1.jpg"
       },
       {
        "title": "Tap Daily targets",
        "text": "It’s in Settings, under Food & Body.",
        "image": "daily-targets-2.jpg"
       },
       {
        "title": "Read your daily goal",
        "text": "Calories at the top, then grams of protein, carbs and fat. The percent is each one’s share of your calories.",
        "image": "daily-targets-3.jpg"
       },
       {
        "title": "Check your plan",
        "text": "Your weight goal, workouts and diet shape the numbers. Tap one to change it.",
        "image": "daily-targets-4.jpg"
       },
       {
        "title": "Check your body details",
        "text": "They’re at the very bottom. If your weight, height or age is off, tap Edit body.",
        "image": "daily-targets-5.jpg"
       }
      ],
      "after": [
       {
        "icon": "sync-outline",
        "title": "They move with you",
        "text": "A new weight, birthday, workout level or goal changes them. Targets you set yourself stay put."
       },
       {
        "icon": "barbell-outline",
        "title": "Two calorie numbers?",
        "text": "That’s Add calories burned. Rest days start lower, and workouts raise that day’s goal."
       },
       {
        "icon": "water-outline",
        "title": "Your water goal is here too",
        "text": "Scroll down to Water to change it, and to pick oz or ml."
       },
       {
        "icon": "alert-circle-outline",
        "title": "Still look wrong?",
        "text": "You can type in your own numbers instead. The next guide shows how."
       }
      ],
      "next": [
       "set-your-own-targets",
       "change-your-goal",
       "workout-calories"
      ],
      "search": "calories macros calculated how set goal maintenance too high too low wrong water",
      "was": [
       "how-targets-calculated"
      ]
     },
     {
      "id": "set-your-own-targets",
      "title": "Set your own targets",
      "summary": "Type in your calories and macros",
      "intro": "Have numbers from a coach, or know what works for you? Enter your own calories, protein, carbs and fat, and Kygo will use those instead.",
      "cover": "set-your-own-targets-cover.jpg",
      "steps": [
       {
        "title": "Tap the gear on Today",
        "text": "It’s at the top right and opens Settings.",
        "image": "set-your-own-targets-1.jpg"
       },
       {
        "title": "Tap Daily targets",
        "text": "It’s in Settings, under Food & Body.",
        "image": "set-your-own-targets-2.jpg"
       },
       {
        "title": "Tap I’ll set them",
        "text": "The switch is right under your daily goal. You can switch back any time.",
        "image": "set-your-own-targets-3.jpg"
       },
       {
        "title": "Tap a number and type yours",
        "text": "Do the same for protein, carbs and fat. Each one saves when you leave its box.",
        "image": "set-your-own-targets-4.jpg"
       }
      ],
      "after": [
       {
        "icon": "lock-closed-outline",
        "title": "Your numbers stay put",
        "text": "Kygo won’t change them when your weight or goal changes."
       },
       {
        "icon": "calculator-outline",
        "title": "Check the line under Fat",
        "text": "It shows what your macros add up to. Try to land close to your calories."
       },
       {
        "icon": "arrow-undo-outline",
        "title": "To go back",
        "text": "Tap Kygo works it out. Your plan returns and Kygo sets the numbers again."
       }
      ],
      "next": [
       "daily-targets",
       "workout-calories"
      ],
      "search": "custom macros calories manual override coach edit goal",
      "was": [
       "custom-targets"
      ]
     },
     {
      "id": "change-your-goal",
      "title": "Change your goal or diet",
      "summary": "Weight goal, workouts, diet, height, units",
      "intro": "Did your goal, your routine or your diet change? Tell Kygo, and it works out your targets again. It’s on two screens: Daily targets for your plan, and Body for you and your units.",
      "cover": "change-your-goal-cover.jpg",
      "steps": [
       {
        "title": "Tap the gear on Today",
        "text": "It’s at the top right and opens Settings.",
        "image": "change-your-goal-1.jpg"
       },
       {
        "title": "Tap Daily targets",
        "text": "It’s in Settings, under Food & Body.",
        "image": "change-your-goal-2.jpg"
       },
       {
        "title": "Tap what changed",
        "text": "Your plan has your weight goal, goal weight, workouts and diet, one row each.",
        "image": "change-your-goal-3.jpg"
       },
       {
        "title": "Pick the new one",
        "text": "It saves right away, and the calories on Daily targets change with it.",
        "image": "change-your-goal-4.jpg"
       },
       {
        "title": "For height or units, tap Body",
        "text": "It’s in Settings, right under Daily targets. Sex, birthday and weight are there too.",
        "image": "change-your-goal-5.jpg"
       }
      ],
      "after": [
       {
        "icon": "flag-outline",
        "title": "Goal weight",
        "text": "The row shows when you want to lose or gain. To lose, it has to be below what you weigh now, and to gain, above."
       },
       {
        "icon": "leaf-outline",
        "title": "Diet",
        "text": "Pick Balanced, Mediterranean, Low carb, Keto, Paleo, Vegetarian, Vegan or Something else. It changes your split of protein, carbs and fat. It never stops you logging a food."
       },
       {
        "icon": "scale-outline",
        "title": "Weight",
        "text": "Changing it in Body adds a weigh in for today."
       },
       {
        "icon": "help-circle-outline",
        "title": "No plan on Daily targets?",
        "text": "You’re using your own numbers. Tap Kygo works it out to bring it back."
       }
      ],
      "next": [
       "daily-targets",
       "log-weight"
      ],
      "search": "lose gain maintain weight goal height birthday age sex units kg lbs cm feet metric imperial keto vegan vegetarian diet workouts activity level profile",
      "was": [
       "update-profile",
       "diet-types"
      ]
     },
     {
      "id": "workout-calories",
      "title": "Eat back workout calories",
      "summary": "Let workouts raise your calorie goal",
      "intro": "Your goal already counts on your usual week of workouts. If you’d rather earn calories on the days you move, turn this on. Rest days then start lower, and active days go up.",
      "cover": "workout-calories-cover.jpg",
      "steps": [
       {
        "title": "Tap the gear on Today",
        "text": "It’s at the top right and opens Settings.",
        "image": "workout-calories-1.jpg"
       },
       {
        "title": "Tap Daily targets",
        "text": "It’s in Settings, under Food & Body.",
        "image": "workout-calories-2.jpg"
       },
       {
        "title": "Turn on Add calories burned",
        "text": "Scroll down past Your plan to find the switch.",
        "image": "workout-calories-3.jpg"
       },
       {
        "title": "Check the numbers, tap Turn on",
        "text": "You see your goal on rest days, and how active days add to it.",
        "image": "workout-calories-4.jpg"
       }
      ],
      "after": [
       {
        "icon": "barbell-outline",
        "title": "What counts",
        "text": "Workouts you log, and what your watch, ring or band says you burned above everyday movement."
       },
       {
        "icon": "flame-outline",
        "title": "See what you earned",
        "text": "On **Food**, look under Goal in Daily totals: your base plus what you earned."
       },
       {
        "icon": "create-outline",
        "title": "Using your own targets?",
        "text": "Your own calorie number is then the base, and workouts add to it."
       },
       {
        "icon": "arrow-undo-outline",
        "title": "To turn it off",
        "text": "Tap the same switch. Your goal goes straight back to what it was."
       }
      ],
      "next": [
       "log-a-workout",
       "daily-targets"
      ],
      "search": "exercise burned earn add back activity rest day net calories",
      "was": [
       "workout-calories"
      ]
     },
     {
      "id": "meal-times",
      "title": "Change your meal times",
      "summary": "Hours, days and snacks",
      "intro": "Kygo uses your meal times to pick the meal when you log, so lunch lands in Lunch. Set them to when you really eat.",
      "cover": "meal-times-cover.jpg",
      "steps": [
       {
        "title": "Tap the gear on Today",
        "text": "It’s at the top right and opens Settings.",
        "image": "meal-times-1.jpg"
       },
       {
        "title": "Tap Meal times",
        "text": "It’s in Settings, under Food & Body.",
        "image": "meal-times-2.jpg"
       },
       {
        "title": "Tap a meal",
        "text": "Each one shows its hours and the days they’re for.",
        "image": "meal-times-3.jpg"
       },
       {
        "title": "Set its hours",
        "text": "Tap the first time for when it starts, and the second for when it ends.",
        "image": "meal-times-4.jpg"
       },
       {
        "title": "Pick the days, then tap Done",
        "text": "Green days are on. Nothing saves until you tap Done.",
        "image": "meal-times-5.jpg"
       }
      ],
      "after": [
       {
        "icon": "add-outline",
        "title": "Add a snack",
        "text": "Tap Add a snack under your meals, then give it a name and a time."
       },
       {
        "icon": "calendar-outline",
        "title": "Different hours on weekends?",
        "text": "Untap those days, then tap the green “Different time on” line and set their hours."
       },
       {
        "icon": "trash-outline",
        "title": "Remove a snack",
        "text": "Open it and tap Remove at the bottom. Your first snack, breakfast, lunch and dinner always stay."
       },
       {
        "icon": "swap-horizontal-outline",
        "title": "Food in the wrong meal?",
        "text": "New times count from your next log. For one you already logged, swipe left on it and tap Move."
       }
      ],
      "next": [
       "fasting-schedule",
       "change-a-food",
       "reminders"
      ],
      "search": "breakfast lunch dinner snack schedule hours weekend wrong meal add snack",
      "was": [
       "change-meal-times"
      ]
     },
     {
      "id": "nutrient-sources",
      "title": "Where a nutrient came from",
      "summary": "The foods behind your iron, fiber, sodium",
      "intro": "Wondering what pushed your sodium up, or where your iron came from? Tap any nutrient to see every food and supplement that added to it that day.",
      "cover": "nutrient-sources-cover.jpg",
      "steps": [
       {
        "title": "Open the Food tab",
        "text": "It’s in the bar at the bottom.",
        "image": "nutrient-sources-1.jpg"
       },
       {
        "title": "Open a group",
        "text": "Scroll down to Nutrition detail. Protein, carbs and fat are higher up, under Daily totals.",
        "image": "nutrient-sources-2.jpg"
       },
       {
        "title": "Tap the nutrient",
        "text": "You see how much you had, next to what to aim for or stay under.",
        "image": "nutrient-sources-3.jpg"
       },
       {
        "title": "See what added to it",
        "text": "The biggest source is first, with its meal and amount. Supplements are listed too.",
        "image": "nutrient-sources-4.jpg"
       }
      ],
      "after": [
       {
        "icon": "calendar-outline",
        "title": "Look at another day",
        "text": "Pick the day at the top of **Food** first, then tap the nutrient."
       },
       {
        "icon": "create-outline",
        "title": "One amount looks wrong?",
        "text": "Close the list, tap that food in its meal and fix it there."
       },
       {
        "icon": "remove-circle-outline",
        "title": "It says 0?",
        "text": "Some foods don’t list every vitamin and mineral, so a 0 can mean nobody measured it."
       }
      ],
      "next": [
       "nutrient-over-time",
       "nutrients-tracked",
       "change-a-food"
      ],
      "search": "which foods source came from iron fiber protein sodium vitamin breakdown",
      "was": [
       "nutrient-sources"
      ]
     },
     {
      "id": "nutrient-over-time",
      "title": "See a nutrient over time",
      "summary": "Your average over 7, 30 or 90 days",
      "intro": "One day doesn’t say much. Trends shows a nutrient over weeks or months, with your average and a bar for each day.",
      "cover": "nutrient-over-time-cover.jpg",
      "steps": [
       {
        "title": "Open the Trends tab",
        "text": "It’s in the bar at the bottom.",
        "image": "nutrient-over-time-1.jpg"
       },
       {
        "title": "Tap the nutrient’s tile",
        "text": "Your food is in the Nutrition group. Each tile shows your average per logged day.",
        "image": "nutrient-over-time-2.jpg"
       },
       {
        "title": "Pick 7D, 30D or 90D",
        "text": "The chart changes, and so does the average under it. Touch a day to see its number.",
        "image": "nutrient-over-time-3.jpg"
       }
      ],
      "after": [
       {
        "icon": "add-outline",
        "title": "Can’t find your nutrient?",
        "text": "Tap Add to Nutrition under the tiles, pick it and save. It stays there."
       },
       {
        "icon": "today-outline",
        "title": "Days you didn’t log",
        "text": "They don’t count in the average, so a day off won’t pull it down."
       },
       {
        "icon": "close-outline",
        "title": "Take a tile away",
        "text": "Tap Edit on Nutrition, then the minus on the tile. Your data stays."
       },
       {
        "icon": "restaurant-outline",
        "title": "Want the foods instead?",
        "text": "Tap the nutrient on **Food** to see what it came from that day."
       }
      ],
      "next": [
       "read-trends",
       "nutrient-sources"
      ],
      "search": "history weeks months average chart graph protein fiber weekly",
      "was": [
       "nutrient-over-time"
      ]
     },
     {
      "id": "nutrients-tracked",
      "title": "Nutrients Kygo tracks",
      "summary": "The full list, and why totals can differ",
      "intro": "Kygo fills these in for every food you log, so there’s nothing extra to enter. On **Food**, scroll down to Nutrition detail to see them for any day.",
      "cover": "nutrients-tracked-cover.jpg",
      "after": [
       {
        "icon": "pie-chart-outline",
        "title": "Macros",
        "text": "Calories, protein, carbs, fat, fiber, sugar, added sugar, saturated fat, trans fat and cholesterol. Net carbs show when you open a food."
       },
       {
        "icon": "cube-outline",
        "title": "Minerals",
        "text": "Sodium, potassium, calcium, magnesium, iron, zinc and phosphorus. Copper, manganese and selenium are on **Trends**."
       },
       {
        "icon": "medkit-outline",
        "title": "Vitamins",
        "text": "A, C, D, E, K, B6, B12, folate, niacin (B3), riboflavin (B2) and thiamin (B1). B5 is on **Trends**."
       },
       {
        "icon": "cafe-outline",
        "title": "Also",
        "text": "Caffeine and alcohol."
       },
       {
        "icon": "calculator-outline",
        "title": "Macros don’t add up to calories?",
        "text": "A small gap is normal. Labels round, fiber has fewer calories than other carbs, and alcohol has calories but isn’t a macro. A big gap on one food usually means its numbers are wrong. Tap the food to fix it."
       }
      ],
      "next": [
       "nutrient-sources",
       "nutrient-over-time",
       "change-a-food"
      ],
      "search": "micronutrients vitamins minerals list thiamin riboflavin niacin folate macros calories do not match",
      "was": [
       "nutrients-tracked",
       "macros-dont-add-up"
      ]
     }
    ]
   },
   {
    "id": "app",
    "icon": "phone-portrait-outline",
    "title": "App and reminders",
    "questions": [
     {
      "id": "reminders",
      "title": "Turn on reminders",
      "summary": "Meals, weigh ins, supplements and more",
      "intro": "Get a nudge on your phone when it’s time to log a meal, weigh in or take your supplements. You choose which ones, and when.",
      "after": [
       {
        "icon": "settings-outline",
        "title": "1. Open Notifications",
        "text": "In the phone app, tap the gear on Today, then Notifications under Profile."
       },
       {
        "icon": "toggle-outline",
        "title": "2. Turn one on",
        "text": "Under Meal reminders, switch on breakfast, lunch, dinner or snack. If your phone asks to allow notifications, say yes."
       },
       {
        "icon": "time-outline",
        "title": "3. Set its time",
        "text": "Tap Reminder Time under the meal and pick when. It’s skipped if you already logged that meal."
       },
       {
        "icon": "scale-outline",
        "title": "Weigh ins and supplements",
        "text": "Weigh ins can be weekly or daily. Supplement reminders come once a day. Both have their own time."
       },
       {
        "icon": "notifications-outline",
        "title": "The other alerts",
        "text": "New insights, a device that stopped syncing, our replies to you, and offers. Each has its own switch."
       },
       {
        "icon": "mail-outline",
        "title": "Weekly email report",
        "text": "Last week’s health report as a PDF, every Monday morning. The switch is at the bottom."
       },
       {
        "icon": "alert-circle-outline",
        "title": "Nothing arrives?",
        "text": "Allow notifications for Kygo in your phone’s settings. Meal reminders also pause after 5 days away, until you open Kygo or log."
       }
      ],
      "next": [
       "streak",
       "export-your-data"
      ],
      "search": "notifications alerts push notification stop turn off nudge meal reminder time weigh in email offers quiet",
      "was": [
       "notifications"
      ]
     },
     {
      "id": "streak",
      "title": "Keep your streak",
      "summary": "Days in a row you logged food",
      "intro": "Your streak counts the days in a row you logged food. The more days you log, the more Kygo can tell you about what helps you.",
      "cover": "streak-cover.jpg",
      "steps": [
       {
        "title": "Find the flame on Today",
        "text": "It’s next to the greeting at the top. The number is your days in a row.",
        "image": "streak-1.jpg"
       },
       {
        "title": "Log one food each day",
        "text": "One is enough to keep it going. Type it, say it or take a photo.",
        "image": "streak-2.jpg"
       }
      ],
      "after": [
       {
        "icon": "today-outline",
        "title": "You have until midnight",
        "text": "Not logged yet today? Yesterday’s streak still shows until the day is over."
       },
       {
        "icon": "calendar-outline",
        "title": "Missed a day?",
        "text": "Log what you ate on that day and it counts again."
       },
       {
        "icon": "refresh-outline",
        "title": "It starts over",
        "text": "A day with nothing logged sets it back. Everything you logged is still there."
       },
       {
        "icon": "notifications-outline",
        "title": "Want a nudge?",
        "text": "Turn on a meal reminder. It’s skipped when you already logged that meal."
       }
      ],
      "next": [
       "reminders",
       "log-a-meal",
       "how-often-to-log"
      ],
      "search": "flame fire days in a row lost broken reset",
      "was": [
       "food-logging-streak"
      ]
     },
     {
      "id": "add-a-widget",
      "title": "Add a widget",
      "summary": "Log from your Home Screen",
      "intro": "A widget puts logging on your Home Screen: tap it for the camera, voice, water, weight and more. It’s in the iPhone and Android apps.",
      "after": [
       {
        "icon": "logo-apple",
        "title": "On iPhone",
        "text": "Touch and hold an empty spot on your Home Screen, tap Edit, then Add Widget. Find Kygo and pick a size."
       },
       {
        "icon": "logo-android",
        "title": "On Android",
        "text": "Touch and hold an empty spot on your home screen and tap Widgets. Find Kygo and drag a size onto your screen."
       },
       {
        "icon": "grid-outline",
        "title": "Pick a size",
        "text": "Small has one action, medium has four, and large has all eight."
       },
       {
        "icon": "create-outline",
        "title": "Change what it does",
        "text": "iPhone: hold the widget, then Edit Widget. Android: hold it, then Settings on Samsung or the pencil on Pixel."
       },
       {
        "icon": "lock-closed-outline",
        "title": "More on iPhone",
        "text": "You can also add a Lock Screen button, and on iOS 18 or later a Control Center button."
       },
       {
        "icon": "apps-outline",
        "title": "No widget needed",
        "text": "Hold the Kygo app icon for a short menu of ways to log."
       },
       {
        "icon": "trash-outline",
        "title": "Take it away",
        "text": "Touch and hold the widget and remove it. Nothing you logged is lost."
       }
      ],
      "next": [
       "log-a-meal"
      ],
      "search": "widgets home screen lock screen control center action button shortcut quick",
      "was": [
       "widgets"
      ]
     },
     {
      "id": "dark-mode",
      "title": "Turn on dark mode",
      "summary": "Light, dark, or the same as your phone",
      "intro": "Dark mode is easier on your eyes at night. Pick light or dark, or let Kygo follow your phone.",
      "cover": "dark-mode-cover.jpg",
      "steps": [
       {
        "title": "Tap the gear on Today",
        "text": "It’s at the top right and opens Settings.",
        "image": "dark-mode-1.jpg"
       },
       {
        "title": "Tap Dark Mode until it says Dark",
        "text": "It’s under Profile. Each tap goes to the next one: System, Light, Dark.",
        "image": "dark-mode-2.jpg"
       }
      ],
      "after": [
       {
        "icon": "phone-portrait-outline",
        "title": "System",
        "text": "Kygo goes light or dark when your phone does."
       },
       {
        "icon": "sunny-outline",
        "title": "Light",
        "text": "Always light."
       },
       {
        "icon": "moon-outline",
        "title": "Dark",
        "text": "Always dark."
       },
       {
        "icon": "arrow-undo-outline",
        "title": "To change it back",
        "text": "Tap Dark Mode again until the label says what you want."
       }
      ],
      "search": "theme night light black appearance system",
      "was": [
       "dark-mode"
      ]
     },
     {
      "id": "app-problem",
      "title": "App slow or crashing",
      "summary": "What to try, in order",
      "intro": "Try these one at a time, and check after each one. What you’ve logged is saved to your account, so you won’t lose it.",
      "after": [
       {
        "icon": "refresh-outline",
        "title": "1. Close it and open it again",
        "text": "Close Kygo fully, don’t only leave it, then open it again."
       },
       {
        "icon": "wifi-outline",
        "title": "2. Check your internet",
        "text": "Switch between Wi-Fi and mobile data to see if one works."
       },
       {
        "icon": "download-outline",
        "title": "3. Update Kygo",
        "text": "Look for an update in the App Store or Google Play."
       },
       {
        "icon": "power-outline",
        "title": "4. Restart your phone",
        "text": "It clears up more than you’d think."
       },
       {
        "icon": "chatbubble-ellipses-outline",
        "title": "Still happening?",
        "text": "Message us. Tell us which screen you were on and what you tapped, and add a screenshot if you can."
       }
      ],
      "next": [
       "message-us"
      ],
      "search": "slow crash freeze stuck loading blank not working bug error broken update",
      "was": [
       "app-slow-crash"
      ]
     },
     {
      "id": "message-us",
      "title": "Message us",
      "summary": "Ask a question or report a problem",
      "intro": "Something not working, or an idea for Kygo? Send us a message. A real person reads and answers every one, usually within a few hours.",
      "cover": "message-us-cover.jpg",
      "steps": [
       {
        "title": "Tap the chat button on Today",
        "text": "It’s at the top right, next to the gear. It’s in Settings too, as Contact Support.",
        "image": "message-us-1.jpg"
       },
       {
        "title": "Write what happened",
        "text": "Say which screen you were on, what you tapped and what you expected.",
        "image": "message-us-2.jpg"
       },
       {
        "title": "Add a screenshot",
        "text": "Tap the picture button to add up to 3. It often gets you an answer sooner.",
        "image": "message-us-3.jpg"
       },
       {
        "title": "Tap the arrow to send",
        "text": "Your message shows in the chat once it’s sent.",
        "image": "message-us-4.jpg"
       }
      ],
      "after": [
       {
        "icon": "chatbubbles-outline",
        "title": "Find our answer",
        "text": "It comes back in the same chat. The chat button gets a red dot when there’s something new."
       },
       {
        "icon": "notifications-outline",
        "title": "We let you know",
        "text": "You get a notification when we reply, or an email if it can’t reach you."
       },
       {
        "icon": "list-outline",
        "title": "Want to follow it?",
        "text": "Tap the + by the message box to report a problem or suggest an idea. Your requests, at the top of the chat, shows where each one stands."
       },
       {
        "icon": "create-outline",
        "title": "Forgot something?",
        "text": "Send another message in the same chat. You can’t change one you already sent."
       },
       {
        "icon": "save-outline",
        "title": "Not finished?",
        "text": "What you typed stays there until you send it."
       }
      ],
      "next": [
       "app-problem"
      ],
      "search": "contact support help feedback bug report question email chat human idea request",
      "was": [
       "contact-support"
      ]
     }
    ]
   },
   {
    "id": "account",
    "icon": "person-outline",
    "title": "Plan and account",
    "questions": [
     {
      "id": "kygo-pro",
      "title": "What’s in Kygo Pro",
      "summary": "What it covers, and how to see your plan",
      "intro": "Kygo Pro opens up everything in Kygo. What you need it for depends on when you made your account.",
      "cover": "kygo-pro-cover.jpg",
      "steps": [
       {
        "title": "Tap the gear on Today",
        "text": "It’s at the top right and opens Settings.",
        "image": "kygo-pro-1.jpg"
       },
       {
        "title": "Tap Kygo Health Pro",
        "text": "It’s under Subscription: near the bottom if you have Pro, at the top if you don’t.",
        "image": "kygo-pro-2.jpg"
       },
       {
        "title": "Read your plan",
        "text": "You see your plan and the date it renews or ends. No plan yet? You see what you can choose.",
        "image": "kygo-pro-3.jpg"
       }
      ],
      "after": [
       {
        "icon": "restaurant-outline",
        "title": "Logging",
        "text": "By photo, text, voice, barcode and search, plus saved foods and supplements."
       },
       {
        "icon": "analytics-outline",
        "title": "Your findings in full",
        "text": "The days and foods behind what helps and hurts your sleep, HRV, recovery and energy."
       },
       {
        "icon": "document-attach-outline",
        "title": "Reports and sharing",
        "text": "Health reports, and sending your nutrition to Apple Health or Health Connect."
       },
       {
        "icon": "person-add-outline",
        "title": "Newer accounts",
        "text": "Newer accounts need Pro to log. Some include 10 free photo logs to start."
       },
       {
        "icon": "person-outline",
        "title": "Older accounts",
        "text": "They keep what was free when they joined: text, voice and barcode logging stay free. Accounts from before July 2026 also keep free photo logging, supplement logging and health reports."
       },
       {
        "icon": "gift-outline",
        "title": "Free trial",
        "text": "New customers get one on the annual plan. The app shows how long it is, and the price after it, before you start. The monthly plan has no trial."
       }
      ],
      "next": [
       "billing"
      ],
      "search": "subscription premium free paid plan trial locked unlock what is free monthly annual lifetime upgrade restore",
      "was": [
       "subscription",
       "free-trial"
      ]
     },
     {
      "id": "billing",
      "title": "Charges and refunds",
      "summary": "Why you were charged, cancel, refunds",
      "intro": "Apple, Google or our website takes the payment, depending on where you subscribed. That’s also where you cancel and ask for money back.",
      "after": [
       {
        "icon": "card-outline",
        "title": "Why you were charged",
        "text": "You picked the monthly plan, which has no trial. Or your trial ended and became the annual plan. Trials are for new customers, so a second one isn’t free."
       },
       {
        "icon": "copy-outline",
        "title": "Charged twice?",
        "text": "Buying Lifetime doesn’t stop an older plan. Cancel that one yourself."
       },
       {
        "icon": "logo-apple",
        "title": "Cancel on iPhone",
        "text": "Open your phone’s Settings, tap your name, then Subscriptions."
       },
       {
        "icon": "logo-google-playstore",
        "title": "Cancel on Android",
        "text": "Open Google Play, then Payments & subscriptions, then Subscriptions."
       },
       {
        "icon": "globe-outline",
        "title": "Cancel on the web",
        "text": "Go to Settings, then Subscription, and tap Manage subscription at the bottom."
       },
       {
        "icon": "calendar-outline",
        "title": "After you cancel",
        "text": "You keep Pro until the end of the time you paid for."
       },
       {
        "icon": "cash-outline",
        "title": "Get a refund",
        "text": "iPhone: ask Apple at reportaproblem.apple.com. Android: ask through Google Play. Web: message us and we’ll handle it."
       }
      ],
      "next": [
       "kygo-pro",
       "message-us"
      ],
      "search": "subscription cancel refund charge charged money payment card trial ended renew manage stop lifetime twice",
      "was": [
       "charged",
       "manage-subscription",
       "refunds"
      ]
     },
     {
      "id": "email-and-password",
      "title": "Name, email and password",
      "summary": "Change them, or get back in",
      "intro": "Your name and password are on the Account screen. To change your email, message us and we’ll do it for you.",
      "cover": "email-and-password-cover.jpg",
      "steps": [
       {
        "title": "Tap the gear on Today",
        "text": "It’s at the top right and opens Settings.",
        "image": "email-and-password-1.jpg"
       },
       {
        "title": "Tap Account",
        "text": "It’s in Settings, under Profile.",
        "image": "email-and-password-2.jpg"
       },
       {
        "title": "Type your new name or password",
        "text": "The password boxes are lower down: your current one first, then a new one of at least 12 characters.",
        "image": "email-and-password-3.jpg"
       },
       {
        "title": "Tap Save Changes",
        "text": "It’s at the bottom. Nothing changes until you tap it.",
        "image": "email-and-password-4.jpg"
       }
      ],
      "after": [
       {
        "icon": "key-outline",
        "title": "Forgot your password?",
        "text": "On the sign-in screen, tap Forgot password? and enter your email. We send you a 6-digit code to enter on the next screen."
       },
       {
        "icon": "mail-unread-outline",
        "title": "No code?",
        "text": "Look in your spam folder, and check it’s the email you signed up with."
       },
       {
        "icon": "logo-google",
        "title": "Signed up with Google or Apple?",
        "text": "Then there’s no password to change. Use that same button to sign in."
       },
       {
        "icon": "log-out-outline",
        "title": "Sign out everywhere else",
        "text": "Tap Sign out of all devices at the bottom of Settings. The device you’re on stays signed in."
       }
      ],
      "next": [
       "message-us",
       "delete-your-account"
      ],
      "search": "reset forgot login log in sign in code change email name account google apple locked out",
      "was": [
       "change-email-name",
       "reset-password"
      ]
     },
     {
      "id": "export-your-data",
      "title": "Export your data",
      "summary": "A PDF for your coach, or everything",
      "intro": "Make a health report: a PDF of your nutrition, supplements, workouts, sleep and weight that you can share or keep. It’s made to hand to a coach or nutritionist, so it shows daily totals, never single foods.",
      "cover": "export-your-data-cover.jpg",
      "steps": [
       {
        "title": "Tap the gear on Today",
        "text": "It’s at the top right and opens Settings.",
        "image": "export-your-data-1.jpg"
       },
       {
        "title": "Tap Health Report",
        "text": "It’s in Settings, under Privacy & Data.",
        "image": "export-your-data-2.jpg"
       },
       {
        "title": "Pick the days",
        "text": "The last 7, 30 or 90 days, or Custom for your own dates, up to a year.",
        "image": "export-your-data-3.jpg"
       },
       {
        "title": "Tap Generate report",
        "text": "When it’s ready, tap Share report to send or save the PDF.",
        "image": "export-your-data-4.jpg"
       }
      ],
      "after": [
       {
        "icon": "lock-closed-outline",
        "title": "Who can use it",
        "text": "Health reports are part of Pro on newer accounts. Accounts from before July 2026 have them free."
       },
       {
        "icon": "refresh-outline",
        "title": "Wrong dates?",
        "text": "Pick another period and generate it again. You can make up to 10 an hour."
       },
       {
        "icon": "mail-outline",
        "title": "Get it every week",
        "text": "Turn on Weekly email report in **Settings → Notifications**, and last week’s PDF comes every Monday morning. If we ask you to confirm your email, open the link we send first."
       },
       {
        "icon": "download-outline",
        "title": "Want everything?",
        "text": "Message us and ask for a data export. We send you a complete copy of your account that other programs can read."
       }
      ],
      "next": [
       "your-privacy",
       "message-us"
      ],
      "search": "download pdf csv share doctor nutritionist coach report weekly email backup",
      "was": [
       "export-data"
      ]
     },
     {
      "id": "your-privacy",
      "title": "Your data and privacy",
      "summary": "What we keep, and who sees it",
      "intro": "Your health data is yours. We never sell it, and your health, food and device data never goes to advertisers.",
      "after": [
       {
        "icon": "person-outline",
        "title": "Your account and profile",
        "text": "Name, email, password, age, height, weight and goals."
       },
       {
        "icon": "restaurant-outline",
        "title": "What you log",
        "text": "Food, supplements, workouts, water and weight."
       },
       {
        "icon": "watch-outline",
        "title": "Your devices",
        "text": "Data from the ones you connect. Disconnect one and no new data comes in."
       },
       {
        "icon": "bug-outline",
        "title": "App use and crash reports",
        "text": "They help us find and fix problems."
       },
       {
        "icon": "shield-checkmark-outline",
        "title": "How it’s kept safe",
        "text": "It’s encrypted on its way to us and kept in a private database."
       },
       {
        "icon": "share-social-outline",
        "title": "Who else handles it",
        "text": "Some services help us run the app. The **Privacy Policy** lists each one and what it gets."
       }
      ],
      "next": [
       "export-your-data",
       "delete-your-account"
      ],
      "search": "sell share data security encrypted collect third party gdpr safe advertisers",
      "was": [
       "data-collected",
       "third-party-sharing"
      ]
     },
     {
      "id": "delete-your-account",
      "title": "Delete your account",
      "summary": "For good, with everything in it",
      "intro": "This removes your account and everything in it: your food, health data, saved meals and settings. It can’t be undone, not even by us.",
      "before": [
       {
        "icon": "card-outline",
        "title": "Cancel your subscription first",
        "text": "Deleting your account doesn’t stop the payments."
       },
       {
        "icon": "download-outline",
        "title": "Save what you want to keep",
        "text": "Make a health report, or ask us for all your data."
       }
      ],
      "cover": "delete-your-account-cover.jpg",
      "steps": [
       {
        "title": "Tap the gear on Today",
        "text": "It’s at the top right and opens Settings.",
        "image": "delete-your-account-1.jpg"
       },
       {
        "title": "Tap Delete Account",
        "text": "It’s in Settings, the last row under Privacy & Data. Nothing is deleted yet.",
        "image": "delete-your-account-2.jpg"
       },
       {
        "title": "Type DELETE to confirm",
        "text": "Then tap Delete My Account under it. We ask one last time. After that it’s gone.",
        "image": "delete-your-account-3.jpg"
       }
      ],
      "after": [
       {
        "icon": "time-outline",
        "title": "What happens next",
        "text": "Your data is deleted right away, and it’s gone from our backups within 30 days."
       },
       {
        "icon": "phone-portrait-outline",
        "title": "Only want to stop for a while?",
        "text": "Sign out or delete the app. Your account and data wait for you."
       },
       {
        "icon": "chatbubble-ellipses-outline",
        "title": "Leaving because of a problem?",
        "text": "Message us first. We may be able to fix it."
       }
      ],
      "next": [
       "billing",
       "export-your-data"
      ],
      "search": "remove close erase cancel account data gone",
      "was": [
       "delete-account"
      ]
     },
     {
      "id": "refer-a-friend",
      "title": "Refer a friend",
      "summary": "Share your code and get free months",
      "intro": "Share your code with someone new to Kygo. They get a longer free trial on the annual plan, and you get a free month when they first pay.",
      "steps": [
       {
        "title": "Tap the gear on Today",
        "text": "It’s at the top right and opens Settings."
       },
       {
        "title": "Tap Refer a friend",
        "text": "Your code is at the top. Don’t see it? Update Kygo first."
       },
       {
        "title": "Tap Share invite",
        "text": "Send it any way you like. Your friend gets a link with your code in it. On the web, tap Copy invite."
       }
      ],
      "after": [
       {
        "icon": "calendar-outline",
        "title": "How you get your free month",
        "text": "We move your next payment back by 30 days. You can earn up to 6 free months in any 365 days."
       },
       {
        "icon": "people-outline",
        "title": "See who joined",
        "text": "The same screen shows the friends who signed up and the months you’ve earned."
       },
       {
        "icon": "time-outline",
        "title": "Still in your trial?",
        "text": "Your free months wait until your paid plan starts."
       },
       {
        "icon": "infinite-outline",
        "title": "Have Lifetime?",
        "text": "There’s no payment to move, so you won’t get free months. Your friends still get the longer trial."
       },
       {
        "icon": "key-outline",
        "title": "Got a code from a friend?",
        "text": "Open their link, or enter the code while you sign up. It can’t be added to an account later."
       },
       {
        "icon": "document-text-outline",
        "title": "The full rules",
        "text": "They’re in the [Referral terms](https://www.kygo.app/referral-terms)."
       }
      ],
      "next": [
       "kygo-pro",
       "billing"
      ],
      "search": "referral invite code share friend free month reward earn promo creator"
     }
    ]
   }
  ];

  const ICONS = {
   "add-outline": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\" d=\"M256 112v288M400 256H112\"/></svg>",
   "albums-outline": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><rect x=\"64\" y=\"176\" width=\"384\" height=\"256\" rx=\"28.87\" ry=\"28.87\" fill=\"none\" stroke=\"currentColor\" stroke-linejoin=\"round\" stroke-width=\"32\"/><path stroke=\"currentColor\" stroke-linecap=\"round\" stroke-miterlimit=\"10\" stroke-width=\"32\" d=\"M144 80h224M112 128h288\"/></svg>",
   "alert-circle-outline": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><path d=\"M448 256c0-106-86-192-192-192S64 150 64 256s86 192 192 192 192-86 192-192z\" fill=\"none\" stroke=\"currentColor\" stroke-miterlimit=\"10\" stroke-width=\"32\"/><path d=\"M250.26 166.05L256 288l5.73-121.95a5.74 5.74 0 00-5.79-6h0a5.74 5.74 0 00-5.68 6z\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/><path d=\"M256 367.91a20 20 0 1120-20 20 20 0 01-20 20z\"/></svg>",
   "analytics-outline": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\" d=\"M344 280l88-88M232 216l64 64M80 320l104-104\"/><circle cx=\"456\" cy=\"168\" r=\"24\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/><circle cx=\"320\" cy=\"304\" r=\"24\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/><circle cx=\"208\" cy=\"192\" r=\"24\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/><circle cx=\"56\" cy=\"344\" r=\"24\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/></svg>",
   "apps-outline": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><rect x=\"64\" y=\"64\" width=\"80\" height=\"80\" rx=\"40\" ry=\"40\" fill=\"none\" stroke=\"currentColor\" stroke-miterlimit=\"10\" stroke-width=\"32\"/><rect x=\"216\" y=\"64\" width=\"80\" height=\"80\" rx=\"40\" ry=\"40\" fill=\"none\" stroke=\"currentColor\" stroke-miterlimit=\"10\" stroke-width=\"32\"/><rect x=\"368\" y=\"64\" width=\"80\" height=\"80\" rx=\"40\" ry=\"40\" fill=\"none\" stroke=\"currentColor\" stroke-miterlimit=\"10\" stroke-width=\"32\"/><rect x=\"64\" y=\"216\" width=\"80\" height=\"80\" rx=\"40\" ry=\"40\" fill=\"none\" stroke=\"currentColor\" stroke-miterlimit=\"10\" stroke-width=\"32\"/><rect x=\"216\" y=\"216\" width=\"80\" height=\"80\" rx=\"40\" ry=\"40\" fill=\"none\" stroke=\"currentColor\" stroke-miterlimit=\"10\" stroke-width=\"32\"/><rect x=\"368\" y=\"216\" width=\"80\" height=\"80\" rx=\"40\" ry=\"40\" fill=\"none\" stroke=\"currentColor\" stroke-miterlimit=\"10\" stroke-width=\"32\"/><rect x=\"64\" y=\"368\" width=\"80\" height=\"80\" rx=\"40\" ry=\"40\" fill=\"none\" stroke=\"currentColor\" stroke-miterlimit=\"10\" stroke-width=\"32\"/><rect x=\"216\" y=\"368\" width=\"80\" height=\"80\" rx=\"40\" ry=\"40\" fill=\"none\" stroke=\"currentColor\" stroke-miterlimit=\"10\" stroke-width=\"32\"/><rect x=\"368\" y=\"368\" width=\"80\" height=\"80\" rx=\"40\" ry=\"40\" fill=\"none\" stroke=\"currentColor\" stroke-miterlimit=\"10\" stroke-width=\"32\"/></svg>",
   "arrow-back": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"48\" d=\"M244 400L100 256l144-144M120 256h292\"/></svg>",
   "arrow-undo-outline": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><path d=\"M240 424v-96c116.4 0 159.39 33.76 208 96 0-119.23-39.57-240-208-240V88L64 256z\" fill=\"none\" stroke=\"currentColor\" stroke-linejoin=\"round\" stroke-width=\"32\"/></svg>",
   "barbell-outline": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\" d=\"M48 256h416\"/><rect x=\"384\" y=\"128\" width=\"32\" height=\"256\" rx=\"16\" ry=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/><rect x=\"96\" y=\"128\" width=\"32\" height=\"256\" rx=\"16\" ry=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/><rect x=\"32\" y=\"192\" width=\"16\" height=\"128\" rx=\"8\" ry=\"8\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/><rect x=\"464\" y=\"192\" width=\"16\" height=\"128\" rx=\"8\" ry=\"8\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/></svg>",
   "barcode-outline": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><path d=\"M384 400.33l35.13-.33A29 29 0 00448 371.13V140.87A29 29 0 00419.13 112l-35.13.33M128 112l-36.8.33c-15.88 0-27.2 13-27.2 28.87v230.27c0 15.87 11.32 28.86 27.2 28.86L128 400M384 192v128M320 160v192M256 176v160M192 160v192M128 192v128\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/></svg>",
   "battery-half-outline": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><rect x=\"32\" y=\"144\" width=\"400\" height=\"224\" rx=\"45.7\" ry=\"45.7\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"square\" stroke-miterlimit=\"10\" stroke-width=\"32\"/><rect x=\"85.69\" y=\"198.93\" width=\"154.31\" height=\"114.13\" rx=\"4\" ry=\"4\" stroke=\"currentColor\" stroke-linecap=\"square\" stroke-miterlimit=\"10\" stroke-width=\"32\"/><path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-miterlimit=\"10\" stroke-width=\"32\" d=\"M480 218.67v74.66\"/></svg>",
   "bookmark-outline": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><path d=\"M352 48H160a48 48 0 00-48 48v368l144-128 144 128V96a48 48 0 00-48-48z\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/></svg>",
   "bug-outline": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><path d=\"M370 378c28.89 23.52 46 46.07 46 86M142 378c-28.89 23.52-46 46.06-46 86M384 208c28.89-23.52 32-56.07 32-96M128 206c-28.89-23.52-32-54.06-32-94M464 288.13h-80M128 288.13H48M256 192v256\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/><path d=\"M256 448h0c-70.4 0-128-57.6-128-128v-96.07c0-65.07 57.6-96 128-96h0c70.4 0 128 25.6 128 96V320c0 70.4-57.6 128-128 128z\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/><path d=\"M179.43 143.52a49.08 49.08 0 01-3.43-15.73A80 80 0 01255.79 48h.42A80 80 0 01336 127.79a41.91 41.91 0 01-3.12 14.3\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/></svg>",
   "bulb-outline": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><path d=\"M304 384v-24c0-29 31.54-56.43 52-76 28.84-27.57 44-64.61 44-108 0-80-63.73-144-144-144a143.6 143.6 0 00-144 144c0 41.84 15.81 81.39 44 108 20.35 19.21 52 46.7 52 76v24M224 480h64M208 432h96M256 384V256\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/><path d=\"M294 240s-21.51 16-38 16-38-16-38-16\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/></svg>",
   "cafe-outline": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><path d=\"M368 80h64a16 16 0 0116 16v34a46 46 0 01-46 46h-34M96 80h272v192a80 80 0 01-80 80H176a80 80 0 01-80-80V80h0zM64 416h336\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/></svg>",
   "calculator-outline": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><rect x=\"112\" y=\"48\" width=\"288\" height=\"416\" rx=\"32\" ry=\"32\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/><path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\" d=\"M160.01 112H352v64H160.01z\"/><circle cx=\"168\" cy=\"248\" r=\"24\"/><circle cx=\"256\" cy=\"248\" r=\"24\"/><circle cx=\"344\" cy=\"248\" r=\"24\"/><circle cx=\"168\" cy=\"328\" r=\"24\"/><circle cx=\"256\" cy=\"328\" r=\"24\"/><circle cx=\"168\" cy=\"408\" r=\"24\"/><circle cx=\"256\" cy=\"408\" r=\"24\"/><rect x=\"320\" y=\"304\" width=\"48\" height=\"128\" rx=\"24\" ry=\"24\"/></svg>",
   "calendar-clear-outline": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><rect fill=\"none\" stroke=\"currentColor\" stroke-linejoin=\"round\" stroke-width=\"32\" x=\"48\" y=\"80\" width=\"416\" height=\"384\" rx=\"48\"/><path fill=\"none\" stroke=\"currentColor\" stroke-linejoin=\"round\" stroke-width=\"32\" stroke-linecap=\"round\" d=\"M128 48v32M384 48v32M464 160H48\"/></svg>",
   "calendar-outline": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><rect fill=\"none\" stroke=\"currentColor\" stroke-linejoin=\"round\" stroke-width=\"32\" x=\"48\" y=\"80\" width=\"416\" height=\"384\" rx=\"48\"/><circle cx=\"296\" cy=\"232\" r=\"24\"/><circle cx=\"376\" cy=\"232\" r=\"24\"/><circle cx=\"296\" cy=\"312\" r=\"24\"/><circle cx=\"376\" cy=\"312\" r=\"24\"/><circle cx=\"136\" cy=\"312\" r=\"24\"/><circle cx=\"216\" cy=\"312\" r=\"24\"/><circle cx=\"136\" cy=\"392\" r=\"24\"/><circle cx=\"216\" cy=\"392\" r=\"24\"/><circle cx=\"296\" cy=\"392\" r=\"24\"/><path fill=\"none\" stroke=\"currentColor\" stroke-linejoin=\"round\" stroke-width=\"32\" stroke-linecap=\"round\" d=\"M128 48v32M384 48v32\"/><path fill=\"none\" stroke=\"currentColor\" stroke-linejoin=\"round\" stroke-width=\"32\" d=\"M464 160H48\"/></svg>",
   "call-outline": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><path d=\"M451 374c-15.88-16-54.34-39.35-73-48.76-24.3-12.24-26.3-13.24-45.4.95-12.74 9.47-21.21 17.93-36.12 14.75s-47.31-21.11-75.68-49.39-47.34-61.62-50.53-76.48 5.41-23.23 14.79-36c13.22-18 12.22-21 .92-45.3-8.81-18.9-32.84-57-48.9-72.8C119.9 44 119.9 47 108.83 51.6A160.15 160.15 0 0083 65.37C67 76 58.12 84.83 51.91 98.1s-9 44.38 23.07 102.64 54.57 88.05 101.14 134.49S258.5 406.64 310.85 436c64.76 36.27 89.6 29.2 102.91 23s22.18-15 32.83-31a159.09 159.09 0 0013.8-25.8C465 391.17 468 391.17 451 374z\" fill=\"none\" stroke=\"currentColor\" stroke-miterlimit=\"10\" stroke-width=\"32\"/></svg>",
   "camera-outline": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><path d=\"M350.54 148.68l-26.62-42.06C318.31 100.08 310.62 96 302 96h-92c-8.62 0-16.31 4.08-21.92 10.62l-26.62 42.06C155.85 155.23 148.62 160 140 160H80a32 32 0 00-32 32v192a32 32 0 0032 32h352a32 32 0 0032-32V192a32 32 0 00-32-32h-59c-8.65 0-16.85-4.77-22.46-11.32z\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/><circle cx=\"256\" cy=\"272\" r=\"80\" fill=\"none\" stroke=\"currentColor\" stroke-miterlimit=\"10\" stroke-width=\"32\"/><path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\" d=\"M124 158v-22h-24v22\"/></svg>",
   "card-outline": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><rect x=\"48\" y=\"96\" width=\"416\" height=\"320\" rx=\"56\" ry=\"56\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/><path fill=\"none\" stroke=\"currentColor\" stroke-linejoin=\"round\" stroke-width=\"60\" d=\"M48 192h416M128 300h48v20h-48z\"/></svg>",
   "cash-outline": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><rect x=\"32\" y=\"80\" width=\"448\" height=\"256\" rx=\"16\" ry=\"16\" transform=\"rotate(180 256 208)\" fill=\"none\" stroke=\"currentColor\" stroke-linejoin=\"round\" stroke-width=\"32\"/><path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\" d=\"M64 384h384M96 432h320\"/><circle cx=\"256\" cy=\"208\" r=\"80\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/><path d=\"M480 160a80 80 0 01-80-80M32 160a80 80 0 0080-80M480 256a80 80 0 00-80 80M32 256a80 80 0 0180 80\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/></svg>",
   "chatbubble-ellipses-outline": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><path d=\"M87.48 380c1.2-4.38-1.43-10.47-3.94-14.86a42.63 42.63 0 00-2.54-3.8 199.81 199.81 0 01-33-110C47.64 139.09 140.72 48 255.82 48 356.2 48 440 117.54 459.57 209.85a199 199 0 014.43 41.64c0 112.41-89.49 204.93-204.59 204.93-18.31 0-43-4.6-56.47-8.37s-26.92-8.77-30.39-10.11a31.14 31.14 0 00-11.13-2.07 30.7 30.7 0 00-12.08 2.43L81.5 462.78a15.92 15.92 0 01-4.66 1.22 9.61 9.61 0 01-9.58-9.74 15.85 15.85 0 01.6-3.29z\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-miterlimit=\"10\" stroke-width=\"32\"/><circle cx=\"160\" cy=\"256\" r=\"32\"/><circle cx=\"256\" cy=\"256\" r=\"32\"/><circle cx=\"352\" cy=\"256\" r=\"32\"/></svg>",
   "chatbubble-outline": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><path d=\"M87.49 380c1.19-4.38-1.44-10.47-3.95-14.86a44.86 44.86 0 00-2.54-3.8 199.81 199.81 0 01-33-110C47.65 139.09 140.73 48 255.83 48 356.21 48 440 117.54 459.58 209.85a199 199 0 014.42 41.64c0 112.41-89.49 204.93-204.59 204.93-18.3 0-43-4.6-56.47-8.37s-26.92-8.77-30.39-10.11a31.09 31.09 0 00-11.12-2.07 30.71 30.71 0 00-12.09 2.43l-67.83 24.48a16 16 0 01-4.67 1.22 9.6 9.6 0 01-9.57-9.74 15.85 15.85 0 01.6-3.29z\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-miterlimit=\"10\" stroke-width=\"32\"/></svg>",
   "chatbubbles-outline": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><path d=\"M431 320.6c-1-3.6 1.2-8.6 3.3-12.2a33.68 33.68 0 012.1-3.1A162 162 0 00464 215c.3-92.2-77.5-167-173.7-167-83.9 0-153.9 57.1-170.3 132.9a160.7 160.7 0 00-3.7 34.2c0 92.3 74.8 169.1 171 169.1 15.3 0 35.9-4.6 47.2-7.7s22.5-7.2 25.4-8.3a26.44 26.44 0 019.3-1.7 26 26 0 0110.1 2l56.7 20.1a13.52 13.52 0 003.9 1 8 8 0 008-8 12.85 12.85 0 00-.5-2.7z\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-miterlimit=\"10\" stroke-width=\"32\"/><path d=\"M66.46 232a146.23 146.23 0 006.39 152.67c2.31 3.49 3.61 6.19 3.21 8s-11.93 61.87-11.93 61.87a8 8 0 002.71 7.68A8.17 8.17 0 0072 464a7.26 7.26 0 002.91-.6l56.21-22a15.7 15.7 0 0112 .2c18.94 7.38 39.88 12 60.83 12A159.21 159.21 0 00284 432.11\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-miterlimit=\"10\" stroke-width=\"32\"/></svg>",
   "checkmark-circle-outline": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><path d=\"M448 256c0-106-86-192-192-192S64 150 64 256s86 192 192 192 192-86 192-192z\" fill=\"none\" stroke=\"currentColor\" stroke-miterlimit=\"10\" stroke-width=\"32\"/><path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\" d=\"M352 176L217.6 336 160 272\"/></svg>",
   "checkmark-done-outline": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\" d=\"M464 128L240 384l-96-96M144 384l-96-96M368 128L232 284\"/></svg>",
   "chevron-down": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"48\" d=\"M112 184l144 144 144-144\"/></svg>",
   "chevron-forward": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"48\" d=\"M184 112l144 144-144 144\"/></svg>",
   "close-circle": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><path d=\"M256 48C141.31 48 48 141.31 48 256s93.31 208 208 208 208-93.31 208-208S370.69 48 256 48zm75.31 260.69a16 16 0 11-22.62 22.62L256 278.63l-52.69 52.68a16 16 0 01-22.62-22.62L233.37 256l-52.68-52.69a16 16 0 0122.62-22.62L256 233.37l52.69-52.68a16 16 0 0122.62 22.62L278.63 256z\"/></svg>",
   "close-circle-outline": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><path d=\"M448 256c0-106-86-192-192-192S64 150 64 256s86 192 192 192 192-86 192-192z\" fill=\"none\" stroke=\"currentColor\" stroke-miterlimit=\"10\" stroke-width=\"32\"/><path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\" d=\"M320 320L192 192M192 320l128-128\"/></svg>",
   "close-outline": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\" d=\"M368 368L144 144M368 144L144 368\"/></svg>",
   "construct-outline": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><path d=\"M436.67 184.11a27.17 27.17 0 01-38.3 0l-22.48-22.49a27.15 27.15 0 010-38.29l50.89-50.89a.85.85 0 00-.26-1.38C393.68 57 351.09 64.15 324.05 91c-25.88 25.69-27.35 64.27-17.87 98a27 27 0 01-7.67 27.14l-173 160.76a40.76 40.76 0 1057.57 57.54l162.15-173.3a27 27 0 0126.77-7.7c33.46 8.94 71.49 7.26 97.07-17.94 27.49-27.08 33.42-74.94 20.1-102.33a.85.85 0 00-1.36-.22z\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-miterlimit=\"10\" stroke-width=\"32\"/><path d=\"M224 284c-17.48-17-25.49-24.91-31-30.29a18.24 18.24 0 01-3.33-21.35 20.76 20.76 0 013.5-4.62l15.68-15.29a18.66 18.66 0 015.63-3.87 18.11 18.11 0 0120 3.62c5.45 5.29 15.43 15 33.41 32.52M317.07 291.3c40.95 38.1 90.62 83.27 110 99.41a13.46 13.46 0 01.94 19.92L394.63 444a14 14 0 01-20.29-.76c-16.53-19.18-61.09-67.11-99.27-107\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/><path d=\"M17.34 193.5l29.41-28.74a4.71 4.71 0 013.41-1.35 4.85 4.85 0 013.41 1.35h0a9.86 9.86 0 008.19 2.77c3.83-.42 7.92-1.6 10.57-4.12 6-5.8-.94-17.23 4.34-24.54a207 207 0 0119.78-22.6c6-5.88 29.84-28.32 69.9-44.45A107.31 107.31 0 01206.67 64c22.59 0 40 10 46.26 15.67a89.54 89.54 0 0110.28 11.64 78.92 78.92 0 00-9.21-2.77 68.82 68.82 0 00-20-1.26c-13.33 1.09-29.41 7.26-38 14-13.9 11-19.87 25.72-20.81 44.71-.68 14.12 2.72 22.1 36.1 55.49a6.6 6.6 0 01-.34 9.16l-18.22 18a6.88 6.88 0 01-9.54.09c-21.94-21.94-36.65-33.09-45-38.16s-15.07-6.5-18.3-6.85a30.85 30.85 0 00-18.27 3.87 11.39 11.39 0 00-2.64 2 14.14 14.14 0 00.42 20.08l1.71 1.6a4.63 4.63 0 010 6.64L71.73 246.6a4.71 4.71 0 01-3.41 1.4 4.86 4.86 0 01-3.41-1.35l-47.57-46.43a4.88 4.88 0 010-6.72z\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/></svg>",
   "copy-outline": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><rect x=\"128\" y=\"128\" width=\"336\" height=\"336\" rx=\"57\" ry=\"57\" fill=\"none\" stroke=\"currentColor\" stroke-linejoin=\"round\" stroke-width=\"32\"/><path d=\"M383.5 128l.5-24a56.16 56.16 0 00-56-56H112a64.19 64.19 0 00-64 64v216a56.16 56.16 0 0056 56h24\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/></svg>",
   "create-outline": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><path d=\"M384 224v184a40 40 0 01-40 40H104a40 40 0 01-40-40V168a40 40 0 0140-40h167.48\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/><path d=\"M459.94 53.25a16.06 16.06 0 00-23.22-.56L424.35 65a8 8 0 000 11.31l11.34 11.32a8 8 0 0011.34 0l12.06-12c6.1-6.09 6.67-16.01.85-22.38zM399.34 90L218.82 270.2a9 9 0 00-2.31 3.93L208.16 299a3.91 3.91 0 004.86 4.86l24.85-8.35a9 9 0 003.93-2.31L422 112.66a9 9 0 000-12.66l-9.95-10a9 9 0 00-12.71 0z\"/></svg>",
   "cube-outline": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><path d=\"M448 341.37V170.61A32 32 0 00432.11 143l-152-88.46a47.94 47.94 0 00-48.24 0L79.89 143A32 32 0 0064 170.61v170.76A32 32 0 0079.89 369l152 88.46a48 48 0 0048.24 0l152-88.46A32 32 0 00448 341.37z\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/><path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\" d=\"M69 153.99l187 110 187-110M256 463.99v-200\"/></svg>",
   "document-attach-outline": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><path d=\"M208 64h66.75a32 32 0 0122.62 9.37l141.26 141.26a32 32 0 019.37 22.62V432a48 48 0 01-48 48H192a48 48 0 01-48-48V304\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/><path d=\"M288 72v120a32 32 0 0032 32h120\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/><path d=\"M160 80v152a23.69 23.69 0 01-24 24c-12 0-24-9.1-24-24V88c0-30.59 16.57-56 48-56s48 24.8 48 55.38v138.75c0 43-27.82 77.87-72 77.87s-72-34.86-72-77.87V144\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-miterlimit=\"10\" stroke-width=\"32\"/></svg>",
   "document-text-outline": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><path d=\"M416 221.25V416a48 48 0 01-48 48H144a48 48 0 01-48-48V96a48 48 0 0148-48h98.75a32 32 0 0122.62 9.37l141.26 141.26a32 32 0 019.37 22.62z\" fill=\"none\" stroke=\"currentColor\" stroke-linejoin=\"round\" stroke-width=\"32\"/><path d=\"M256 56v120a32 32 0 0032 32h120M176 288h160M176 368h160\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/></svg>",
   "download-outline": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><path d=\"M336 176h40a40 40 0 0140 40v208a40 40 0 01-40 40H136a40 40 0 01-40-40V216a40 40 0 0140-40h40\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/><path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\" d=\"M176 272l80 80 80-80M256 48v288\"/></svg>",
   "ellipsis-horizontal-outline": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><circle cx=\"256\" cy=\"256\" r=\"32\" fill=\"none\" stroke=\"currentColor\" stroke-miterlimit=\"10\" stroke-width=\"32\"/><circle cx=\"416\" cy=\"256\" r=\"32\" fill=\"none\" stroke=\"currentColor\" stroke-miterlimit=\"10\" stroke-width=\"32\"/><circle cx=\"96\" cy=\"256\" r=\"32\" fill=\"none\" stroke=\"currentColor\" stroke-miterlimit=\"10\" stroke-width=\"32\"/></svg>",
   "eye-off-outline": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><path d=\"M432 448a15.92 15.92 0 01-11.31-4.69l-352-352a16 16 0 0122.62-22.62l352 352A16 16 0 01432 448zM255.66 384c-41.49 0-81.5-12.28-118.92-36.5-34.07-22-64.74-53.51-88.7-91v-.08c19.94-28.57 41.78-52.73 65.24-72.21a2 2 0 00.14-2.94L93.5 161.38a2 2 0 00-2.71-.12c-24.92 21-48.05 46.76-69.08 76.92a31.92 31.92 0 00-.64 35.54c26.41 41.33 60.4 76.14 98.28 100.65C162 402 207.9 416 255.66 416a239.13 239.13 0 0075.8-12.58 2 2 0 00.77-3.31l-21.58-21.58a4 4 0 00-3.83-1 204.8 204.8 0 01-51.16 6.47zM490.84 238.6c-26.46-40.92-60.79-75.68-99.27-100.53C349 110.55 302 96 255.66 96a227.34 227.34 0 00-74.89 12.83 2 2 0 00-.75 3.31l21.55 21.55a4 4 0 003.88 1 192.82 192.82 0 0150.21-6.69c40.69 0 80.58 12.43 118.55 37 34.71 22.4 65.74 53.88 89.76 91a.13.13 0 010 .16 310.72 310.72 0 01-64.12 72.73 2 2 0 00-.15 2.95l19.9 19.89a2 2 0 002.7.13 343.49 343.49 0 0068.64-78.48 32.2 32.2 0 00-.1-34.78z\"/><path d=\"M256 160a95.88 95.88 0 00-21.37 2.4 2 2 0 00-1 3.38l112.59 112.56a2 2 0 003.38-1A96 96 0 00256 160zM165.78 233.66a2 2 0 00-3.38 1 96 96 0 00115 115 2 2 0 001-3.38z\"/></svg>",
   "flag-outline": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><path d=\"M80 464V68.14a8 8 0 014-6.9C91.81 56.66 112.92 48 160 48c64 0 145 48 192 48a199.53 199.53 0 0077.23-15.77 2 2 0 012.77 1.85v219.36a4 4 0 01-2.39 3.65C421.37 308.7 392.33 320 352 320c-48 0-128-32-192-32s-80 16-80 16\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-miterlimit=\"10\" stroke-width=\"32\"/></svg>",
   "flame-outline": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><path d=\"M112 320c0-93 124-165 96-272 66 0 192 96 192 272a144 144 0 01-288 0z\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/><path d=\"M320 368c0 57.71-32 80-64 80s-64-22.29-64-80 40-86 32-128c42 0 96 70.29 96 128z\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/></svg>",
   "flash-outline": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><path d=\"M315.27 33L96 304h128l-31.51 173.23a2.36 2.36 0 002.33 2.77h0a2.36 2.36 0 001.89-.95L416 208H288l31.66-173.25a2.45 2.45 0 00-2.44-2.75h0a2.42 2.42 0 00-1.95 1z\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/></svg>",
   "flask-outline": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-miterlimit=\"10\" stroke-width=\"32\" d=\"M176 48h160M118 304h276M208 48v93.48a64.09 64.09 0 01-9.88 34.18L73.21 373.49C48.4 412.78 76.63 464 123.08 464h265.84c46.45 0 74.68-51.22 49.87-90.51L313.87 175.66a64.09 64.09 0 01-9.87-34.18V48\"/></svg>",
   "gift-outline": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><path d=\"M256 104v56h56a56 56 0 10-56-56zM256 104v56h-56a56 56 0 1156-56z\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-miterlimit=\"10\" stroke-width=\"32\"/><rect x=\"64\" y=\"160\" width=\"384\" height=\"112\" rx=\"32\" ry=\"32\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/><path d=\"M416 272v144a48 48 0 01-48 48H144a48 48 0 01-48-48V272M256 160v304\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/></svg>",
   "git-compare-outline": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\" d=\"M304 160l-64-64 64-64M207 352l64 64-64 64\"/><circle cx=\"112\" cy=\"96\" r=\"48\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/><circle cx=\"400\" cy=\"416\" r=\"48\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/><path d=\"M256 96h84a60 60 0 0160 60v212M255 416h-84a60 60 0 01-60-60V144\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/></svg>",
   "git-network-outline": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><circle cx=\"128\" cy=\"96\" r=\"48\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/><circle cx=\"256\" cy=\"416\" r=\"48\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/><path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\" d=\"M256 256v112\"/><circle cx=\"384\" cy=\"96\" r=\"48\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/><path d=\"M128 144c0 74.67 68.92 112 128 112M384 144c0 74.67-68.92 112-128 112\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/></svg>",
   "globe-outline": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><path d=\"M256 48C141.13 48 48 141.13 48 256s93.13 208 208 208 208-93.13 208-208S370.87 48 256 48z\" fill=\"none\" stroke=\"currentColor\" stroke-miterlimit=\"10\" stroke-width=\"32\"/><path d=\"M256 48c-58.07 0-112.67 93.13-112.67 208S197.93 464 256 464s112.67-93.13 112.67-208S314.07 48 256 48z\" fill=\"none\" stroke=\"currentColor\" stroke-miterlimit=\"10\" stroke-width=\"32\"/><path d=\"M117.33 117.33c38.24 27.15 86.38 43.34 138.67 43.34s100.43-16.19 138.67-43.34M394.67 394.67c-38.24-27.15-86.38-43.34-138.67-43.34s-100.43 16.19-138.67 43.34\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/><path fill=\"none\" stroke=\"currentColor\" stroke-miterlimit=\"10\" stroke-width=\"32\" d=\"M256 48v416M464 256H48\"/></svg>",
   "grid-outline": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><rect x=\"48\" y=\"48\" width=\"176\" height=\"176\" rx=\"20\" ry=\"20\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/><rect x=\"288\" y=\"48\" width=\"176\" height=\"176\" rx=\"20\" ry=\"20\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/><rect x=\"48\" y=\"288\" width=\"176\" height=\"176\" rx=\"20\" ry=\"20\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/><rect x=\"288\" y=\"288\" width=\"176\" height=\"176\" rx=\"20\" ry=\"20\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/></svg>",
   "hand-left-outline": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><path d=\"M80 320V144a32 32 0 0132-32h0a32 32 0 0132 32v112M144 256V80a32 32 0 0132-32h0a32 32 0 0132 32v160M272 241V96a32 32 0 0132-32h0a32 32 0 0132 32v224M208 240V48a32 32 0 0132-32h0a32 32 0 0132 32v192\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/><path d=\"M80 320c0 117.4 64 176 152 176s123.71-39.6 144-88l52.71-144c6.66-18.05 3.64-34.79-11.87-43.6h0c-15.52-8.82-35.91-4.28-44.31 11.68L336 320\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/></svg>",
   "heart-outline": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><path d=\"M352.92 80C288 80 256 144 256 144s-32-64-96.92-64c-52.76 0-94.54 44.14-95.08 96.81-1.1 109.33 86.73 187.08 183 252.42a16 16 0 0018 0c96.26-65.34 184.09-143.09 183-252.42-.54-52.67-42.32-96.81-95.08-96.81z\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/></svg>",
   "help-circle-outline": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><path d=\"M256 80a176 176 0 10176 176A176 176 0 00256 80z\" fill=\"none\" stroke=\"currentColor\" stroke-miterlimit=\"10\" stroke-width=\"32\"/><path d=\"M200 202.29s.84-17.5 19.57-32.57C230.68 160.77 244 158.18 256 158c10.93-.14 20.69 1.67 26.53 4.45 10 4.76 29.47 16.38 29.47 41.09 0 26-17 37.81-36.37 50.8S251 281.43 251 296\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-miterlimit=\"10\" stroke-width=\"28\"/><circle cx=\"250\" cy=\"348\" r=\"20\"/></svg>",
   "hourglass-outline": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><path d=\"M145.61 464h220.78c19.8 0 35.55-16.29 33.42-35.06C386.06 308 304 310 304 256s83.11-51 95.8-172.94c2-18.78-13.61-35.06-33.41-35.06H145.61c-19.8 0-35.37 16.28-33.41 35.06C124.89 205 208 201 208 256s-82.06 52-95.8 172.94c-2.14 18.77 13.61 35.06 33.41 35.06z\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/><path d=\"M343.3 432H169.13c-15.6 0-20-18-9.06-29.16C186.55 376 240 356.78 240 326V224c0-19.85-38-35-61.51-67.2-3.88-5.31-3.49-12.8 6.37-12.8h142.73c8.41 0 10.23 7.43 6.4 12.75C310.82 189 272 204.05 272 224v102c0 30.53 55.71 47 80.4 76.87 9.95 12.04 6.47 29.13-9.1 29.13z\"/></svg>",
   "image-outline": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><rect x=\"48\" y=\"80\" width=\"416\" height=\"352\" rx=\"48\" ry=\"48\" fill=\"none\" stroke=\"currentColor\" stroke-linejoin=\"round\" stroke-width=\"32\"/><circle cx=\"336\" cy=\"176\" r=\"32\" fill=\"none\" stroke=\"currentColor\" stroke-miterlimit=\"10\" stroke-width=\"32\"/><path d=\"M304 335.79l-90.66-90.49a32 32 0 00-43.87-1.3L48 352M224 432l123.34-123.34a32 32 0 0143.11-2L464 368\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/></svg>",
   "infinite-outline": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><path d=\"M256 256s-48-96-126-96c-54.12 0-98 43-98 96s43.88 96 98 96c37.51 0 71-22.41 94-48M256 256s48 96 126 96c54.12 0 98-43 98-96s-43.88-96-98-96c-37.51 0-71 22.41-94 48\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-miterlimit=\"10\" stroke-width=\"32\"/></svg>",
   "information-circle-outline": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><path d=\"M248 64C146.39 64 64 146.39 64 248s82.39 184 184 184 184-82.39 184-184S349.61 64 248 64z\" fill=\"none\" stroke=\"currentColor\" stroke-miterlimit=\"10\" stroke-width=\"32\"/><path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\" d=\"M220 220h32v116\"/><path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-miterlimit=\"10\" stroke-width=\"32\" d=\"M208 340h88\"/><path d=\"M248 130a26 26 0 1026 26 26 26 0 00-26-26z\"/></svg>",
   "key-outline": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><path d=\"M218.1 167.17c0 13 0 25.6 4.1 37.4-43.1 50.6-156.9 184.3-167.5 194.5a20.17 20.17 0 00-6.7 15c0 8.5 5.2 16.7 9.6 21.3 6.6 6.9 34.8 33 40 28 15.4-15 18.5-19 24.8-25.2 9.5-9.3-1-28.3 2.3-36s6.8-9.2 12.5-10.4 15.8 2.9 23.7 3c8.3.1 12.8-3.4 19-9.2 5-4.6 8.6-8.9 8.7-15.6.2-9-12.8-20.9-3.1-30.4s23.7 6.2 34 5 22.8-15.5 24.1-21.6-11.7-21.8-9.7-30.7c.7-3 6.8-10 11.4-11s25 6.9 29.6 5.9c5.6-1.2 12.1-7.1 17.4-10.4 15.5 6.7 29.6 9.4 47.7 9.4 68.5 0 124-53.4 124-119.2S408.5 48 340 48s-121.9 53.37-121.9 119.17zM400 144a32 32 0 11-32-32 32 32 0 0132 32z\" fill=\"none\" stroke=\"currentColor\" stroke-linejoin=\"round\" stroke-width=\"32\"/></svg>",
   "laptop-outline": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><rect x=\"48\" y=\"96\" width=\"416\" height=\"304\" rx=\"32.14\" ry=\"32.14\" fill=\"none\" stroke=\"currentColor\" stroke-linejoin=\"round\" stroke-width=\"32\"/><path stroke=\"currentColor\" stroke-linecap=\"round\" stroke-miterlimit=\"10\" stroke-width=\"32\" d=\"M16 416h480\"/></svg>",
   "leaf-outline": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><path d=\"M321.89 171.42C233 114 141 155.22 56 65.22c-19.8-21-8.3 235.5 98.1 332.7 77.79 71 197.9 63.08 238.4-5.92s18.28-163.17-70.61-220.58zM173 253c86 81 175 129 292 147\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/></svg>",
   "link-outline": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><path d=\"M208 352h-64a96 96 0 010-192h64M304 160h64a96 96 0 010 192h-64M163.29 256h187.42\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"36\"/></svg>",
   "list-outline": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\" d=\"M160 144h288M160 256h288M160 368h288\"/><circle cx=\"80\" cy=\"144\" r=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/><circle cx=\"80\" cy=\"256\" r=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/><circle cx=\"80\" cy=\"368\" r=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/></svg>",
   "lock-closed-outline": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><path d=\"M336 208v-95a80 80 0 00-160 0v95\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/><rect x=\"96\" y=\"208\" width=\"320\" height=\"272\" rx=\"48\" ry=\"48\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/></svg>",
   "log-out-outline": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><path d=\"M304 336v40a40 40 0 01-40 40H104a40 40 0 01-40-40V136a40 40 0 0140-40h152c22.09 0 48 17.91 48 40v40M368 336l80-80-80-80M176 256h256\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/></svg>",
   "logo-android": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><path d=\"M380.91 199l42.47-73.57a8.63 8.63 0 00-3.12-11.76 8.52 8.52 0 00-11.71 3.12l-43 74.52c-32.83-15-69.78-23.35-109.52-23.35s-76.69 8.36-109.52 23.35l-43-74.52a8.6 8.6 0 10-14.88 8.64L131 199C57.8 238.64 8.19 312.77 0 399.55h512c-8.19-86.78-57.8-160.91-131.09-200.55zM138.45 327.65a21.46 21.46 0 1121.46-21.46 21.47 21.47 0 01-21.46 21.46zm235 0A21.46 21.46 0 11395 306.19a21.47 21.47 0 01-21.51 21.46z\"/></svg>",
   "logo-apple": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><path d=\"M349.13 136.86c-40.32 0-57.36 19.24-85.44 19.24-28.79 0-50.75-19.1-85.69-19.1-34.2 0-70.67 20.88-93.83 56.45-32.52 50.16-27 144.63 25.67 225.11 18.84 28.81 44 61.12 77 61.47h.6c28.68 0 37.2-18.78 76.67-19h.6c38.88 0 46.68 18.89 75.24 18.89h.6c33-.35 59.51-36.15 78.35-64.85 13.56-20.64 18.6-31 29-54.35-76.19-28.92-88.43-136.93-13.08-178.34-23-28.8-55.32-45.48-85.79-45.48z\"/><path d=\"M340.25 32c-24 1.63-52 16.91-68.4 36.86-14.88 18.08-27.12 44.9-22.32 70.91h1.92c25.56 0 51.72-15.39 67-35.11 14.72-18.77 25.88-45.37 21.8-72.66z\"/></svg>",
   "logo-google": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><path d=\"M473.16 221.48l-2.26-9.59H262.46v88.22H387c-12.93 61.4-72.93 93.72-121.94 93.72-35.66 0-73.25-15-98.13-39.11a140.08 140.08 0 01-41.8-98.88c0-37.16 16.7-74.33 41-98.78s61-38.13 97.49-38.13c41.79 0 71.74 22.19 82.94 32.31l62.69-62.36C390.86 72.72 340.34 32 261.6 32c-60.75 0-119 23.27-161.58 65.71C58 139.5 36.25 199.93 36.25 256s20.58 113.48 61.3 155.6c43.51 44.92 105.13 68.4 168.58 68.4 57.73 0 112.45-22.62 151.45-63.66 38.34-40.4 58.17-96.3 58.17-154.9 0-24.67-2.48-39.32-2.59-39.96z\"/></svg>",
   "logo-google-playstore": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><path d=\"M48 59.49v393a4.33 4.33 0 007.37 3.07L260 256 55.37 56.42A4.33 4.33 0 0048 59.49zM345.8 174L89.22 32.64l-.16-.09c-4.42-2.4-8.62 3.58-5 7.06l201.13 192.32zM84.08 472.39c-3.64 3.48.56 9.46 5 7.06l.16-.09L345.8 338l-60.61-57.95zM449.38 231l-71.65-39.46L310.36 256l67.37 64.43L449.38 281c19.49-10.77 19.49-39.23 0-50z\"/></svg>",
   "mail-outline": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><rect x=\"48\" y=\"96\" width=\"416\" height=\"320\" rx=\"40\" ry=\"40\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/><path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\" d=\"M112 160l144 112 144-112\"/></svg>",
   "mail-unread-outline": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><path d=\"M320 96H88a40 40 0 00-40 40v240a40 40 0 0040 40h334.73a40 40 0 0040-40V239\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/><path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\" d=\"M112 160l144 112 87-65.67\"/><circle cx=\"431.95\" cy=\"128.05\" r=\"47.95\"/><path d=\"M432 192a63.95 63.95 0 1163.95-63.95A64 64 0 01432 192zm0-95.9a32 32 0 1031.95 32 32 32 0 00-31.95-32z\"/></svg>",
   "medkit-outline": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><rect x=\"32\" y=\"112\" width=\"448\" height=\"352\" rx=\"48\" ry=\"48\" fill=\"none\" stroke=\"currentColor\" stroke-linejoin=\"round\" stroke-width=\"32\"/><path d=\"M144 112V80a32 32 0 0132-32h160a32 32 0 0132 32v32M256 208v160M336 288H176\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/></svg>",
   "moon-outline": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><path d=\"M160 136c0-30.62 4.51-61.61 16-88C99.57 81.27 48 159.32 48 248c0 119.29 96.71 216 216 216 88.68 0 166.73-51.57 200-128-26.39 11.49-57.38 16-88 16-119.29 0-216-96.71-216-216z\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/></svg>",
   "notifications-outline": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><path d=\"M427.68 351.43C402 320 383.87 304 383.87 217.35 383.87 138 343.35 109.73 310 96c-4.43-1.82-8.6-6-9.95-10.55C294.2 65.54 277.8 48 256 48s-38.21 17.55-44 37.47c-1.35 4.6-5.52 8.71-9.95 10.53-33.39 13.75-73.87 41.92-73.87 121.35C128.13 304 110 320 84.32 351.43 73.68 364.45 83 384 101.61 384h308.88c18.51 0 27.77-19.61 17.19-32.57zM320 384v16a64 64 0 01-128 0v-16\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/></svg>",
   "options-outline": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\" d=\"M368 128h80M64 128h240M368 384h80M64 384h240M208 256h240M64 256h80\"/><circle cx=\"336\" cy=\"128\" r=\"32\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/><circle cx=\"176\" cy=\"256\" r=\"32\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/><circle cx=\"336\" cy=\"384\" r=\"32\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/></svg>",
   "pause-outline": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\" d=\"M176 96h16v320h-16zM320 96h16v320h-16z\"/></svg>",
   "people-outline": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><path d=\"M402 168c-2.93 40.67-33.1 72-66 72s-63.12-31.32-66-72c-3-42.31 26.37-72 66-72s69 30.46 66 72z\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/><path d=\"M336 304c-65.17 0-127.84 32.37-143.54 95.41-2.08 8.34 3.15 16.59 11.72 16.59h263.65c8.57 0 13.77-8.25 11.72-16.59C463.85 335.36 401.18 304 336 304z\" fill=\"none\" stroke=\"currentColor\" stroke-miterlimit=\"10\" stroke-width=\"32\"/><path d=\"M200 185.94c-2.34 32.48-26.72 58.06-53 58.06s-50.7-25.57-53-58.06C91.61 152.15 115.34 128 147 128s55.39 24.77 53 57.94z\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/><path d=\"M206 306c-18.05-8.27-37.93-11.45-59-11.45-52 0-102.1 25.85-114.65 76.2-1.65 6.66 2.53 13.25 9.37 13.25H154\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-miterlimit=\"10\" stroke-width=\"32\"/></svg>",
   "person-add-outline": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><path d=\"M376 144c-3.92 52.87-44 96-88 96s-84.15-43.12-88-96c-4-55 35-96 88-96s92 42 88 96z\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/><path d=\"M288 304c-87 0-175.3 48-191.64 138.6-2 10.92 4.21 21.4 15.65 21.4H464c11.44 0 17.62-10.48 15.65-21.4C463.3 352 375 304 288 304z\" fill=\"none\" stroke=\"currentColor\" stroke-miterlimit=\"10\" stroke-width=\"32\"/><path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\" d=\"M88 176v112M144 232H32\"/></svg>",
   "person-outline": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><path d=\"M344 144c-3.92 52.87-44 96-88 96s-84.15-43.12-88-96c-4-55 35-96 88-96s92 42 88 96z\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/><path d=\"M256 304c-87 0-175.3 48-191.64 138.6C62.39 453.52 68.57 464 80 464h352c11.44 0 17.62-10.48 15.65-21.4C431.3 352 343 304 256 304z\" fill=\"none\" stroke=\"currentColor\" stroke-miterlimit=\"10\" stroke-width=\"32\"/></svg>",
   "phone-portrait-outline": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><rect x=\"128\" y=\"16\" width=\"256\" height=\"480\" rx=\"48\" ry=\"48\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/><path d=\"M176 16h24a8 8 0 018 8h0a16 16 0 0016 16h64a16 16 0 0016-16h0a8 8 0 018-8h24\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/></svg>",
   "pie-chart-outline": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><path d=\"M256.05 80.65Q263.94 80 272 80c106 0 192 86 192 192s-86 192-192 192A192.09 192.09 0 0189.12 330.65\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-miterlimit=\"10\" stroke-width=\"32\"/><path d=\"M256 48C141.12 48 48 141.12 48 256a207.29 207.29 0 0018.09 85L256 256z\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/></svg>",
   "play-skip-forward-outline": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><path d=\"M112 111v290c0 17.44 17 28.52 31 20.16l247.9-148.37c12.12-7.25 12.12-26.33 0-33.58L143 90.84c-14-8.36-31 2.72-31 20.16z\" fill=\"none\" stroke=\"currentColor\" stroke-miterlimit=\"10\" stroke-width=\"32\"/><path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-miterlimit=\"10\" stroke-width=\"32\" d=\"M400 80v352\"/></svg>",
   "power-outline": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><path d=\"M378 108a191.41 191.41 0 0170 148c0 106-86 192-192 192S64 362 64 256a192 192 0 0169-148M256 64v192\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/></svg>",
   "pricetag-outline": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><path d=\"M435.25 48h-122.9a14.46 14.46 0 00-10.2 4.2L56.45 297.9a28.85 28.85 0 000 40.7l117 117a28.85 28.85 0 0040.7 0L459.75 210a14.46 14.46 0 004.2-10.2v-123a28.66 28.66 0 00-28.7-28.8z\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/><path d=\"M384 160a32 32 0 1132-32 32 32 0 01-32 32z\"/></svg>",
   "pulse-outline": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\" d=\"M48 320h64l64-256 64 384 64-224 32 96h64\"/><circle cx=\"432\" cy=\"320\" r=\"32\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/></svg>",
   "refresh-outline": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><path d=\"M320 146s24.36-12-64-12a160 160 0 10160 160\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-miterlimit=\"10\" stroke-width=\"32\"/><path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\" d=\"M256 58l80 80-80 80\"/></svg>",
   "remove-circle-outline": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><path d=\"M448 256c0-106-86-192-192-192S64 150 64 256s86 192 192 192 192-86 192-192z\" fill=\"none\" stroke=\"currentColor\" stroke-miterlimit=\"10\" stroke-width=\"32\"/><path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\" d=\"M336 256H176\"/></svg>",
   "remove-outline": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\" d=\"M400 256H112\"/></svg>",
   "reorder-three-outline": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\" d=\"M96 256h320M96 176h320M96 336h320\"/></svg>",
   "repeat": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\" d=\"M320 120l48 48-48 48\"/><path d=\"M352 168H144a80.24 80.24 0 00-80 80v16M192 392l-48-48 48-48\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/><path d=\"M160 344h208a80.24 80.24 0 0080-80v-16\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/></svg>",
   "repeat-outline": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\" d=\"M320 120l48 48-48 48\"/><path d=\"M352 168H144a80.24 80.24 0 00-80 80v16M192 392l-48-48 48-48\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/><path d=\"M160 344h208a80.24 80.24 0 0080-80v-16\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/></svg>",
   "resize-outline": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\" d=\"M304 96h112v112M405.77 106.2L111.98 400.02M208 416H96V304\"/></svg>",
   "restaurant-outline": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><path d=\"M57.49 47.74l368.43 368.43a37.28 37.28 0 010 52.72h0a37.29 37.29 0 01-52.72 0l-90-91.55a32 32 0 01-9.2-22.43v-5.53a32 32 0 00-9.52-22.78l-11.62-10.73a32 32 0 00-29.8-7.44h0a48.53 48.53 0 01-46.56-12.63l-85.43-85.44C40.39 159.68 21.74 83.15 57.49 47.74z\" fill=\"none\" stroke=\"currentColor\" stroke-linejoin=\"round\" stroke-width=\"32\"/><path d=\"M400 32l-77.25 77.25A64 64 0 00304 154.51v14.86a16 16 0 01-4.69 11.32L288 192M320 224l11.31-11.31a16 16 0 0111.32-4.69h14.86a64 64 0 0045.26-18.75L480 112M440 72l-80 80M200 368l-99.72 100.28a40 40 0 01-56.56 0h0a40 40 0 010-56.56L128 328\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/></svg>",
   "ribbon-outline": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><circle cx=\"256\" cy=\"160\" r=\"128\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/><path d=\"M143.65 227.82L48 400l86.86-.42a16 16 0 0113.82 7.8L192 480l88.33-194.32\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/><path d=\"M366.54 224L464 400l-86.86-.42a16 16 0 00-13.82 7.8L320 480l-64-140.8\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/><circle cx=\"256\" cy=\"160\" r=\"64\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/></svg>",
   "rocket-outline": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><path d=\"M461.81 53.81a4.4 4.4 0 00-3.3-3.39c-54.38-13.3-180 34.09-248.13 102.17a294.9 294.9 0 00-33.09 39.08c-21-1.9-42-.3-59.88 7.5-50.49 22.2-65.18 80.18-69.28 105.07a9 9 0 009.8 10.4l81.07-8.9a180.29 180.29 0 001.1 18.3 18.15 18.15 0 005.3 11.09l31.39 31.39a18.15 18.15 0 0011.1 5.3 179.91 179.91 0 0018.19 1.1l-8.89 81a9 9 0 0010.39 9.79c24.9-4 83-18.69 105.07-69.17 7.8-17.9 9.4-38.79 7.6-59.69a293.91 293.91 0 0039.19-33.09c68.38-68 115.47-190.86 102.37-247.95zM298.66 213.67a42.7 42.7 0 1160.38 0 42.65 42.65 0 01-60.38 0z\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/><path d=\"M109.64 352a45.06 45.06 0 00-26.35 12.84C65.67 382.52 64 448 64 448s65.52-1.67 83.15-19.31A44.73 44.73 0 00160 402.32\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/></svg>",
   "save-outline": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><path d=\"M380.93 57.37A32 32 0 00358.3 48H94.22A46.21 46.21 0 0048 94.22v323.56A46.21 46.21 0 0094.22 464h323.56A46.36 46.36 0 00464 417.78V153.7a32 32 0 00-9.37-22.63zM256 416a64 64 0 1164-64 63.92 63.92 0 01-64 64zm48-224H112a16 16 0 01-16-16v-64a16 16 0 0116-16h192a16 16 0 0116 16v64a16 16 0 01-16 16z\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/></svg>",
   "scale-outline": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><rect x=\"48\" y=\"48\" width=\"416\" height=\"416\" rx=\"96\" fill=\"none\" stroke=\"currentColor\" stroke-linejoin=\"round\" stroke-width=\"32\"/><path d=\"M388.94 151.56c-24.46-22.28-68.72-51.4-132.94-51.4s-108.48 29.12-132.94 51.4a34.66 34.66 0 00-3.06 48.08l33.32 39.21a26.07 26.07 0 0033.6 5.21c15.92-9.83 40.91-21.64 69.1-21.64s53.18 11.81 69.1 21.64a26.07 26.07 0 0033.6-5.21L392 199.64a34.66 34.66 0 00-3.06-48.08z\" fill=\"none\" stroke=\"currentColor\" stroke-linejoin=\"round\" stroke-width=\"32\"/></svg>",
   "search-outline": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><path d=\"M221.09 64a157.09 157.09 0 10157.09 157.09A157.1 157.1 0 00221.09 64z\" fill=\"none\" stroke=\"currentColor\" stroke-miterlimit=\"10\" stroke-width=\"32\"/><path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-miterlimit=\"10\" stroke-width=\"32\" d=\"M338.29 338.29L448 448\"/></svg>",
   "settings-outline": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><path d=\"M262.29 192.31a64 64 0 1057.4 57.4 64.13 64.13 0 00-57.4-57.4zM416.39 256a154.34 154.34 0 01-1.53 20.79l45.21 35.46a10.81 10.81 0 012.45 13.75l-42.77 74a10.81 10.81 0 01-13.14 4.59l-44.9-18.08a16.11 16.11 0 00-15.17 1.75A164.48 164.48 0 01325 400.8a15.94 15.94 0 00-8.82 12.14l-6.73 47.89a11.08 11.08 0 01-10.68 9.17h-85.54a11.11 11.11 0 01-10.69-8.87l-6.72-47.82a16.07 16.07 0 00-9-12.22 155.3 155.3 0 01-21.46-12.57 16 16 0 00-15.11-1.71l-44.89 18.07a10.81 10.81 0 01-13.14-4.58l-42.77-74a10.8 10.8 0 012.45-13.75l38.21-30a16.05 16.05 0 006-14.08c-.36-4.17-.58-8.33-.58-12.5s.21-8.27.58-12.35a16 16 0 00-6.07-13.94l-38.19-30A10.81 10.81 0 0149.48 186l42.77-74a10.81 10.81 0 0113.14-4.59l44.9 18.08a16.11 16.11 0 0015.17-1.75A164.48 164.48 0 01187 111.2a15.94 15.94 0 008.82-12.14l6.73-47.89A11.08 11.08 0 01213.23 42h85.54a11.11 11.11 0 0110.69 8.87l6.72 47.82a16.07 16.07 0 009 12.22 155.3 155.3 0 0121.46 12.57 16 16 0 0015.11 1.71l44.89-18.07a10.81 10.81 0 0113.14 4.58l42.77 74a10.8 10.8 0 01-2.45 13.75l-38.21 30a16.05 16.05 0 00-6.05 14.08c.33 4.14.55 8.3.55 12.47z\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/></svg>",
   "share-outline": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><path d=\"M336 192h40a40 40 0 0140 40v192a40 40 0 01-40 40H136a40 40 0 01-40-40V232a40 40 0 0140-40h40M336 128l-80-80-80 80M256 321V48\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/></svg>",
   "share-social-outline": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><circle cx=\"128\" cy=\"256\" r=\"48\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/><circle cx=\"384\" cy=\"112\" r=\"48\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/><circle cx=\"384\" cy=\"400\" r=\"48\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/><path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\" d=\"M169.83 279.53l172.34 96.94M342.17 135.53l-172.34 96.94\"/></svg>",
   "shield-checkmark-outline": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\" d=\"M336 176L225.2 304 176 255.8\"/><path d=\"M463.1 112.37C373.68 96.33 336.71 84.45 256 48c-80.71 36.45-117.68 48.33-207.1 64.37C32.7 369.13 240.58 457.79 256 464c15.42-6.21 223.3-94.87 207.1-351.63z\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/></svg>",
   "star-outline": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><path d=\"M480 208H308L256 48l-52 160H32l140 96-54 160 138-100 138 100-54-160z\" fill=\"none\" stroke=\"currentColor\" stroke-linejoin=\"round\" stroke-width=\"32\"/></svg>",
   "stop-circle-outline": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><path d=\"M448 256c0-106-86-192-192-192S64 150 64 256s86 192 192 192 192-86 192-192z\" fill=\"none\" stroke=\"currentColor\" stroke-miterlimit=\"10\" stroke-width=\"32\"/><path d=\"M310.4 336H201.6a25.62 25.62 0 01-25.6-25.6V201.6a25.62 25.62 0 0125.6-25.6h108.8a25.62 25.62 0 0125.6 25.6v108.8a25.62 25.62 0 01-25.6 25.6z\"/></svg>",
   "storefront-outline": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\" d=\"M448 448V240M64 240v208M382.47 48H129.53c-21.79 0-41.47 12-49.93 30.46L36.3 173c-14.58 31.81 9.63 67.85 47.19 69h2c31.4 0 56.85-25.18 56.85-52.23 0 27 25.46 52.23 56.86 52.23s56.8-23.38 56.8-52.23c0 27 25.45 52.23 56.85 52.23s56.86-23.38 56.86-52.23c0 28.85 25.45 52.23 56.85 52.23h1.95c37.56-1.17 61.77-37.21 47.19-69l-43.3-94.54C423.94 60 404.26 48 382.47 48zM32 464h448M136 288h80a24 24 0 0124 24v88h0-128 0v-88a24 24 0 0124-24zM288 464V312a24 24 0 0124-24h64a24 24 0 0124 24v152\"/></svg>",
   "sunny-outline": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-miterlimit=\"10\" stroke-width=\"32\" d=\"M256 48v48M256 416v48M403.08 108.92l-33.94 33.94M142.86 369.14l-33.94 33.94M464 256h-48M96 256H48M403.08 403.08l-33.94-33.94M142.86 142.86l-33.94-33.94\"/><circle cx=\"256\" cy=\"256\" r=\"80\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-miterlimit=\"10\" stroke-width=\"32\"/></svg>",
   "swap-horizontal-outline": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\" d=\"M304 48l112 112-112 112M398.87 160H96M208 464L96 352l112-112M114 352h302\"/></svg>",
   "swap-vertical-outline": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\" d=\"M464 208L352 96 240 208M352 113.13V416M48 304l112 112 112-112M160 398V96\"/></svg>",
   "sync-outline": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><path d=\"M434.67 285.59v-29.8c0-98.73-80.24-178.79-179.2-178.79a179 179 0 00-140.14 67.36m-38.53 82v29.8C76.8 355 157 435 256 435a180.45 180.45 0 00140-66.92\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/><path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\" d=\"M32 256l44-44 46 44M480 256l-44 44-46-44\"/></svg>",
   "time-outline": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><path d=\"M256 64C150 64 64 150 64 256s86 192 192 192 192-86 192-192S362 64 256 64z\" fill=\"none\" stroke=\"currentColor\" stroke-miterlimit=\"10\" stroke-width=\"32\"/><path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\" d=\"M256 128v144h96\"/></svg>",
   "today-outline": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><rect fill=\"none\" stroke=\"currentColor\" stroke-linejoin=\"round\" stroke-width=\"32\" x=\"48\" y=\"80\" width=\"416\" height=\"384\" rx=\"48\"/><path fill=\"none\" stroke=\"currentColor\" stroke-linejoin=\"round\" stroke-width=\"32\" stroke-linecap=\"round\" d=\"M128 48v32M384 48v32\"/><rect fill=\"none\" stroke=\"currentColor\" stroke-linejoin=\"round\" stroke-width=\"32\" stroke-linecap=\"round\" x=\"112\" y=\"224\" width=\"96\" height=\"96\" rx=\"13\"/><path fill=\"none\" stroke=\"currentColor\" stroke-linejoin=\"round\" stroke-width=\"32\" stroke-linecap=\"round\" d=\"M464 160H48\"/></svg>",
   "toggle-outline": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><circle cx=\"368\" cy=\"256\" r=\"128\" fill=\"none\" stroke=\"currentColor\" stroke-linejoin=\"round\" stroke-width=\"32\"/><rect x=\"16\" y=\"128\" width=\"480\" height=\"256\" rx=\"128\" ry=\"128\" fill=\"none\" stroke=\"currentColor\" stroke-linejoin=\"round\" stroke-width=\"32\"/></svg>",
   "trash-outline": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><path d=\"M112 112l20 320c.95 18.49 14.4 32 32 32h184c17.67 0 30.87-13.51 32-32l20-320\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/><path stroke=\"currentColor\" stroke-linecap=\"round\" stroke-miterlimit=\"10\" stroke-width=\"32\" d=\"M80 112h352\"/><path d=\"M192 112V72h0a23.93 23.93 0 0124-24h80a23.93 23.93 0 0124 24h0v40M256 176v224M184 176l8 224M328 176l-8 224\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/></svg>",
   "unlink-outline": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><path d=\"M208 352h-64a96 96 0 010-192h64M304 160h64a96 96 0 010 192h-64\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"36\"/></svg>",
   "volume-high-outline": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><path d=\"M126 192H56a8 8 0 00-8 8v112a8 8 0 008 8h69.65a15.93 15.93 0 0110.14 3.54l91.47 74.89A8 8 0 00240 392V120a8 8 0 00-12.74-6.43l-91.47 74.89A15 15 0 01126 192zM320 320c9.74-19.38 16-40.84 16-64 0-23.48-6-44.42-16-64M368 368c19.48-33.92 32-64.06 32-112s-12-77.74-32-112M416 416c30-46 48-91.43 48-160s-18-113-48-160\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/></svg>",
   "watch-outline": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><rect x=\"112\" y=\"112\" width=\"288\" height=\"288\" rx=\"64\" ry=\"64\" fill=\"none\" stroke=\"currentColor\" stroke-linejoin=\"round\" stroke-width=\"32\"/><path d=\"M176 112V40a8 8 0 018-8h144a8 8 0 018 8v72M336 400v72a8 8 0 01-8 8H184a8 8 0 01-8-8v-72\" fill=\"none\" stroke=\"currentColor\" stroke-linejoin=\"round\" stroke-width=\"32\"/></svg>",
   "water-outline": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><path d=\"M400 320c0 88.37-55.63 144-144 144s-144-55.63-144-144c0-94.83 103.23-222.85 134.89-259.88a12 12 0 0118.23 0C296.77 97.15 400 225.17 400 320z\" fill=\"none\" stroke=\"currentColor\" stroke-miterlimit=\"10\" stroke-width=\"32\"/><path d=\"M344 328a72 72 0 01-72 72\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/></svg>",
   "wifi-outline": "<svg fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><path d=\"M318.586 363.5L256 424l-62.586-60.5S212 336 256 336s62.586 27.5 62.586 27.5zM407.31 278L372 312s-41-46-116-46-116 46-116 46l-35.31-34S142.5 214 256 214s151.31 64 151.31 64z\" stroke=\"currentColor\" stroke-width=\"32\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M496 192l-36.69 35.5S386.5 141 256 141 52.69 227.5 52.69 227.5L16 192S88 88 256 88s240 104 240 104z\" stroke=\"currentColor\" stroke-width=\"32\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>"
  };
  /* HELP:END */

  /** Injects accessible text into light DOM so crawlers and AI tools can read component content */
  function __seo(el, text) {
    if (el.querySelector('[data-seo]')) return;
    const d = document.createElement('div');
    d.setAttribute('data-seo', '');
    d.style.cssText = 'position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0';
    d.textContent = text;
    el.appendChild(d);
  }

  /** Loads the shared <kygo-cta> element on demand. Wix embeds this file on its
   *  own, so the CTA definition has to come along rather than be assumed present. */
  function __ensureKygoCta() {
    if (customElements.get('kygo-cta')) return;
    if (document.querySelector('script[data-kygo-cta-loader]')) return;
    const s = document.createElement('script');
    s.src = 'https://kygo-health.github.io/kygo-elements/kygo-cta.js';
    s.setAttribute('data-kygo-cta-loader', '');
    s.async = true;
    document.head.appendChild(s);
  }

  const SUPPORT = 'support@kygo.app';
  const PRIVACY = 'https://www.kygo.app/privacy-policy';
  const FIX = ['check-your-sync', 'reconnect-a-device', 'change-a-food', 'cant-find-a-food', 'mic-not-working', 'billing'];
  const POPULAR = ['first-steps', 'log-a-meal', 'log-with-photo', 'scan-a-barcode', 'save-a-meal', 'connect-a-device', 'read-trends', 'how-correlations-work'];
  // Bold words in the app's guides that open a guide there too. Bold app screens stay plain bold here.
  const WORD_LINKS = { experiment: 'run-an-experiment', repeat: 'repeat-a-food', 'Kygo Pro': 'kygo-pro' };

  // id -> { q, topic, side } for every guide and question in both halves
  const FIND = {};
  // Ids of the topics and answers that guides replaced (December 2026), so links people saved still land.
  const OLD = { 'logging-food': 'log-food', 'more-logging': 'body-logging', 'nutrition-targets': 'goals', 'wearables-sync': 'devices', 'using-app': 'app', 'account-privacy': 'account' };
  [['help', HELP], ['about', ABOUT]].forEach(([side, topics]) => topics.forEach(topic => topic.questions.forEach(q => {
    FIND[q.id] = { q, topic, side };
    (q.was || []).forEach(id => { OLD[id] = q.id; });
  })));
  const plain = t => t.replace(/\[(.+?)\]\(.+?\)/g, '$1').replace(/\*\*/g, '');
  const esc = t => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
  const icon = (name, cls = '') => `<i class="i ${cls}" aria-hidden="true">${ICONS[name]}</i>`;
  const nameOf = q => q.title || q.question;
  /** All the words of an answer or guide, for search. */
  const wordsOf = q => plain(q.answer || [q.summary, q.intro, ...[q.before, q.steps, q.after].flatMap(rows => (rows || []).flatMap(r => [r.title, r.text]))].join(' '));

  class KygoHelpBase extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({ mode: 'open' });
      this._onHash = () => this._show(true);
    }

    connectedCallback() {
      __ensureKygoCta();
      if (!this.shadowRoot.childNodes.length) {
        this.render();
        this._bindEvents();
      }
      // Wix gives the section the height it had in the editor. Drop it so the footer follows the text.
      const section = this.closest('[data-mesh-id$="gridContainer"]');
      if (section) section.style.minHeight = '0';
      window.addEventListener('hashchange', this._onHash);
      this._show(false);
      __seo(this, this._seoText());
      this._injectStructuredData();
    }

    disconnectedCallback() {
      window.removeEventListener('hashchange', this._onHash);
      cancelAnimationFrame(this._raf);
    }

    $(sel) { return this.shadowRoot.querySelector(sel); }

    /** Link to a question or topic: in this page when it lives here, else on the other page. */
    _href(id, side) {
      if (side === this._side) return '#' + id;
      const url = this.getAttribute(side === 'about' ? 'faq-url' : 'help-url');
      const page = url == null ? (side === 'about' ? '/faq' : '/help') : url;
      return id ? page.split('#')[0] + '#' + id : page;
    }

    _link(id, text) { return `<a href="${this._href(id, FIND[id].side)}">${text}</a>`; }

    /** One line of an answer: **bold** and [links](url). */
    _words(t, self) {
      return esc(t)
        .replace(/\*\*(.+?)\*\*/g, (_, w) => (WORD_LINKS[w] && WORD_LINKS[w] !== self ? this._link(WORD_LINKS[w], w)
          : w === 'Privacy Policy' ? `<a href="${PRIVACY}">${w}</a>` : `<strong>${w}</strong>`))
        .replace(/\[(.+?)\]\((.+?)\)/g, '<a href="$2">$1</a>');
    }

    _item([mark, w], q) {
      const [, bold, colon, rest] = w.match(/^\*\*(.+?)\*\*(:?)\s*(.*)$/) || [];
      const lead = mark === '-' ? '' : `<span class="num" aria-hidden="true">${parseInt(mark, 10)}</span>`;
      const body = bold && (colon || /[:.?]$/.test(bold) || !rest)
        ? `<strong>${esc(bold.replace(/[:.]$/, ''))}</strong> <span>${this._words(rest.charAt(0).toUpperCase() + rest.slice(1), q.id)}</span>`
        : this._words(w, q.id);
      return `<li>${lead}<div>${body}</div></li>`;
    }

    /** A picture guide: what it is for, what you need, the steps, then what comes after. */
    _guide(g) {
      const rows = (list, label) => (list ? `${label ? `<h2 class="sub">${label}</h2>` : ''}<ul>${list.map(r => `<li><span class="ic" aria-hidden="true">${r.icon ? icon(r.icon) : ''}</span><div><strong>${esc(r.title)}</strong>${r.text ? ` <span>${this._words(r.text, g.id)}</span>` : ''}</div></li>`).join('')}</ul>` : '');
      const n = g.steps && g.steps.length;
      const steps = n ? `<ol class="vsteps">${g.steps.map((x, i) => `<li class="vstep${x.image ? '' : ' plain'}">${x.image ? `<img src="${this._img(x.image)}" alt="" loading="lazy" width="780" height="512">` : ''}<div><span class="n" aria-hidden="true">${i + 1}</span><h2>${esc(x.title)}</h2><p>${this._words(x.text || '', g.id)}</p></div></li>`).join('')}</ol>` : '';
      const next = g.next ? `<h2 class="sub">Next</h2><div class="nextc">${g.next.map(id => `<a href="${this._href(id, 'help')}">${esc(nameOf(FIND[id].q))} ${icon('chevron-forward')}</a>`).join('')}</div>` : '';
      return `<p>${this._words(g.intro, g.id)}</p>${rows(g.before, 'Before you start')}${steps}${rows(g.after, n && 'Good to know')}${next}`;
    }

    _answer(q) {
      if (q.intro) return this._guide(q);
      let out = '', list = null, lists = 0;
      const flush = () => {
        if (!list) return;
        lists++;
        out += `<ul>${list.map(it => this._item(it, q)).join('')}</ul>`;
        list = null;
      };
      q.answer.split('\n').forEach(line => {
        const m = line.match(/^(-|\d+\.)\s+(.+)$/);
        if (m) { (list = list || []).push([m[1], m[2]]); return; }
        flush();
        if (line.trim()) out += `<p${lists ? ' class="small"' : ''}>${this._words(line, q.id)}</p>`;
      });
      flush();
      const more = q.more ? `<div><a class="more" href="${this._href(q.more, FIND[q.more].side)}">${esc(nameOf(FIND[q.more].q))} ${icon('chevron-forward')}</a></div>` : '';
      return out + more;
    }

    _img(file) {
      const base = this.getAttribute('asset-base') || 'https://kygo-health.github.io/kygo-elements/assets/help/';
      return base + file;
    }

    /** A question that opens in place. `pre` keeps search results apart from the page's own rows. */
    _row(q, h, pre = '', sub = '') {
      return `<div class="q" data-id="${pre}${q.id}"><${h} class="qh"><button class="row" type="button" aria-expanded="false" aria-controls="${pre}a-${q.id}"><span class="t">${esc(nameOf(q))}${sub ? `<small>${esc(sub)}</small>` : ''}</span>${icon('chevron-down', 'end')}</button></${h}><div class="a" id="${pre}a-${q.id}" hidden>${this._answer(q)}</div></div>`;
    }

    _sideNav(topics, current) {
      return `<div class="side"><nav aria-label="Topics">${topics.map(t => `<a href="#${t.id}"${t === current ? ' class="on" aria-current="true"' : ''}>${icon(t.icon)}${t.title}</a>`).join('')}</nav>
        <div class="side-cta"><kygo-cta compact slug="${this._side === 'about' ? 'faq' : 'help'}-side" surface="faq" note=""></kygo-cta></div></div>`;
    }

    _search(v) {
      const ws = v.toLowerCase().split(/\s+/).filter(Boolean).map(w => (w.length > 4 ? w.replace(/s$/, '') : w));
      const hits = Object.values(FIND).map(f => {
        const name = `${nameOf(f.q)} ${f.q.search || ''}`.toLowerCase();
        const all = `${name} ${wordsOf(f.q).toLowerCase()}`;
        return ws.every(w => all.includes(w)) ? [ws.filter(w => name.includes(w)).length, f] : null;
      }).filter(Boolean).sort((a, b) => b[0] - a[0]).map(r => r[1]);
      const part = (side, label) => {
        const l = hits.filter(f => f.side === side);
        return l.length ? `<h3 class="lab">${label}</h3><div class="card">${l.map(f => (side === 'help' ? `<a class="row" href="${this._href(f.q.id, side)}"><span class="t">${esc(nameOf(f.q))}<small>${esc(f.q.summary)}</small></span>${icon('chevron-forward', 'end')}</a>` : this._row(f.q, 'h4', 'r-', f.topic.title))).join('')}</div>` : '';
      };
      return `<h2 class="title">${hits.length ? `${hits.length} answer${hits.length > 1 ? 's' : ''}` : `No answers for “${esc(v)}”`}</h2>${hits.length ? part('about', 'About Kygo') + part('help', 'Using Kygo') : '<p>Try fewer words, or ask us.</p>'}`;
    }

    _bindEvents() {
      const root = this.shadowRoot, input = this.$('#s'), clear = this.$('#x');
      root.addEventListener('click', e => {
        const row = e.target.closest('button.row');
        if (row) { this._open(row.closest('.q'), row.getAttribute('aria-expanded') !== 'true'); return; }
        const a = e.target.closest('a[href^="#"]');
        if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return;
        e.preventDefault();
        const hash = a.getAttribute('href');
        if (location.hash === hash) this._show(true); else location.hash = hash;
      });
      input.addEventListener('input', () => {
        const v = input.value.trim();
        clear.hidden = !input.value;
        this._searching(v.length > 1 ? v : '');
      });
      clear.addEventListener('click', () => { this._clearSearch(); input.focus(); });
    }

    _searching(v) {
      this.$('#results').innerHTML = v ? this._search(v) : '';
      this.$('#results').hidden = !v;
      this.$('#pages').hidden = !!v;
      this.shadowRoot.querySelectorAll('.tabs a').forEach(t => t.classList.toggle('on', !v && t.dataset.side === this._side));
    }

    _clearSearch() {
      this.$('#s').value = '';
      this.$('#x').hidden = true;
      this._searching('');
    }

    _open(el, on) {
      el.querySelector('.a').hidden = !on;
      el.querySelector('.row').setAttribute('aria-expanded', on);
      el.toggleAttribute('data-open', on);
    }

    _scrollTo(el) {
      const nav = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--kygo-nav-h')) || 65;
      const go = () => window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - nav - (el.matches('.hero') ? 0 : 16));
      cancelAnimationFrame(this._raf);
      this._raf = requestAnimationFrame(go);
    }

    /** Shows what the address names: a question, a topic, or the front of this page. */
    _show(moved) {
      let id = location.hash.slice(1);
      if (!FIND[id] && OLD[id]) id = OLD[id];
      const f = FIND[id] && FIND[id].side === this._side ? FIND[id] : null;
      const topic = f ? f.topic : this._topics.find(t => t.id === id);
      this._clearSearch();
      this._page(topic, f && f.q);
      this.toggleAttribute('inner', this._side === 'help' && !!topic);
      if (this._side === 'help') {
        this._title = this._title || document.title;
        document.title = topic ? `${f ? nameOf(f.q) : topic.title} | Kygo Help` : this._title;
        if (topic || moved) this._scrollTo(this.$('.hero'));
      } else if (f) {
        const el = this.$(`[data-id="${id}"]`);
        this._open(el, true);
        this._scrollTo(el);
      } else if (topic) this._scrollTo(this.$(`[data-topic="${topic.id}"]`));
      else if (moved) this._scrollTo(this.$('.hero'));
    }

    render() {
      const tab = (side, label) => `<a href="${side === this._side ? '#' + this._home : this._href('', side)}" data-side="${side}">${label}</a>`;
      this.shadowRoot.innerHTML = `<style>
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&display=swap');
        :host{display:block;min-height:0!important;--ink:#0f172a;--mute:#475569;--line:#e2e8f0;--page:#f1f5f9;--green:#22c55e;--gtext:#15803d;background:var(--page);color:var(--ink);font:400 16px/1.55 'Space Grotesk',-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;overflow-x:clip;-webkit-font-smoothing:antialiased}
        *{box-sizing:border-box;min-width:0;margin:0}[hidden]{display:none!important}
        button{font:inherit;color:inherit;background:none;border:0;padding:0;text-align:left;cursor:pointer}
        a{color:var(--gtext);font-weight:600;text-decoration:none}a:hover{text-decoration:underline}
        :focus-visible{outline:2px solid var(--gtext);outline-offset:3px;border-radius:8px}
        h1,h2,h3{font-weight:600;line-height:1.15;letter-spacing:-.01em}
        .wrap{max-width:1160px;margin:0 auto;padding-inline:20px}
        .i{display:inline-flex;flex:none;width:22px;height:22px}.i svg{width:100%;height:100%;display:block;fill:currentColor}
        .btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:44px;padding:10px 20px;border-radius:12px;background:#fff;border:1px solid #cbd5e1;color:var(--ink);font-weight:600;font-size:15px}.btn:hover{background:var(--page);text-decoration:none}
        .hero{background:#fff;border-bottom:1px solid var(--line);text-align:center;padding:52px 0 0}
        .hero h1{font-weight:700;font-size:clamp(34px,5vw,52px);line-height:1.05;letter-spacing:-.03em;margin-bottom:14px}.hl{color:#16a34a}.lede{color:var(--mute);font-size:18px;max-width:560px;margin:0 auto 26px}
        :host([inner]) .intro{display:none}:host([inner]) .hero{padding-top:24px}:host([inner]) .search input{height:50px}:host([inner]) .search>.i{top:14px}:host([inner]) .search button{top:3px}:host([inner]) .tabs{margin-top:12px}
        .search{position:relative;max-width:620px;margin:0 auto}
        .search input{width:100%;height:58px;border:1.5px solid #cbd5e1;border-radius:14px;padding:0 52px;font:inherit;font-size:17px;color:var(--ink);background:#fff;outline:0;-webkit-appearance:none}
        .search input:focus{border-color:var(--ink)}.search input::placeholder{color:#64748b;opacity:1}
        .search input::-webkit-search-cancel-button{display:none}
        .search>.i{position:absolute;left:18px;top:18px;color:var(--mute);pointer-events:none}
        .search button{position:absolute;right:7px;top:7px;width:44px;height:44px;display:grid;place-items:center;color:#64748b}.search button[hidden]{display:none}
        .tabs{display:flex;justify-content:center;gap:32px;margin-top:28px}
        .tabs a{color:var(--mute);font-weight:500;font-size:17px;padding:12px 2px;border-bottom:3px solid transparent}.tabs a:hover{color:var(--ink);text-decoration:none}
        .tabs a.on{color:var(--ink);font-weight:600;border-color:var(--green)}
        .main{min-height:560px}.pad{padding-block:36px 72px}.band{padding-block:64px}.band.w{background:#fff}
                .head{display:flex;align-items:baseline;justify-content:space-between;gap:16px;margin-bottom:18px}.head h2{font-size:clamp(26px,3.2vw,34px);font-weight:700;letter-spacing:-.02em}
        .guides{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:18px}
        .guide{color:inherit;font-weight:400;background:#fff;border:1px solid var(--line);border-radius:20px;overflow:hidden;display:block;width:100%;transition:border-color .15s}.guide:hover{border-color:#94a3b8;text-decoration:none}
        .guide span{display:block;background:#dcfce7;padding:16px 16px 0}.guide img{display:block;width:100%;aspect-ratio:1.55;object-fit:cover;object-position:top;border-radius:10px 10px 0 0}
        .guide b{display:block;font-weight:600;line-height:1.3;padding:14px 16px 2px}.guide small{display:block;font-size:14px;color:var(--mute);padding:0 16px 14px}
        .card{background:#fff;border:1px solid var(--line);border-radius:20px;padding:0 22px}
        .two{display:grid;grid-template-columns:1fr 1fr;column-gap:44px}
        .row{display:flex;align-items:center;gap:16px;width:100%;min-height:60px;padding:14px 0;border-top:1px solid var(--line);font-weight:500;color:var(--ink)}
        .row:hover{text-decoration:none}.row:hover .t{color:var(--gtext)}
        .row .t{flex:1;line-height:1.35}.row small{display:block;font-weight:400;font-size:14px;color:var(--mute);margin-top:2px}
        .row>.end{width:18px;height:18px;color:#64748b;transition:transform .15s}
        .q:first-child>.qh>.row,.card>.row:first-child,.two>.row:nth-child(-n+2){border-top:0}
        .qh{font:inherit;letter-spacing:0}.q[data-open]>.qh .end{transform:rotate(180deg)}.q[data-open]>.qh .t{font-weight:600}
        .a{padding:2px 0 26px}.a[hidden]{display:none}
        .a p{max-width:68ch}.a p+p,.a ul+p{margin-top:12px}.a p+ul{margin-top:10px}
        .a ul{list-style:none;padding:0;max-width:72ch}.a li{display:flex;gap:14px;align-items:flex-start;padding:9px 0}.a li+li{border-top:1px solid var(--line)}
        .a li div>strong:first-child{display:block}.a li div{flex:1}.a li div strong+span{color:var(--mute);font-size:15px}
        .num,.ic{flex:none;width:32px;height:32px;border-radius:10px;background:var(--page);display:grid;place-items:center;font-weight:600;font-size:14px}.ic .i{width:18px;height:18px}
        .a .sub{font-weight:600;font-size:17px;margin:24px 0 4px}
        .a strong{font-weight:600}.a .small{color:var(--mute);font-size:15px}
        .more{display:inline-flex;align-items:center;gap:4px;margin-top:14px;min-height:32px}.more .i{width:14px;height:14px}
        .cols{display:grid;grid-template-columns:264px minmax(0,1fr);gap:40px;align-items:start}
        .side{position:sticky;top:calc(var(--kygo-nav-h,65px) + 24px);background:#fff;border:1px solid var(--line);border-radius:20px;padding:10px}.side nav{display:grid;gap:2px}
        .side-cta{border-top:1px solid var(--line);margin:10px 6px 0;padding:16px 0 8px}
        .side a{display:flex;align-items:center;gap:12px;color:var(--mute);font-weight:500;font-size:15px;line-height:1.3;padding:11px 12px;border-radius:12px}.side a:hover{color:var(--ink);text-decoration:none}.side a:hover{background:#f8fafc}.side a.on{background:var(--page);color:var(--ink);font-weight:600}.side .i{width:20px;height:20px}
        .title{font-size:32px;margin-bottom:22px}
        .lab{font-size:18px;font-weight:600;margin:32px 0 12px}.lab.big{font-size:24px}.title+.lab,.lab.big:first-child{margin-top:0}
        .askb{background:#fff;border-top:1px solid var(--line);padding-block:40px}.ask{display:flex;align-items:center;justify-content:space-between;gap:24px}.ask h2{font-size:22px;margin-bottom:4px}.ask p{color:var(--mute)}.ask>span{display:flex;align-items:center;gap:20px;flex:none}
        .tiles{display:grid;grid-template-columns:1fr 1fr;gap:16px}.tiles.three{grid-template-columns:repeat(3,minmax(0,1fr));gap:18px}
        .tile{display:flex;align-items:center;gap:14px;background:#fff;border:1px solid var(--line);border-radius:20px;padding:20px 22px;color:var(--ink);font-weight:600;line-height:1.3;box-shadow:0 8px 24px rgba(15,23,42,.05);transition:border-color .15s,transform .15s}.tile:hover{text-decoration:none;border-color:#86efac;transform:translateY(-2px)}
        .tile .t{flex:1}.tile small{display:block;font-weight:400;font-size:14px;line-height:1.45;color:var(--mute);margin-top:4px}.tile .end{width:16px;height:16px;color:#64748b}
        .topic{flex-direction:column;align-items:flex-start;gap:16px;padding:24px;font-size:18px}.topic .end{display:none}
        .gi{flex:none;width:44px;height:44px;border-radius:12px;background:#dcfce7;color:var(--gtext);display:grid;place-items:center}
        .crumbs{display:flex;flex-wrap:wrap;gap:4px 8px;align-items:center;font-size:14px;color:var(--mute);margin-bottom:20px}.crumbs a{color:var(--mute);font-weight:500}.crumbs .i{width:12px;height:12px}
        h1.title{font-weight:700;font-size:clamp(28px,3.6vw,40px);letter-spacing:-.025em;margin-bottom:10px}.sum{color:var(--mute);font-size:17px;margin-bottom:24px}
        .side .cap{font-weight:600;font-size:15px;padding:10px 12px 6px}
        .art{background:#fff;border:1px solid var(--line);border-radius:20px;padding:36px 40px 32px;box-shadow:0 8px 24px rgba(15,23,42,.05)}.art .a{padding:0}.art .a>p:first-child{font-size:18px;color:var(--mute)}
        .art .a .sub{font-size:22px;font-weight:700;letter-spacing:-.01em;margin:40px 0 8px}
        .vsteps{list-style:none;padding:0;margin-top:28px;display:grid;gap:28px}.a .vstep{display:grid;grid-template-columns:minmax(0,390px) minmax(0,1fr);gap:28px;align-items:center;padding:0;border:0}
        .vstep img{display:block;width:100%;height:auto;aspect-ratio:780/512;border-radius:16px;border:1px solid var(--line)}
        .a .vstep.plain{grid-template-columns:1fr}.vstep.plain>div{display:grid;grid-template-columns:32px minmax(0,1fr);gap:0 16px;align-items:center}.vstep.plain .n{grid-row:1;margin:0}.vstep.plain h2{margin:0}.vstep.plain p{grid-column:2;margin-top:4px}
        .vstep .n{display:grid;place-items:center;width:32px;height:32px;border-radius:10px;background:#dcfce7;color:var(--gtext);font-weight:700;font-size:15px;margin-bottom:12px}
        .vstep h2{font-size:20px;line-height:1.3;margin-bottom:6px}.vstep p{color:var(--mute)}
        .nextc{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}.nextc a{display:flex;align-items:center;justify-content:space-between;gap:10px;border:1px solid var(--line);border-radius:14px;padding:16px;color:var(--ink);line-height:1.3;font-size:15px}.nextc a:hover{border-color:#86efac;text-decoration:none}.nextc .i{width:14px;height:14px;color:#64748b}
        .cta{background:radial-gradient(520px 320px at 85% 0,rgba(34,197,94,.22),transparent) var(--ink);color:#fff;padding:56px 0;text-align:center}.cta h2{font-weight:700;letter-spacing:-.02em;font-size:clamp(26px,4vw,38px);margin-bottom:22px}
        @media(max-width:820px){
         .hero{padding-top:36px}.hero h1{margin-bottom:20px}.tabs{margin-top:18px}
         .pad{padding-block:20px 48px}.band{padding-block:44px}.lede{font-size:16px;margin-bottom:20px}
         .tiles,.tiles.three{grid-template-columns:1fr;gap:12px}.tile{padding:16px}.topic{flex-direction:row;align-items:center}
         .art{padding:22px 18px}.a .vstep{grid-template-columns:1fr;gap:14px}.nextc{grid-template-columns:1fr}
         .guides{display:flex;overflow-x:auto;scroll-snap-type:x proximity;gap:12px;margin-inline:-20px;padding-inline:20px;scroll-padding-inline:20px;scrollbar-width:none}
         .guides .guide{flex:0 0 282px;scroll-snap-align:start}
         .two{grid-template-columns:1fr}.two>.row:nth-child(2){border-top:1px solid var(--line)}
         .card{padding:0 16px}.cols{display:block}.side{display:none}
         .title{font-size:28px;margin-bottom:18px}
         .ask{display:block}.ask>span{margin-top:16px;flex-wrap:wrap}
        }
      </style>
      <div class="hero"><div class="wrap"><div class="intro"><h1>How can we <span class="hl">help?</span></h1><p class="lede">${this._lede}</p></div>
        <div class="search" role="search">${icon('search-outline')}<input id="s" type="search" placeholder="Search help" aria-label="Search help" autocomplete="off"><button id="x" type="button" aria-label="Clear search" hidden>${icon('close-circle')}</button></div>
        <nav class="tabs" aria-label="Help sections">${tab('about', 'About Kygo')}${tab('help', 'Using Kygo')}</nav></div></div>
      <div class="main">
        <div id="results" class="wrap pad" aria-live="polite" hidden></div>
        <div id="pages">${this._pages()}</div>
        ${this._ask()}
      </div>
      ${this._after()}`;
    }

    _ask() {
      return `<div class="askb"><div class="wrap ask"><div><h2>Still stuck?</h2><p>A real person replies, usually within a few hours.</p></div><span><a href="mailto:${SUPPORT}">${SUPPORT}</a><a class="btn" href="https://www.kygo.app/contact">${icon('chatbubble-ellipses-outline')}Message us</a></span></div></div>`;
    }

    _cta(slug, note) {
      return `<div class="cta"><div class="wrap"><h2>See what moves you.</h2><kygo-cta theme="dark" slug="${slug}" surface="faq" note="${note}"></kygo-cta></div></div>`;
    }

    _injectStructuredData() {}
  }

  /* ── /help: Using Kygo ─────────────────────────────────────────────────── */

  class KygoHelpCenter extends KygoHelpBase {
    get _side() { return 'help'; }
    // No price here: help never states prices or trial length.
    _after() { return this._cta('help-final', ''); }
    get _lede() { return 'Step by step guides with pictures, for every part of the app.'; }
    get _home() { return 'topics'; }
    get _topics() { return HELP; }

    // Every topic is in the page from the start (hidden until picked), so crawlers get all of it.
    _pages() {
      const card = g => `<a class="guide" href="#${g.id}"><span><img src="${this._img(g.cover)}" alt="" loading="lazy"></span><b>${esc(g.title)}</b><small>${g.steps.length} steps</small></a>`;
      const home = `<div data-page="home">
        <section class="band"><div class="wrap"><div class="head"><h2>Browse by topic</h2></div><div class="tiles three">${HELP.map(t => `<a class="tile topic" href="#${t.id}"><span class="gi">${icon(t.icon)}</span><span class="t">${t.title}<small>${t.questions.slice(0, 3).map(q => esc(q.title)).join(' · ')}</small></span></a>`).join('')}</div></div></section>
        <section class="band w"><div class="wrap"><div class="head"><h2>Popular guides</h2></div><div class="guides">${POPULAR.map(id => card(FIND[id].q)).join('')}</div></div></section>
        <section class="band"><div class="wrap"><div class="head"><h2>Fix a problem</h2></div><div class="tiles three">${FIX.map(id => `<a class="tile" href="#${id}"><span class="t">${esc(nameOf(FIND[id].q))}<small>${esc(FIND[id].q.summary)}</small></span>${icon('chevron-forward', 'end')}</a>`).join('')}</div></div></section></div>`;
      const crumbs = (...l) => `<nav class="crumbs" aria-label="Breadcrumb">${l.map(([id, t]) => (id ? `<a href="#${id}">${t}</a>${icon('chevron-forward')}` : `<span aria-current="page">${t}</span>`)).join('')}</nav>`;
      const cta = '<div class="side-cta"><kygo-cta compact slug="help-side" surface="faq" note=""></kygo-cta></div>';
      const topic = t => `<div class="wrap pad" data-page="${t.id}" hidden>${crumbs(['topics', 'Help center'], ['', t.title])}<div class="cols">${this._sideNav(HELP, t)}<div><h1 class="title">${t.title}</h1><p class="sum">${t.questions.length} guides</p><div class="tiles">${t.questions.map(q => `<a class="tile" href="#${q.id}"><span class="t">${esc(q.title)}<small>${esc(q.summary)}</small></span>${icon('chevron-forward', 'end')}</a>`).join('')}</div></div></div></div>`
        + t.questions.map(q => `<div class="wrap pad" data-page="g-${q.id}" hidden>${crumbs(['topics', 'Help center'], [t.id, t.title], ['', esc(q.title)])}<div class="cols"><div class="side"><p class="cap">${t.title}</p><nav aria-label="${t.title} guides">${t.questions.map(o => `<a href="#${o.id}"${o === q ? ' class="on" aria-current="page"' : ''}>${esc(o.title)}</a>`).join('')}</nav>${cta}</div><article class="art"><h1 class="title">${esc(q.title)}</h1><div class="a">${this._answer(q)}</div></article></div></div>`).join('');
      return home + HELP.map(topic).join('');
    }

    _page(topic, guide) {
      const page = guide ? `g-${guide.id}` : topic ? topic.id : 'home';
      this.shadowRoot.querySelectorAll('[data-page]').forEach(p => { p.hidden = p.dataset.page !== page; });
    }

    _seoText() {
      return `Kygo help center: how to use the Kygo app, with step by step picture guides. ${HELP.map(t => `${t.title}: ${t.questions.map(q => `${q.title}.`).join(' ')}`).join(' ')} Contact ${SUPPORT}.`;
    }

    // No FAQPage here: that type belongs to /faq (pasted in Wix).
    _injectStructuredData() {
      if (document.querySelector('script[data-kygo-help-ld]')) return;
      const url = 'https://www.kygo.app/help';
      [{ '@context': 'https://schema.org', '@type': 'WebPage', name: 'Kygo Help Center', url,
        description: 'How to use the Kygo app: logging food, connecting a wearable, targets, Trends, Correlations and your account.',
        dateModified: UPDATED, publisher: { '@type': 'Organization', name: 'Kygo Health LLC', url: 'https://www.kygo.app' } },
      { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.kygo.app' },
        { '@type': 'ListItem', position: 2, name: 'Help center', item: url }] }].forEach(data => {
        const s = document.createElement('script');
        s.type = 'application/ld+json';
        s.setAttribute('data-kygo-help-ld', '');
        s.textContent = JSON.stringify(data);
        document.head.appendChild(s);
      });
    }
  }

  /* ── /faq: About Kygo ──────────────────────────────────────────────────── */

  class KygoFaqSection extends KygoHelpBase {
    get _side() { return 'about'; }
    get _lede() { return 'What Kygo does, what it works with and what it costs.'; }
    get _home() { return 'about'; }
    get _topics() { return ABOUT; }

    _pages() {
      return `<div class="cols wrap pad">${this._sideNav(ABOUT)}<div>${ABOUT.map(t => `<h2 class="lab big" data-topic="${t.id}">${t.title}</h2><div class="card">${t.questions.map(q => this._row(q, 'h3')).join('')}</div>`).join('')}</div></div>`;
    }

    // One page, so nothing to switch: a plain visit opens the first answer.
    _page(topic) { if (!topic) this._open(this.$('.q'), true); }

    _after() { return this._cta('faq-final', '7-day free trial, then $49.99/year. Cancel anytime.'); }

    _seoText() {
      return `Kygo FAQ. ${ABOUT.map(t => t.questions.map(q => `${q.question} ${plain(q.answer).replace(/\n+(- )?/g, ' ')}`).join(' ')).join(' ')}`;
    }
    // FAQPage structured data is pasted in the Wix SEO panel (seo/faq-page-jsonld.json), so none is added here.
  }

  customElements.define('kygo-help-center', KygoHelpCenter);
  if (!customElements.get('kygo-faq-section')) customElements.define('kygo-faq-section', KygoFaqSection);
})();
