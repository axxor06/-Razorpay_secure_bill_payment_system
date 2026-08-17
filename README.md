# Bill Payment System

A simple and secure online bill payment application built with **Next.js**, **Razorpay**, and **Neon PostgreSQL**.

The application allows customers to find their bill using a bill number, view the bill details, and make a secure online payment through Razorpay.

## Features

* Bill lookup using bill number
* Displays customer name, email, phone number, product/service, and amount
* Secure Razorpay Checkout integration
* INR currency support
* Automatic Razorpay order creation
* Server-side payment signature verification
* Payment status stored in PostgreSQL
* Paid bills are clearly marked as **Paid**
* Prevents further payment actions after a bill is marked as paid
* Customer information is automatically pre-filled in Razorpay Checkout
* Responsive and clean user interface
* Error handling for failed or interrupted payments
* Can be deployed on Vercel

## How It Works

### 1. Find Your Bill

Open the application and enter the bill number provided on your invoice.

The system searches the PostgreSQL database for the matching bill.

### 2. View Bill Details

If the bill exists, the application displays:

* Bill number
* Product or service
* Customer name
* Email address
* Phone number
* Amount due

If the bill cannot be found, the application displays an error message and allows the user to search again.

### 3. Start Payment

For an unpaid bill, click **Pay now**.

The server creates a Razorpay order using the bill amount.

The Razorpay Checkout window then opens with the customer's billing information pre-filled.

### 4. Complete Payment

The customer completes the payment using the payment methods available through Razorpay Checkout.

### 5. Payment Verification

After payment, the application sends the Razorpay payment information to the server.

The server verifies:

* Razorpay Order ID
* Razorpay Payment ID
* Razorpay Payment Signature

The Razorpay secret key is used only on the server for verification.

### 6. Bill Status Update

After successful verification, the bill status is changed from:

`pending`

to:

`done`

The user is then shown a **Paid** status.

If the bill has already been paid, the Pay button is no longer displayed.

## Technology Stack

### Frontend

* Next.js 15
* React 19
* TypeScript
* Tailwind CSS
* Razorpay Checkout

### Backend

* Next.js Server Actions
* Razorpay Node.js SDK

### Database

* PostgreSQL
* Neon Serverless PostgreSQL

### Deployment

* Vercel

## Project Structure

```text
razorpay-nextjs-main/
│
├── app/
│   ├── [billNumber]/
│   │   └── page.tsx
│   │
│   ├── razorpay/
│   │   ├── PayButton.tsx
│   │   └── razorpay-server-action.ts
│   │
│   ├── db.tsx
│   ├── layout.tsx
│   ├── page.tsx
│   ├── NavigateToPage.tsx
│   └── globals.css
│
├── public/
│
├── .env.example
├── .gitignore
├── next.config.ts
├── package.json
├── package-lock.json
├── postcss.config.mjs
├── tsconfig.json
└── README.md
```

## Main Files

### `app/page.tsx`

The main landing page.

Users enter their bill number here to find their bill.

### `app/[billNumber]/page.tsx`

Displays the selected bill.

It retrieves the bill from the database and shows the payment button when the bill is unpaid.

### `app/razorpay/PayButton.tsx`

Handles the client-side Razorpay Checkout process.

It:

1. Starts the payment
2. Opens Razorpay Checkout
3. Handles successful payments
4. Handles failed payments
5. Sends payment information for verification

### `app/razorpay/razorpay-server-action.ts`

Contains the server-side Razorpay functionality.

It:

* Creates Razorpay orders
* Stores the Razorpay order ID
* Verifies payment signatures
* Updates the bill status after successful verification

### `app/db.tsx`

Handles communication with the Neon PostgreSQL database.

It provides functions to:

* Retrieve a bill
* Store the Razorpay order ID
* Mark a bill as paid

## Database

The application expects a PostgreSQL table called `bill_info`.

Example:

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

### Database Fields

| Field     | Description                  |
| --------- | ---------------------------- |
| `id`      | Unique bill number           |
| `name`    | Customer name                |
| `email`   | Customer email               |
| `phone`   | Customer phone number        |
| `notes`   | Stores the Razorpay order ID |
| `price`   | Amount to be paid            |
| `product` | Product or service name      |
| `status`  | Payment status               |

## Environment Variables

Create a `.env.local` file in the project root.

```env
DATABASE_URL=your_neon_postgresql_connection_string

RAZORPAY_KEY=your_razorpay_key_id

RAZORPAY_SECRET=your_razorpay_key_secret

NEXT_PUBLIC_MERCHANT_NAME=Your Business Name
```

### Environment Variable Explanation

#### `DATABASE_URL`

Your Neon PostgreSQL database connection string.

#### `RAZORPAY_KEY`

Your Razorpay API Key ID.

#### `RAZORPAY_SECRET`

Your Razorpay API Secret.

**Never expose or commit this value to GitHub.**

#### `NEXT_PUBLIC_MERCHANT_NAME`

The business name displayed in the Razorpay Checkout window.

## Installation

Make sure Node.js is installed.

Clone the repository and enter the project folder:

```bash
git clone <your-repository-url>
cd razorpay-nextjs-main
```

Install dependencies:

```bash
npm install
```

Create the environment file:

```bash
cp .env.example .env.local
```

On Windows, you can also manually copy `.env.example` and rename it to:

```text
.env.local
```

Add your database and Razorpay credentials to `.env.local`.

## Run the Application

Start the development server:

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

## Production Build

Create a production build:

```bash
npm run build
```

Start the production server:

```bash
npm start
```

## Payment Security

The application does not trust payment information received directly from the browser.

After the Razorpay Checkout process, the server verifies the payment signature using the Razorpay secret key.

The payment is considered successful only when the signature verification succeeds.

The Razorpay secret is kept on the server and should never be exposed in frontend code or committed to a public repository.

## Test Payments

During development, use Razorpay **Test Mode** and test API credentials.

Do not use real payment credentials while testing the application.

Before accepting real payments, configure the production Razorpay credentials and verify the complete payment flow.

## Deployment

The project can be deployed to Vercel.

After connecting the repository to Vercel, add the required environment variables in the Vercel project settings:

```text
DATABASE_URL
RAZORPAY_KEY
RAZORPAY_SECRET
NEXT_PUBLIC_MERCHANT_NAME
```

Then deploy the application.

## User Flow

```text
Enter Bill Number
        ↓
Find Bill
        ↓
View Bill Details
        ↓
Click "Pay Now"
        ↓
Razorpay Checkout
        ↓
Complete Payment
        ↓
Server Verifies Payment
        ↓
Bill Status → Paid
```

## Payment States

### Pending

The bill has not been successfully paid.

The user can click **Pay now** to start the payment.

### Paid

The payment has been successfully verified.

The application displays a **Paid** stamp and removes the payment button.

## Error Handling

The application handles common payment problems, including:

* Invalid bill number
* Bill not found
* Razorpay Checkout not loading
* Unable to create payment order
* Payment failure
* Payment verification failure
* User closing the Razorpay Checkout window

If a payment appears to have been charged but cannot be verified, the user should contact the business/support team rather than attempting repeated payments.

## Important Security Notes

Never commit `.env.local` to GitHub.

Never share:

```text
RAZORPAY_SECRET
DATABASE_URL
```

Use Razorpay Test Mode while developing.

For production, use production Razorpay credentials and properly configure your database and deployment environment.

## License

This project is available for personal and educational use. Add an appropriate license before distributing it commercially.
