# PowerFashion

A luxury fashion-house website for **PowerFashion**, Uyo, Akwa Ibom — ready-to-wear shop, bespoke booking, lookbook collections, cart & checkout, and WhatsApp-first ordering.

Built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS v4**, **Motion (Framer Motion)**, **Prisma + SQLite** and a built-in **admin control panel**.

---

## Quick start

```bash
npm install
# first run only — create + seed the local database:
npx prisma migrate dev
npm run dev      # http://localhost:3000
```

> `npm install` runs `prisma generate` automatically. `npx prisma migrate dev`
> creates `prisma/dev.db` and seeds it with the catalogue, collections,
> settings and the first admin account.

Other scripts:

```bash
npm run build    # production build
npm run start    # serve the production build
npm run lint     # eslint
```

---

## What's inside

| Route | Page |
|-------|------|
| `/` | Home — hero, categories, featured pieces, bespoke + lookbook teasers, testimonials |
| `/shop` | Filterable catalogue (Ready-to-Wear · Fabrics · Accessories) with sort |
| `/shop/[slug]` | Product detail — sizes, quantity, add to cart, WhatsApp order |
| `/bespoke` | Bespoke atelier + appointment booking form |
| `/collections` | Seasonal lookbook |
| `/about` | Brand story & values |
| `/contact` | Contact details, map & inquiry form |
| `/cart`, `/checkout` | Full cart + checkout flow |

A slide-over **cart drawer** and a floating **WhatsApp button** are available on every page.

---

## Admin control panel

Visit **`/admin`** (you'll be redirected to `/admin/login`).

**Default login** (from `.env`, change before launch):
`admin@powerfashion.ng` / `powerfashion123`

| Section | What you can do |
|---------|-----------------|
| Dashboard | Revenue, order/booking/inquiry counts, recent activity |
| Products | Create, edit, delete; price, stock, sizes, badges, featured & visibility |
| Orders | View every checkout order with line items; update status (new → paid → shipped → delivered) |
| Bookings | Bespoke appointment requests captured from the site, with status |
| Inquiries | Contact-form messages, with status |
| Collections | Add / edit / remove lookbook collections |
| Settings | Edit WhatsApp number, contact details, address & socials — updates the whole site live |
| Staff | Add / remove team members (admins only); email + password accounts |

**How it's wired:**
- **Auth** — email + password (bcrypt-hashed), signed JWT session cookie, with `src/middleware.ts` guarding all `/admin` routes. Roles: `admin` (can manage staff) and `staff`.
- **Data** — Prisma + SQLite. Schema in `prisma/schema.prisma`; data-access for the storefront in `src/lib/catalog.ts`; admin mutations are server actions in `src/actions/`.
- **Capture** — checkout saves orders, the bespoke form saves bookings, and the contact form saves inquiries (each still also opens WhatsApp).

**Useful scripts:**
```bash
npm run db:studio    # browse/edit data in Prisma Studio
npm run db:seed      # re-run the seed
npm run db:reset     # wipe + re-migrate + re-seed
```

---

## Make it yours (5-minute setup)

### 1. Business details & WhatsApp number
Edit these in **admin → Settings** (WhatsApp number, phone, email, address, hours, socials) — changes apply across the whole site instantly. Initial values are seeded from `src/lib/site.ts`; the seed WhatsApp number and first admin credentials live in `.env`.

### 2. Products & collections
Manage these in **admin → Products** and **admin → Collections** (create, edit, delete, price, stock, sizes, badges, featured, visibility). The starting catalogue is seeded from `src/lib/products.ts`.

### 3. Real photography
Every product and section currently renders **generated editorial artwork** (see `src/components/ui/Artwork.tsx`) so the site looks complete with zero image dependencies. To use real photos, just set the `image` field on any product:

```ts
{ id: "rtw-01", slug: "royal-agbada-set", image: "/products/agbada.jpg", /* ... */ }
```

Drop the file in `public/products/` (local) or use a hosted URL. Remote hosts must be added to `next.config.ts → images.remotePatterns` (Unsplash is already allowed).

### 4. Brand colours & fonts
Colours and type tokens live in **`src/app/globals.css`** under `@theme` (ivory / ink / gold / wine). Fonts are set in `src/app/layout.tsx` (Cormorant + Montserrat).

---

## Wiring up the extras

- **Payments** — `src/app/checkout/page.tsx` has a clearly marked integration point in `submit()` (right before the order is created). Drop in [Paystack](https://paystack.com/docs) or [Flutterwave](https://developer.flutterwave.com/) (both Nigerian-friendly).
- **Newsletter** — `src/components/layout/NewsletterForm.tsx` has a marked spot to POST to Mailchimp / Brevo / Resend.
- **Forms** — booking, contact and checkout now **save to the database** (visible in the admin) *and* open WhatsApp with the details pre-filled.
- **Production database** — SQLite is perfect locally. For hosting on Vercel, switch `prisma/schema.prisma` `provider` to `postgresql`, point `DATABASE_URL` at a hosted Postgres (Neon/Supabase free tier), and run `prisma migrate deploy`.

---

## Design & accessibility notes

- Animations use **transform/opacity only** and fully respect **`prefers-reduced-motion`** — smooth even on low-end phones and slow connections.
- Responsive at 375 / 768 / 1024 / 1440px. Minimum 44px touch targets, visible keyboard focus rings, labelled form fields, SVG icons (no emoji).
- All imagery is self-contained, so the site renders perfectly offline and on variable connectivity.

---

## Deploy

The easiest path is **[Vercel](https://vercel.com)** (made by the Next.js team):

1. Push this folder to a GitHub repo.
2. Import it on Vercel — no configuration needed.
3. Add any environment variables (payment keys, newsletter keys) in the Vercel dashboard.

It also runs anywhere Node 18+ is available via `npm run build && npm run start`.
