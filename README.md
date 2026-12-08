https://hoanguy12.github.io/gl-dining-website/



# The Library Bar & Grill — Website

Final client website for **The Library Bar & Grill** (a GL Dining restaurant), 607 W Boyd St, Norman, OK.
MIS 4013 Web Design · Team: Hannah Park, Jesse Wilbanks, Elvis Hoang, Dominic Sarmiento, Ben Weaver.

> History: this replaces the team's initial development checkpoint (two-restaurant version with blu). blu closed in late 2026, so the final site covers The Library only. The checkpoint pages remain in the commit history.

> AI use: the site code was built with the help of Claude (Anthropic) from the team's client requirements, design system and research; the team reviewed, tested and is completing the content.

> Scope change: GL Dining closed blu Fine Wine & Food, so the site now covers The Library only. GL Dining appears as the parent brand ("Welcome to the Good Life!") in the footer.

## Platform

- Static site: **HTML5 + CSS3 + vanilla JavaScript**, with **Pure.css 3.1** (base and responsive grids, stored locally in `css/vendor/`).
- No build step and no server code. It deploys to any static host. We use **GitHub Pages**.
- Fonts come from Google Fonts: Libre Caslon Text (display), Source Sans 3 (body) and Jost (labels).
- Forms post to **Formspree** (free tier), because a static host can't receive form data.

## Project structure

```
index.html      Home: slideshow hero, quick info, story teaser, food/drink, happy hour, visit, newsletter
menu.html       Food / Drinks tabs with happy hour banner, printed menu + web menu toggle (deep link: menu.html#drinks)
specials.html   Happy hour & game day
story.html      History timeline, Esquire recognition, gallery with lightbox
visit.html      Hours, embedded Google Map, contact form (large-party fields), FAQ
careers.html    Positions + application form
404.html        Not-found page (GitHub Pages serves it automatically)
css/styles.css  All custom styles (design tokens at the top)
js/main.js      Open-now status, slideshow, tabs, dialogs, lightbox, form validation and submission
js/hours.js     Opening hours used by the "Open now" badge. Keep it in sync with the hours tables
images/         Web-ready photos and logo used by the pages (see the shot list below)
assets/photos/  Original client photos, logo and printed menus uploaded by the team
```

## Run locally (VS Code)

1. Open the folder in VS Code.
2. Install the **Live Server** extension, right-click `index.html`, and choose **Open with Live Server**.
3. Use the Chrome DevTools device toolbar (Ctrl/Cmd + Shift + M) to test at 390px (mobile), 834px (tablet) and 1440px (desktop).

## Deploy to GitHub Pages

1. Push the repo to GitHub, with the site files at the repo root.
2. On GitHub, open **Settings → Pages → Build and deployment**, set Source to **Deploy from a branch**, and pick Branch **main** and folder **/ (root)**. Click Save.
3. After about a minute the site is live at `https://<username>.github.io/<repo>/`.
4. **Test the live URL**, not just Live Server. Click every nav link, submit each form and try the phone links on a real phone.
5. Update `"url"` in the JSON-LD block near the top of `index.html` to the live URL.

## Connect the forms (required before submitting)

Three forms (newsletter, contact, careers) post to `https://formspree.io/f/YOUR_FORM_ID`.

1. Create a free account at formspree.io and make a new form. The client's email or a team inbox can receive submissions.
2. Copy the form ID (for example `xyzabcd`).
3. In VS Code, use **Find & Replace in Files** (Ctrl/Cmd + Shift + H) to replace `YOUR_FORM_ID` with that ID in every file.
4. Submit each form on the live site once and confirm the email arrives.

Until this is done, the forms still validate and show a success message, but nothing is sent. The browser console logs the data instead.

## How to test

| Feature | How to check |
|---|---|
| Navigation | Desktop top nav; on ≤1023px the ☰ button opens a drawer (Esc or × closes it) |
| Mobile action bar | ≤767px: sticky Call · Directions · Hours (opens a sheet) · Menu |
| Open-now badge | Utility bar, home quick-info, Visit page. Uses Norman (Central) time and handles open past midnight |
| Slideshow | Home hero auto-advances every 6s. It has pause/play and dots, and pauses on hover or focus. It starts paused if the user prefers reduced motion |
| Menu tabs | Click or use arrow keys; `menu.html#drinks` opens the Drinks tab; "Printed menu / Web menu" toggles the view |
| Contact form | Submit empty → error summary with jump links. Pick "Large party" → date and group-size fields appear |
| Careers | An "Apply for …" link preselects the position and scrolls to the form. "Days you can work" requires at least one day |
| Gallery | Our Story → click a photo; ← / → keys move between photos, Esc closes |
| Click-to-call | All phone links use `tel:+14053604258` |

Accessibility: skip link; visible focus rings; every field has a label; error messages tied to fields with `aria-describedby`; dialogs use native `<dialog>`; tap targets are at least 44px; text contrast meets WCAG AA (palette from the GL Dining design system); reduced motion is respected.

## Photos (send these, drop them in `/images` with these exact names)

Landscape JPGs, at least **2000px wide** for heroes and **1200px** for everything else, compressed to under about 400 KB each (squoosh.app works well). Until a file exists, its slot shows a styled placeholder with a caption.

| File | Shot |
|---|---|
| hero-1.jpg | The bar at night, warm lamplight |
| hero-2.jpg | Patio with string lights / greenery |
| hero-3.jpg | The house from Boyd St |
| hero-4.jpg | Draft taps |
| hero-5.jpg | Friends sharing pizza and pints |
| story-house.jpg | House exterior (portrait 4:5) |
| story-hero.jpg | House exterior, wide |
| story-patio.jpg | Patio through the foliage (portrait) |
| kitchen.jpg | Fresh pizza out of the oven |
| bar.jpg | ✅ Beer taps (from team upload) |
| patio.jpg, booths.jpg, gameday.jpg | Patio seating · wood booths inside · busy bar during a game |
| happy-hour.jpg, gameday-2.jpg | Pizza and pints on a table · crowd watching a game |
| gallery-1 … gallery-8.jpg | Bar · patio · house · taps · tomato basil garlic pizza · booths · Friday crowd · burger |
| og-image.jpg | 1200×630 share image (shown when the link is posted on social media) |

Get permission before posting photos where customers' faces are recognizable.

## Handoff: to update when ownership transfers to GL Dining

These items are intentionally temporary for the class submission and must be updated when the site is handed over to the client:

1. **Domain.** The site currently runs at `https://hoanguy12.github.io/gl-dining-website/` (required public URL for the course). At launch it should move to a GL Dining domain, for example **library.gldining.com** (or gldining.com itself, since blu has closed).
   - Client's domain manager adds a DNS `CNAME` record pointing the chosen name to GitHub Pages (or the client's new host).
   - Add a `CNAME` file with that domain to the repo, set it in Settings → Pages, and turn on "Enforce HTTPS".
   - Update the full URLs in each page's `<head>` (`og:url`, `og:image`, `canonical`) and the JSON-LD block on `index.html`, which currently point to the github.io address.
   - Don't change DNS without checking the client's existing records (current website, email), or they could go down.
2. **Job applications link.** The client will collect applications with a Google Form they own. When the form is ready, replace the application form on `careers.html` with "Apply" buttons that open it (Google Forms pre-filled links can select the position automatically). Responses then go to the client's own Google Sheet.

## Known issues / to confirm with the client

- **Hours:** gldining.com lists Mon–Thu and Sun as "11 AM – 12 PM", which is almost certainly a typo. The site shows 11 AM–midnight Mon–Thu, 10 AM–midnight Sun, 11 AM–2 AM Fri and 10 AM–2 AM Sat. Confirm these.
- **Phone:** the site uses (405) 360-4258 from gldining.com. Older listings show (405) 366-7465. Confirm which is current.
- **Menu** was transcribed from the client's printed menus in `assets/photos` (Food Menu.jpg, Drink menu.png). Proofread prices against them, and update both if the client sends a newer menu. Draft lists rotate, so expect changes.
- **Esquire recognition** ("One of America's 10 Best College-Town Bars") comes from TravelOK. Confirm the wording and year.
- **Happy hour:** we show it daily, 3–6 PM, because the current site lists no days. Confirm.
- **Instagram / Facebook links** point to the platform home pages until the client gives us the handles (use Find in Files for `instagram.com/` and `facebook.com/` to update them).
- **Parking FAQ** is general guidance. Replace it with the client's own notes.
- Forms need the Formspree ID (see above). The careers form doesn't take résumé uploads, because Formspree's free tier doesn't support file uploads.
- The Google Map is an embed that needs no API key. It needs an internet connection and won't load when the page is opened as a local file in some browsers. Use Live Server.
