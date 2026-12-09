# Changelog

All notable changes to fostermethod.com. Dates are America/New_York.
Every release bumps the service-worker cache name in `sw.js` (`CACHE = 'fosterfit-vN'`) so installed PWAs refresh.

## 2026-12-09 — v39 (`fosterfit-v39`)

Two small fixes. No new features, no new content, and no change to how data is stored.

### Fixed: Load Backup could lose the imported food log
- **Load Backup** saved the backup file to the device, but the open page kept its own in-memory copy of the food log. The imported meals, custom foods, workouts and routines didn't show up until the page was reloaded.
- Worse, the next thing logged on that page (a food, or a tap on +8 oz water) saved the old in-memory copy back over the imported food log, so the imported meals were lost.
- Load Backup now reloads the page after a successful load, the same way **Load** in Sync Devices already did. Everything from the backup shows right away, and later entries are added on top of it. A short "Backup loaded" message confirms it.

### Improved: Load Backup asks before replacing existing data
- If this device already has saved data (profile, food log, workouts, weights, measurements, custom foods, routines or daily notes), Load Backup now asks "Replace the data on this device with this backup?" first, like cloud load. Cancel leaves everything as it was. On a device with nothing saved, it loads straight away.

### Fixed: Recent Entries labeled kg weights as lbs
- In Body Trends → Recent Entries, every weight was labeled "lbs", even when the profile was set to Metric (the calendar's day detail already showed kg). The list now shows kg for Metric and lbs for Imperial.

### Other
- Service worker cache bumped to `fosterfit-v39`.
- Testing: headless Chromium at 390×844 (phone). Fresh device: backup loads with no question, and meals, custom foods, workouts and routines all show after the reload. Device with data: cancel keeps the old log; accept replaces it, and logging water afterwards keeps the imported Salmon. Invalid file: still shows the error, no question. Metric list shows kg, Imperial shows lbs. No page errors. Inline scripts and sw.js pass a syntax check; HTML tags balanced; JSON-LD and manifest parse. Cloudflare Web Analytics snippet untouched.

## 2026-12-09 — v38 (`fosterfit-v38`)

Bug fixes in the Fuel Ledger and Activity Calendar. No new features, no new content, and no change to how data is stored.

### Fixed: editing a food on a past day did nothing
- The pencil on a logged food always looked the entry up in today's log. If you opened an earlier day from the Activity Calendar and tapped edit, nothing happened.
- Edit now uses the day you are viewing, the same way Remove already did. Editing today's foods is unchanged.

### Fixed: water still showed up as a food in a few places
- v37 hid water from the meal list, but **Your Staples** could still list "Water". Tapping that staple added a visible 0-calorie Water row to the meal list.
- **Save as Meal** on a day that only had water asked for a name and saved an empty 0-macro meal.
- The Activity Calendar marked a water-only day with the nutrition dot, and the day detail said "Nutrition · 0 kcal · 1 items".
- Those three now ignore water-only rows. Water totals are unchanged, and old water rows still count toward the water total.

### Fixed: Clear Today's Log deleted the day with no warning
- One tap wiped every food and the water for the day being viewed, with no confirmation and no undo.
- It now asks first ("Clear the food log and water for today? This cannot be undone."). If you are viewing an earlier day, the button reads **Clear This Day's Log** and the question names that date. An empty day just says "Nothing to clear".

### Other
- Staple buttons now escape the food name, so a custom food with a quote or & in its name can't break the button.
- Service worker cache bumped to `fosterfit-v38`.

## 2026-12-08 — v37 (`fosterfit-v37`)

Three small improvements to existing features. No new features, no new content, and no change to the `fosterfit_workouts` format.

### Improved: exercises you add in Log Session survive a reload
- Exercises (and any weight/reps you typed but haven't saved yet) used to disappear if you reloaded the page before saving a set. They are now kept in a small companion key, `fosterfit_active_exercises`, while a session is running.
- Restored on load only when a session is active. Cleared when you tap Stop Session. Adding an exercise, Copy Previous, Load Day and Load Routine still auto-start the session.

### Improved: water no longer adds rows to the meal ledger
- The +8 oz / +16 oz buttons now only add to the water total. They keep one hidden per-day tally instead of a 0-calorie "Water" row each tap.
- Days that already have old "Water (+8 oz)" rows keep their correct water totals; those rows are now hidden from the ledger. Stored format of `fosterfit_logs_v2` is unchanged.

### Improved: bigger tap targets on phones
- "Where to buy →" links, the footer links and the "Manual TDEE override" / "Auto-start after save" checkbox rows now have roughly 44 px tall hit areas, via an invisible extension. Their look and layout are unchanged.

## 2026-12-08 — v36 (`fosterfit-v36`)

Small fixes to Body Measurements and the backup reminder. No new features, no new content, and no change to how data is stored.

### Fixed: measurements could be wiped by a second save on the same day
- Saving measurements a second time on the same day replaced the whole day's entry. Any field left blank was saved as empty, so earlier numbers were lost. For example: log waist in the morning, reload, log chest later, and the waist number was gone.
- Now a second save that day only updates the fields you filled in, and keeps the rest. Entering a new value for a field still replaces it. Stored format (`fosterfit_measurements`) is unchanged.

### Fixed: measurement history showed "null" for every blank field
- The recent list read like "neck: null, chest: null, waist: 34, hips: null, …". It now lists only the measurements you entered (e.g. "chest: 40, waist: 34"). Older saved entries display cleanly too, with no data change.
- On a phone, the date stays on one line and the values wrap on the right.

### Fixed: the measurement "Chart:" picker did nothing
- Changing the Chart picker under Body Measurements threw `ReferenceError: renderMeasurements is not defined`, because the function wasn't reachable from the picker. So the trend line never appeared for anything except the starting pick. The picker now redraws the chart for the chosen measurement (it shows once there are 2+ entries for it).

### Backup reminder
- The "Weekly backup reminder" toast no longer shows to brand-new visitors who have nothing saved yet. It used to pop up about 2.5 seconds into the very first visit, on top of the welcome banner and setup strip. It now waits until there's at least one saved meal, set, weight or measurement, then still shows at most once a week.
- The wording now names the real button: "tap Backup Data near the top of the page", where it used to say "export your data".

### Other
- Service worker cache bumped to `fosterfit-v36`.
- Testing: headless Chromium at 390×844 (phone). Fresh profile: no backup toast, and the welcome banner still shows. With data: the reminder shows once. Waist saved, page reloaded, chest saved: both kept. Same-day waist edit replaced only waist. Older entries full of nulls display cleanly. Chart picker draws for waist (2 entries) and hides for neck (none). Food logging, sets, Start/Stop Session, weight, plate and warm-up calculators were rechecked. No page console errors, apart from the analytics beacon POST, which only fails on the local test server. JSON-LD/manifest parse OK. html-validate reports no close-order, duplicate-id or attribute errors.

## 2026-12-08 — v35 (`fosterfit-v35`)

Share image added. Links to fostermethod.com shared on social apps and messages now show the 1200×630 Foster Method share image as a large preview. No change to the app itself, its content, or how data is stored.

### Share image (finishes backlog Batch 3)
- John uploaded the approved `og-image.png` (1200×630) to the repo root. It uses the site header's logo artwork, with the circle centered in the light badge, and the "FOSTER METHOD" wordmark in Plus Jakarta Sans Bold with the header's wide letter spacing.
- Added `og:image` (https://fostermethod.com/og-image.png), `og:image:width` (1200), `og:image:height` (630) and `og:image:alt`.
- Added `twitter:image` (same URL) and `twitter:image:alt`.
- Changed `twitter:card` from `summary` to `summary_large_image` so X shows the large image.
- Added `"image"` to the `WebApplication` JSON-LD block, pointing to the same image.
- `og-image.png` is not added to the service worker's offline list. Only link-preview crawlers need it.
- Service worker cache bumped to `fosterfit-v35`.

Backlog: all three approved batches are now complete.

## 2026-12-08 — v34 (`fosterfit-v34`)

Sharing and search basics (backlog **Batch 3**). Links to fostermethod.com now show a proper title and description when shared, and search engines get a canonical URL, a sitemap and structured data. No change to the app itself, its content, or how data is stored.

### Link previews (Open Graph and Twitter/X cards)
- Kept the existing `og:title` and `og:description`, and added `og:type` (website), `og:url` (https://fostermethod.com/) and `og:site_name` (Foster Method).
- Added Twitter/X card tags (`twitter:card`, `twitter:title`, `twitter:description`) reusing the same title and description.
- `twitter:card` is `summary` for now, because there is no share image yet. A large-image card with no image shows poorly.
- **Not yet added:** `og:image` and `twitter:image`. A 1200×630 `og-image.png` has been made but isn't in the repo yet (the connector only writes text files). Once it is uploaded to the repo root, add `og:image` / `twitter:image` pointing to `https://fostermethod.com/og-image.png` and switch `twitter:card` to `summary_large_image`.

### Search basics
- Added `<link rel="canonical" href="https://fostermethod.com/">` so search engines treat one URL as the main one.
- Added a `WebApplication` JSON-LD block (name, URL, description, `HealthApplication`, runs in any browser, free: price 0 USD) so search engines know what the site is.
- New `robots.txt` (allow everything, points to the sitemap) and `sitemap.xml` (the home page, lastmod 2026-12-08), both in the repo root. They are not added to the service worker's offline list, since the app doesn't need them offline.

Backlog: Batch 3 shipped except the og:image tags (waiting on image upload). All three approved batches otherwise complete.

## 2026-12-07 — v33 (`fosterfit-v33`)

### Copy Previous now starts the session automatically
- Approved by John as a follow-up to v32. **Copy Previous** in Log Session now starts the session if none is running, the same way Add Exercise does.
- It only does this after an exercise was actually loaded. The "No previous exercise" and "No previous sets for …" cases don't start a session.
- If a session is already running, Copy Previous keeps its id.
- Add Exercise and Copy Previous now share one small helper, `ensureSessionStarted()`, so they behave the same.

## 2026-12-07 — v32 (`fosterfit-v32`)

### Fixed: adding an exercise before Start Session
- Reported by John: after adding an exercise in Log Session before tapping **Start Session**, the session didn't start on its own. John had expected it to, but no release in the repo history ever auto-started it. Load Day and Load Routine already did.
- **Add Exercise** (button or Enter/Go on the phone keyboard) now starts the session automatically when none is running, the same way Load Day and Load Routine do. It saves `fosterfit_active_session` and changes the button to **Stop Session**.
- If a session is already running, adding an exercise leaves it alone (no new session id). The Start/Stop button works as before.

## 2026-12-07 — v31 (`fosterfit-v31`)

First-run experience (backlog **Batch 2**). New visitors get a short guided path through the tools that already exist, and empty sections now say what to do first. No new training or nutrition content, and no change to how existing data is stored.

### Guided first-run strip
- A slim **Get set up** strip under the welcome banner with three steps: **Set your targets** (scrolls to the Calorie & Macro Calculator), **Log one meal** (scrolls to the Fuel Ledger and focuses food search) and **Install the app** (runs the existing install button flow; on iPhone/iPad it reads "Add to Home Screen" and shows the existing Safari Share → Add to Home Screen hint).
- Steps check themselves off from data that's already saved: a saved profile (`fosterfit_profile_v2`), any ledger entry (`fosterfit_logs_v2`), or the app running installed/standalone (or the browser's `appinstalled` event). A "N of 3 done" counter shows progress.
- Progress and dismissal are remembered in a new key, `fosterfit_onboarding`. Once a step is checked it stays checked (deleting your only meal doesn't un-check it). The strip hides when all three are done, or when you tap **Hide ×**.
- The existing welcome banner is unchanged: it still shows on every visit until dismissed, and the two dismiss independently.

### Empty states
- **Fuel Ledger:** the "No meals logged for this day." placeholder now has one button, **Search foods to log a meal**, that focuses the food search.
- **Log Session:** with no saved sets and no exercise in progress, a card reads "No sessions logged yet. Add an exercise, then save your sets." with **Add your first exercise** (focuses the Exercise field).
- **Body Trends:** with no weight or measurement entries, a card reads "No body stats yet. Log today's weight to start your trend." with **Log today's weight** (focuses the weight field).
- They update live: they disappear as soon as data is saved and come back if it's removed (including after import or cloud load).

### Install offer after the first log
- After the first saved meal, set or weight entry, a small card offers **Install** using the existing deferred install prompt (the same handler as the hero button), with **Not now** / × to dismiss. It waits about 3 seconds after the first log so it doesn't cover the confirmation toast.
- It only appears when installing is actually possible: the browser has offered an install prompt, or it's iOS Safari (where it shows the one-line Share → Add to Home Screen hint instead of a button). Never when already running as an installed app. Dismissal is remembered in `fosterfit_onboarding`.

### Other
- Tested in headless Chromium at 390×844 (phone), 1366×900 (desktop), iPhone Safari and iPhone standalone emulation: fresh profile shows the strip and all three empty states with no console errors; logging a meal, saving a set and adding a weight checks steps off and clears empty states; dismissals survive reload; daily volume chart, sync modal and welcome banner still work.
- Cloudflare Web Analytics beacon untouched; desktop keeps the hamburger menu.
- Service worker cache bumped to `fosterfit-v31` so installed PWAs refresh.
- Backlog: Batch 2 (first-run experience) complete. Batch 3 (sharing/search basics) is next.

## 2026-12-07 — v30 (`fosterfit-v30`)

Daily volume chart, a sync passphrase that survives reloads, and cleanup/security headers (backlog batch 1, plus the daily-volume bug-fix request).

### Daily volume chart (replaces the weekly chart)
- The **Weekly Volume (all time)** chart in Log Session → Progress is now **Daily Volume**: one bar per calendar day (weight × reps of every saved set that day).
- Range picker: 14, 30 (default) or 90 days, ending today. Rest days show as a faint baseline tick instead of a gap, so spacing stays honest.
- Readable phone labels (about one date every 44 px, with "Today" on the right) and a "Peak" value at the top.
- Tap (or hover on desktop) a bar to see that day's total and set count, e.g. "Mon, Dec 7 · 4,320 lb · 4 sets", or "rest day".
- Summary line: today's (or the last session's) volume vs. the average of training days in the range, and how many training days are in the range. Units follow the profile (lb/kg).
- Empty state: with no saved sets, the chart is hidden and a one-line next step is shown. If the log is emptied, the chart now clears instead of showing stale bars. Workout data and storage format are unchanged.

### Sync passphrase rework
- **This device's passphrase is now remembered** (`fosterfit_sync_passphrase` in local storage). Before, it was regenerated on every page load, so "Save to cloud" after a reload silently saved under a brand-new passphrase. A new one is generated only if none is stored.
- The passphrase field is **read-only** with the existing Copy button. **Save to cloud always uses the stored device passphrase.**
- New **Load from another device** area with its own input and Load button (Enter works too). It asks before replacing this device's data, and on a successful load that passphrase becomes this device's passphrase, so later saves go to the same place.
- Encryption (AES-GCM), key derivation (SHA-256 storage key + PBKDF2 100k) and the sync.fostermethod.com protocol are unchanged, so data saved with older passphrases still loads by pasting the old passphrase into Load.
- Help text updated. Tested end to end on a phone-sized viewport: save, reload (same passphrase), load on a fresh profile with a pasted passphrase (passphrase adopted, data restored), then save from the second device.

### Cleanup and security
- Removed the leftover Cloudflare challenge-platform script and its hidden 1×1 iframe from the end of index.html. The Cloudflare Web Analytics beacon is untouched.
- New root `_headers` file: `Referrer-Policy: strict-origin-when-cross-origin`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY` and `Content-Security-Policy: frame-ancestors 'none'` (frame protection only; no script/style CSP, so inline scripts are unaffected).
- Service worker cache bumped to `fosterfit-v30` so installed PWAs refresh.

## 2026-12-06 — v29 (`fosterfit-v29`)

Training-tool polish: faster entry from a phone keyboard, an honest plate calculator, and no more silently wiped sessions.

- **Enter / Go now works in single-field tools.** Pressing Enter (or the phone keyboard's Go key) in the Exercise field adds the exercise, in Routine name saves the routine, in Log Today's Weight adds the weight, and in the Plate Calculator and Warm-up Sets fields runs Calc. Before, Enter did nothing and you had to tap the button. Set rows and the macro calculator are unchanged.
- **Plate calculator shows weight it can't load.** Targets that don't split evenly into 45/35/25/10/5/2.5 plates were silently rounded down (137 lb on a 45 lb bar showed "Per side: 1×45" with no mention of the missing 2 lb). It now adds the total actually loaded and the leftover per side, for example "(135 lbs total; 1 lb per side can't be loaded with standard plates)". Targets under 2.5 lb per side get a clear message instead of "Use smaller plates".
- **Load Day asks before replacing a session in progress.** Tapping Load Day on a program used to replace any exercises already in Log Session, along with sets you'd typed but not saved, without warning. If the session has exercises, it now asks first ("Replace the N exercises in your current session with Day A? Unsaved sets will be cleared."). Saved sets were never affected.
- Service worker cache bumped to `fosterfit-v29` so installed PWAs refresh.

## 2026-12-06 — v28 (`fosterfit-v28`)

Removed the upper gram caps on custom-food macro fields, so large meals can be logged.

- The Log Custom Food or Meal form blocked values above 300 g protein, 500 g carbs, 200 g fats, or 100 g fiber with the browser's "must be less than or equal to …" message. Those `max` attributes are gone; the fields still use `min="0"` so negatives are rejected. Save as Custom Food uses the same fields, so it is covered too. JavaScript already allowed any non-negative amount (`Math.max(0, …)`), with no upper clamp.
- The inline ledger editors for protein, carbs, and fats now also have `min="0"` and no upper cap, matching that rule.
- Body-weight, age, height, TDEE, rest-timer, RPE, and serving-quantity limits are unchanged.
- Service worker cache bumped to `fosterfit-v28` so installed PWAs refresh.

## 2026-12-06 — v27 (`fosterfit-v27`)

Fixed the **+ Add to Today's Ledger** button on the Log Custom Food or Meal card, which did nothing when tapped.

- The form submit handler never read the Fats field into a variable before calling `addFoodEntry`, so it threw `ReferenceError: f is not defined`. `preventDefault()` had already run, so the page didn't reload, the form stayed filled, and no ledger entry was saved. This was a pre-existing bug (present in v25 and v26); it was not introduced by the v26 input changes. "Save as Custom Food" was unaffected because that handler already read fats.
- Service worker cache bumped to `fosterfit-v27` so installed PWAs refresh.

## 2026-12-06 — v26 (`fosterfit-v26`)

Mobile input polish for logging food, sets and body stats on a phone.

- **No more zoom-in when tapping a field on iPhone.** iOS Safari zooms the whole page whenever a focused field's text is under 16px, and nearly every input on the site (food search, quantities, weight/reps/RPE, measurements, notes) was 12–14px, so each tap zoomed in and left the layout zoomed. On iOS only, fields now render at 16px; other browsers look unchanged.
- **Number pad for number fields.** All 149 number fields, plus the quantity boxes the food database and quick-add build on the fly, now get `inputmode="decimal"`, so phones open the numeric keypad (with a decimal point) instead of the full keyboard. No field on the site accepts negative values, so nothing is lost.
- Added `<meta name="mobile-web-app-capable">` next to the Apple one; Chrome flagged the Apple-only tag as deprecated.
- Service worker cache bumped to `fosterfit-v26` so installed PWAs refresh.

## 2026-12-05 — v25 (`fosterfit-v25`)

Ships the padded iOS and maskable icons John uploaded to the repo root (byte-identical to the versions generated earlier today).

- Added `/favicon.ico` (16/32/48) next to the SVG favicon, and an 180×180 `/apple-touch-icon.png` so iPhone home-screen icons are no longer the black-on-transparent 192px mark.
- Manifest now includes maskable 192 and 512 icons (`purpose: maskable`) so Android adaptive icons get proper padding.
- Service worker precaches the four new files and bumps the cache to `fosterfit-v25` so installed PWAs pick them up.

## 2026-12-05 — v24 (`fosterfit-v24`)

Baseline audit fixes. Cloudflare Web Analytics is intentionally unchanged.

### Fixed
- **Page script crashed on every load** (`Cannot set properties of null (setting 'innerHTML')` in `updateTrackerUI`). An optional "past days" list that isn't on the page was assumed to exist, which aborted startup partway through. As a result the meal-plan blueprint didn't render until you tapped a button. It now renders on load, and the console is clean.
- **"Copy Yesterday" and weekly/adaptive stats used UTC dates**, so after ~7 PM ET "yesterday" resolved to today. All date keys (copy yesterday, 14-day adaptive window, 7-day training window, weekly volume chart, export/CSV filenames) now use the local date via one helper, `fmDateKey()`.
- **Duplicate "Copy Yesterday" button** (one in the HTML, a second inserted by JS that did nothing). Now one button with one click handler.
- **Daily Note never worked** (the field was flagged as already bound, so nothing was saved or loaded). It is now saved per day in its own key (`fosterfit_notes_v1`) and follows the date you are viewing in the calendar instead of always today. Notes are included in JSON export/import and cloud sync.
- Each visit to a past day stacked another "Today" click listener on the page; it is now registered once.
- Food names are HTML-escaped in the logged-items list and the inline editor.

### Changed
- **Intro banner**: hidden in the HTML by default, shown on every visit until the user taps a clear **Dismiss ×** button; the dismissal is stored in localStorage (mirrored to IndexedDB) and the banner never returns unless site data is wiped. No flash for users who already dismissed it.
- **Service worker (`sw.js`) → `fosterfit-v24`**: pages are now network-first (4 s timeout) with the cached copy as the offline fallback, so users always get the latest HTML. Other same-origin files are network-first with cache fallback. `/index.html` was dropped from the precache list (the live site 307-redirects it to `/`). Added a `SKIP_WAITING` message handler. Old caches are deleted on activate. The page reloads exactly once when a new service worker takes over (never on the very first install, never in a loop, and not while you are typing in a field), and re-checks for updates when the app returns to the foreground.
- **Google Fonts work offline**: font CSS and files are cached at runtime (stale-while-revalidate, in a separate `fosterfit-fonts-v1` cache).
- Added `<!DOCTYPE html>` (the page was rendering in quirks mode). Checked layouts at 390 px and 1280 px; only expected differences.
- **PWA / iOS**: `viewport-fit=cover` with safe-area padding for the sticky header, toast, footer and side edges; SVG favicon (`favicon.svg`); `theme-color` aligned with the manifest (`#09090B`); manifest name is now "Foster Method" (short name "Foster"), with `id`, `scope` and `lang`.
- **Accessibility**: "Skip to main content" link and a `<main>` landmark; labels for the sync passphrase, TDEE override, protein/fat targets, food search, quantity inputs, set inputs (weight/reps/RPE), edit fields, weight and measurement inputs, 1RM exercise picker; labelled Edit/Remove buttons; labelled primary nav; `aria-expanded`/`aria-controls` on the mobile menu button; sync dialog has dialog semantics.

### Not yet shipped
- Padded `apple-touch-icon.png` (180×180), maskable icons and `favicon.ico`: shipped in v25 after John uploaded them to the repo root.
