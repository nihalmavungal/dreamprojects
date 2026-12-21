# Dream Projects Website

A modern, responsive Next.js website for **Dream Projects**—an engineering project development and technical mentorship studio helping college students build mini projects, final-year projects, and innovative prototypes.

## Tech Stack

- **Framework:** Next.js (App Router) + TypeScript
- **Styling:** Tailwind CSS v4
- **Animations:** Framer Motion (respects `prefers-reduced-motion`)
- **Icons:** Lucide React
- **Enquiry Storage:** Google Sheets via a deployed Google Apps Script Web App & secure server-side API route (`/api/enquiry`)
- **Fonts:** Inter, Space Grotesk & JetBrains Mono via `next/font/google`

---

## 1. Run the Website Locally

### Prerequisites
- Node.js 20+ (LTS recommended)

### Steps
1. Install dependencies:
   ```bash
   npm install
   ```
   *(On Windows PowerShell where script execution is restricted, use `npm.cmd install`.)*

2. Create your local environment file:
   ```bash
   cp .env.example .env.local
   ```
   Fill in your actual contact details and Google Apps Script endpoint when ready (details below).

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

5. Before deploying, run a production build check:
   ```bash
   npm run build
   ```

---

## 2. Update Business Contact Details

All contact details are centralized in **`src/config/site.ts`** and read from environment variables so no fake phone numbers, emails, or social links are hardcoded in components.

You can either set them in `.env.local` (recommended for production hosting):

```env
NEXT_PUBLIC_SITE_URL=https://your-domain.com
NEXT_PUBLIC_WHATSAPP_NUMBER=919XXXXXXXXX
NEXT_PUBLIC_WHATSAPP_DISPLAY=+91 9XXXX XXXXX
NEXT_PUBLIC_CONTACT_EMAIL=hello@yourdomain.com
NEXT_PUBLIC_INSTAGRAM_URL=https://instagram.com/yourhandle
NEXT_PUBLIC_INSTAGRAM_HANDLE=@yourhandle
```

- **WhatsApp floating button & project links:** Use digits only with country code (no `+`, spaces, or dashes) in `NEXT_PUBLIC_WHATSAPP_NUMBER`. Individual project pages automatically pre-fill the project name in the WhatsApp message.
- **Unconfigured state:** When a value is left blank, the UI gracefully adapts (for example, directing visitors to the `/contact` enquiry form instead of rendering broken links).

---

## 3. Add New Projects

The portfolio is completely data-driven from **`src/data/projects.ts`**.

1. Place your new project cover photograph inside `public/images/projects/` (recommended aspect ratio: `16:9` or `16:10`, compressed JPEG/WebP under 300 KB–600 KB).
2. Open `src/data/projects.ts` and add a new entry to the `projects` array:
   ```ts
   {
     slug: "solar-tracker-prototype",
     name: "Dual-Axis Solar Tracker",
     shortDescription: "Automated solar tracking prototype using LDR sensors and servo actuators.",
     categories: ["Hardware", "IoT"],
     primaryCategory: "Hardware",
     coverImage: "/images/projects/solar-tracker.jpg",
     coverAlt: "Dual-axis solar tracker prototype mounted on workbench",
     isPlaceholderImage: false,
     technologies: ["Arduino", "LDR Sensors", "Servo Motors", "CAD"],
     overview: "...",
     problemStatement: "...",
     proposedSolution: "...",
     keyFeatures: ["..."],
     workingPrinciple: ["..."],
     gallery: [
       {
         src: "/images/projects/solar-tracker.jpg",
         alt: "Front view of dual-axis solar tracker",
         caption: "Completed prototype during daylight calibration.",
       },
     ],
     demoVideoUrl: "https://www.youtube.com/embed/YOUR_VIDEO_ID", // optional
   }
   ```
3. Save the file. The new project automatically appears:
   - On the homepage portfolio section and `/projects` page
   - Inside matching category filter tabs (`Hardware`, `Software`, `IoT`, `AI & ML`, `Robotics`)
   - With its own dynamic `/projects/solar-tracker-prototype` detail page
   - Inside `sitemap.xml` for SEO

---

## 4. Replace Project & About Us Photographs

### Project Photos
The six initial portfolio entries use illustrative prototype photographs stored in `public/images/projects/`:
- `smart-water-treatment.jpg`
- `automatic-smart-bell.jpg`
- `ai-shopping-cart.jpg`
- `assistive-vision.jpg`
- `programmable-macropad.jpg`
- `smart-fire-detection.jpg`

To replace any photograph with an actual photo of your finished project:
1. Overwrite the corresponding file in `public/images/projects/` (or add a new filename and update `coverImage` and `gallery[0].src` in `src/data/projects.ts`).
2. Set **`isPlaceholderImage: false`** on that project entry (and remove `isPlaceholder: true` from its gallery item) to remove the `"Concept Visual"` badge.

### Hero Workbench Visual
Replace `public/images/hero/workbench.jpg` to swap the hero engineering bench photograph.

### About Us Workshop & Team Photos
The **About Us** section (`src/components/AboutSection.tsx`) includes clean placeholder slots labelled with suggested paths:
- `public/images/about/workshop.jpg`
- `public/images/about/team.jpg`
- `public/images/about/behind-the-scenes.jpg`

Upload your real workshop, team, and behind-the-scenes photos to `public/images/about/` and swap the slot divs in `src/components/AboutSection.tsx` with Next.js `<Image />` elements.

---

## 5. Configure Google Sheets Enquiry Integration

The enquiry form posts to the server-side API route **`src/app/api/enquiry/route.ts`**, which validates all fields, checks honeypot + minimum fill-time spam protection, applies per-IP rate limiting, and forwards accepted submissions to a deployed Google Apps Script Web App.

> **Important:** By design, the form **never** displays a success confirmation unless the backend actually receives an `{ ok: true }` confirmation from Google Apps Script. If `GOOGLE_APPS_SCRIPT_WEBHOOK_URL` is not configured, the API returns HTTP `503` and the form shows a clear error notice.

### Setup Steps
1. Create a new **Google Sheet** (for example: *Dream Projects Enquiries*).
2. Open **Extensions → Apps Script**.
3. Replace the default code in `Code.gs` with the full contents of **`google-apps-script/Code.gs`** from this repository.
4. Click **Project Settings (gear icon) → Script Properties** and add:
   - `SHARED_SECRET`: a strong random string (recommended; must match `GOOGLE_APPS_SCRIPT_SHARED_SECRET` in `.env.local`).
   - `SHEET_NAME` *(optional)*: sheet tab name (defaults to `Enquiries`).
   - `DRIVE_FOLDER_ID` *(optional)*: Google Drive folder ID if you want optional requirement document uploads saved to Drive.
5. Click **Deploy → New deployment**:
   - Type: **Web app**
   - Execute as: **Me**
   - Who has access: **Anyone**
6. Authorize the script when prompted and copy the **Web app URL**.
7. Add these server-only variables to your `.env.local` (and your hosting provider's Environment Variables dashboard — **never** prefix them with `NEXT_PUBLIC_`):
   ```env
   GOOGLE_APPS_SCRIPT_WEBHOOK_URL=https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec
   GOOGLE_APPS_SCRIPT_SHARED_SECRET=your-same-random-secret
   ```
8. Restart the dev server (or redeploy) and submit a test enquiry to confirm a new row appears in your Google Sheet.

---

## 6. Deploy the Website

Dream Projects runs smoothly on free-tier and low-cost hosting platforms that support Next.js API routes:

### Vercel (Recommended)
1. Push this repository to GitHub, GitLab, or Bitbucket.
2. Import the repository in [Vercel](https://vercel.com/new).
3. Add the environment variables from `.env.example` under **Project Settings → Environment Variables**.
4. Click **Deploy**.

### Netlify / Node Hosting
- Build command: `npm run build`
- Start command (Node server): `npm run start`
- Ensure all server-side environment variables (`GOOGLE_APPS_SCRIPT_WEBHOOK_URL`, `GOOGLE_APPS_SCRIPT_SHARED_SECRET`) and `NEXT_PUBLIC_*` variables are configured in the host dashboard.

---

## Folder Structure

```text
├── google-apps-script/
│   └── Code.gs                  # Google Sheets + optional Drive webhook receiver
├── public/
│   └── images/
│       ├── hero/                # Hero workbench photograph
│       └── projects/            # Portfolio prototype photographs
├── src/
│   ├── app/
│   │   ├── api/enquiry/route.ts # Server-side validation, spam checks & forwarding
│   │   ├── contact/page.tsx     # Dedicated enquiry page
│   │   ├── privacy-policy/      # Privacy policy page
│   │   ├── projects/
│   │   │   ├── page.tsx         # Filterable portfolio page
│   │   │   └── [slug]/page.tsx  # Dynamic project detail pages
│   │   ├── terms/               # Terms & conditions page
│   │   ├── opengraph-image.tsx  # Dynamic Open Graph preview
│   │   ├── robots.ts            # robots.txt generator
│   │   ├── sitemap.ts           # Dynamic sitemap.xml
│   │   ├── globals.css          # Theme tokens & technical grid utilities
│   │   ├── layout.tsx           # Root layout, fonts & SEO metadata
│   │   └── page.tsx             # Homepage
│   ├── components/              # Reusable UI & section components
│   ├── config/site.ts           # Single source of truth for contact & nav config
│   ├── data/
│   │   ├── content.ts           # Services, achievements, steps, benefits, FAQs
│   │   └── projects.ts          # Data-driven project portfolio
│   └── lib/
│       ├── validation.ts        # Shared client/server enquiry validation
│       └── whatsapp.ts          # Configurable WhatsApp URL & message helpers
└── .env.example
```
