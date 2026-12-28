# CLAUDE.md — kydo / Flowboard Landing Page

## Project Context

Vanilla HTML/CSS/JS landing page (no framework, no Tailwind, no React).  
Hebrew RTL (`dir="rtl"`, `direction: rtl`), font: Heebo (Google Fonts).  
File: `index.html`. Images: `images/`. Icons: `icons/sprite.svg`.  
Design system reference: `design-system/MASTER.md` — read this before any UI change.  
Stack: pure HTML + CSS custom properties + vanilla JS.

## Maintenance Rule — ALWAYS

**בסיום כל שינוי משמעותי בקוד או בהגדרות האתר, עדכן את סעיף הסטטוס והצעדים הבאים בקובץ CLAUDE.md כדי שיישאר מעודכן לסשן הבא.**

In practice: after any meaningful code or configuration change, update "Project Status" and "Next Steps" below (and the date line) in the same commit.

---

## Project Status

_Last updated: 2026-12-28 (brand video sound toggle; larger "הסיפור שלנו" text on desktop)._

**Live site:** https://kydo.co.il, served by GitHub Pages from the root of `main` (repo `origat2510/flowboard_kydo_website`). `CNAME` at the repo root holds `kydo.co.il`; there is no build step and no `public/` folder. Never delete `CNAME`.

**Business details** (shown in the footer of every page and in the legal pages):
- KYDO | מופעל על ידי אורי גת (עוסק פטור), so no VAT is charged and ₪329 is the final price
- The עוסק פטור number (the owner's ID number) is **not shown anywhere on the site** since 2026-12-08: footers and `terms.html` say only "(עוסק פטור)". Never add it back to any page or file in the repo; give it to grow or authorities privately if asked.
- Address: **רמברנדט 9, תל אביב-יפו** (footer contact line on every page, and `terms.html`)
- Phone / WhatsApp: 052-5933432
- Email: buyflowboard@gmail.com

**Product and pricing:** FlowBoard by KYDO: a wooden balance board ("באלאנס בורד") made of **"עץ בירץ' (ליבנה) רב-שכבתי מבוקר"** (never "עץ לבוד") with a cork roller and a wooden wall mount, in 3 designs: לוטוס לבן, הגל הגדול, לוטוס ורוד. **₪329 for every model**, flat, no sale framing. Includes **free home delivery anywhere in Israel, up to 7 business days**, or **free self-pickup from Tel Aviv-Yafo** arranged in advance on WhatsApp. Product truth, voice and evidence rules live in `PRODUCT.md`.

**Pages:** `index.html` (all CSS and JS inline), `thank-you.html` (post-payment page, `noindex`, not linked from the site), `terms.html`, `shipping.html`, `cancellation.html` (returns and online cancellation form), `privacy.html`, `accessibility.html`. Canonical, `og:url` and share-image URLs are absolute on `https://kydo.co.il`.

**Copy and design polish (2026-11-24):** nav link to `#concept` reads "ה-FlowBoard" (desktop and mobile), nav CTAs read "להזמנה"; the KPI strip's "3 עיצובים" uses an inline lotus SVG; the gallery heading has no subtitle; spec table rows are "נשיאת משקל" and "הדפסת UV בחדות גבוהה, עמידה בפני שחיקה ודהייה". The logo PNG is dark brown on transparent, so every page's footer recolors it with `footer .logo img { height: 64px; filter: brightness(0) invert(0.93) sepia(0.22); }` (warm off-white); keep that rule on any new page.

**Brand video sound (2026-12-28):** `videos/brand-video.mp4` is 1080p H.264 with a stereo AAC track (47s, 27.5MB, compressed from a 4K master that is not in the repo; keep any replacement around 20–35MB). `action-demo.mp4` has no audio. The markup keeps `autoplay muted loop playsinline` as the fallback; once the video is on screen the script in `index.html` tries to play with sound and goes back to muted autoplay if the browser blocks it. The `.video-sound` button ("הפעלת סאונד" / "השתקת סאונד") is always visible and follows the video's own muted state. Unmuted playback pauses when scrolled away and resumes on return; `prefers-reduced-motion` gets no automatic start.

**"הסיפור שלנו" text (2026-12-28):** from 1024px up, heading and paragraphs scale with viewport width (`clamp`, line-height 1.9) because the photo's height does too; smaller screens are unchanged.

**Reviews ("מה אומרים עלינו", `#reviews`):** avatars are 64×64 circles (`.review-meta img`). `review-nir.webp` and `review-yonatan.webp` are 256px crops of just the profile circle in the customers' iPhone screenshots (`nir2.PNG` / `yona2.PNG`: circle centre 583,1125, radius ≈387 in the 1170×2532 originals; cropped at radius 375 so no blurred ring shows). `review-itay.webp` is a full-width square of `itay2.jpeg` (0,95 → 1206,1301) so the whole tube and board are visible. The source photos are not committed; they sit untracked in the main checkout's `images/`.

**grow payment-processor review:** 10 of 12 items passed; the last 2 were added to `terms.html` on 2026-11-24 with the wording grow asked for: **הגבלת גיל** (`#age-limit`, right after "כללי": 18+ with legal capacity, minors only with a parent or guardian's approval) and **אחריות המוצר והגבלת אחריות** (`#liability`, replacing the old short "אחריות" section, with h3 parts: השימוש במוצר, מידע ותכנים באתר, אחריות יצרן: 12-month manufacturer warranty, contact buyflowboard@gmail.com / 052-5933432). Keep that wording as is unless grow asks for a change.

**Order form** (`#cta` section, `<form id="order-form">` in `index.html`):
1. Model choice: radio cards (`name="model"`, values `white-lotus` / `great-wave` / `pink-lotus`); the side summary updates live. Each product card's "הזמינו עכשיו" button (`data-model`) preselects its model and scrolls to the form.
2. Delivery: `shipping` shows city + street-and-number (required) and flat/floor + courier notes (optional); `pickup` hides and disables the address fields.
3. Customer: full name (first + last), Israeli mobile (05XXXXXXXX, +972 accepted), email.
4. Required consent checkbox linking to the terms, cancellation, shipping and privacy policies (open in a new tab).
5. Submit "המשך לתשלום מאובטח — 329 ₪" with a lock icon and the PCI-DSS / אשראי / Bit / Apple Pay note. Hebrew validation messages per field; focus jumps to the first error.
- The section sits on a warm sand ground (`--sand`) with a white form card; the confirmation panel is `#order-confirm`.

**Checkout flow (2026-11-29):** validate → send the order (below) → only if sending succeeded: `InitiateCheckout`, save `localStorage['kydo_last_order']` with only `id`, `firstName`, `model`, `modelId`, `savedAt` (never phone, email or address), wait 400 ms so the pixel request leaves, then redirect to the Grow payment link. If sending fails there is no redirect: the confirmation's WhatsApp / email fallback shows instead. `thank-you.html` reads `kydo_last_order`, deletes it at once, and shows order id, model and 329 ₪ with a first-name heading; an entry older than 24 hours is ignored.

**Order delivery:** on submit the order is POSTed as JSON to **Web3Forms** (`https://api.web3forms.com/submit`) with `access_key` (from `config/payment.js`), subject `הזמנה חדשה באתר KYDO - מספר <id>`, `from_name: "KYDO Website"`, and Hebrew fields: מספר הזמנה, דגם, שיטת קבלה, כתובת, הערות לשליח, שם, טלפון, אימייל, סה״כ לתשלום, קישור תשלום. Order ids look like `KYDO-YYMMDD-NNNN`. FormSubmit is only a fallback when the key is empty. If sending fails, the confirmation offers the customer one-tap sending via WhatsApp or email so no order is lost.

**Meta Pixel (2026-11-29):** Pixel ID `1838399194016494`. The official base code (with `<noscript>`) sits right before `</head>` in all 6 pages and sends `PageView` on every load; any new page must get the same snippet. Events in `index.html`'s order-form script, all through a guarded `track()` helper so a blocked pixel never breaks ordering: `ViewContent` once per model when it is chosen (card button or radio), `AddToCart` on a product card's "הזמינו עכשיו" (there is no cart), `Lead` after the order is sent, `InitiateCheckout` (329, `ILS`) only once Web3Forms confirms the order arrived. `thank-you.html` fires `Purchase` (`value: 329, currency: 'ILS'`, eventID `purchase-<id>`) **only when a stored order is found**; since the entry is deleted on read, a refresh or a direct visit sends nothing. `privacy.html` already discloses Meta Pixel.

**Microsoft Clarity (2026-12-06):** project ID `zovlkpifjt`. The official async snippet sits right before `</head>` in all 7 pages (after the Meta Pixel); any new page gets it too. Customer details are kept out of recordings with `data-clarity-mask="true"` on `#order-form` and `#order-confirm` (`index.html`) and on `#thanks-title` and `#order-summary` (`thank-you.html`); keep that attribute on any new element that shows a customer's name, phone, email or address. `privacy.html` discloses Clarity (heatmaps, recordings, masked form details, link to Microsoft's privacy statement).

**Google Analytics 4 (2026-12-06):** Measurement ID `G-2CES3FW59G`. The standard async gtag.js snippet sits right after the Clarity snippet in all 7 pages; any new page gets it too. `thank-you.html` sends GA4 `purchase` next to Meta's `Purchase`: `transaction_id` = the order id, `value: 329`, `currency: 'ILS'`, `shipping: 0`, `tax: 0`, one `items` entry (`item_id` `flowboard-<model value>`, `item_name` FlowBoard, `item_brand` KYDO, `item_variant` the Hebrew model name, price 329, quantity 1). Like the pixel's, it is sent only when a stored order is read (and deleted), in its own `try` so a blocked pixel never stops it. `privacy.html` already names Google Analytics.

**Privacy & legal pass (2026-12-06):** after a privacy-law / spam-law review:
- `privacy.html` now also states: data is not legally required but needed for the order (section 11 notice); only order id, first name and model kept in the browser's `localStorage`, deleted as soon as the thank-you page shows them; Grow named as the payment provider; cancellation-form messages go through the same form service; some providers (Google, Meta, Microsoft, Web3Forms) store data outside Israel; retention (as long as needed for the order, warranty and record-keeping law); no advertising without explicit consent and the right to refuse marketing use; Clarity recordings are "ללא פרטים מזהים" (not "anonymous").
- **Cookie notice:** a one-line, information-only notice (`#cookie-note`, `.cookie-note`: white card, fixed at the bottom, 16px gutters, max 520px, "הבנתי" text button) before `</body>` on the 6 public pages (not `thank-you.html`). Mobile (<480px) shows only "האתר משתמש בעוגיות. מדיניות הפרטיות" so it stays one line. Dismissal is stored in `localStorage['kydo_cookie_notice']`. It never blocks or delays any script; Israeli law does not require opt-in consent, so no consent gating.
- **Cancellation form** (`cancellation.html`, `#cancel-form`) now POSTs to Web3Forms with the same key from `config/payment.js` (FormSubmit when the key is empty), subject `הודעת ביטול עסקה באתר KYDO - <name>`, Hebrew fields plus a sent-at timestamp. Success hides the form and shows `#cancel-status`; failure keeps the form and offers a prefilled `mailto` plus WhatsApp. Form and status carry `data-clarity-mask`. Refunds are "בתוך 14 ימים" (not business days).

**Privacy fixes (2026-12-08):** after a code-level Amendment 13 audit:
- Business ID number removed from all footers and `terms.html` (see Business details).
- `privacy.html` "המידע הנאסף": no longer says "בלבד" / "אך ורק"; one sentence splits purposes (order and cancellation details → handling, shipping, customer service; technical browsing data → measurement, analytics, marketing per the cookies section); lists the cancellation-form fields; says orders are kept in the business's Gmail inbox.
- `cancellation.html`: a `.form-note` line after the submit button, "שליחת הטופס כפופה למדיניות הפרטיות של האתר" with a link. The order form in `index.html` deliberately gets no extra text (its consent checkbox is enough).
- Slim `kydo_last_order` and Purchase only for a stored order (see Checkout flow and Meta Pixel).

**SEO (2026-12-03):** `robots.txt` (allow all, points to the sitemap) and `sitemap.xml` (the 6 public pages) sit at the repo root. `thank-you.html` stays `noindex` and out of the sitemap; do not block it in `robots.txt`, or Google cannot see its `noindex`. Add any new public page to `sitemap.xml` and update `lastmod` when a page changes. Home page (2026-12-06): title, og:title and twitter:title are "KYDO | FlowBoard - באלאנס בורד מעץ שכיף להשאיר בסלון"; description, og:description and twitter:description are "FlowBoard של KYDO: באלאנס בורד ולוח שיווי משקל מעץ לחיזוק הליבה והיציבה, שהופך לפריט אמנות על הקיר בסיום האימון. משלוח חינם לכל הארץ." No em dashes (—) in any page's meta tags or image alts. Share image: `images/og-share.jpg` (1200×630 JPG crop of `hero-bg.png`, ~256KB) for `og:image` and `twitter:image`. JSON-LD in `index.html`'s `<head>`: an `@graph` with `Organization` (logo `images/favicon.png`, phone, email, Tel Aviv-Yafo) and `Product` ("FlowBoard - באלאנס בורד מעץ", 329 ILS, InStock, free shipping in IL, delivery 0–2 handling + 1–5 transit days ≈ the 7 business days promised). Keep its price and shipping in step with the page. Content images' alts describe the scene and include "באלאנס בורד מעץ FlowBoard"; the order-form radio thumbnails keep `alt=""` on purpose (the label text names the model).

**Favicon (2026-12-13, for Google Search):** Google shows a site's icon only if it is a square multiple of 48px and crawlable, and also looks for `/favicon.ico`. Files: `favicon.ico` at the repo root (16, 32 and 48px; never delete it), `images/favicon-48.png`, `images/favicon-96.png`, `images/favicon-192.png` (the KYDO mountain-and-wave mark, black on solid white, scaled so the whole mark fits inside Google's circular crop), and `images/apple-touch-icon.png` (180×180, on white because iOS turns transparency black). Every page (all 7) has, right after the canonical link: `<link rel="icon" href="/favicon.ico" sizes="16x16 32x32 48x48" />`, then `rel="icon"` PNG links for 48, 96 and 192 (`/images/favicon-NN.png`), then `<link rel="apple-touch-icon" sizes="180x180" href="/images/apple-touch-icon.png" />`; root-relative paths; any new page gets the same five lines. `images/favicon.png` (512×512, transparent) is the master and the JSON-LD `logo`; it is no longer linked as an icon because 512 is not a multiple of 48. Regenerate all icon files from it whenever it changes. `robots.txt` allows everything; never block `/images/` or `/favicon.ico`.

**Payment settings — `config/payment.js`** (the only file to edit for payments):
- `paymentLinks['white-lotus' | 'great-wave' | 'pink-lotus']`: all three hold the **same Grow link** (`https://pay.grow.link/MTA5MDIw~…NDM3NDQ0OA`), since every model costs 329. Empty → the customer sees an order confirmation and a representative sends a payment link.
- `web3formsKey` (public by design), `orderEmail`, `whatsappNumber`, `price`.

## Next Steps

- [ ] Check the brand video's sound and its button on a real iPhone (Safari), Android and desktop Chrome.
- [ ] After deploy, run https://kydo.co.il through Google's Rich Results Test (Product) and the Facebook Sharing Debugger (to refresh the WhatsApp/Facebook preview to `og-share.jpg`).
- [ ] In GA4, mark `purchase` as a key event (conversion) and check in DebugView / Realtime that page views and the test order's purchase arrive.
- [ ] In Meta Events Manager, check whether Automatic Advanced Matching is on (if so, keep it disclosed or turn it off); in Clarity settings, keep Masking on Balanced or Strict.
- [ ] During the test order, check that the thank-you page URL Grow redirects to carries no personal details in its query string (GA4 and Clarity record page URLs).
- [ ] After deploy, in Google Search Console run URL Inspection on https://kydo.co.il/ and click Request Indexing so Google refetches the new favicon (it can take days to weeks to show in results).
- [ ] Click Verify for kydo.co.il in Google Search Console (the file `googled49df8f7ca5cff85.html` is at the repo root; never delete or edit it), submit https://kydo.co.il/sitemap.xml and request indexing of the home page.
- [ ] Tell grow the 2 missing terms items (age limit, product liability) are live on https://kydo.co.il/terms.html and ask for final approval.
- [ ] Place one real test order on https://kydo.co.il: confirm the email arrives through Web3Forms, the Grow page opens, and after paying it lands on the thank-you page with the summary.
- [ ] In the Grow payment page settings, set the success-redirect URL to https://kydo.co.il/thank-you.html (and only the success one, never the failure/cancel one).
- [ ] Check in Meta Events Manager (Test Events) that PageView, ViewContent, AddToCart, InitiateCheckout, Lead and Purchase arrive from https://kydo.co.il.
- [ ] Have the return-shipping wording in `cancellation.html` checked against the law / the payment company's guidelines.
- [ ] If a marketing opt-in is ever added, it must default to unchecked (see Legal & Compliance §3).

---

## Installed Skills & Design Direction

Two design skills are installed for this project and must be used for every future UI change:
- **`impeccable`** (pbakaus/impeccable): `.claude/skills/impeccable`, committed to the repo. Run its context step, then the matching command (`polish`, `audit`, `critique`, `layout`…); read its craft floor before UI edits. Its design hook config is `.impeccable/config.json`.
- **Taste Skill** (Leonxlnx/taste-skill), invoked as `design-taste-frontend`: installed locally under `.claude/skills/design-taste-frontend` (not committed). Use it to review layout, copy and imagery against its anti-template rules.

Where a skill's generic rule conflicts with this file, `PRODUCT.md` or an explicit user brief, the project wins (e.g. the reviews carousel is manual-only by the user's request).

**KYDO's visual language:** light, warm and natural: airy light-blue grounds (`--bg`, `--bg-alt`), a warm sand ground (`--sand`) that echoes the natural wood of the boards, white cards with soft shadows, deep-blue accents (`--accent`), real product and lifestyle photographs, Heebo type, full Hebrew RTL. Dark grounds are reserved for the hero overlay, KPI strip and footer. Keep new UI in this language.

---

## Icon Usage
Icons are in `icons/sprite.svg` (Heroicons v2 outline, 24×24).  
Use: `<svg class="icon" aria-hidden="true"><use href="icons/sprite.svg#icon-NAME"></use></svg>`  
Available IDs: check, check-circle, shield-check, photo, bolt, compass, arrow-right, arrow-left, chevron-down, chat, star, cube, home, clock, map-pin, truck, wrench, heart, info, x, menu, sun, wave, lock, sparkles, tag, speaker-on, speaker-off

---

## UI/UX Pro Max — Auto-Activation

**Trigger this review automatically whenever the request involves:**
- Any layout or spacing change
- Adding, removing, or restyling a section or component
- Color, typography, or visual hierarchy changes
- Button, CTA, card, or form styling
- Navigation or scroll behavior
- Image sizing, cropping, or positioning
- Animations or transitions
- Mobile / responsive behavior
- Anything a product designer would need to approve before development

**Skip if:** the request is purely content text, file renaming, or server/config work.

**Decision rule:** If the task changes how something *looks*, *feels*, or *behaves* — run the UI/UX review below before touching code.

---

## Design Rules (Priority Order)

### 1. Accessibility — CRITICAL
- Text contrast ≥ 4.5:1 on light backgrounds; ≥ 3:1 for large headings
- Every interactive element must have a visible focus state
- Images must have meaningful `alt` text in Hebrew
- Heading hierarchy must be sequential (h1 → h2 → h3, no skipping)
- Color must never be the *only* indicator of meaning — always pair with text or icon
- Respect `prefers-reduced-motion`: disable or reduce CSS animations when requested

### 2. Touch & Click Targets — CRITICAL
- Minimum tap/click area: 44×44px for all buttons and links
- Minimum 8px gap between adjacent interactive elements
- Never rely on hover as the only interaction state — must work on touch

### 3. Performance — HIGH
- Use WebP or high-quality JPG for photos; PNG only for logos/transparency
- Images must have `width` and `height` attributes (or fixed CSS dimensions) to prevent layout shift
- Lazy-load images below the fold (`loading="lazy"`)
- No layout thrashing: avoid JS that reads and writes layout in the same frame

### 4. Style & Visual Consistency — HIGH
- **No emojis as structural icons** — use inline SVG (stroke-based, 24×24 viewBox)
- SVG icons must use `stroke="currentColor"` to inherit theme color
- Stroke width consistent: 2px throughout (never mix 1.5px and 2px)
- Icon sizes defined in CSS, not ad-hoc inline: `width: 24px; height: 24px`
- CSS custom properties (variables) for all colors — never hardcode hex in component rules
- Brand accent: `--accent: #0E47A1`; light-bg accent: `--accent` (not `--accent-lt`)
- `--accent-lt` is only for elements on dark backgrounds (hero overlay, CTA, footer)

### 5. Layout & Responsive — HIGH
- Mobile-first: test at 375px width before considering desktop
- No horizontal scroll at any viewport width
- `max-width: 1100px` container centered with `margin-inline: auto`
- Spacing rhythm: multiples of 4/8px — never arbitrary values like 13px or 27px
- Section vertical padding: `5.5rem 0` default; reduce for mobile
- RTL: use `padding-inline`, `margin-inline`, `inset-inline` — never `left`/`right` for logical properties

### 6. Typography & Color — MEDIUM
- Body text minimum: 14px (`0.875rem`); preferred: 16px+
- Line-height: 1.6 for body, 1.14–1.2 for headings
- Letter-spacing: negative (`-0.025em`) for large headings only
- On light backgrounds (`--bg`, `--bg-alt`, `--card`): text = `var(--text)` (#0C1C30), muted = `var(--muted)` (#4A6580)
- On dark backgrounds (`--dark`): text = `var(--white)`, muted = `rgba(255,255,255,0.75)`
- Never use gray-on-gray combinations

### 7. Animation — MEDIUM
- Micro-interactions: 150–300ms duration max
- Use `ease` or `cubic-bezier` — never `linear` for UI transitions
- Hover effects: `transform: translateY(-Xpx)` + `box-shadow` (never animate `width`/`height`)
- Image zoom on hover: `transform: scale(1.04–1.06)` with `overflow: hidden` on parent
- All animations must be wrapped in `@media (prefers-reduced-motion: no-preference)` if decorative

### 8. Navigation — HIGH
- Navbar: fixed, transparent over hero, switches to frosted glass on scroll
- On scroll (light theme): `background: rgba(232,245,248,0.95)` + dark logo/links
- Smooth scroll: `scroll-behavior: smooth` on `html`
- Active/hover nav links: clear color change, never layout shift
- CTA button in nav: always `btn-primary` style, never just a text link

### 9. RTL-Specific — CRITICAL for this project
- All flex/grid layouts must be verified in RTL direction
- Text alignment: `text-align: right` default; `text-align: center` for hero/headers
- Arrows in CTAs: use `→` (→) which correctly points left-to-right even in RTL contexts
- Absolute positioned labels: use `right` for start-of-text side in RTL

### 10. Images — HIGH
- `object-fit: cover` with explicit container height for cropped images
- `object-fit: contain` with padding for product photos on cards
- `object-position` must be set intentionally — never rely on default `center center` without checking
- Lifestyle photos: gradient overlay (`rgba(6,16,30,0.78)` → transparent) for text legibility on dark
- Hero: full-viewport background image with `background-size: cover; background-position: center`

---

## Pre-Delivery Checklist

Before delivering any UI change:

**Visual**
- [ ] No emojis used as icons — SVG only
- [ ] All colors use CSS variables, not hardcoded hex
- [ ] Consistent stroke width on SVG icons (2px)
- [ ] Contrast ratios pass on both light and dark sections

**Layout**
- [ ] Tested at 375px mobile width — no horizontal scroll
- [ ] Spacing follows 4/8px rhythm
- [ ] RTL layout verified (flex direction, text alignment, logical properties)

**Interaction**
- [ ] Hover states defined for all clickable elements
- [ ] Transition duration 150–300ms with `ease`
- [ ] No layout shift on hover/click

**Images**
- [ ] `object-position` explicitly set for all cropped images
- [ ] Alt text in Hebrew for all images
- [ ] No unconstrained images causing layout reflow

---

## Current CSS Variables Reference

```css
:root {
  --bg:         #E8F5F8;   /* main light background */
  --bg-alt:     #D8EDF2;   /* alternate section background */
  --card:       #FFFFFF;
  --card-2:     #F0F8FC;
  --dark:       #030A15;   /* hero overlay, KPI strip, footer */
  --dark-2:     #050E1C;   /* footer */
  --text:       #0C1C30;
  --muted:      #4A6580;
  --accent:     #0E47A1;   /* brand blue */
  --accent-hov: #0A3480;
  --accent-lt:  #2D70E8;   /* accent on dark backgrounds only */
  --border:     #B4D4E4;
  --field-border: #7A93AB; /* form-control borders, 3:1 on white */
  --error:      #B42318;   /* validation messages */
  --sand:       #F4EFE7;   /* warm light ground: order section */
  --sand-line:  #E3D9C9;
  --white:      #FFFFFF;
  --r:          12px;
  --sh:         0 4px 24px rgba(14,71,161,0.08);
  --sh-lg:      0 16px 56px rgba(14,71,161,0.15);
}
```

---

## Legal & Compliance (Israel)

This section defines the Israeli regulatory and accessibility baseline for every page on this site. It applies in addition to the Design Rules above — accessibility requirements here are the legal floor, not just UX polish.

### 1. Directionality & Language — CRITICAL
- Every HTML document's `<html>` tag must declare both: `<html lang="he" dir="rtl">`
- Never rely on CSS `direction: rtl` alone as a substitute for the `dir` attribute — screen readers, form controls, and browser UI chrome (e.g. `<select>`, date pickers) key off the HTML attribute, not just the computed style
- Any future additional page (not just `index.html`) must carry the same `lang="he" dir="rtl"` pair

### 2. Accessibility — ת"י 5568 / WCAG 2.1 AA — CRITICAL
Israel's Equal Rights for Persons with Disabilities regulations (תקנות נגישות השירות) adopt ת"י 5568, which is Israel's localization of WCAG 2.0/2.1 Level AA. Treat AA as the legal minimum, not an aspirational target.
- Every `<img>` has a meaningful `alt` attribute **written in Hebrew**, describing the image's content/purpose — never a transliterated filename, never left empty unless the image is purely decorative (in which case use `alt=""` deliberately, not an omission)
- Every icon-only interactive element (a button or link with no visible text label) has an `aria-label` in Hebrew describing its action (e.g. `aria-label="סגור תפריט"`, not `aria-label="Close"`)
- Heading hierarchy is sequential on every page: `h1` → `h2` → `h3`, never skipping a level (e.g. `h2` straight to `h4`) and never more than one `h1` per page
- Every interactive element has a visible `:focus-visible` state (already defined globally — see Design Rules §1) — never remove or suppress it with `outline: none` without supplying a replacement indicator
- This builds on, and does not replace, Design Rule §1 (contrast ratios, color-not-as-sole-indicator, `prefers-reduced-motion`) and §2 (44×44px touch targets)

### 3. E-commerce Legal Requirements — CRITICAL
Baseline obligations under Israeli consumer-protection and e-commerce law (חוק הגנת הצרכן, תקנות הגנת הצרכן (ביטול עסקה), and the anti-spam provision of חוק התקשורת — "חוק הספאם"):
- **Persistent footer, every page:** must include links to an accessibility statement (הצהרת נגישות), the site's terms (תקנון), a privacy policy (מדיניות פרטיות), and the right-of-cancellation / return policy (ביטול עסקה). These are not optional decoration — their absence is a compliance gap, not a design choice.
- **Marketing opt-in checkboxes:** any checkbox for newsletter/SMS/marketing consent must default to **unchecked**. Never pre-check a marketing opt-in on behalf of the user — under חוק הספאם, consent must be an affirmative, un-coerced action.
- **Currency display:** all prices are shown in New Israeli Shekels using the `₪` symbol (not `ILS`, not `NIS`, not a bare number) — consistent with how pricing already appears across `index.html` (e.g. `₪390`).

**Status:** every page's footer links to the terms, shipping, cancellation/returns, privacy and accessibility pages and shows the business details, including the עוסק פטור number and street address. The site has no marketing opt-in checkbox; if one is added it must default to unchecked.
