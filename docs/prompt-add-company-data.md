# Prompt: add verified company data to the Esnad site (v2, with owner's answers)

Copy everything below the line into the Claude session that works on the site repository.

---

We received the company's official documents and the owner's answers. Replace the matching demo values in the repo with the real data below, write the texts the owner asked us to draft, and add the missing pages. Use `docs/required-client-data.md` (or your copy of it) as the map of where each field lives; item codes (A1, B4, ...) refer to it. Verify every path and line number in the current code before editing, since they may have moved. The site is already deployed on Cloudflare Pages on `esnad-altasheed.com`.

**Scope rules**

- Do NOT touch projects (`content/projects.json`, project images, the projects count stat). Projects are handled in a separate session.
- Do NOT touch: team section, working hours, warranty duration, "accredited lab" claim, the stats other than years, certificates/classification/chamber. Leave their demo flags as they are.
- Remove `"demo": true` only from fields you fill with real or owner-approved data.
- Never put the VAT number, the owner's ID number, or capital/shareholding info on the site.
- At the end, run the build and `npm run check:demo`, and give me a short list of changed files and anything still flagged.

## 1. Name and company data

| Item | Value |
|---|---|
| A1 Brand name (Arabic) | `إسناد التشييد` (keep as is, owner confirmed) |
| A2 Latin name | `Esnad Al-Tasheed` everywhere. Set `nameEn` = `Esnad Al-Tasheed`, and make `nameLatin` the same spelling in caps: `ESNAD AL-TASHEED`. Remove the `ESNAD ALTASHEED` (no hyphen) variant from JSON-LD alternate names. |
| A3 Legal name (Arabic) | `شركة إسناد التشييد للمقاولات العامة` |
| A3 Legal form | `شركة ذات مسؤولية محدودة` |
| A5 + A7 Unified National Number / CR | `7026637970` (under the new CR system this is both the CR number and the 700 number). Label it `الرقم الوطني الموحد`. |
| A6 VAT | **Do not show.** Remove the VAT field from `site.config` and from the footer. |
| A11 Founding year | `2021` |
| A14 Service area | Headquarters in Riyadh, works across the whole Kingdom. See section 4. |

Add new `site.config` fields where none exist (for example `company.legalNameAr`, `company.legalForm`, `company.foundingYear`, `company.unifiedNumber`) and wire them in:

- Footer legal line: `شركة إسناد التشييد للمقاولات العامة · الرقم الوطني الموحد: 7026637970`.
- Copyright (K4): `© <year> شركة إسناد التشييد للمقاولات العامة. جميع الحقوق محفوظة.`

## 2. Contact data

| Item | Value |
|---|---|
| B1 Phone (mobile) | display `+966 55 797 0662`, tel `+966557970662` |
| B2 WhatsApp Business (same number) | display `+966 55 797 0662`, wa.me `966557970662` |
| B3 Email (active) | `info@esnad-altasheed.com` |
| B4 Address (Arabic) | `3567 شارع الأمير بندر بن عبدالعزيز، حي النهضة` · city `الرياض، المملكة العربية السعودية` (update both `cityAr` and `localityAr`) |
| B4 Address (English, for JSON-LD) | `3567 Prince Bandar Ibn Abdulaziz, Al Nahdah Dist.`, `Riyadh` |
| B5 Postal code | `13221` |
| B6 National Address | building `3567`, additional no. `8903`, short address `RFNC3567`. Show `العنوان المختصر: RFNC3567` on the contact page under the address. No P.O. box, no branches. |
| B9–B12 Social links | see below |
| B14 "Reply within one business day" | Confirmed by the owner. Keep it and remove any demo flag on it. |

Also replace the example phone in the form error message in `content/contact.json` (close to the old demo number) with a neutral `05XXXXXXXX`.

**Social links** (replace the demo ones, remove demo flags, add the new networks with matching icons in the same style as the existing ones, and put all of them in JSON-LD `sameAs`). Use these clean URLs without tracking parameters:

1. Instagram: `https://www.instagram.com/esnadaltasheed`
2. Threads: `https://www.threads.com/@esnadaltasheed`
3. TikTok: `https://www.tiktok.com/@esnadaltasheed`
4. X: `https://x.com/esnadaltasheed`
5. Snapchat: `https://snapchat.com/t/3z8KA1a2`
6. LinkedIn: `https://www.linkedin.com/in/esnad-altasheed-1b1033457`

Remove any network not in this list (YouTube, Facebook).

## 3. Map (B7 + J5)

The owner shared this location: `https://maps.app.goo.gl/Hw4SYtPYs7zYFR5t7`. **Important:** that pin belongs to a different business (a glass shop) in the same building; the office is on the floor above it. Use the location only. Never show or copy that business's name, phone, or any of its details.

- Open the short link, take the coordinates from the final URL (the `@lat,lng` or `!3d…!4d…` part), and store them in `site.config` as `contact.geo` = `{ "lat": …, "lng": … }`. If you can't resolve it, stop and ask me for the coordinates instead of guessing.
- "Open in Google Maps" link: `https://www.google.com/maps/search/?api=1&query=<lat>,<lng>` (coordinates only, so it shows a pin, not the other business's listing). Expose it as `contact.mapsUrl`.
- Add an embedded map on the contact page: an `<iframe>` with `src="https://www.google.com/maps?q=<lat>,<lng>&z=17&output=embed"`, `loading="lazy"`, `referrerpolicy="no-referrer-when-downgrade"`, an Arabic `title`, responsive, styled to match the page. No API key needed.
- Update the CSP in `public/_headers` so the frame is allowed (`frame-src https://www.google.com https://maps.google.com;`), without loosening anything else.
- Add `geo` (GeoCoordinates) to the JSON-LD.

## 4. Service area and SEO

Riyadh is the priority, but the company works across the whole Kingdom.

- Replace the five-city list in all places (A14: `site.config` footer line and `areaServedAr`, `content/home.json`, and any other copy outside `projects.json`) with wording like `الرياض وجميع مناطق المملكة`. For the footer line: `مقاولات عامة وبناء وتشطيب في الرياض وجميع مناطق المملكة.`
- JSON-LD `areaServed`: `Riyadh` first, then `Saudi Arabia` (Country).
- Rewrite page titles and meta descriptions (I2–I6) so Riyadh is the main keyword, for example home: `إسناد التشييد | شركة مقاولات عامة في الرياض`, and mention serving the whole Kingdom in descriptions. Keep them natural, no keyword stuffing.
- The stat "number of cities = 5" no longer fits. Don't invent a number: leave it, but list it in your report.

## 5. Company age

The company was registered in 2021. Remove every "حديثة التأسيس" / "شركة جديدة" style wording (for example `content/home.json`, `content/about.json`). Change the "years of field work" stat to be computed from `company.foundingYear` (2021) at build time, so it updates every year (5 in 2026).

## 6. About texts: draft them yourself (owner approved)

The owner asked us to write these ourselves. Write them in clear, professional Saudi Arabic, matching the site's existing tone, and remove their demo flags:

- **D1 Company story:** a general contracting company based in Riyadh since 2021, serving clients across the Kingdom. Do NOT mention founder names or invent facts (team size, number of projects, awards).
- **D2 Vision, D3 Mission, D4 Values:** rewrite or polish the current ones.
- **D5/D6/D11 Work method and commitments:** keep the current commitments (weekly photo report, safety officer on site, written schedule and price before starting, price does not change without the owner's approval), the owner accepted them. Leave the warranty duration and the "accredited lab" claim exactly as they are now (still unconfirmed).

## 7. Services

The five current services stay, the owner confirmed all of them, including "Project management and supervision" and schools/primary health centres under General Contracting. Then:

- **Add a new service:** `الهدم وتجهيز المواقع` (demolition, site preparation) and **another one:** `أعمال الصرف الصحي` (sewerage networks and works), both are registered activities. Follow the exact structure of the existing services (title, summary, intro, 5 scope items, 3 steps) and the same icon style. Write the content yourself, realistic and without numbers or claims we can't prove.
- **Remove** the "periodic maintenance contracts" mention from the Renovation and Maintenance service.
- The services count is now seven: update every "خمس خدمات" text (`content/services.json`, `content/home.json`) or make it computed from the services array.

## 8. Legal pages (K1, K2) and 404

Create, in the same layout and style as the other pages, and link them in the footer:

- **سياسة الخصوصية** (`/privacy/`): basic policy under the Saudi Personal Data Protection Law (PDPL): what the contact form collects (name, phone, email, message), why (to answer the request), that it is not sold or shared except with the service that delivers the form, retention, the visitor's rights, analytics (see section 9), contact `info@esnad-altasheed.com`. Last updated date.
- **الشروط والأحكام** (`/terms/`): basic terms of use: site content for information only, quotes are not binding until a written contract, intellectual property, external links, governing law of the Kingdom of Saudi Arabia, contact.
- **404 page**: simple Arabic page with links to home and contact, `noindex`.
- Add the new pages to the sitemap (except 404).

## 9. Free analytics (J4)

Use **Cloudflare Web Analytics** (free, cookieless, no consent banner needed). Since the site is on Cloudflare Pages it can be turned on from the dashboard with no code (Pages project → Metrics → Web Analytics → Enable). Do not add Google Analytics. If you can't enable it from here, add nothing to the code and tell me the exact steps so I enable it myself; if a beacon script is needed, update the CSP in `public/_headers` to allow `https://static.cloudflareinsights.com` and `https://cloudflareinsights.com`. Mention the cookieless analytics in the privacy policy.

## 10. Quote form (J1, J2)

Form submissions must arrive at `info@esnad-altasheed.com` (owner confirmed). The endpoint is still the demo `https://formspree.io/f/xxxxdemo`, so the form always fails.

- Keep Formspree. The form ID has to come from a Formspree account registered with `info@esnad-altasheed.com`, which I'll create myself. Give me the exact steps (sign up with that email, verify it, create a form, copy the ID), and make the endpoint a single value in `site.config` (`form.endpoint`) so I only paste the ID there.
- Set the email subject (hidden `_subject` field) to `طلب عرض سعر جديد من موقع إسناد التشييد`, and make sure the visitor's email is used as reply-to (field named `email`).
- Keep the `_gotcha` honeypot. Remove the demo flag from the form config only after the real ID is in.
- Mention in the privacy policy that form data is delivered through Formspree to the company email.

## 11. JSON-LD summary (`build/lib/seo.mjs`)

`name` brand name, `legalName` `شركة إسناد التشييد للمقاولات العامة`, `alternateName` `Esnad Al-Tasheed`, `foundingDate` `2021`, `identifier` (PropertyValue) `7026637970`, `telephone` `+966557970662`, `email`, full `address` (PostalAddress with `postalCode` `13221`, `addressCountry` `SA`), `geo`, `areaServed`, `sameAs` with the six social links. No `vatID`.
