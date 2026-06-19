# AESTHETICA — Luxury Furniture Store

A premium e-commerce storefront for architectural furniture, built with a modern AI-assisted workflow.

> **Design** → [Google Stitch](https://stitch.withgoogle.com) &nbsp;·&nbsp; **Development** → [Claude](https://claude.ai) (Anthropic)

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| Database ORM | Prisma v7 + PostgreSQL |
| Auth | NextAuth v5 |
| State | Zustand v5 (localStorage persisted) |
| Icons | Lucide React |

## Features

- **Collections** — filterable & sortable product grid with URL-synced state
- **Search** — real-time modal search across all products
- **Cart** — persistent cart with quantity controls
- **Checkout** — multi-section form with delivery options, promo codes, and mock payment
- **Order Confirmation** — order tracker with estimated delivery
- **Responsive** — mobile drawer nav, adaptive layouts

## Getting Started

### 1. Clone & Install

```bash
git clone <repo-url>
cd furniture-store
npm install
```

### 2. Environment Variables

Copy `.env.example` to `.env` and fill in your values:

```bash
cp .env.example .env
```

```env
DATABASE_URL="postgresql://user:password@localhost:5432/aesthetica"
NEXTAUTH_SECRET="<generate: openssl rand -base64 32>"
NEXTAUTH_URL="http://localhost:3000"
```

### 3. Database

```bash
npm run db:generate   # Generate Prisma client
npm run db:migrate    # Run migrations
npm run db:seed       # Seed with sample products
```

### 4. Run

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Project Structure

```
src/
├── app/
│   ├── (shop)/           # Main storefront pages
│   │   ├── page.tsx      # Homepage
│   │   ├── collections/  # Product collections & filtering
│   │   ├── products/     # Product detail pages
│   │   ├── cart/         # Shopping cart
│   │   └── checkout/     # Checkout + confirmation
│   └── api/              # REST API routes
├── components/
│   ├── layout/           # Navbar, Footer, Search modal
│   ├── collection/       # Filter sidebar, product cards, pagination
│   ├── cart/             # Cart items, order summary
│   └── product/          # Product detail, gallery, reviews
├── features/             # Business logic (products, cart)
├── store/                # Zustand cart store
└── types/                # Shared TypeScript types
```

## Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Production build
npm run lint         # Lint
npm run db:generate  # Regenerate Prisma client
npm run db:migrate   # Run database migrations
npm run db:seed      # Seed database
npm run db:studio    # Open Prisma Studio
```

---

## Built With AI

This project was created entirely using an AI-assisted workflow:

- **[Google Stitch](https://stitch.withgoogle.com)** — UI/UX design, component layout, and visual design system
- **[Claude](https://claude.ai) by Anthropic** — Full development: Next.js implementation, business logic, API routes, state management, and security hardening

---

*AESTHETICA Furniture — Elevating the ordinary into the extraordinary.*
