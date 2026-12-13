# Dentisterie - Premium Dental Clinic Website

A premium dental clinic website for **Dr. Randhir Kishore** located in **Greater Kailash-1, New Delhi**. Built with Next.js 15, TypeScript, and Tailwind CSS.

## Features

- 🦷 **Comprehensive Dental Services**: Root Canal Treatment, Dental Implants, Smile Design, Cosmetic Dentistry, Invisalign, Teeth Whitening, CAD-CAM Crowns
- 🔬 **Microscopic Dentistry**: Highlighting 20x magnification precision
- 📱 **Fully Responsive**: Optimized for all devices
- ⚡ **Next.js 15**: Latest React framework with App Router
- 🎨 **Modern UI**: Beautiful, boutique-inspired design
- 🔍 **SEO Optimized**: Comprehensive metadata for search engines
- ♿ **Accessible**: Built with accessibility in mind

## Tech Stack

- **Framework**: Next.js 15
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: @radix-ui/react-icons
- **Fonts**: Plus Jakarta Sans, Cormorant Garamond

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm, yarn, or pnpm

### Installation

1. Install dependencies:
```bash
npm install
# or
yarn install
# or
pnpm install
```

2. Run the development server:
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
├── app/                         # Routes (thin: they read from data/ and render components)
│   ├── layout.tsx               # Root layout, site-wide metadata and clinic schema
│   ├── page.tsx                 # Home page
│   ├── services/[slug]/         # 8 treatment pages (7 existing + Full Mouth Rehabilitation)
│   ├── blog/, blog/[slug]/      # Blog index and articles
│   ├── faq/, smile-gallery/, international-patients/, dr-randhir-kishore/,
│   ├── dentist-in-greater-kailash-1/, dentist-near-gk-2/, emergency-dentist-gk-1/,
│   ├── dental-implant-cost-delhi/
│   ├── sitemap.ts, robots.ts    # Generated /sitemap.xml and /robots.txt
├── components/
│   ├── page/                    # Shared page blocks and the StandardPage template
│   ├── service/, blog/, home/   # Feature components
│   ├── booking/                 # Booking form
│   ├── seo/JsonLd.tsx           # Renders schema.org JSON-LD
│   └── sections/                # Home page sections
├── data/
│   ├── seo/                     # SEO registry: one entry per page (path, title, description, H1, keywords)
│   ├── content/pages/           # Copy for the content pages
│   ├── content/services/        # Copy for the treatment pages
│   ├── faqs/                    # FAQ bank, one file per question group
│   ├── blog/                    # Blog posts, one file per article
│   ├── navigation.ts            # Menu and footer links
│   ├── social.ts                # Social profile links (empty = hidden)
│   ├── smileCases.ts            # Consented before/after cases for the gallery
│   ├── trust.ts                 # Home page trust strip
│   └── clinic.ts, services.ts, serviceDetails.ts, testimonials.ts, philosophy.ts
├── lib/
│   ├── site.ts                  # Site URL, map pin, phone and booking links
│   ├── seo/metadata.ts          # Builds Next.js metadata from a registry entry
│   ├── seo/schema/              # JSON-LD builders (clinic, doctor, service, FAQ, breadcrumb, article)
│   └── booking/                 # Booking submission and message formatting
└── tests/                       # Vitest unit tests
```

## SEO

The site follows the Dentisterie sitemap brief: 18 pages, one main keyword per page, and every page links to the three flagship pages (Smile Design, Full Mouth Rehabilitation, International Patients) and to Book.

- **One source of truth.** Each page's path, title, meta description, H1, subheading and keywords live in `data/seo/`. Metadata (`lib/seo/metadata.ts`), menus and the sitemap all read from it.
- **Titles.** Page titles get " | Dentisterie" added by the layout template. The home page uses its title as-is.
- **Structured data.** The layout adds the clinic (`Dentist`) and `WebSite` schema on every page. Pages add `BreadcrumbList`, `MedicalProcedure`, `FAQPage`, `Person` (doctor) or `BlogPosting` as relevant.
- **Sitemap.** `app/sitemap.ts` lists every registry page and blog post. The smile gallery is left out, and marked noindex, until `data/smileCases.ts` has at least one case.
- **Share image.** `public/og-image.png` (1200x630) is the default Open Graph image.

### Adding a page

1. Add an entry to `data/seo/corePages.ts` or `supportPages.ts`.
2. Write its copy in `data/content/pages/<name>.ts` as a `PageContent` object.
3. Create `app/<path>/page.tsx`:

```tsx
export const metadata = buildMetadata(PAGES.myPage);
export default function MyPage() {
  return <StandardPage pageKey="myPage" content={MY_PAGE_CONTENT} />;
}
```

4. Link to it from `data/navigation.ts` if it belongs in the footer.

### Adding a blog post

Create `data/blog/posts/<name>.ts` exporting a `BlogPost`, then add it to `BLOG_POSTS` in `data/blog/index.ts`. The route, sitemap entry and article schema are generated.

### Adding an FAQ

Add it to the right group in `data/faqs/`. Keep answers to 40 to 60 words. `link` is the page with more detail; `pages` lists where the question appears (the `/faq` page always shows every question).

### Adding gallery cases

Only add cases with written patient consent. Add them to `SMILE_CASES` in `data/smileCases.ts`; the gallery then becomes indexable automatically.

## Booking Form

`components/booking/BookingForm.tsx` sends requests through `lib/booking/submit.ts`:

- With `NEXT_PUBLIC_WEB3FORMS_KEY` set, requests are emailed to the clinic through [Web3Forms](https://web3forms.com) (free plan, 250 submissions a month). Create the key with the address that should receive bookings.
- Without a key, or if the email service fails, WhatsApp opens with the patient's details filled in.
- A hidden `botcheck` field filters simple spam bots.

## Environment Variables

See `.env.example`.

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_WEB3FORMS_KEY` | Booking form email delivery |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | Google Search Console verification meta tag |
| `NEXT_PUBLIC_GA_ID` | Google Analytics |
| `NEXT_PUBLIC_CLARITY_ID` | Microsoft Clarity |

## Testing

```bash
pnpm test          # run once
pnpm test:watch    # watch mode
```

Tests cover the SEO registry (unique titles and H1s, description length), metadata, structured data, sitemap and robots, internal links in all copy, FAQ rules (word counts, flagship coverage) and the booking submission and fallback.

## Building for Production

```bash
npm run build
npm start
```

## Deployment

The site can be deployed on:
- **Vercel** (recommended for Next.js)
- **Netlify**
- **AWS Amplify**
- Any platform supporting Next.js

## Analytics Setup

The website includes support for Google Analytics and Microsoft Clarity. To enable them:

1. Create a `.env.local` file in the root directory
2. Add your tracking IDs:

```env
# Google Analytics Tracking ID (format: G-XXXXXXXXXX)
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX

# Microsoft Clarity Project ID
NEXT_PUBLIC_CLARITY_ID=your-clarity-project-id
```

3. Get your Google Analytics ID from [Google Analytics](https://analytics.google.com/)
4. Get your Clarity Project ID from [Microsoft Clarity](https://clarity.microsoft.com/)

The analytics scripts will automatically load if the environment variables are set.

## Favicon Setup

The website is configured to use favicons from the `public/favicons/` directory. To add your favicons:

1. Place the following files in `public/favicons/`:
   - `favicon-96x96.png` - 96x96 PNG favicon
   - `favicon.svg` - SVG favicon (scalable)
   - `favicon.ico` - Traditional ICO favicon
   - `apple-touch-icon.png` - 180x180 PNG for Apple devices

2. The `site.webmanifest` file is already configured and will reference these files.

3. You can generate these favicons using:
   - [Favicon Generator](https://www.favicon-generator.org/)
   - [RealFaviconGenerator](https://realfavicongenerator.net/)
   - [Favicon.io](https://favicon.io/)

The favicon links are automatically added to the page head via the `FaviconLinks` component.

## Customization

### Updating Clinic Information

Edit `data/clinic.ts` to update:
- Clinic name and address
- Contact information
- Hours of operation
- Doctor qualifications

### Adding Services

Add the service to `data/services.ts`, its registry entry to `data/seo/corePages.ts` and `SERVICE_PAGE_KEYS`, its copy to `data/content/services/`, and (optionally) its process steps to `data/serviceDetails.ts`.

### Modifying Colors

Update the brand colors in `tailwind.config.ts` under the `brand` color palette.

## License

Private project for Dentisterie dental clinic.

## Contact

**Dr. Randhir Kishore**  
S-182, Greater Kailash 1, New Delhi - 110048  
Phone: +91 8595354050
