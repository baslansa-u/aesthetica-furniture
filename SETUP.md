# AESTHETICA Furniture Store — Setup Guide

## Tech Stack
- **Next.js 16** (App Router) + TypeScript
- **Tailwind CSS v4** with Aesthetica design tokens
- **Prisma v7** with `@prisma/adapter-pg` (PostgreSQL driver)
- **NextAuth v5** (beta) for authentication
- **Zustand v5** for cart state (localStorage persisted)
- **Lucide React** for icons

## Quick Start

### 1. Environment Variables
Copy `.env.example` and fill in your values (never commit `.env`):
```env
DATABASE_URL="postgresql://user:password@localhost:5432/aesthetica"
NEXTAUTH_SECRET="<generate with: openssl rand -base64 32>"
NEXTAUTH_URL="http://localhost:3000"
```

> **Security:** Generate a strong `NEXTAUTH_SECRET` — do not reuse the placeholder value in production.

### 2. Database Setup
```bash
# Generate Prisma client (Prisma v7 — requires driver adapter)
npm run db:generate

# Run migrations
npm run db:migrate

# Seed with furniture products
npm run db:seed
```

### 3. Development
```bash
npm run dev
```

Visit http://localhost:3000

## Pages
| Route | Description |
|-------|-------------|
| `/` | Homepage — Hero, New Arrivals, Brand Story, Shop by Room |
| `/collections/[category]` | Collection listing with filters & pagination |
| `/products/[slug]` | Product detail — Gallery, Swatches, Reviews |
| `/cart` | Shopping cart — Items, Cross-sell, Order Summary |

## Architecture

```
src/
├── app/                     # Next.js App Router
│   ├── (shop)/              # Route group: Navbar + Footer layout
│   │   ├── page.tsx         # Homepage
│   │   ├── collections/     # Category listing
│   │   ├── products/        # Product detail
│   │   └── cart/            # Shopping cart
│   └── api/                 # REST API routes
├── components/              # React components
│   ├── layout/              # Navbar, Footer
│   ├── home/                # Homepage sections
│   ├── collection/          # Collection page components
│   ├── product/             # Product detail components
│   └── cart/                # Cart components
├── features/                # Service + Repository layers
│   ├── products/
│   └── cart/
├── lib/                     # Prisma client, auth, utils
├── store/                   # Zustand stores
└── types/                   # TypeScript types
```

## Design System (Aesthetica)
- **Fonts**: Playfair Display (headings) + DM Sans (body)
- **Primary**: `#000000` charcoal
- **Secondary**: `#6a5c48` sandstone
- **Background**: `#fcf9f5` alabaster
- **Shape**: Sharp corners (0px radius) throughout
- **Grid**: 12-column, 1440px max-width

## Prisma v7 Notes
Prisma v7 requires a driver adapter — no longer reads `DATABASE_URL` directly:
```ts
import { PrismaPg } from "@prisma/adapter-pg";
const adapter = new PrismaPg(process.env.DATABASE_URL!);
const prisma = new PrismaClient({ adapter });
```
