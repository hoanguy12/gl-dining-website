https://hoanguy12.github.io/gl-dining-website/



# The Library Bar & Grill — Website

Final client website for **The Library Bar & Grill** (a GL Dining restaurant), 607 W Boyd St, Norman, OK.
MIS 4013 Web Design · Team: Hannah Park, Jesse Willbanks, Elvis Hoang, Dominic Sarmiento, Ben Weaver.

> History: this replaces the team's initial development checkpoint (two-restaurant version with blu). blu closed in late 2026, so the final site covers The Library only. The checkpoint pages remain in the commit history.

> AI use: the site code was built with the help of Claude (Anthropic) from the team's client requirements, design system and research; the team reviewed, tested and is completing the content.

## Platform

- Static site: **HTML5 + CSS3 + vanilla JavaScript**, with **Pure.css 3.1** (base and responsive grids, stored locally in `css/vendor/`).
- No build step and no server code. Hosted on **GitHub Pages** from the `master` branch, root folder.
- Fonts: Google Fonts (Libre Caslon Text, Source Sans 3, Jost). Map: Google Maps embed (no API key).
- Live site: https://hoanguy12.github.io/gl-dining-website/ · Repo: https://github.com/hoanguy12/gl-dining-website

## Project structure

```
index.html      Home: photo slideshow, quick info, story, food/drink, happy hour, visit, newsletter
menu.html       Food, then Drinks on one page; happy hour banner; printed menu + web menu toggle
specials.html   Happy hour & game day
story.html      History timeline, Esquire recognition, photo gallery with lightbox
visit.html      Hours, Google Map, contact form, FAQ (reservations, patio, parking)
careers.html    Positions + "Apply" buttons that open the employment application (Google Form)
404.html        Not-found page (GitHub Pages serves it automatically)
css/styles.css  All custom styles (design tokens at the top)
js/main.js      Open-now status, slideshow, menu section bar, dialogs, lightbox, form validation
js/hours.js     Opening hours for the "Open now" badge; keep in sync with the hours tables
images/         Web-ready photos, logo, printed menus and icons used by the pages
assets/photos/  Original client photos, logo and printed menus uploaded by the team
```

## Run locally (Visual Studio)

1. Clone the repo: **Git → Clone Repository** → `https://github.com/hoanguy12/gl-dining-website`.
2. **File → Open → Web Site…** and select the cloned folder (the one that contains `index.html`).
3. Right-click `index.html` → **Set As Start Page** → press **F5**.
4. Test at 390px (mobile), 834px (tablet) and 1440px (desktop) with the browser's device toolbar (F12 → Ctrl+Shift+M).

To publish a change: **Git → Pull**, edit, then **Git Changes → Commit All → Push**. GitHub Pages updates within 1–2 minutes (hard refresh with Ctrl+F5).

## How to test

| Feature | How to check |
|---|---|
| Navigation | Desktop top nav; at ≤1023px the ☰ button opens a drawer (Esc or × closes it) |
| Mobile action bar | ≤767px: sticky Call · Directions · Hours (opens a sheet) · Menu |
| Open-now badge | Utility bar, home quick info, Visit page. Uses Norman (Central) time and handles hours past midnight |
| Slideshow | Home hero auto-advances every 6s; small pause/play button and dots; holds while a keyboard user is inside the hero; stays still if the user prefers reduced motion |
| Menu | Food and Drinks stacked on one page; the Food / Drinks bar jumps between them and highlights the one in view; one "Printed menu / Web menu" toggle switches both; `menu.html#drinks` scrolls to Drinks |
| Forms | Submit empty → error summary with jump links to each field. Contact: "Large party" shows date and group-size fields |
| Careers | Every "Apply" button opens the employment application (Google Form) in a new tab |
| Gallery | Our Story → click a photo; ← / → move between photos, Esc closes |
| Click-to-call | All phone links use `tel:+14053604258` |
| Social links | Instagram and Facebook icons in the top bar and footer open the business pages |

Accessibility: skip link; visible focus rings; a label on every field; errors tied to fields with `aria-describedby`; native `<dialog>` for overlays; tap targets at least 44px; WCAG AA text contrast; alt text on every photo; reduced motion respected.

## Forms (demo status)

**Job applications** use a Google Form (Careers page). The contact and newsletter forms validate input but are **not connected to a service yet** (they post to a `YOUR_FORM_ID` placeholder). When submitted, they show a clear "not live yet" message with the phone number and address instead of pretending to send. See Handoff below for how each one gets connected.

## Photos

All slots are filled from photos the team uploaded (client website and social media, used with the owner's permission), resized for the web, except the two **game-day** slots (`gameday.jpg` on Home and `gameday-2.jpg` on the Happy Hour page), which still show a styled placeholder. Originals are in `assets/photos/` and the repo root.

## Handoff: to update when ownership transfers to GL Dining

These items are intentionally temporary for the class submission and must be updated when the site is handed over to the client:

1. **Domain.** The site currently runs at `https://hoanguy12.github.io/gl-dining-website/` (required public URL for the course). At launch it should move to a GL Dining domain, for example **library.gldining.com** (or gldining.com itself, since blu has closed).
   - Client's domain manager adds a DNS `CNAME` record pointing the chosen name to GitHub Pages (or the client's new host).
   - Add a `CNAME` file with that domain to the repo, set it in Settings → Pages, and turn on "Enforce HTTPS".
   - Update the full URLs in each page's `<head>` (`og:url`, `og:image`, `canonical`) and the JSON-LD block on `index.html`, which currently point to the github.io address.
   - Don't change DNS without checking the client's existing records (current website, email), or they could go down.
2. **Job applications link.** The Careers page links to a Google Form the team created for the demo. At handoff, replace it with a form GL Dining owns (or transfer ownership of this one) so applications go to the client's own Google Sheet: update the `APPLY` link in `careers.html` (all "Apply" buttons use the same URL).
3. **Contact form and email list.** Replace the contact form with "Email us / Call us" buttons once the client confirms which email address to publish, and link the "Stay in touch" sign-up to the client's email-list form. Until then both show the demo message.

4. **Reviews strip (Home).** Google, Yelp and Tripadvisor ratings are typed in by hand (`REVIEWS` values in `index.html`, "as of December 2026") and link out to each site. Update them every few months, or replace the strip with an official live widget once GL Dining claims its Tripadvisor listing and connects a Google reviews service. Don't copy review text onto the site; link to it.

5. **Accounts and ownership.** Transfer this GitHub repository to a GL Dining account (Settings → General → Transfer ownership), then re-enable GitHub Pages there. Transfer ownership of the Google Form(s) to a GL Dining Google account. After handoff, the team should not hold any of the client's logins.
6. **Old page and launch check.** Point the current gldining.com Library page to the new site (a link or redirect). After launch, test every form, phone link and Maps link on the live address.

## Known issues / to confirm with the client

- **Hours:** gldining.com lists Mon–Thu and Sun as "11 AM – 12 PM", which is almost certainly a typo. The site shows 11 AM–midnight Mon–Thu, 10 AM–midnight Sun, 11 AM–2 AM Fri and 10 AM–2 AM Sat. Confirm with the owner.
- **Phone:** the site uses (405) 360-4258 from gldining.com. Older listings show (405) 366-7465. Confirm which is current.
- **Menu** was transcribed from the client's printed menus (`assets/photos/Food Menu.jpg`, `Drink menu.png`). Draft lists rotate, so prices and beers will change. Update `menu.html` and the printed menu images together.
- **Esquire recognition** ("One of America's 10 Best College-Town Bars") comes from TravelOK. Confirm the wording and year with the owner.
- **Happy hour** is shown as daily, 3–6 PM, because the current site lists no days. Confirm.
- **Forms** are in demo mode (see Forms above). Résumé uploads aren't supported.
- **Ratings** in the Home reviews strip are a December 2026 snapshot (Yelp 4.0 from 128 reviews, Tripadvisor 4.1 from 53). The Google rating isn't shown yet; the card links to Google reviews.
- **Domain** is the course-required github.io address until handoff (see Handoff above).
- The Google Map needs an internet connection and may not load when a page is opened directly as a file; use Visual Studio (F5) or the live site.
