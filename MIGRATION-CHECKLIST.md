# Migration Checklist: WordPress → Next.js (EzyGoa Taxi Services)

This checklist ensures a **zero-downtime, zero-Google-Ads-disruption** migration from the old WordPress site to this new Next.js site.

> **Critical:** Google Ads campaigns link to specific URLs. Those URLs must continue to resolve with HTTP 200 after the migration. Follow every step in order.

---

## Phase 1 — Pre-Migration Preparation (do before touching DNS)

### 1.1 Audit current WordPress URLs
- [ ] Export all WordPress URLs from Google Search Console → Coverage report.
- [ ] Note every URL currently used in Google Ads campaigns (landing page URLs).
- [ ] Confirm the new Next.js site has a matching route for every Ads landing page URL.
- [ ] Run `curl -I <old-url>` on every critical URL and document current HTTP status codes.

### 1.2 Verify required routes in Next.js
All routes below **must** return HTTP 200. Confirm locally with `npm run dev`:

```
/                              ✅ Home
/about/                        ✅ About
/services/                     ✅ Services
/fleet/                        ✅ Fleet
/contact/                      ✅ Contact
/faq/                          ✅ FAQ
/privacy-policy/               ✅ Privacy Policy
/terms-and-conditions/         ✅ Terms & Conditions
/cancellation-refund-policy/   ✅ Cancellation & Refund
/sitemap.xml                   ✅ Auto-generated
/robots.txt                    ✅ Auto-generated
```

If WordPress had additional URLs used in Ads, add those routes to the Next.js project before proceeding.

### 1.3 Build the Next.js site
```bash
npm install
npm run build
# Confirm: no TypeScript errors, no build failures
```

### 1.4 Add all images
- [ ] Drop real vehicle photos in `public/images/` (filenames listed in README).
- [ ] Create `public/og-image.jpg` at 1200×630 px.
- [ ] Add `public/favicon.ico`.
- [ ] Rebuild: `npm run build`.

---

## Phase 2 — Staging Deployment (test on IP / staging domain FIRST)

### 2.1 Deploy to Hetzner (staging)
- [ ] Build Docker image: `docker build -t ezygoataxiservice:latest .`
- [ ] Deploy to Hetzner server via Easypanel **without** pointing DNS yet.
- [ ] Access the app via the server's IP address or a staging subdomain (e.g., `staging.ezygoataxiservices.com`).

### 2.2 Verify every route on staging
Run each URL against the staging IP/subdomain and confirm HTTP 200:

```bash
BASE=http://<your-hetzner-ip>:3000   # or staging subdomain

curl -I $BASE/
curl -I $BASE/about/
curl -I $BASE/services/
curl -I $BASE/fleet/
curl -I $BASE/contact/
curl -I $BASE/faq/
curl -I $BASE/privacy-policy/
curl -I $BASE/terms-and-conditions/
curl -I $BASE/cancellation-refund-policy/
curl -I $BASE/sitemap.xml
curl -I $BASE/robots.txt
```

- [ ] All return `HTTP/1.1 200 OK`.
- [ ] Check Google Ads landing page URLs specifically.

### 2.3 Functional testing on staging
- [ ] Booking form submits and opens WhatsApp with pre-filled message.
- [ ] WhatsApp floating button works on mobile.
- [ ] Click-to-call links work on mobile.
- [ ] Header navigation works on mobile (hamburger menu opens/closes).
- [ ] FAQ accordion opens and closes.
- [ ] Google Maps iframe loads on Contact page.
- [ ] All images load (or SVG placeholders visible if images not yet added).

### 2.4 SEO validation on staging
- [ ] Open each page and check `<title>` tag is unique and correct.
- [ ] Verify `<meta name="description">` is present on every page.
- [ ] Check canonical URL `<link rel="canonical">` points to `https://www.ezygoataxiservices.com/…` (not the staging URL).
- [ ] Use Google's Rich Results Test on `/faq/` URL to validate FAQPage schema.
- [ ] Use Google's Rich Results Test on `/` and `/contact/` for LocalBusiness schema.
- [ ] Run Lighthouse on staging: target **90+ on mobile**.

---

## Phase 3 — Go-Live (DNS switch)

### 3.1 Lower DNS TTL 24 hours before
- [ ] In your DNS provider, set the A record TTL for `ezygoataxiservices.com` and `www.` to **60 seconds** (1 minute). Do this ~24 hours before the planned switch to speed up propagation.

### 3.2 Pause Google Ads (briefly — optional but safer)
- [ ] Log into Google Ads.
- [ ] **Pause all active campaigns** 5 minutes before the DNS switch.
- [ ] This prevents wasted spend during the propagation window (usually < 5 minutes with low TTL).

### 3.3 Switch DNS
- [ ] Update the A record to point to your Hetzner server IP.
- [ ] Update the www CNAME/A record similarly.
- [ ] Confirm with: `nslookup ezygoataxiservices.com` (should return Hetzner IP within ~2 minutes).

### 3.4 Enable SSL
- [ ] Easypanel provisions SSL automatically. Verify `https://` works.
- [ ] Confirm HTTP redirects to HTTPS: `curl -I http://www.ezygoataxiservices.com/` → `301` → `https://`.

### 3.5 Verify live site
```bash
curl -I https://www.ezygoataxiservices.com/
curl -I https://www.ezygoataxiservices.com/services/
curl -I https://www.ezygoataxiservices.com/contact/
# … repeat for all routes
```

- [ ] All routes return `HTTP 200` over `https://`.

### 3.6 Resume Google Ads
- [ ] **Resume all paused campaigns** in Google Ads.
- [ ] Verify Ads landing page URLs load correctly (open them in an incognito browser).
- [ ] Monitor Google Ads for 24 hours: watch click-through rates, bounce rates.

---

## Phase 4 — Post-Migration (within 48 hours)

### 4.1 Search Console
- [ ] Add the new site to [Google Search Console](https://search.google.com/search-console) if not already.
- [ ] Submit `https://www.ezygoataxiservices.com/sitemap.xml`.
- [ ] Request indexing for the home page and key landing pages.

### 4.2 Monitor
- [ ] Check Google Search Console → Coverage → No new errors for 7 days.
- [ ] Check Google Analytics (if set up) for traffic continuity.
- [ ] Monitor `robots.txt` is correctly allowing crawl: `https://www.ezygoataxiservices.com/robots.txt`.

### 4.3 Keep WordPress running (read-only)
- [ ] Do **not** delete the WordPress site for at least 30 days after migration.
- [ ] Keep it as a fallback in case DNS needs to roll back.
- [ ] After 30 days of stable traffic on the new site, you may decommission WordPress.

### 4.4 Restore DNS TTL
- [ ] Set TTL back to 3600 seconds (1 hour) or higher after confirming stability.

---

## Rollback Plan

If something goes wrong after the DNS switch:

1. Immediately switch DNS A record back to the WordPress server IP.
2. With TTL at 60s, propagation takes ~2 minutes.
3. Investigate the issue on the Hetzner/staging server.
4. Fix and re-test before attempting the switch again.

---

## Key Contacts

| Item | Detail |
|------|--------|
| Phone | +91-7406008393 |
| Email | ezygoataxiservices@gmail.com |
| WhatsApp | wa.me/917406008393 |

---

*Prepared for EzyGoa Taxi Services. Last updated: June 2026.*
