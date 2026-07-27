# Horizon UI PRO — Premium React Admin Dashboard Landing Page

A pixel-perfect, fully responsive landing page clone for **Horizon UI PRO** built with **Next.js 14 (App Router)**, **JavaScript (JSX)**, **Tailwind CSS**, and **Framer Motion**.

---

## 🌟 Key Features & Sections

- ⚡ **Translucent Scrolled Navbar**: Dynamic scroll backdrop blur transition (`bg-white/90 backdrop-blur-2xl`) with dropdown navigation menus.
- 🚀 **Hero Section**: Rainbow gradient underline under *"10X faster"*, presentation visual, 6 brand partner logos, developer avatars, and golden star ratings.
- 🎯 **Adaptive Time-Saver Section**: Multi-layered presentation visual showcasing efficiency and time savings.
- 📊 **Main Features Grid**: Speedometer gauge metric visual for *"10X Faster"* + 44+ pre-built page collage visual for *"400+ Components"*.
- 🛠️ **Workflow Section**: 3 interactive feature cards (*React Dashboard Library*, *44+ Coded Page Templates*, *Theme Customizer Light/Dark*).
- 📱 **Dashboard Preview Grid**: 8 ready-to-use page preview cards with Mac window controls and external link icons.
- ⭐ **Developer Reviews & Testimonials**: 6 developer review cards with round user avatars + *Horizon Corporate Version* banner.
- 💳 **Interactive Pricing Section**: 6 tech stack filter buttons (`React + Chakra UI + TS`, `React + Tailwind CSS + JS`, etc.), Personal ($69), Teams ($189 with -72% discount badge), and Enterprise ($249) cards.
- ❓ **FAQ Accordion Section**: 11 expandable accordion items with smooth height transitions and chevron arrow rotations.
- 🖼️ **CTA Showcase Section**: 9 local `.webp` project preview cards loaded from `public/images/CTA/`.
- 🌐 **Discord Banner & Footer**: Community callout box, Product Hunt #3 badge, 4-column footer links, and copyright text.
- 🚫 **Standalone Custom 404 Page**: Dark Navy theme with glowing 404 number, navigation actions, and 3 quick destination cards.

---

## 🛠️ Technology Stack

- **Framework**: [Next.js 14](https://nextjs.org/) (App Router)
- **Language**: JavaScript (JSX - strictly no TypeScript)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Image Assets**: Local SVG & WebP images stored in `public/images/`

---

## 📁 Folder Structure

```
Horizon-UI-Pro/
├── app/
│   ├── layout.jsx            # Root HTML layout with Google Inter font
│   ├── page.jsx              # Landing page assembling all sections
│   ├── not-found.jsx         # Server Component 404 fallback
│   └── 404/
│       └── page.jsx          # Server Component for explicit /404 route
├── components/
│   ├── common/
│   │   ├── Container.jsx     # Responsive container wrapper (max-w-[1440px])
│   │   └── NotFoundClient.jsx# Client Component for 404 UI rendering
│   ├── home/
│   │   ├── Hero.jsx          # Hero section & partner logos banner
│   │   ├── AdaptiveSection.jsx# Adaptive time-saver presentation section
│   │   ├── Features.jsx      # 400+ Components & speedometer section
│   │   ├── WorkflowSection.jsx# 3-block workflow feature section
│   │   ├── DashboardPreview.jsx# 8 page preview grid section
│   │   ├── Testimonials.jsx  # Developer reviews & Corporate banner
│   │   ├── Pricing.jsx       # Interactive tech stack pricing grid
│   │   ├── FAQ.jsx           # 11 accordion question items
│   │   └── CTA.jsx           # 9 showcase cards section using CTA images
│   └── layout/
│       ├── Navbar.jsx        # Sticky translucent header navbar
│       └── Footer.jsx        # Discord banner & 4-column footer links
├── data/
│   ├── companies.js          # Hero company logos & avatars data
│   ├── faq.js                # 11 FAQ questions & answers dataset
│   └── navigation.js         # Header & Footer links dataset
├── public/
│   └── images/
│       ├── avatar/           # Avatar SVG assets
│       ├── avatars/          # User avatars
│       ├── CTA/              # Local CTA1.webp - CTA9.webp images
│       ├── dashboard/        # Dashboard page SVGs
│       ├── features/         # Speedometer gauge & page collage SVGs
│       ├── hero/             # Hero presentation graphic
│       ├── logos/            # Partner logos & Product Hunt badge
│       └── workflow/         # Workflow section SVGs
├── next.config.mjs           # Next.js configuration with static export ('out')
├── tailwind.config.js        # Tailwind colors & design tokens
├── package.json              # Project dependencies & scripts
└── README.md                 # Project documentation
```

---

## 🚀 Getting Started

### 1. Installation

Install all required dependencies:

```bash
npm install
```

### 2. Running Dev Server

Start the development server locally:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📦 Separate Production Build & Static Export

To generate the standalone production build files separately in an **`out/`** folder (ready for hosting on Netlify, Vercel, GitHub Pages, or any web server):

```bash
npm run build
```

The output files will be saved in the **`out/`** directory at the root of the project:

```
Horizon-UI-Pro/
└── out/
    ├── index.html            # Main home page static HTML
    ├── 404.html              # Custom 404 page static HTML
    ├── _next/                # Optimized static CSS & JS bundles
    └── images/               # Exported local image assets
```

---

## 📝 License

Created for demonstration purposes based on Horizon UI PRO design standards.