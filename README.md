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
├── app/                    # Next.js app directory
│   ├── layout.tsx         # Root layout with SEO metadata
│   ├── page.tsx           # Home page
│   └── globals.css        # Global styles
├── components/            # React components
│   ├── sections/         # Page sections
│   │   ├── Hero.tsx
│   │   ├── PhilosophySection.tsx
│   │   ├── SanctuarySection.tsx
│   │   ├── ServicesSection.tsx
│   │   ├── AboutSection.tsx
│   │   ├── GallerySection.tsx
│   │   └── ContactSection.tsx
│   ├── Navbar.tsx
│   ├── Footer.tsx
│   ├── Logo.tsx
│   └── ServiceDetail.tsx
├── data/                  # Data files
│   ├── services.ts
│   ├── testimonials.ts
│   ├── faqs.ts
│   ├── clinic.ts
│   ├── gallery.ts
│   ├── philosophy.ts
│   └── serviceDetails.ts
└── types.ts               # TypeScript type definitions
```

## SEO Configuration

The website is optimized for:
- **Location**: Greater Kailash-1, New Delhi
- **Doctor**: Dr. Randhir Kishore
- **Services**: All dental services are included in metadata
- **Keywords**: Dental clinic, dentist, microscopic dentistry, implants, etc.

SEO metadata is configured in `app/layout.tsx`.

## Services

1. **Root Canal Treatment** - Microscopic endodontics
2. **Dental Implants** - Italian-trained precision
3. **Cosmetic Dentistry** - Veneers and whitening
4. **Smile Design** - Digital preview and facial analysis
5. **Invisalign & Aligners** - Clear orthodontic treatment
6. **Teeth Whitening** - Professional-grade brightening
7. **CAD-CAM Crowns** - Digital laboratory restorations

## Data Management

All content is stored in the `data/` folder:
- `services.ts` - Service listings
- `testimonials.ts` - Patient testimonials
- `faqs.ts` - Frequently asked questions
- `clinic.ts` - Clinic information and contact details
- `gallery.ts` - Gallery items and categories
- `philosophy.ts` - Philosophy sections
- `serviceDetails.ts` - Detailed service information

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

Add new services in `data/services.ts` and corresponding details in `data/serviceDetails.ts`.

### Modifying Colors

Update the brand colors in `tailwind.config.ts` under the `brand` color palette.

## License

Private project for Dentisterie dental clinic.

## Contact

**Dr. Randhir Kishore**  
S-182, Greater Kailash 1, New Delhi - 110048  
Phone: +91 8595354050
