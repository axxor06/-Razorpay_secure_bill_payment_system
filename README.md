# Bill Payments (Next.js + Razorpay)

A small billing app: look up a bill by number, view the details, and pay
it with Razorpay Checkout. Payment status is verified server-side and
stored in Postgres (Neon).

## How it works

- `app/page.tsx` — landing page with a bill-number lookup form.
- `app/[billNumber]/page.tsx` — fetches the bill from the database and
  renders it as a receipt. Shows a **Pay now** button while the bill is
  pending, or a **Paid** marker once it's settled.
- `app/razorpay/` — client-side `PayButton` that opens Razorpay Checkout,
  and a server action (`razorpay-server-action.ts`) that creates the
  Razorpay order and verifies the payment signature after checkout.
- `app/db.tsx` — data access for the `bill_info` table via
  `@neondatabase/serverless`.

The UI is a self-contained token system in `app/globals.css` (paper
background, ink/stamp/paid colors, `Fraunces` + `Inter` + `JetBrains Mono`)
— no UI component library.

## Getting started

```bash
npm install
cp .env.example .env.local   # then fill in the values below
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment variables

| Variable | Required | Description |
| --- | --- | --- |
| `DATABASE_URL` | Yes | Neon/Postgres connection string. |
| `RAZORPAY_KEY` | Yes | Razorpay key ID (also sent to the client to open Checkout). |
| `RAZORPAY_SECRET` | Yes | Razorpay key secret. **Server-side only — never commit this.** |
| `NEXT_PUBLIC_MERCHANT_NAME` | No | Business name shown in the Razorpay checkout modal. Defaults to `Code Malayalam`. |

`.env.local` is already git-ignored — never commit real keys. When
deploying (e.g. Vercel), set these as project environment variables
instead.

## Database

The app expects a `bill_info` table, e.g.:

```sql
CREATE TABLE bill_info (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  notes TEXT DEFAULT '',
  price NUMERIC(10, 2) NOT NULL,
  product TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending'
);
```

`notes` is used internally to store the Razorpay order id between
order creation and payment verification. `status` transitions from
`pending` to `done` once the payment signature is verified.

## Deploy

Deploys cleanly to [Vercel](https://vercel.com/new) — set the
environment variables above in the project settings before your first
deploy.
