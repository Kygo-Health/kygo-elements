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
 * Every answer has its own link: /help#saved-meals, /faq#about-cost.
 *
 * Attributes (previews only): faq-url, help-url, asset-base.
 */
(() => {
  if (customElements.get('kygo-help-center')) return;

  const ABOUT = [
    { id: 'about-kygo', icon: 'information-circle-outline', title: 'What Kygo is', questions: [
      { id: 'about-what', question: 'What is Kygo?', answer: "Kygo is the food tracker for people who wear a tracker. You log what you eat, Kygo brings in your sleep, heart rate and recovery from your wearable, and it shows you which foods and habits help or hurt them.\n\nIt works on iPhone, Android and the web, with one account." },
      { id: 'about-different', question: "How is it different from MyFitnessPal, Cronometer or my wearable's app?", answer: "Food trackers stop at what you ate. Wearable apps stop at what your body did. Kygo puts the two side by side and looks for patterns that are yours, such as late caffeine pushing back when you fall asleep." },
      { id: 'about-need-wearable', question: 'Do I need a wearable?', answer: "No. Logging food, targets, vitamins and minerals, water and weight all work without one.\n\nYou need one to see how food lines up with your sleep, heart rate and recovery. Still choosing? Compare them with our free [wearable accuracy tool](https://www.kygo.app/tools/wearable-accuracy)." },
      { id: 'about-wearables', question: 'Which wearables and apps work with Kygo?', more: 'supported-devices', answer: "**Oura**, **Garmin**, **WHOOP**, **Polar**, **Google Health** (Fitbit), **Apple Health** on iPhone and **Health Connect** on Android. Apple Watch comes in through Apple Health, and Samsung Health through Health Connect.\n\nYou can connect more than one. Kygo uses one source for each number, so nothing is counted twice." },
      { id: 'about-platforms', question: 'Does it work on iPhone, Android and a computer?', more: 'web-app', answer: "Yes, all three. Sign in with the same account and everything stays in step.\n\nA few things need the phone app: Apple Health, Health Connect, reminders and widgets." },
      { id: 'about-medical', question: 'Is Kygo a medical device?', answer: "No. Kygo is for general wellness. It doesn't diagnose, treat or prevent any disease, and it doesn't replace advice from your doctor." },
      { id: 'about-who', question: 'Who makes Kygo?', answer: "Kygo Health LLC, a one-person company in the New York area. The founder wanted to know why his own sleep and HRV moved, and no app could tell him. Read [why I built Kygo](https://www.kygo.app/post/why-i-built-kygo-health-app)." } ] },
    { id: 'about-logging', icon: 'restaurant-outline', title: 'Logging food', questions: [
      { id: 'about-quit', question: "I've quit food logging before. Why would this be different?", answer: "Most people quit because logging is slow and all they get is a number they already knew.\n\nIn Kygo you can say it, snap it, scan it or tap a saved meal. What you get back is something you didn't know about your own body." },
      { id: 'about-how-log', question: 'How do I log food?', more: 'how-to-log', answer: "Type it, say it, take a photo, scan a barcode, search, or tap a food or meal you saved. You check the foods and amounts, then log them." },
      { id: 'about-accuracy', question: 'How accurate are the numbers?', more: 'accuracy-tips', answer: "Most foods come from Nutritionix, a database checked by dietitians. Kygo compares it with Edamam, USDA and Open Food Facts, and uses USDA to fill in missing vitamins and minerals.\n\nYou see every food and amount before you log it, and you can change either one." },
      { id: 'about-miss', question: 'What if I miss days?', more: 'log-every-day', answer: "That's fine. Kygo works with the days you have, and a rough guess is better than an empty day. More days mean clearer patterns." } ] },
    { id: 'about-insights', icon: 'analytics-outline', title: "What you'll see", questions: [
      { id: 'about-finding', question: 'What does a finding look like?', more: 'how-to-use-insights', answer: "A short sentence about you, such as \"you sleep deeper on nights you get enough magnesium\".\n\nTap it to see the foods behind it, how sure Kygo is, and something to try." },
      { id: 'about-how-long', question: 'How long until I see something?', more: 'when-insights-appear', answer: "- **Day 1**: your food, nutrients and wearable data in one place\n- **Day 4**: your first patterns\n- **Day 7**: vitamins, minerals and meal timing join in\n- **Day 15**: more of your wearable's metrics\n\nEarly patterns are hints. They get stronger as they keep holding up." },
      { id: 'about-patterns', question: 'What kinds of patterns can Kygo find?', answer: "Links between what you log (foods, nutrients, caffeine, alcohol, meal timing, supplements) and what your wearable measures (sleep, HRV, resting heart rate, recovery). It checks the same day, the next day and later.\n\nCurious what studies say? See our free [HRV](https://www.kygo.app/tools/hrv-factors) and [deep sleep](https://www.kygo.app/tools/deep-sleep-factors) tools." },
      { id: 'about-real', question: 'How do I know a pattern is real?', more: 'how-to-use-insights', answer: "Each finding has a part called **How sure is this**. It shows how well the pattern holds up in your own days and what studies say.\n\nThe best way to check one is to test it with an experiment." },
      { id: 'about-experiments', question: 'What are experiments?', more: 'what-are-experiments', answer: "One small change to try, like a 10 minute walk after lunch. Most run 4 days. Kygo then shows what it did for you." },
      { id: 'about-change', question: 'Do my findings change over time?', answer: "Yes. Kygo checks again as new days come in, so a new training plan, travel or a busy month can change what matters most." } ] },
    { id: 'about-price', icon: 'card-outline', title: 'Price and free trial', questions: [
      { id: 'about-cost', question: 'What does Kygo cost?', answer: "Kygo is free to download. The annual plan starts with a 7-day free trial, then costs $49.99 a year. There is also a monthly plan, and a lifetime plan you pay for once.\n\nEvery plan has everything: all the ways to log, all wearable connections, correlations and experiments." },
      { id: 'about-trial', question: 'Is there a free trial?', answer: "Yes, 7 days on the annual plan for new customers. Cancel before it ends and you won't be charged. The monthly plan has no trial." },
      { id: 'about-cancel', question: 'Can I cancel anytime?', more: 'manage-subscription', answer: "Yes. Cancel in the App Store, in Google Play or on the web, wherever you subscribed. You keep Pro until the end of the time you paid for." } ] },
    { id: 'about-privacy', icon: 'shield-checkmark-outline', title: 'Privacy', questions: [
      { id: 'about-sell', question: 'Do you sell my health data?', more: 'third-party-sharing', answer: "No. We never sell your data, and your health, food and wearable data never goes to advertisers. You choose what each device shares and can disconnect it any time." },
      { id: 'about-sees', question: 'Who can see my data?', answer: "Some services help us run the app. The [Privacy Policy](https://www.kygo.app/privacy-policy) lists each one and what it gets." },
      { id: 'about-export', question: 'Can I export or delete my data?', more: 'export-data', answer: "Yes to both. Save a PDF health report in the app, or ask us for a full export of your account.\n\nDelete your account in Settings and we remove all your data within 30 days." } ] },
  ];

  /* HELP:START (written by scripts/sync-help.mjs) */
  const UPDATED = '2026-12-25';

  const HELP = [
   {
    "id": "getting-started",
    "icon": "rocket-outline",
    "title": "Getting started",
    "questions": [
     {
      "id": "first-steps",
      "title": "Where to start",
      "question": "Where do I start?",
      "subsection": "The basics",
      "answer": "1. **Log your next meal.** Tap **What did you eat?** on Today and type it, say it or take a photo.\n2. **Connect your wearable, if you have one.** Go to **Settings → Device Connections**.\n3. **Keep logging for a few days.** Then open the **Correlation** tab to see what helps and hurts your sleep, energy and recovery."
     },
     {
      "id": "bottom-tabs",
      "title": "What each tab is for",
      "question": "What is on each tab?",
      "subsection": "The basics",
      "answer": "- **Today**: your day at a glance, with meals, nutrition, workouts, weight and water\n- **Food**: your meal log. Switch days here.\n- **+**: the green button, to log what you ate\n- **Trends**: charts of your nutrition and health numbers over 7, 30 or 90 days\n- **Correlation**: what helps and hurts your sleep, energy and recovery (Pro)"
     },
     {
      "id": "quick-buttons",
      "title": "Change the quick buttons",
      "question": "Can I change the quick buttons on Today?",
      "subsection": "The basics",
      "answer": "Yes. Hold any quick button and tap **Edit buttons**. You can remove, reorder and add buttons, such as Water, Weight, Supplements, Workout or Repeat."
     },
     {
      "id": "log-every-day",
      "title": "How often to log",
      "question": "Do I have to log everything, every day?",
      "subsection": "The basics",
      "answer": "No. A rough log is better than an empty day, so a quick guess is fine.\n\nTry to finish the days you start, though. A day with only breakfast looks like a day you ate very little. Averages on Trends skip days with nothing logged."
     },
     {
      "id": "do-i-need-wearable",
      "title": "Use Kygo without a wearable",
      "question": "Do I need a wearable?",
      "subsection": "Your devices",
      "answer": "No. You can log what you eat, track your weight and hit your targets without one.\n\nA wearable adds the other half: how what you eat lines up with your sleep, heart rate and recovery. Kygo works with **Oura**, **Apple Health** (iPhone), **Health Connect** (Android), **Google Health** (Fitbit), **Garmin**, **Polar** and **WHOOP**."
     },
     {
      "id": "web-app",
      "title": "Use Kygo on a computer",
      "question": "Can I use Kygo on my computer or a second phone?",
      "subsection": "Your devices",
      "answer": "Yes. Sign in with the same account on iPhone, Android or **app.kygo.app** and everything stays in step.\n\nA few things need the phone app: **Apple Health** (iPhone), **Health Connect** (Android), reminders and widgets."
     }
    ]
   },
   {
    "id": "logging-food",
    "icon": "restaurant-outline",
    "title": "Log food",
    "questions": [
     {
      "id": "how-to-log",
      "title": "All the ways to log",
      "question": "How do I log food?",
      "subsection": "Log",
      "answer": "Tap **What did you eat?** on Today or Food, or the green **+** on any screen. Then pick whichever is easiest:\n- **Type it**: \"two eggs and toast with butter\"\n- **Say it**: tap the mic\n- **Photo**: snap your meal or a nutrition label, or choose a picture from your library\n- **Barcode**: scan a package\n- **Saved**: your recent foods, favorites and saved meals\n- **Search**: look a food up by name\n\nCheck the foods and amounts, then log them."
     },
     {
      "id": "photo-logging",
      "title": "Take a photo",
      "question": "How does photo logging work?",
      "subsection": "Log",
      "answer": "Tap **Photo** and snap your meal. We work out what's on the plate and how much, and you check it before logging.\n\nFor packaged food, take a photo of the **nutrition label** instead. We read the numbers straight from it.\n\nPhoto logging is part of Kygo Pro. Some newer accounts include 10 free photo logs to start, and accounts from before July 2026 keep it free."
     },
     {
      "id": "upload-from-gallery",
      "title": "Use a photo you already took",
      "question": "Can I use a photo I already took?",
      "subsection": "Log",
      "answer": "Yes. Tap **Photo**, then **Library**, and pick a picture. We read the meal, label or barcode the same way as with the camera.\n\nIf the photo was taken today or yesterday, the meal is logged at the time you took it. You can change the time before you log.\n\nPhoto logging is part of Kygo Pro. Some newer accounts include 10 free photo logs to start, and accounts from before July 2026 keep it free."
     },
     {
      "id": "barcode-scanning",
      "title": "Scan a barcode",
      "question": "How do I scan a barcode?",
      "subsection": "Log",
      "answer": "Tap **Barcode** and point your camera at the package.\n\nWon't scan, or not found? Take a photo of the **nutrition label** instead. Wrong numbers on a product? Open its options and tap **Fix this product**. We use your version from then on."
     },
     {
      "id": "custom-food",
      "title": "Enter a food yourself",
      "question": "How do I enter a food myself?",
      "subsection": "Log",
      "answer": "While logging, tap **Search**, then **Enter it yourself**. Add the name and the nutrition you know: calories, protein, carbs, fat and any vitamins or minerals.\n\nOnce logged, it shows up under **Saved** so you can use it again."
     },
     {
      "id": "change-units",
      "title": "Log in grams, cups or ounces",
      "question": "Can I log in grams, cups or ounces?",
      "subsection": "Log",
      "answer": "Yes. Tap the amount on a food and pick another unit, then enter how much you had. Kygo works out the nutrition for that amount.\n\nYou can also say it when you log: \"39 g of cereal\"."
     },
     {
      "id": "saved-meals",
      "title": "Save a meal for next time",
      "question": "How do I save a meal?",
      "subsection": "Log it again",
      "answer": "On the **Meals** card (Today or Food), tap **Save meal**, then tap the bookmark next to the meal you want. It needs at least two foods. You can also save while logging: tap the bookmark and choose **Save as meal**.\n\nTo log it again, tap **Saved** and open the **Meals** tab. A saved meal shows as one row in your day. Tap the row to see or change its foods."
     },
     {
      "id": "quick-add-tabs",
      "title": "Find your saved foods",
      "question": "What's under Saved?",
      "subsection": "Log it again",
      "answer": "Foods you can log again in a tap, in four tabs:\n- **Recent**: what you logged lately\n- **Frequent**: what you log most\n- **Favorites**: foods you marked as favorites\n- **Meals**: your saved meals\n\nTap a row to add it. The **+** next to a meal on Today or Food opens the same list."
     },
     {
      "id": "favorite-a-food",
      "title": "Favorite a food",
      "question": "How do I favorite a food?",
      "subsection": "Log it again",
      "answer": "Swipe left on a food in your log and tap **Favorite**. While logging, you can also tap the bookmark and choose **Favorite foods**.\n\nFind them again under **Saved**, in the **Favorites** tab. To remove one, swipe left on it there and tap **Delete**. Your past logs stay."
     },
     {
      "id": "repeat-foods",
      "title": "Repeat a food on set days",
      "question": "Can I set foods to repeat?",
      "subsection": "Log it again",
      "answer": "Yes. A repeat is a food or saved meal you eat on set days, like oatmeal every weekday.\n\nOpen a food you logged and tap **Repeat**, or swipe left on a row under **Saved**. Pick the amount, meal, time and days.\n\nOn those days it waits in your meal on Today and Food. Tick it to log it, or turn on **Log it for me** and Kygo logs it at its time."
     },
     {
      "id": "copy-meals-days",
      "title": "Copy a meal to another day",
      "question": "How do I copy a meal or food to another day?",
      "subsection": "Log it again",
      "answer": "- **Empty meal?** Tap **Copy from yesterday**. If you skipped that meal yesterday, we offer the last day you logged it.\n- **One food:** swipe left and tap **Copy**, then pick the days and the meal.\n- **Several foods:** hold a food to start selecting, tap the others, then tap **Copy**.\n\nYou can copy to several days at once.\n\nEat it on the same days every week? Set up a **repeat** instead."
     },
     {
      "id": "edit-delete-entry",
      "title": "Change, move or delete a food",
      "question": "How do I change, move or delete a food?",
      "subsection": "Change or fix",
      "answer": "- **Change it**: tap the food to edit its amount, unit, meal or nutrition\n- **Move, copy or delete it**: swipe left on it\n- **Several at once**: hold a food, tap the others, then pick **Copy**, **Move** or **Delete**. Tap a meal's header to select the whole meal\n\nMade a mistake? Tap **Undo** in the message that appears."
     },
     {
      "id": "log-past-food",
      "title": "Log food for yesterday",
      "question": "How do I log food for yesterday?",
      "subsection": "Change or fix",
      "answer": "Any of these work:\n- Say when you ate it: \"a sandwich for lunch yesterday\"\n- Tap the time while logging and pick another time or day\n- On the **Food** tab, go to a past day and log from there\n\nA library photo from today or yesterday uses the time it was taken."
     },
     {
      "id": "ai-got-it-wrong",
      "title": "Correct a wrong food or amount",
      "question": "The food or the numbers are wrong. How do I fix it?",
      "subsection": "Change or fix",
      "answer": "**Before you log:** tap the food's name to see other matches or search for the right one. Tap the amount to change it.\n\n**After you log:** tap the food and edit anything, including its nutrition.\n\n**A scanned product is wrong?** Open its options and tap **Fix this product**. We use your version from then on."
     },
     {
      "id": "cant-find-food",
      "title": "Can't find a food",
      "question": "I can't find my food or restaurant meal",
      "subsection": "Change or fix",
      "answer": "- Use fewer words: \"chicken breast\" instead of \"organic free range chicken breast\"\n- Add the brand or restaurant: \"Chobani Greek yogurt\", \"Panera turkey sandwich\"\n- Scan the **barcode** or take a photo of the **nutrition label**\n- Log a homemade dish by its ingredients\n\nKnow the calories already? Tap **Search**, then **Enter it yourself**."
     },
     {
      "id": "accuracy-tips",
      "title": "Get more accurate numbers",
      "question": "How do I get the most accurate numbers?",
      "subsection": "Change or fix",
      "answer": "- Check the amount first. It matters more than anything else\n- Weigh food when you can, and log it in grams\n- Say if it was **cooked or raw**. 100 g of dry rice is far more food than 100 g of cooked rice\n- Name the brand, and mention oil, butter and sauces\n- For packaged food, use the barcode or the nutrition label"
     },
     {
      "id": "voice-not-working",
      "title": "The microphone isn't working",
      "question": "The microphone isn't working",
      "subsection": "Change or fix",
      "answer": "Check that Kygo may use the microphone:\n- **iPhone**: Settings → Kygo → turn on **Microphone** and **Speech Recognition**\n- **Android**: Settings → Apps → Kygo → Permissions → Microphone → Allow\n\nThen close Kygo and open it again."
     },
     {
      "id": "import-from-apple-health",
      "title": "Bring in food from another app",
      "question": "Can I bring in food from Cronometer, MyFitnessPal or Lose It?",
      "subsection": "From other apps",
      "answer": "Yes, if that app shares nutrition with **Apple Health** (iPhone) or **Health Connect** (Android).\n\nIn Kygo, go to **Settings → Device Connections**, open Apple Health or Health Connect, and tap **Enable Nutrition Import**. We bring in the last 30 days, then keep it up to date.\n\nIt counts toward your day. Apple Health food shows as one daily total under the other app's name. Health Connect food goes under the right meal when the other app says which meal it was."
     },
     {
      "id": "hide-imported-day",
      "title": "Hide or stop imported food",
      "question": "How do I hide or stop imported food?",
      "subsection": "From other apps",
      "answer": "**Hide one entry:** swipe left on it and tap **Hide**. It stops counting toward your day. Swipe again and tap **Restore** to bring it back. This helps when you logged the same meal in both apps.\n\n**Stop importing:** go to **Settings → Device Connections**, open Apple Health or Health Connect, and tap **Disable Nutrition Import**. What's already in your log stays."
     }
    ]
   },
   {
    "id": "more-logging",
    "icon": "medkit-outline",
    "title": "Supplements, water, weight",
    "questions": [
     {
      "id": "track-supplements",
      "title": "Add and log supplements",
      "question": "How do I add and log supplements?",
      "subsection": "Supplements",
      "icons": [
       "add-outline",
       "checkmark-circle-outline",
       "pencil-outline",
       "time-outline"
      ],
      "answer": "- **Add one**: tap **Supplements** on Today, then **Add a supplement**. Scan it, photograph the label or type the name\n- **Tick it when you take it**: tap the circle next to it\n- **Change your list**: tap the pencil next to the title to change, pause, remove or reorder\n- **Look back**: **History** shows past weeks\n\nOn newer accounts, supplements are part of Kygo Pro."
     },
     {
      "id": "supplements-in-micros",
      "title": "Supplements and your nutrients",
      "question": "Do supplements count toward my nutrients?",
      "subsection": "Supplements",
      "answer": "Yes. Your vitamins and minerals add up food and supplements, and each one shows how much came from supplements. Correlations use both too.\n\nCalories and macros come from food only."
     },
     {
      "id": "hydration-tracking",
      "title": "Log water",
      "question": "How do I log water?",
      "subsection": "Water and weight",
      "answer": "Use the buttons on the **Hydration** card on Today. Water logged there and drinks you log as food, like coffee, tea, milk or juice, both count toward your total.\n\nSet your daily goal, and ounces or milliliters, in **Settings → Food & Body → Daily targets**, under **Water**."
     },
     {
      "id": "log-weight",
      "title": "Log your weight",
      "question": "How do I log my weight?",
      "subsection": "Water and weight",
      "answer": "On **Today**, tap **Log Weight** on the weight card and enter it. The card shows your history over 7, 30 or 90 days, or all of it.\n\nWeight from **Apple Health**, **Health Connect** and **Garmin** comes in on its own. If you enter one yourself, yours is used for that day."
     },
     {
      "id": "track-workouts",
      "title": "Log a workout",
      "question": "How do I log a workout?",
      "subsection": "Workouts and fasting",
      "answer": "Tap **Workout** in the quick buttons on Today and type something like \"30 min run\", or pick an activity.\n\nWorkouts from your wearables show up on their own, on the **Exercise** card on Today."
     },
     {
      "id": "workout-twice",
      "title": "Remove a wrong or double workout",
      "question": "A workout is wrong or shows twice",
      "subsection": "Workouts and fasting",
      "answer": "Tap the workout on the **Exercise** card and choose **Remove from my day**. It stays removed after the next sync. This can happen when two apps record the same workout."
     },
     {
      "id": "fasting",
      "title": "Set a fasting schedule",
      "question": "Can I set a fasting schedule?",
      "subsection": "Workouts and fasting",
      "answer": "Yes. Go to **Settings → Food & Body → Meal times** and pick a schedule under **Fasting**, like 16:8, and the time your eating window opens. Today then shows when your window opens and closes."
     }
    ]
   },
   {
    "id": "nutrition-targets",
    "icon": "flag-outline",
    "title": "Goals and nutrients",
    "questions": [
     {
      "id": "how-targets-calculated",
      "title": "How your targets are set",
      "question": "How are my calories and macros set?",
      "subsection": "Your targets",
      "icons": [
       "calculator-outline",
       "options-outline",
       "body-outline"
      ],
      "answer": "- **Worked out for you**: from your age, weight, height, sex, workouts, weight goal and diet\n- **Want your own numbers?** Choose **I'll set them** in **Daily targets**\n- **Look wrong?** Check your height, weight and birthday under **Body**, and your workouts and goal in **Daily targets**"
     },
     {
      "id": "custom-targets",
      "title": "Set your own targets",
      "question": "Can I set my own calorie and macro targets?",
      "subsection": "Your targets",
      "answer": "Yes. Go to **Settings → Food & Body → Daily targets** and choose **I'll set them**. Then enter your calories, protein, carbs and fat.\n\nWe leave your numbers alone until you switch back to **Kygo works it out**."
     },
     {
      "id": "update-profile",
      "title": "Change your goal, height or units",
      "question": "How do I change my weight goal, height or units?",
      "subsection": "Your targets",
      "answer": "Height, weight, birthday and units are in **Settings → Food & Body → Body**. Your weight goal, workouts and diet are in **Daily targets**, right next to it.\n\nYour targets update when you change these, unless you set your own."
     },
     {
      "id": "diet-types",
      "title": "Change your diet",
      "question": "How do I change my diet?",
      "subsection": "Your targets",
      "answer": "Balanced, Mediterranean, Low carb, Keto, Paleo, Vegetarian, Vegan or something else. Pick one in **Settings → Food & Body → Daily targets**, under **Diet**.\n\nYour diet changes your split of protein, carbs and fat. It never stops you logging a food."
     },
     {
      "id": "workout-calories",
      "title": "Eat back workout calories",
      "question": "Can workouts raise my calorie goal?",
      "subsection": "Your targets",
      "answer": "Yes. Turn on **Add calories burned** in **Settings → Food & Body → Daily targets**. Your day then starts at a rest day goal and goes up as you move and work out."
     },
     {
      "id": "change-meal-times",
      "title": "Change your meal times",
      "question": "How do I change my meal times or add snacks?",
      "subsection": "Your targets",
      "answer": "In **Settings → Food & Body → Meal times**, tap a meal to set its hours and days. You can also add snacks. Kygo uses these times to put foods in the right meal."
     },
     {
      "id": "nutrients-tracked",
      "title": "Nutrients Kygo tracks",
      "question": "Which nutrients does Kygo track?",
      "subsection": "Nutrients",
      "answer": "**Macros:** calories, protein, carbs, fat, fiber, sugar, saturated fat, trans fat, net carbs, cholesterol\n**Minerals:** sodium, potassium, magnesium, calcium, iron, zinc, phosphorus, copper, manganese, selenium\n**Vitamins:** A, B1, B2, B3, B5, B6, B12, C, D, E, K, folate\n**Other:** caffeine, alcohol\n\nThese come from the food database, so you don't have to enter anything extra."
     },
     {
      "id": "nutrient-sources",
      "title": "See which foods a nutrient came from",
      "question": "Which foods did a nutrient come from?",
      "subsection": "Nutrients",
      "answer": "On the **Food** tab, tap a nutrient, like protein, iron or fiber. You'll see that day's total and every food and supplement that added to it, highest first."
     },
     {
      "id": "nutrient-over-time",
      "title": "See a nutrient over time",
      "question": "How do I see a nutrient over weeks or months?",
      "subsection": "Nutrients",
      "answer": "Open **Trends** and tap the nutrient's tile, then pick 7, 30 or 90 days to see your average. Not there yet? Tap **Edit** on the Nutrition group and add it."
     },
     {
      "id": "macros-dont-add-up",
      "title": "Macros don't add up to calories",
      "question": "Why don't my macros add up to my calories?",
      "subsection": "Nutrients",
      "answer": "A small gap is normal. Labels round their numbers, fiber has fewer calories than other carbs, and alcohol has calories but isn't protein, carbs or fat.\n\nA big gap on one food usually means its numbers are wrong. Tap it to fix them."
     }
    ]
   },
   {
    "id": "wearables-sync",
    "icon": "watch-outline",
    "title": "Devices and sync",
    "questions": [
     {
      "id": "supported-devices",
      "title": "Devices that work with Kygo",
      "question": "Which wearables do you support?",
      "subsection": "Connect",
      "answer": "- **Oura Ring**: sleep, readiness, activity, HRV, temperature\n- **Apple Health** (iPhone): steps, heart rate, sleep, workouts, weight and what other apps write to it\n- **Health Connect** (Android): the same idea for Android, from Samsung Health, Fitbit, Oura, WHOOP and more\n- **Google Health** (Fitbit): sleep, heart rate, HRV, activity, workouts\n- **Garmin**: sleep, activity, heart rate, workouts, weight\n- **Polar**: sleep, Nightly Recharge, heart rate, activity, workouts\n- **WHOOP**: strain, recovery, HRV, resting heart rate, sleep"
     },
     {
      "id": "connect-device",
      "title": "Connect a device",
      "question": "How do I connect a device?",
      "subsection": "Connect",
      "search": "oura garmin polar whoop",
      "answer": "Go to **Settings → Device Connections**, tap your device, then **Connect**.\n- **Oura, Google Health, Garmin, Polar and WHOOP**: sign in with the account your device uses\n- **Apple Health**: allow the data you want to share\n- **Health Connect**: allow Kygo in the Health Connect app\n\nWe then bring in your recent history."
     },
     {
      "id": "fitbit-google-transition",
      "title": "Where Fitbit went",
      "question": "Where did Fitbit go?",
      "subsection": "Connect",
      "answer": "Fitbit now runs on **Google Health**, so that's its name in Kygo. It brings in the same sleep, heart rate, HRV, activity and workouts.\n\nConnected before the change? Go to **Settings → Device Connections → Google Health**, tap **Reconnect** and sign in with the Google account tied to your Fitbit. Your history stays."
     },
     {
      "id": "multiple-devices",
      "title": "Use more than one device",
      "question": "What if I have more than one device?",
      "subsection": "Connect",
      "answer": "Connect as many as you want. When two devices report the same thing, Kygo uses one of them so nothing is counted twice. A ring or band comes first for sleep and recovery, your phone comes first for steps, and a direct connection beats the phone's copy of the same data.\n\nEach tile on **Trends** shows which device its number came from.\n\nYou can't pick the order yourself yet. To use only one device for sleep, disconnect the other."
     },
     {
      "id": "disconnect-device",
      "title": "Disconnect a device",
      "question": "How do I disconnect a device?",
      "subsection": "Connect",
      "search": "oura garmin polar whoop",
      "answer": "Go to **Settings → Device Connections**, tap the device, then **Disconnect**. New data stops coming in, and your history stays. You can reconnect any time."
     },
     {
      "id": "sync-frequency",
      "title": "How often data syncs",
      "question": "How often does my data sync?",
      "subsection": "Sync",
      "search": "oura garmin polar whoop",
      "answer": "- **Garmin**, **Polar** and **WHOOP**: within minutes of your device syncing with its own app\n- **Oura** and **Google Health**: once a day on their own\n- **Apple Health**: when you open Kygo, and in the background\n- **Health Connect**: when you open Kygo, and in the background when your phone allows it\n\nYour device has to sync with its own app first, so keep that app installed.\n\nWant it now? Open the device in **Settings → Device Connections** and tap **Sync Now**."
     },
     {
      "id": "nutrition-writeback",
      "title": "Send food to Apple Health or Health Connect",
      "question": "Can Kygo send my food to Apple Health or Health Connect?",
      "subsection": "Sync",
      "answer": "Yes. Go to **Settings → Device Connections**, open Apple Health or Health Connect, and tap **Enable Write to Apple Health** or **Enable Write to Health Connect**. Kygo then saves your daily calories, macros and water there, so other apps can use them.\n\nOn newer accounts this is part of Kygo Pro."
     },
     {
      "id": "data-not-showing",
      "title": "My data isn't showing",
      "question": "My sleep, heart rate or activity isn't showing",
      "subsection": "Fix a problem",
      "search": "oura garmin polar whoop",
      "answer": "Try these in order:\n- Open the device's own app and check it has synced. If the data isn't there, we can't see it either\n- Go to **Settings → Device Connections**, open your device and tap **Sync Now**\n- **Apple Health**: on your iPhone, check Settings → Privacy & Security → Health → Kygo\n- **Health Connect**: open the Health Connect app and check that both Kygo and the app the data comes from are allowed\n- Just connected? The first sync can take a few minutes"
     },
     {
      "id": "wearable-wont-connect",
      "title": "My device won't connect",
      "question": "My device won't connect",
      "subsection": "Fix a problem",
      "search": "oura garmin polar whoop",
      "answer": "- Sign in with the same account your device uses\n- Open the device's own app and check it has synced\n- In **Settings → Device Connections**, disconnect the device and connect it again\n- **Fitbit**: use the Google account tied to it, under **Google Health**\n- **Polar**: if you see a consent error, accept Polar's data-sharing consents in your Polar account"
     },
     {
      "id": "numbers-differ",
      "title": "A number is different from my device",
      "question": "Why is my number different from my device's app?",
      "subsection": "Fix a problem",
      "answer": "- **It may have changed since.** Devices often update a night or a day after the first sync. Tap **Sync Now** in **Settings → Device Connections**\n- **It may come from another device.** Each tile on Trends shows which one it used\n- **Scores aren't the same everywhere.** Each company works out its own sleep score, so Oura and Apple won't match"
     },
     {
      "id": "what-is-health-connect",
      "title": "What Health Connect is",
      "question": "What is Health Connect?",
      "subsection": "Fix a problem",
      "answer": "**Health Connect** is Android's version of Apple Health: one place where Samsung Health, Fitbit, Cronometer, MyFitnessPal, Oura, WHOOP and other apps share data. Kygo connects to it once and reads what those apps wrote.\n\nIt's built in from Android 14. On older phones, install it from Google Play.\n\nAn app's data isn't showing up? Open that app's settings and turn on sharing with Health Connect. Many apps leave it off."
     },
     {
      "id": "health-connect-missing-data",
      "title": "Health Connect data is missing",
      "question": "Some data is missing from Health Connect",
      "subsection": "Fix a problem",
      "answer": "Usually the other app isn't sharing it. Many apps send only some of what they track to Health Connect. WHOOP, for example, leaves out HRV.\n\nTo check, open the **Health Connect app**, go to its data and pick the metric. If your app isn't listed there, it isn't sharing it.\n\nKygo also doesn't read all-day heart rate, SpO2 or VO2 max from Health Connect.\n\n**What helps:** if you have an Oura, Fitbit, Garmin, Polar or WHOOP, connect it to Kygo directly in **Settings → Device Connections**. You'll get more that way."
     },
     {
      "id": "polar-devices",
      "title": "How Polar works",
      "question": "How does Polar work?",
      "subsection": "Fix a problem",
      "answer": "Any Polar watch, **Polar Loop** or **Polar 360** that syncs to the **Polar Flow** app works. Sync it with Polar Flow first, then the data reaches Kygo.\n\nYou get sleep and Polar's sleep score, **Nightly Recharge**, heart rate, steps, calories, workouts and cardio load.\n\nPolar has no readiness score. Kygo's **Readiness** number is worked out from your Nightly Recharge."
     }
    ]
   },
   {
    "id": "insights",
    "icon": "analytics-outline",
    "title": "Trends and Correlations",
    "questions": [
     {
      "id": "trends-screen",
      "title": "Use Trends",
      "question": "How do I use Trends?",
      "subsection": "Trends",
      "answer": "The numbers you follow, in two groups: **Nutrition** and **Health**. Each tile shows the latest value, a small chart and the device it came from. Nutrition tiles show your average per day you logged food.\n\n- **Change the days:** pick **7D**, **30D** or **90D** at the top\n- **Add or remove tiles:** tap **Edit** on a group, or hold a tile\n- **See more:** tap a tile for its full chart, your average, and your highest and lowest"
     },
     {
      "id": "trends-colors",
      "title": "What the colors and arrows mean",
      "question": "What do the colors and arrows mean?",
      "subsection": "Trends",
      "icons": [
       "dot-success",
       "dot-error",
       "arrow-up-outline"
      ],
      "answer": "Most days have no color. That's a normal day for you.\n- **Green**: clearly better than your usual\n- **Red**: clearly worse than your usual\n- **Arrow**: your latest number is clearly above or below your usual\n\nYour usual comes from your last 30 days and needs 21 days of readings first.\n\nToday's totals have no color because the day isn't over. Neither do things like bedtime, with no better or worse side.\n\nOn your food targets, **green** is on track, **yellow** is a little off and **red** is well off."
     },
     {
      "id": "what-are-correlations",
      "title": "What correlations are",
      "question": "What are correlations?",
      "subsection": "Correlations",
      "answer": "Patterns between what you do and how your body responds. For example, \"you sleep deeper on nights you get enough magnesium\" or \"late caffeine pushes back when you fall asleep\".\n\nCorrelations are part of **Kygo Pro**."
     },
     {
      "id": "when-insights-appear",
      "title": "How long until you see something",
      "question": "How long until I see something?",
      "subsection": "Correlations",
      "icons": [
       "create-outline",
       "bulb-outline",
       "nutrition-outline",
       "watch-outline"
      ],
      "answer": "- **Days 1 to 3**: we collect your food and wearable data\n- **Day 4**: your first patterns appear on the **Correlation** tab, for things like alcohol, caffeine, protein and calories\n- **Day 7**: vitamins, minerals and meal timing join in\n- **Day 15**: more of your wearable's metrics\n\nEarly patterns describe only those few days. They get stronger labels as they keep holding up on new days.\n\nLogging every day, even roughly, helps more than a few perfect days."
     },
     {
      "id": "correlation-screen",
      "title": "What's on the Correlation tab",
      "question": "What's on the Correlation tab?",
      "subsection": "Correlations",
      "answer": "- **Experiment**: the one you're running, its result, or one to try\n- **A quick question**: rate how you feel from 1 to 5. It fills in your goal's chart, even without a wearable\n- **What helps and hurts**: a tab for each goal, with the habits, foods and supplements that move it\n- **All findings**: everything Kygo has found\n\nTap **Progress** to see how each goal is going and choose which ones show."
     },
     {
      "id": "how-to-use-insights",
      "title": "Read a finding",
      "question": "How do I read a finding?",
      "subsection": "Correlations",
      "icons": [
       "trending-up-outline",
       "restaurant-outline",
       "shield-checkmark-outline",
       "bulb-outline"
      ],
      "answer": "Tap it to see:\n- **What it does**: and whether it shows up the same day, the next day or later\n- **What's behind it**: the foods, meals or workouts it came from\n- **How sure is this**: how well it holds up in your own days, and what studies say\n- **What to try**: a next step you can take\n\nTreat an early finding as a hint. The easiest way to test one is an **experiment**."
     },
     {
      "id": "what-are-experiments",
      "title": "Run an experiment",
      "question": "How do experiments work?",
      "subsection": "Correlations",
      "answer": "Pick one small change on the **Correlation** tab, like a 10 minute walk after lunch, and Kygo shows what it did for you. Most run **4 days**.\n- **Each day**: the card asks if you did it. Kygo fills it in when your log or wearable already shows it\n- **Missed a day?** Tap **No** and most experiments move that day to tomorrow\n- **Your result**: it shows on the same card\n\nYou can run up to three at once and pause any of them."
     },
     {
      "id": "no-correlations-yet",
      "title": "I don't see any correlations",
      "question": "Why don't I see any correlations?",
      "subsection": "Correlations",
      "answer": "You need three things:\n- **At least 4 days of logging**: rough logging counts\n- **Health data**: from a connected wearable\n- **Kygo Pro**\n\nHave all three? Check that your food shows on the **Food** tab and your wearable's numbers show on **Trends**. If they do and nothing appears, message us through **Settings → Contact Support**."
     }
    ]
   },
   {
    "id": "using-app",
    "icon": "phone-portrait-outline",
    "title": "App and reminders",
    "questions": [
     {
      "id": "notifications",
      "title": "Change reminders and alerts",
      "question": "How do I change my reminders and alerts?",
      "subsection": "Reminders",
      "answer": "Go to **Settings → Notifications**. You can turn each of these on or off:\n- **Meal reminders**, with a time for each meal\n- **Smart meal reminders**, skipped when you've already logged that meal\n- **New insight alerts**\n- **Wearable reconnect alerts**, when a device stops syncing\n- **Support replies**\n- **Offers**\n- **Supplement reminders**\n- **Weigh in reminder**\n- **Weekly email report**, sent every Monday"
     },
     {
      "id": "food-logging-streak",
      "title": "How your streak works",
      "question": "How does my streak work?",
      "subsection": "Reminders",
      "answer": "It counts the days in a row you logged at least one meal. You'll find it in the greeting at the top of **Today**.\n\nWant a nudge? Turn on **Smart meal reminders** in **Settings → Notifications**. They're skipped when you've already logged that meal."
     },
     {
      "id": "widgets",
      "title": "Add a widget",
      "question": "How do I add a widget?",
      "subsection": "Your phone",
      "answer": "The steps for your phone are in **Settings → Widgets & shortcuts**.\n\nWidgets let you start a log from your Home Screen, and iPhone also has a Lock Screen button and a Control Center button."
     },
     {
      "id": "dark-mode",
      "title": "Turn on dark mode",
      "question": "How do I turn on dark mode?",
      "subsection": "Your phone",
      "answer": "Tap **Settings → Dark Mode** to switch between:\n- **System**: follows your phone\n- **Light**\n- **Dark**"
     },
     {
      "id": "app-slow-crash",
      "title": "The app is slow or crashes",
      "question": "The app is slow or keeps crashing",
      "subsection": "Get help",
      "answer": "- Close the app fully and open it again\n- Update to the latest version in the App Store or Google Play\n- Check your internet connection\n- Restart your phone\n\nStill happening? Message us through **Settings → Contact Support** and tell us which screen you were on."
     },
     {
      "id": "contact-support",
      "title": "Message us",
      "question": "How do I contact support?",
      "subsection": "Get help",
      "answer": "Go to **Settings → Contact Support** and write us a message. Tell us what happened and what you expected, and add screenshots if you have them.\n\nA real person reads every message and usually replies within a few hours. You'll find the reply in the same place."
     }
    ]
   },
   {
    "id": "account-privacy",
    "icon": "person-outline",
    "title": "Plan and account",
    "questions": [
     {
      "id": "subscription",
      "title": "What's in Kygo Pro",
      "question": "What's in Kygo Pro?",
      "subsection": "Your plan",
      "answer": "**Kygo Pro** covers:\n- **Logging** by photo, text, voice, barcode and search, plus saved foods and supplements\n- **Correlations**: what helps and hurts your sleep, HRV, recovery and energy\n- **Experiments**: test one small change and see what it did for you\n- **Health reports** and sending your nutrition to Apple Health or Health Connect\n\n**Newer accounts** need Pro to log. Some include 10 free photo logs to start.\n\n**Older accounts** keep what was free when they joined: text, voice and barcode logging stay free, and accounts from before July 2026 also keep free photo logging, supplement logging and health reports.\n\nTo see your plan, go to **Settings → Subscription**."
     },
     {
      "id": "free-trial",
      "title": "Free trial",
      "question": "Is there a free trial?",
      "subsection": "Your plan",
      "answer": "New customers get a free trial on the **annual** plan. The app shows how long it is, and the price after it, before you start. The monthly plan has no trial."
     },
     {
      "id": "charged",
      "title": "Why you were charged",
      "question": "Why was I charged?",
      "subsection": "Your plan",
      "answer": "- **You picked the monthly plan.** Only the annual plan has a free trial. Monthly starts right away\n- **Your trial ended.** It turns into the annual plan unless you cancel before it ends\n- **You had a trial before.** Trials are for new customers\n- **You have two plans.** Buying Lifetime doesn't stop an older plan, so cancel that one yourself\n\nStill doesn't look right? Message us through **Settings → Contact Support**."
     },
     {
      "id": "manage-subscription",
      "title": "Manage or cancel your plan",
      "question": "How do I manage or cancel my subscription?",
      "subsection": "Your plan",
      "answer": "It depends on where you subscribed:\n- **iPhone**: phone Settings → your name → Subscriptions\n- **Android**: Google Play → Payments & subscriptions → Subscriptions\n- **Web**: Settings → Subscription → **Manage subscription**\n\nYou keep Pro until the end of the time you paid for."
     },
     {
      "id": "refunds",
      "title": "Get a refund",
      "question": "How do I get a refund?",
      "subsection": "Your plan",
      "answer": "It depends on where you paid:\n- **iPhone**: ask Apple at reportaproblem.apple.com\n- **Android**: ask through Google Play\n- **Web**: message us through **Settings → Contact Support** and we'll handle it"
     },
     {
      "id": "change-email-name",
      "title": "Change your email or name",
      "question": "How do I change my email or name?",
      "subsection": "Your account",
      "answer": "Change your name in **Settings → Account**. To change your email, message us through **Settings → Contact Support** and we'll do it for you."
     },
     {
      "id": "reset-password",
      "title": "Reset or change your password",
      "question": "How do I reset or change my password?",
      "subsection": "Your account",
      "answer": "**Forgot it?** Tap **Forgot password?** on the sign-in screen and enter your email. We'll send you a code to enter on the next screen. No email after a few minutes? Check your spam folder and that you used the email you signed up with.\n\n**Signed in already?** Change it in **Settings → Account**.\n\nIf you signed up with Google or Apple, there's no password. Use that button to sign in."
     },
     {
      "id": "delete-account",
      "title": "Delete your account",
      "question": "How do I delete my account?",
      "subsection": "Your account",
      "answer": "Go to **Settings → Privacy & Data → Delete Account** and confirm. We remove all your data within 30 days, and it can't be undone.\n\nThis doesn't stop a subscription you bought in the App Store or Google Play. Cancel that there first."
     },
     {
      "id": "data-collected",
      "title": "What we collect",
      "question": "What data do you collect about me?",
      "subsection": "Your data",
      "answer": "- **Your account**: name, email and password\n- **Your profile**: age, height, weight and goals\n- **What you log**: food, supplements, workouts, water and weight\n- **Wearable data** from devices you connect\n- **App usage and crash reports**, so we can fix problems\n\nThe full list is in **Settings → Privacy & Data → Privacy Policy**."
     },
     {
      "id": "third-party-sharing",
      "title": "How we share your data",
      "question": "Do you share or sell my data?",
      "subsection": "Your data",
      "answer": "We never sell your data, and your health, food and wearable data never goes to advertisers.\n\nIt's encrypted on its way to our servers and kept in a private database.\n\nSome services help us run the app. The **Privacy Policy** lists each one and what it gets: **Settings → Privacy & Data → Privacy Policy**."
     },
     {
      "id": "export-data",
      "title": "Export your data",
      "question": "Can I export my data?",
      "subsection": "Your data",
      "answer": "Two ways.\n\n**Health report (in the app):** go to **Settings → Privacy & Data → Health Report**, pick 7, 30, 90 days or a custom period, and share or download a PDF of your daily nutrition totals, supplements, workouts, sleep and recovery, and weight. It is made for handing to a nutritionist or coach. In **Settings → Notifications** you can also have last week's report emailed to you every Monday. Health reports are part of Pro on newer accounts.\n\n**Complete account export:** reach out through **Settings → Contact Support** and ask for a data export. We'll send you a complete, machine-readable export of your account."
     }
    ]
   }
  ];

  const GUIDES = [
   {
    "question": "how-to-log",
    "title": "Log your first meal",
    "cover": "first-meal-cover.jpg",
    "steps": [
     {
      "title": "Tap “What did you eat?”",
      "text": "It’s on Today and Food. The green + opens it from any screen.",
      "image": "first-meal-1.jpg"
     },
     {
      "title": "Say what you had",
      "text": "Type it the way you’d say it, or tap the mic. Then send it.",
      "image": "first-meal-2.jpg"
     },
     {
      "title": "Check it and log",
      "text": "Change an amount if it’s off, then tap Log.",
      "image": "first-meal-3.jpg"
     }
    ]
   },
   {
    "question": "photo-logging",
    "title": "Log a meal with a photo",
    "cover": "photo-cover.jpg",
    "steps": [
     {
      "title": "Tap the camera",
      "text": "Get the whole plate in the picture. A nutrition label works too.",
      "image": "photo-1.jpg"
     },
     {
      "title": "Check the amounts",
      "text": "Use + and − or tap the unit to fix a portion. Tap a name to change the food.",
      "image": "photo-2.jpg"
     },
     {
      "title": "Tap Log",
      "text": "Your meal goes into the day.",
      "image": "photo-3.jpg"
     }
    ]
   },
   {
    "question": "saved-meals",
    "title": "Save a meal you eat often",
    "cover": "save-meal-cover.jpg",
    "steps": [
     {
      "title": "Tap “Save meal”",
      "text": "It’s on the Meals card, on Today and Food.",
      "image": "save-meal-1.jpg"
     },
     {
      "title": "Tap the bookmark",
      "text": "Pick the meal to save. It needs at least two foods.",
      "image": "save-meal-2.jpg"
     },
     {
      "title": "Name it and save",
      "text": "You can change the foods and amounts first.",
      "image": "save-meal-3.jpg"
     },
     {
      "title": "Log it next time",
      "text": "Tap Saved, open Meals, then tap + next to your meal.",
      "image": "save-meal-4.jpg"
     }
    ]
   },
   {
    "question": "repeat-foods",
    "title": "Repeat a food on set days",
    "cover": "repeat-cover.jpg",
    "steps": [
     {
      "title": "Tap a food you logged",
      "text": "Good for things like oatmeal every weekday.",
      "image": "repeat-1.jpg"
     },
     {
      "title": "Tap “Repeat”",
      "text": "It’s right under the food’s name.",
      "image": "repeat-2.jpg"
     },
     {
      "title": "Pick the days",
      "text": "Set the meal and time too. Turn on “Log it for me” and Kygo logs it at that time.",
      "image": "repeat-3.jpg"
     },
     {
      "title": "Tap “Add repeat”",
      "text": "On those days it waits in your meal for you to tick.",
      "image": "repeat-4.jpg"
     }
    ]
   },
   {
    "question": "copy-meals-days",
    "title": "Copy a food to another day",
    "cover": "copy-food-cover.jpg",
    "steps": [
     {
      "title": "Swipe left and tap “Copy”",
      "text": "For several foods, hold one, tap the others, then tap Copy.",
      "image": "copy-food-1.jpg"
     },
     {
      "title": "Pick the meal and the day",
      "text": "You can pick several days at once.",
      "image": "copy-food-2.jpg"
     },
     {
      "title": "Tap the green button",
      "text": "It says where the food is going.",
      "image": "copy-food-3.jpg"
     }
    ]
   },
   {
    "question": "edit-delete-entry",
    "title": "Change or delete a food",
    "cover": "edit-food-cover.jpg",
    "steps": [
     {
      "title": "Open the meal",
      "text": "Tap its name on the Meals card to see the foods.",
      "image": "edit-food-1.jpg"
     },
     {
      "title": "Change the amount here",
      "text": "Use + and − or tap the unit. Tap the food’s name for everything else.",
      "image": "edit-food-2.jpg"
     },
     {
      "title": "Swipe left for more",
      "text": "Copy it, move it, favorite it or delete it.",
      "image": "edit-food-3.jpg"
     }
    ]
   },
   {
    "question": "log-past-food",
    "title": "Log food for another day",
    "cover": "past-day-cover.jpg",
    "steps": [
     {
      "title": "Tap the day",
      "text": "It’s at the top of the Food tab. The arrows go back a week.",
      "image": "past-day-1.jpg"
     },
     {
      "title": "Log as usual",
      "text": "Your food goes into the day you picked.",
      "image": "past-day-2.jpg"
     }
    ]
   },
   {
    "question": "track-supplements",
    "title": "Track your supplements",
    "cover": "supplements-cover.jpg",
    "steps": [
     {
      "title": "Tap “Supplements”",
      "text": "It’s in the quick buttons on Today.",
      "image": "supplements-1.jpg"
     },
     {
      "title": "Add what you take",
      "text": "Scan the barcode, take a photo of the label or type the name.",
      "image": "supplements-2.jpg"
     },
     {
      "title": "Tick it when you take it",
      "text": "Tap the pencil at the top to change or reorder them.",
      "image": "supplements-3.jpg"
     }
    ]
   },
   {
    "question": "hydration-tracking",
    "title": "Log water",
    "cover": "water-cover.jpg",
    "steps": [
     {
      "title": "Tap “Water”",
      "text": "It’s in the quick buttons on Today.",
      "image": "water-1.jpg"
     },
     {
      "title": "Pick a size",
      "text": "Or slide the ruler to the exact amount.",
      "image": "water-2.jpg"
     },
     {
      "title": "Tap Log",
      "text": "It counts toward your daily water goal.",
      "image": "water-3.jpg"
     }
    ]
   },
   {
    "question": "custom-targets",
    "title": "Set your own targets",
    "cover": "targets-cover.jpg",
    "steps": [
     {
      "title": "Open “Daily targets”",
      "text": "It’s in Settings, under Food & Body.",
      "image": "targets-1.jpg"
     },
     {
      "title": "Choose “I’ll set them”",
      "text": "Kygo stops changing your numbers.",
      "image": "targets-2.jpg"
     },
     {
      "title": "Enter your numbers",
      "text": "They save as you go. Switch back any time.",
      "image": "targets-3.jpg"
     }
    ]
   },
   {
    "question": "nutrient-sources",
    "title": "See where a nutrient came from",
    "cover": "nutrient-cover.jpg",
    "steps": [
     {
      "title": "Tap a nutrient",
      "text": "On the Food tab, tap protein, iron, fiber or any other.",
      "image": "nutrient-1.jpg"
     },
     {
      "title": "See what added to it",
      "text": "Your foods and supplements for that day, highest first.",
      "image": "nutrient-2.jpg"
     }
    ]
   },
   {
    "question": "connect-device",
    "title": "Connect a device",
    "cover": "device-cover.jpg",
    "steps": [
     {
      "title": "Open Settings",
      "text": "Tap the gear at the top of Today.",
      "image": "device-1.jpg"
     },
     {
      "title": "Pick your device",
      "text": "They’re under Device Connections.",
      "image": "device-2.jpg"
     },
     {
      "title": "Tap Connect",
      "text": "Sign in with the account your device uses. We then bring in your recent history.",
      "image": "device-3.jpg"
     }
    ]
   },
   {
    "question": "trends-screen",
    "title": "Read your Trends",
    "cover": "trends-cover.jpg",
    "steps": [
     {
      "title": "Pick how far back",
      "text": "7, 30 or 90 days. It changes every chart below.",
      "image": "trends-1.jpg"
     },
     {
      "title": "Choose what you see",
      "text": "Tap Edit to add, remove, move or resize tiles.",
      "image": "trends-2.jpg"
     },
     {
      "title": "Tap a tile",
      "text": "See its full chart, your average, and your highest and lowest.",
      "image": "trends-3.jpg"
     }
    ]
   },
   {
    "question": "quick-buttons",
    "title": "Change your quick buttons",
    "cover": "buttons-cover.jpg",
    "steps": [
     {
      "title": "Hold any button",
      "text": "It’s the grid at the top of Today.",
      "image": "buttons-1.jpg"
     },
     {
      "title": "Tap “Edit buttons”",
      "text": "You can also swap or remove just that one.",
      "image": "buttons-2.jpg"
     },
     {
      "title": "Arrange them",
      "text": "Drag to move, tap − to remove, then tap Done.",
      "image": "buttons-3.jpg"
     }
    ]
   }
  ];

  const ICONS = {
   "add-outline": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\" d=\"M256 112v288M400 256H112\"/></svg>",
   "analytics-outline": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\" d=\"M344 280l88-88M232 216l64 64M80 320l104-104\"/><circle cx=\"456\" cy=\"168\" r=\"24\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/><circle cx=\"320\" cy=\"304\" r=\"24\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/><circle cx=\"208\" cy=\"192\" r=\"24\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/><circle cx=\"56\" cy=\"344\" r=\"24\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/></svg>",
   "arrow-back": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"48\" d=\"M244 400L100 256l144-144M120 256h292\"/></svg>",
   "arrow-up-outline": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"48\" d=\"M112 244l144-144 144 144M256 120v292\"/></svg>",
   "body-outline": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><circle fill=\"none\" stroke=\"currentColor\" stroke-miterlimit=\"10\" stroke-width=\"32\" cx=\"256\" cy=\"56\" r=\"40\"/><path fill=\"none\" stroke=\"currentColor\" stroke-miterlimit=\"10\" stroke-width=\"32\" d=\"M199.3 295.62h0l-30.4 172.2a24 24 0 0019.5 27.8 23.76 23.76 0 0027.6-19.5l21-119.9v.2s5.2-32.5 17.5-32.5h3.1c12.5 0 17.5 32.5 17.5 32.5v-.1l21 119.9a23.92 23.92 0 1047.1-8.4l-30.4-172.2-4.9-29.7c-2.9-18.1-4.2-47.6.5-59.7 4-10.4 14.13-14.2 23.2-14.2H424a24 24 0 000-48H88a24 24 0 000 48h92.5c9.23 0 19.2 3.8 23.2 14.2 4.7 12.1 3.4 41.6.5 59.7z\"/></svg>",
   "bulb-outline": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><path d=\"M304 384v-24c0-29 31.54-56.43 52-76 28.84-27.57 44-64.61 44-108 0-80-63.73-144-144-144a143.6 143.6 0 00-144 144c0 41.84 15.81 81.39 44 108 20.35 19.21 52 46.7 52 76v24M224 480h64M208 432h96M256 384V256\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/><path d=\"M294 240s-21.51 16-38 16-38-16-38-16\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/></svg>",
   "calculator-outline": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><rect x=\"112\" y=\"48\" width=\"288\" height=\"416\" rx=\"32\" ry=\"32\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/><path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\" d=\"M160.01 112H352v64H160.01z\"/><circle cx=\"168\" cy=\"248\" r=\"24\"/><circle cx=\"256\" cy=\"248\" r=\"24\"/><circle cx=\"344\" cy=\"248\" r=\"24\"/><circle cx=\"168\" cy=\"328\" r=\"24\"/><circle cx=\"256\" cy=\"328\" r=\"24\"/><circle cx=\"168\" cy=\"408\" r=\"24\"/><circle cx=\"256\" cy=\"408\" r=\"24\"/><rect x=\"320\" y=\"304\" width=\"48\" height=\"128\" rx=\"24\" ry=\"24\"/></svg>",
   "card-outline": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><rect x=\"48\" y=\"96\" width=\"416\" height=\"320\" rx=\"56\" ry=\"56\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/><path fill=\"none\" stroke=\"currentColor\" stroke-linejoin=\"round\" stroke-width=\"60\" d=\"M48 192h416M128 300h48v20h-48z\"/></svg>",
   "chatbubble-ellipses-outline": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><path d=\"M87.48 380c1.2-4.38-1.43-10.47-3.94-14.86a42.63 42.63 0 00-2.54-3.8 199.81 199.81 0 01-33-110C47.64 139.09 140.72 48 255.82 48 356.2 48 440 117.54 459.57 209.85a199 199 0 014.43 41.64c0 112.41-89.49 204.93-204.59 204.93-18.31 0-43-4.6-56.47-8.37s-26.92-8.77-30.39-10.11a31.14 31.14 0 00-11.13-2.07 30.7 30.7 0 00-12.08 2.43L81.5 462.78a15.92 15.92 0 01-4.66 1.22 9.61 9.61 0 01-9.58-9.74 15.85 15.85 0 01.6-3.29z\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-miterlimit=\"10\" stroke-width=\"32\"/><circle cx=\"160\" cy=\"256\" r=\"32\"/><circle cx=\"256\" cy=\"256\" r=\"32\"/><circle cx=\"352\" cy=\"256\" r=\"32\"/></svg>",
   "checkmark-circle-outline": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><path d=\"M448 256c0-106-86-192-192-192S64 150 64 256s86 192 192 192 192-86 192-192z\" fill=\"none\" stroke=\"currentColor\" stroke-miterlimit=\"10\" stroke-width=\"32\"/><path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\" d=\"M352 176L217.6 336 160 272\"/></svg>",
   "chevron-down": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"48\" d=\"M112 184l144 144 144-144\"/></svg>",
   "chevron-forward": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"48\" d=\"M184 112l144 144-144 144\"/></svg>",
   "close-circle": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><path d=\"M256 48C141.31 48 48 141.31 48 256s93.31 208 208 208 208-93.31 208-208S370.69 48 256 48zm75.31 260.69a16 16 0 11-22.62 22.62L256 278.63l-52.69 52.68a16 16 0 01-22.62-22.62L233.37 256l-52.68-52.69a16 16 0 0122.62-22.62L256 233.37l52.69-52.68a16 16 0 0122.62 22.62L278.63 256z\"/></svg>",
   "create-outline": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><path d=\"M384 224v184a40 40 0 01-40 40H104a40 40 0 01-40-40V168a40 40 0 0140-40h167.48\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/><path d=\"M459.94 53.25a16.06 16.06 0 00-23.22-.56L424.35 65a8 8 0 000 11.31l11.34 11.32a8 8 0 0011.34 0l12.06-12c6.1-6.09 6.67-16.01.85-22.38zM399.34 90L218.82 270.2a9 9 0 00-2.31 3.93L208.16 299a3.91 3.91 0 004.86 4.86l24.85-8.35a9 9 0 003.93-2.31L422 112.66a9 9 0 000-12.66l-9.95-10a9 9 0 00-12.71 0z\"/></svg>",
   "flag-outline": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><path d=\"M80 464V68.14a8 8 0 014-6.9C91.81 56.66 112.92 48 160 48c64 0 145 48 192 48a199.53 199.53 0 0077.23-15.77 2 2 0 012.77 1.85v219.36a4 4 0 01-2.39 3.65C421.37 308.7 392.33 320 352 320c-48 0-128-32-192-32s-80 16-80 16\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-miterlimit=\"10\" stroke-width=\"32\"/></svg>",
   "image-outline": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><rect x=\"48\" y=\"80\" width=\"416\" height=\"352\" rx=\"48\" ry=\"48\" fill=\"none\" stroke=\"currentColor\" stroke-linejoin=\"round\" stroke-width=\"32\"/><circle cx=\"336\" cy=\"176\" r=\"32\" fill=\"none\" stroke=\"currentColor\" stroke-miterlimit=\"10\" stroke-width=\"32\"/><path d=\"M304 335.79l-90.66-90.49a32 32 0 00-43.87-1.3L48 352M224 432l123.34-123.34a32 32 0 0143.11-2L464 368\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/></svg>",
   "information-circle-outline": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><path d=\"M248 64C146.39 64 64 146.39 64 248s82.39 184 184 184 184-82.39 184-184S349.61 64 248 64z\" fill=\"none\" stroke=\"currentColor\" stroke-miterlimit=\"10\" stroke-width=\"32\"/><path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\" d=\"M220 220h32v116\"/><path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-miterlimit=\"10\" stroke-width=\"32\" d=\"M208 340h88\"/><path d=\"M248 130a26 26 0 1026 26 26 26 0 00-26-26z\"/></svg>",
   "medkit-outline": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><rect x=\"32\" y=\"112\" width=\"448\" height=\"352\" rx=\"48\" ry=\"48\" fill=\"none\" stroke=\"currentColor\" stroke-linejoin=\"round\" stroke-width=\"32\"/><path d=\"M144 112V80a32 32 0 0132-32h160a32 32 0 0132 32v32M256 208v160M336 288H176\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/></svg>",
   "nutrition-outline": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><path d=\"M352 128c-32.26-2.89-64 16-96 16s-63.75-19-96-16c-64 6-96 64-96 160 0 80 64 192 111.2 192s51.94-24 80.8-24 33.59 24 80.8 24S448 368 448 288c0-96-29-154-96-160z\" fill=\"none\" stroke=\"currentColor\" stroke-miterlimit=\"10\" stroke-width=\"32\"/><path d=\"M323.92 83.14c-21 21-45.66 27-58.82 28.79a8 8 0 01-9.1-8.73 97.6 97.6 0 0128.61-59.33c22-22 46-26.9 58.72-27.85a8 8 0 018.67 8.92 98 98 0 01-28.08 58.2z\"/><ellipse cx=\"216\" cy=\"304\" rx=\"24\" ry=\"48\"/><ellipse cx=\"296\" cy=\"304\" rx=\"24\" ry=\"48\"/></svg>",
   "options-outline": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\" d=\"M368 128h80M64 128h240M368 384h80M64 384h240M208 256h240M64 256h80\"/><circle cx=\"336\" cy=\"128\" r=\"32\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/><circle cx=\"176\" cy=\"256\" r=\"32\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/><circle cx=\"336\" cy=\"384\" r=\"32\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/></svg>",
   "pencil-outline": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\" d=\"M364.13 125.25L87 403l-23 45 44.99-23 277.76-277.13-22.62-22.62zM420.69 68.69l-22.62 22.62 22.62 22.63 22.62-22.63a16 16 0 000-22.62h0a16 16 0 00-22.62 0z\"/></svg>",
   "person-outline": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><path d=\"M344 144c-3.92 52.87-44 96-88 96s-84.15-43.12-88-96c-4-55 35-96 88-96s92 42 88 96z\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/><path d=\"M256 304c-87 0-175.3 48-191.64 138.6C62.39 453.52 68.57 464 80 464h352c11.44 0 17.62-10.48 15.65-21.4C431.3 352 343 304 256 304z\" fill=\"none\" stroke=\"currentColor\" stroke-miterlimit=\"10\" stroke-width=\"32\"/></svg>",
   "phone-portrait-outline": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><rect x=\"128\" y=\"16\" width=\"256\" height=\"480\" rx=\"48\" ry=\"48\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/><path d=\"M176 16h24a8 8 0 018 8h0a16 16 0 0016 16h64a16 16 0 0016-16h0a8 8 0 018-8h24\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/></svg>",
   "restaurant-outline": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><path d=\"M57.49 47.74l368.43 368.43a37.28 37.28 0 010 52.72h0a37.29 37.29 0 01-52.72 0l-90-91.55a32 32 0 01-9.2-22.43v-5.53a32 32 0 00-9.52-22.78l-11.62-10.73a32 32 0 00-29.8-7.44h0a48.53 48.53 0 01-46.56-12.63l-85.43-85.44C40.39 159.68 21.74 83.15 57.49 47.74z\" fill=\"none\" stroke=\"currentColor\" stroke-linejoin=\"round\" stroke-width=\"32\"/><path d=\"M400 32l-77.25 77.25A64 64 0 00304 154.51v14.86a16 16 0 01-4.69 11.32L288 192M320 224l11.31-11.31a16 16 0 0111.32-4.69h14.86a64 64 0 0045.26-18.75L480 112M440 72l-80 80M200 368l-99.72 100.28a40 40 0 01-56.56 0h0a40 40 0 010-56.56L128 328\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/></svg>",
   "rocket-outline": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><path d=\"M461.81 53.81a4.4 4.4 0 00-3.3-3.39c-54.38-13.3-180 34.09-248.13 102.17a294.9 294.9 0 00-33.09 39.08c-21-1.9-42-.3-59.88 7.5-50.49 22.2-65.18 80.18-69.28 105.07a9 9 0 009.8 10.4l81.07-8.9a180.29 180.29 0 001.1 18.3 18.15 18.15 0 005.3 11.09l31.39 31.39a18.15 18.15 0 0011.1 5.3 179.91 179.91 0 0018.19 1.1l-8.89 81a9 9 0 0010.39 9.79c24.9-4 83-18.69 105.07-69.17 7.8-17.9 9.4-38.79 7.6-59.69a293.91 293.91 0 0039.19-33.09c68.38-68 115.47-190.86 102.37-247.95zM298.66 213.67a42.7 42.7 0 1160.38 0 42.65 42.65 0 01-60.38 0z\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/><path d=\"M109.64 352a45.06 45.06 0 00-26.35 12.84C65.67 382.52 64 448 64 448s65.52-1.67 83.15-19.31A44.73 44.73 0 00160 402.32\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/></svg>",
   "search-outline": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><path d=\"M221.09 64a157.09 157.09 0 10157.09 157.09A157.1 157.1 0 00221.09 64z\" fill=\"none\" stroke=\"currentColor\" stroke-miterlimit=\"10\" stroke-width=\"32\"/><path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-miterlimit=\"10\" stroke-width=\"32\" d=\"M338.29 338.29L448 448\"/></svg>",
   "shield-checkmark-outline": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\" d=\"M336 176L225.2 304 176 255.8\"/><path d=\"M463.1 112.37C373.68 96.33 336.71 84.45 256 48c-80.71 36.45-117.68 48.33-207.1 64.37C32.7 369.13 240.58 457.79 256 464c15.42-6.21 223.3-94.87 207.1-351.63z\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/></svg>",
   "time-outline": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><path d=\"M256 64C150 64 64 150 64 256s86 192 192 192 192-86 192-192S362 64 256 64z\" fill=\"none\" stroke=\"currentColor\" stroke-miterlimit=\"10\" stroke-width=\"32\"/><path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\" d=\"M256 128v144h96\"/></svg>",
   "trending-up-outline": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\" d=\"M352 144h112v112\"/><path d=\"M48 368l121.37-121.37a32 32 0 0145.26 0l50.74 50.74a32 32 0 0045.26 0L448 160\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"32\"/></svg>",
   "watch-outline": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\"><rect x=\"112\" y=\"112\" width=\"288\" height=\"288\" rx=\"64\" ry=\"64\" fill=\"none\" stroke=\"currentColor\" stroke-linejoin=\"round\" stroke-width=\"32\"/><path d=\"M176 112V40a8 8 0 018-8h144a8 8 0 018 8v72M336 400v72a8 8 0 01-8 8H184a8 8 0 01-8-8v-72\" fill=\"none\" stroke=\"currentColor\" stroke-linejoin=\"round\" stroke-width=\"32\"/></svg>"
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
  const FIX = ['data-not-showing', 'wearable-wont-connect', 'ai-got-it-wrong', 'cant-find-food', 'fitbit-google-transition', 'manage-subscription'];
  // Bold words in the app's answers that open an app screen there: here they open the matching answer.
  const WORD_LINKS = { experiment: 'what-are-experiments', repeat: 'repeat-foods', 'Kygo Pro': 'subscription' };

  // id -> { q, topic, side } for every question in both halves
  const FIND = {};
  [['help', HELP], ['about', ABOUT]].forEach(([side, topics]) => topics.forEach(topic => topic.questions.forEach(q => {
    FIND[q.id] = { q, topic, side };
  })));
  const plain = t => t.replace(/\[(.+?)\]\(.+?\)/g, '$1').replace(/\*\*/g, '');
  const esc = t => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
  const icon = (name, cls = '') => `<i class="i ${cls}" aria-hidden="true">${ICONS[name]}</i>`;
  const nameOf = q => q.title || q.question;
  const guideOf = q => GUIDES.find(g => g.question === q.id);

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

    _item([mark, w], i, first, q) {
      const cap = s => (/^i[A-Z]/.test(s) ? s : s.charAt(0).toUpperCase() + s.slice(1));
      const [, bold, colon, rest] = w.match(/^\*\*(.+?)\*\*(:?)\s*(.*)$/) || [];
      const name = first && q.icons && q.icons[i];
      let lead = '';
      if (mark !== '-') lead = `<span class="num" aria-hidden="true">${parseInt(mark, 10)}</span>`;
      else if (name) lead = `<span class="ic" aria-hidden="true">${name.startsWith('dot-') ? `<i class="dot ${name}"></i>` : icon(name)}</span>`;
      const body = bold && (colon || /[:.?]$/.test(bold) || !rest)
        ? `<strong>${esc(bold.replace(/[:.]$/, ''))}</strong> <span>${this._words(cap(rest), q.id)}</span>`
        : this._words(w, q.id);
      return `<li>${lead}<div>${body}</div></li>`;
    }

    _answer(q) {
      let out = '', list = null, lists = 0;
      const flush = () => {
        if (!list) return;
        const first = !lists++;
        out += `<ul>${list.map((it, i) => this._item(it, i, first, q)).join('')}</ul>`;
        list = null;
      };
      q.answer.split('\n').forEach(line => {
        const m = line.match(/^(-|\d+\.)\s+(.+)$/);
        if (m) { (list = list || []).push([m[1], m[2]]); return; }
        flush();
        if (line.trim()) out += `<p${lists ? ' class="small"' : ''}>${this._words(line, q.id)}</p>`;
      });
      flush();
      const g = guideOf(q);
      const steps = g ? `<div class="steps" style="--n:${g.steps.length === 4 ? 2 : Math.max(g.steps.length, 2)}" tabindex="0" role="group" aria-label="${esc(g.title)}, ${g.steps.length} steps">${g.steps.map((s, i) => `<div class="step"><img src="${this._img(s.image)}" alt="" loading="lazy"><p class="st">${i + 1}. ${esc(s.title)}</p><p>${esc(s.text)}</p></div>`).join('')}</div>` : '';
      const more = q.more ? `<div><a class="more" href="${this._href(q.more, FIND[q.more].side)}">${esc(nameOf(FIND[q.more].q))} ${icon('chevron-forward')}</a></div>` : '';
      return steps + out + more;
    }

    _img(file) {
      const base = this.getAttribute('asset-base') || 'https://kygo-health.github.io/kygo-elements/assets/help/';
      return base + file;
    }

    /** A question that opens in place. `pre` keeps search results apart from the page's own rows. */
    _row(q, h, pre = '', sub = '') {
      return `<div class="q" data-id="${pre}${q.id}"><${h} class="qh"><button class="row" type="button" aria-expanded="false" aria-controls="${pre}a-${q.id}"><span class="t">${esc(nameOf(q))}${sub ? `<small>${esc(sub)}</small>` : ''}</span>${guideOf(q) ? icon('image-outline', 'pic') : ''}${icon('chevron-down', 'end')}</button></${h}><div class="a" id="${pre}a-${q.id}" hidden>${this._answer(q)}</div></div>`;
    }

    _sideNav(topics, current) {
      return `<div class="side"><nav aria-label="Topics">${topics.map(t => `<a href="#${t.id}"${t === current ? ' class="on" aria-current="true"' : ''}>${icon(t.icon)}${t.title}</a>`).join('')}</nav>
        <div class="side-cta"><kygo-cta compact slug="${this._side === 'about' ? 'faq' : 'help'}-side" surface="faq" note=""></kygo-cta></div></div>`;
    }

    _search(v) {
      const ws = v.toLowerCase().split(/\s+/).filter(Boolean).map(w => (w.length > 4 ? w.replace(/s$/, '') : w));
      const hits = Object.values(FIND).map(f => {
        const name = `${f.q.title || ''} ${f.q.question} ${f.q.search || ''}`.toLowerCase();
        const all = `${name} ${plain(f.q.answer).toLowerCase()}`;
        return ws.every(w => all.includes(w)) ? [ws.filter(w => name.includes(w)).length, f] : null;
      }).filter(Boolean).sort((a, b) => b[0] - a[0]).map(r => r[1]);
      const part = (side, label) => {
        const l = hits.filter(f => f.side === side);
        return l.length ? `<h3 class="lab">${label}</h3><div class="card">${l.map(f => this._row(f.q, 'h4', 'r-', f.topic.title)).join('')}</div>` : '';
      };
      return `<h2 class="title">${hits.length ? `${hits.length} answer${hits.length > 1 ? 's' : ''}` : `No answers for “${esc(v)}”`}</h2>${hits.length ? part('about', 'About Kygo') + part('help', 'Using Kygo') : '<p>Try fewer words, or ask us.</p>'}`;
    }

    _bindEvents() {
      const root = this.shadowRoot, input = this.$('#s'), clear = this.$('#x');
      root.addEventListener('click', e => {
        const row = e.target.closest('button.row');
        if (row) { this._open(row.closest('.q'), row.getAttribute('aria-expanded') !== 'true'); return; }
        if (e.target.closest('#all')) { this.$('.guides').classList.remove('few'); this.$('#all').remove(); return; }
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
      const go = () => window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - nav - 16);
      cancelAnimationFrame(this._raf);
      this._raf = requestAnimationFrame(go);
    }

    /** Shows what the address names: a question, a topic, or the front of this page. */
    _show(moved) {
      let id = location.hash.slice(1);
      const f = FIND[id] && FIND[id].side === this._side ? FIND[id] : null;
      const topic = f ? f.topic : this._topics.find(t => t.id === id);
      this._clearSearch();
      this._page(topic);
      if (f) {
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
        .hero h1{font-size:clamp(32px,5vw,48px);margin-bottom:24px}
        .search{position:relative;max-width:620px;margin:0 auto}
        .search input{width:100%;height:58px;border:1.5px solid #cbd5e1;border-radius:14px;padding:0 52px;font:inherit;font-size:17px;color:var(--ink);background:#fff;outline:0;-webkit-appearance:none}
        .search input:focus{border-color:var(--ink)}.search input::placeholder{color:#64748b;opacity:1}
        .search input::-webkit-search-cancel-button{display:none}
        .search>.i{position:absolute;left:18px;top:18px;color:var(--mute);pointer-events:none}
        .search button{position:absolute;right:7px;top:7px;width:44px;height:44px;display:grid;place-items:center;color:#64748b}.search button[hidden]{display:none}
        .tabs{display:flex;justify-content:center;gap:32px;margin-top:28px}
        .tabs a{color:var(--mute);font-weight:500;font-size:17px;padding:12px 2px;border-bottom:3px solid transparent}.tabs a:hover{color:var(--ink);text-decoration:none}
        .tabs a.on{color:var(--ink);font-weight:600;border-color:var(--green)}
        .main{padding-block:44px 64px;min-height:560px}
        section+section{margin-top:48px}
        .head{display:flex;align-items:baseline;justify-content:space-between;gap:16px;margin-bottom:18px}.head h2{font-size:26px}.head button{color:var(--gtext);font-weight:600;font-size:15px;min-height:44px}
        .guides{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:18px}
        .guide{color:inherit;font-weight:400;background:#fff;border:1px solid var(--line);border-radius:20px;overflow:hidden;display:block;width:100%;transition:border-color .15s}.guide:hover{border-color:#94a3b8;text-decoration:none}
        .guide span{display:block;background:var(--line);padding:16px 16px 0}.guide img{display:block;width:100%;aspect-ratio:1.55;object-fit:cover;object-position:top;border-radius:10px 10px 0 0}
        .guide b{display:block;font-weight:600;line-height:1.3;padding:14px 16px 2px}.guide small{display:block;font-size:14px;color:var(--mute);padding:0 16px 14px}
        .guides.few .guide:nth-child(n+9){display:none}
        .card{background:#fff;border:1px solid var(--line);border-radius:20px;padding:0 22px}
        .two{display:grid;grid-template-columns:1fr 1fr;column-gap:44px}
        .row{display:flex;align-items:center;gap:16px;width:100%;min-height:60px;padding:14px 0;border-top:1px solid var(--line);font-weight:500;color:var(--ink)}
        .row:hover{text-decoration:none}.row:hover .t{color:var(--gtext)}
        .row .t{flex:1;line-height:1.35}.row small{display:block;font-weight:400;font-size:14px;color:var(--mute);margin-top:2px}
        .row>.end{width:18px;height:18px;color:#64748b;transition:transform .15s}.row>.pic{width:20px;height:20px;color:#64748b}
        .q:first-child>.qh>.row,.card>.row:first-child,.two>.row:nth-child(-n+2){border-top:0}
        .qh{font:inherit;letter-spacing:0}.q[data-open]>.qh .end{transform:rotate(180deg)}.q[data-open]>.qh .t{font-weight:600}
        .a{padding:2px 0 26px}.a[hidden]{display:none}
        .a p{max-width:68ch}.a p+p,.a ul+p,.a .steps+p{margin-top:12px}.a p+ul{margin-top:10px}
        .a ul{list-style:none;padding:0;max-width:72ch}.a li{display:flex;gap:14px;align-items:flex-start;padding:9px 0}.a li+li{border-top:1px solid var(--line)}
        .a li strong{display:block;font-weight:600}.a li div{flex:1}.a li div strong+span{color:var(--mute);font-size:15px}
        .num,.ic{flex:none;width:32px;height:32px;border-radius:10px;background:var(--page);display:grid;place-items:center;font-weight:600;font-size:14px}.ic .i{width:18px;height:18px}.dot{width:14px;height:14px;border-radius:4px;background:#ef4444}.dot-success{background:#22c55e}
        .a strong{font-weight:600}.a .small{color:var(--mute);font-size:15px}
        .steps{display:grid;grid-template-columns:repeat(var(--n),minmax(0,1fr));gap:20px;margin:4px 0 22px}
        .step img{display:block;width:100%;aspect-ratio:780/512;border-radius:14px;border:1px solid var(--line)}
        .step p{color:var(--mute);font-size:15px;line-height:1.45;margin-top:3px}.step .st{color:var(--ink);font-size:16px;font-weight:600;line-height:1.35;margin-top:12px}
        .more{display:inline-flex;align-items:center;gap:4px;margin-top:14px;min-height:32px}.more .i{width:14px;height:14px}
        .cols{display:grid;grid-template-columns:264px minmax(0,1fr);gap:40px;align-items:start}
        .side{position:sticky;top:calc(var(--kygo-nav-h,65px) + 24px);background:#fff;border:1px solid var(--line);border-radius:20px;padding:10px}.side nav{display:grid;gap:2px}
        .side-cta{border-top:1px solid var(--line);margin:10px 6px 0;padding:16px 0 8px}
        .side a{display:flex;align-items:center;gap:12px;color:var(--mute);font-weight:500;font-size:15px;line-height:1.3;padding:11px 12px;border-radius:12px}.side a:hover{color:var(--ink);text-decoration:none}.side a:hover{background:#f8fafc}.side a.on{background:var(--page);color:var(--ink);font-weight:600}.side .i{width:20px;height:20px}
        .back{display:none}
        .title{font-size:32px;margin-bottom:22px}
        .lab{font-size:18px;font-weight:600;margin:32px 0 12px}.lab.big{font-size:24px}.title+.lab,.lab.big:first-child{margin-top:0}
        .ask{display:flex;align-items:center;justify-content:space-between;gap:24px;margin-top:48px;padding-top:28px;border-top:1px solid #cbd5e1}.ask h2{font-size:22px;margin-bottom:4px}.ask p{color:var(--mute)}.ask>span{display:flex;align-items:center;gap:20px;flex:none}
        .cta{background:var(--ink);color:#fff;padding:56px 0;text-align:center}.cta h2{font-size:clamp(26px,4vw,38px);margin-bottom:22px}
        @media(max-width:820px){
         .hero{padding-top:36px}.hero h1{margin-bottom:20px}.tabs{margin-top:18px}
         .main{padding-block:30px 48px}section+section{margin-top:36px}.head h2{font-size:22px}.head{margin-bottom:12px}
         .guides{display:flex;overflow-x:auto;scroll-snap-type:x proximity;gap:12px;margin-inline:-20px;padding-inline:20px;scroll-padding-inline:20px;scrollbar-width:none}
         .guides .guide,.guides.few .guide:nth-child(n+9){display:block;flex:0 0 282px;scroll-snap-align:start}#all{display:none}
         .two{grid-template-columns:1fr}.two>.row:nth-child(2){border-top:1px solid var(--line)}
         .card{padding:0 16px}.cols{display:block}.side{display:none}
         .back{display:inline-flex;align-items:center;gap:8px;min-height:44px;color:var(--mute);font-weight:500;margin-top:-14px}.back .i{width:18px;height:18px}
         .title{font-size:28px;margin-bottom:18px}
         .steps{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;gap:12px;margin-inline:-16px;padding-inline:16px;scroll-padding-inline:16px;scrollbar-width:none}.step{flex:0 0 84%;scroll-snap-align:start}
         .ask{display:block}.ask>span{margin-top:16px;flex-wrap:wrap}
        }
      </style>
      <div class="hero"><div class="wrap"><h1>How can we help?</h1>
        <div class="search" role="search">${icon('search-outline')}<input id="s" type="search" placeholder="Search help" aria-label="Search help" autocomplete="off"><button id="x" type="button" aria-label="Clear search" hidden>${icon('close-circle')}</button></div>
        <nav class="tabs" aria-label="Help sections">${tab('about', 'About Kygo')}${tab('help', 'Using Kygo')}</nav></div></div>
      <div class="main wrap">
        <div id="results" aria-live="polite" hidden></div>
        <div id="pages">${this._pages()}</div>
        <div class="ask"><div><h2>Still stuck?</h2><p>A real person replies, usually within a few hours.</p></div><span><a href="mailto:${SUPPORT}">${SUPPORT}</a><a class="btn" href="https://www.kygo.app/contact">${icon('chatbubble-ellipses-outline')}Message us</a></span></div>
      </div>
      ${this._after()}`;
    }

    _after() { return ''; }
    _injectStructuredData() {}
  }

  /* ── /help: Using Kygo ─────────────────────────────────────────────────── */

  class KygoHelpCenter extends KygoHelpBase {
    get _side() { return 'help'; }
    get _home() { return 'topics'; }
    get _topics() { return HELP; }

    // Every topic is in the page from the start (hidden until picked), so crawlers get all of it.
    _pages() {
      const card = g => `<a class="guide" href="#${g.question}"><span><img src="${this._img(g.cover)}" alt="" loading="lazy"></span><b>${esc(g.title)}</b><small>${g.steps.length} steps</small></a>`;
      const home = `<div data-page="home">
        <section><div class="head"><h2>Show me how</h2><button id="all" type="button">See all ${GUIDES.length}</button></div><div class="guides few">${GUIDES.map(card).join('')}</div></section>
        <section><div class="head"><h2>Topics</h2></div><div class="card two">${HELP.map(t => `<a class="row" href="#${t.id}">${icon(t.icon)}<span class="t">${t.title}<small>${t.questions.length} answers</small></span>${icon('chevron-forward', 'end')}</a>`).join('')}</div></section>
        <section><div class="head"><h2>Fix a problem</h2></div><div class="card two">${FIX.map(id => `<a class="row" href="#${id}"><span class="t">${esc(nameOf(FIND[id].q))}</span>${icon('chevron-forward', 'end')}</a>`).join('')}</div></section></div>`;
      const topic = t => {
        const groups = new Map();
        t.questions.forEach(q => groups.set(q.subsection, [...(groups.get(q.subsection) || []), q]));
        return `<div data-page="${t.id}" data-topic="${t.id}" hidden><div class="cols">${this._sideNav(HELP, t)}<div><a class="back" href="#topics">${icon('arrow-back')}All topics</a><h2 class="title">${t.title}</h2>${[...groups].map(([name, qs]) => `<h3 class="lab">${name}</h3><div class="card">${qs.map(q => this._row(q, 'h4')).join('')}</div>`).join('')}</div></div></div>`;
      };
      return home + HELP.map(topic).join('');
    }

    _page(topic) {
      this.shadowRoot.querySelectorAll('[data-page]').forEach(p => { p.hidden = p.dataset.page !== (topic ? topic.id : 'home'); });
    }

    _seoText() {
      return `Kygo help center: how to use the Kygo app, with step by step picture guides. ${HELP.map(t => `${t.title}: ${t.questions.map(q => q.question).join(' ')}`).join(' ')} Contact ${SUPPORT}.`;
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
    get _home() { return 'about'; }
    get _topics() { return ABOUT; }

    _pages() {
      return `<div class="cols">${this._sideNav(ABOUT)}<div>${ABOUT.map(t => `<h2 class="lab big" data-topic="${t.id}">${t.title}</h2><div class="card">${t.questions.map(q => this._row(q, 'h3')).join('')}</div>`).join('')}</div></div>`;
    }

    // One page, so nothing to switch: a plain visit opens the first answer.
    _page(topic) { if (!topic) this._open(this.$('.q'), true); }

    _after() {
      return `<div class="cta"><div class="wrap"><h2>See what moves you.</h2><kygo-cta theme="dark" slug="faq-final" surface="faq" note="7-day free trial, then $49.99/year. Cancel anytime."></kygo-cta></div></div>`;
    }

    _seoText() {
      return `Kygo FAQ. ${ABOUT.map(t => t.questions.map(q => `${q.question} ${plain(q.answer).replace(/\n+(- )?/g, ' ')}`).join(' ')).join(' ')}`;
    }
    // FAQPage structured data is pasted in the Wix SEO panel (seo/faq-page-jsonld.json), so none is added here.
  }

  customElements.define('kygo-help-center', KygoHelpCenter);
  if (!customElements.get('kygo-faq-section')) customElements.define('kygo-faq-section', KygoFaqSection);
})();
