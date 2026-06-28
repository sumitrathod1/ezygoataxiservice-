# EzyGoa Taxi Services

**Best City Tours and Taxi Services in Goa**

Official website for EzyGoa Taxi Services — built with Next.js 14 (App Router), TypeScript, and Tailwind CSS.

---

## Quick Start

### Prerequisites
- Node.js 20+
- npm 10+

### Local Development

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

---

## Project Structure

```
ezygoataxiservice/
├── app/                        # Next.js App Router pages
│   ├── layout.tsx              # Root layout (Header, Footer, WhatsApp button)
│   ├── globals.css             # Tailwind base styles
│   ├── page.tsx                # Home page (/)
│   ├── about/page.tsx          # About Us (/about/)
│   ├── services/page.tsx       # Services (/services/)
│   ├── fleet/page.tsx          # Fleet gallery (/fleet/)
│   ├── contact/page.tsx        # Contact + Booking Form (/contact/)
│   ├── faq/page.tsx            # FAQ with FAQPage schema (/faq/)
│   ├── privacy-policy/         # (/privacy-policy/)
│   ├── terms-and-conditions/   # (/terms-and-conditions/)
│   ├── cancellation-refund-policy/ # (/cancellation-refund-policy/)
│   ├── sitemap.ts              # Auto-generates /sitemap.xml
│   └── robots.ts               # Auto-generates /robots.txt
├── components/
│   ├── Header.tsx              # Sticky responsive nav
│   ├── Footer.tsx              # Footer with links
│   ├── BookingForm.tsx         # WhatsApp booking form
│   ├── WhatsAppButton.tsx      # Floating WhatsApp button
│   └── FAQAccordion.tsx        # Client-side FAQ accordion
├── public/
│   └── images/                 # Vehicle images (see below)
├── Dockerfile
├── next.config.ts
└── tailwind.config.ts
```

---

## Image Placeholders — Replace These

Drop your vehicle images in `public/images/` with these exact filenames:

| File | Used For |
|------|----------|
| `hatchback.jpg` | Hatchback vehicle card |
| `dzire.jpg` | Maruti Dzire sedan card |
| `ertiga.jpg` | Ertiga MPV card |
| `innova.jpg` | Innova Crysta SUV card |
| `minibus.jpg` | Mini Bus card |
| `bus.jpg` | Bus card |
| `og-image.jpg` | Open Graph / social share image (1200×630 px) |
| `logo.png` | Logo for JSON-LD schema |

All vehicle placeholders currently show an SVG icon. Replace with WebP/JPG images for best performance. Use `next/image` to get WebP conversion automatically.

---

## Environment Variables

Create `.env.local` for any runtime config:

```bash
# Optional: your canonical domain
NEXT_PUBLIC_SITE_URL=https://www.ezygoataxiservices.com
```

No environment variables are required for basic operation.

---

## Deployment: Hetzner + Easypanel + Caddy/Nginx + SSL

### Step 1 — Build & Push Docker Image

```bash
# Build image
docker build -t ezygoataxiservice:latest .

# Tag for your registry (e.g., Docker Hub or Hetzner Registry)
docker tag ezygoataxiservice:latest your-registry/ezygoataxiservice:latest

# Push
docker push your-registry/ezygoataxiservice:latest
```

### Step 2 — Easypanel Setup

1. Log in to your Easypanel dashboard (e.g., `https://panel.yourhetzner.com`).
2. Click **Create Service → App**.
3. Select **Docker Image** and paste your image URL.
4. Set **Port** to `3000`.
5. Add domain: `ezygoataxiservices.com` and `www.ezygoataxiservices.com`.
6. Easypanel will automatically provision a **Let's Encrypt SSL certificate** via Caddy.
7. Click **Deploy**.

### Step 3 — Nginx Reverse Proxy (if using manually)

If you prefer Nginx instead of Caddy, create `/etc/nginx/sites-available/ezygoataxiservice`:

```nginx
server {
    listen 80;
    server_name ezygoataxiservices.com www.ezygoataxiservices.com;
    return 301 https://$host$request_uri;
}

server {
    listen 443 ssl http2;
    server_name ezygoataxiservices.com www.ezygoataxiservices.com;

    ssl_certificate     /etc/letsencrypt/live/ezygoataxiservices.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/ezygoataxiservices.com/privkey.pem;

    location / {
        proxy_pass         http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header   Upgrade $http_upgrade;
        proxy_set_header   Connection 'upgrade';
        proxy_set_header   Host $host;
        proxy_set_header   X-Real-IP $remote_addr;
        proxy_set_header   X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header   X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
}
```

```bash
sudo ln -s /etc/nginx/sites-available/ezygoataxiservice /etc/nginx/sites-enabled/
sudo certbot --nginx -d ezygoataxiservices.com -d www.ezygoataxiservices.com
sudo nginx -t && sudo systemctl reload nginx
```

### Step 4 — Verify Deployment

```bash
# Check all routes return 200
curl -I https://www.ezygoataxiservices.com/
curl -I https://www.ezygoataxiservices.com/about/
curl -I https://www.ezygoataxiservices.com/services/
curl -I https://www.ezygoataxiservices.com/fleet/
curl -I https://www.ezygoataxiservices.com/contact/
curl -I https://www.ezygoataxiservices.com/faq/
curl -I https://www.ezygoataxiservices.com/privacy-policy/
curl -I https://www.ezygoataxiservices.com/terms-and-conditions/
curl -I https://www.ezygoataxiservices.com/cancellation-refund-policy/
curl -I https://www.ezygoataxiservices.com/sitemap.xml
curl -I https://www.ezygoataxiservices.com/robots.txt
```

---

## After Go-Live Checklist

- [ ] Add real vehicle images to `public/images/`
- [ ] Create `public/og-image.jpg` (1200×630 px)
- [ ] Add real `public/favicon.ico` and `public/apple-touch-icon.png`
- [ ] Set canonical URL in `app/layout.tsx` `metadataBase`
- [ ] Update Google Maps iframe embed URL in `app/contact/page.tsx`
- [ ] Submit `sitemap.xml` to Google Search Console
- [ ] Verify Google Business Profile is linked
- [ ] Run Lighthouse audit — target 90+ on mobile
- [ ] Test booking form WhatsApp redirect on real device

---

## Tech Stack

- [Next.js 14](https://nextjs.org/) — App Router, SSG/SSR hybrid
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [next/image](https://nextjs.org/docs/app/api-reference/components/image) — automatic WebP, lazy loading

---

## License

Proprietary — EzyGoa Taxi Services. All rights reserved.
