import Link from "next/link";
import Script from "next/script";
import { getDataForId } from "../db";
import PayButton from "../razorpay/PayButton";

type Props = {
  params: Promise<{
    billNumber: string;
  }>;
};

const currency = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
});

export default async function BillPage({ params }: Props) {
  const { billNumber } = await params;
  const bill = await getDataForId(Number(billNumber) || 0);

  if (!bill) {
    return (
      <div className="min-h-svh flex items-center justify-center px-6 py-16">
        <div className="ticket w-full max-w-sm p-8 text-center">
          <span className="eyebrow">Bill {billNumber}</span>
          <h1 className="font-display italic text-3xl mt-3">
            We can&apos;t find that bill
          </h1>
          <p className="mt-3 text-sm text-[var(--ink-soft)] leading-relaxed">
            Double-check the bill number, or ask the sender to resend
            your invoice link.
          </p>
          <Link
            href="/"
            className="mt-6 inline-block text-sm font-medium text-[var(--focus)] underline underline-offset-4"
          >
            Look up a different bill
          </Link>
        </div>
      </div>
    );
  }

  const isPaid = bill.status === "done";

  return (
    <div className="min-h-svh flex items-center justify-center px-6 py-16">
      <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="afterInteractive" />

      <div className="ticket w-full max-w-sm relative">
        {isPaid && (
          <div className="stamp" aria-hidden="false">
            Paid
          </div>
        )}

        <div className="p-7">
          <span className="eyebrow">Bill No. {String(bill.id).padStart(4, "0")}</span>
          <h1 className="font-display italic text-3xl mt-2 leading-tight pr-16">
            {bill.product}
          </h1>
        </div>

        <div className="ticket__seam" />

        <div className="p-7 pt-6">
          <dl className="space-y-3.5">
            <Row label="Billed to" value={bill.name} />
            <Row label="Email" value={bill.email} mono />
            <Row label="Phone" value={bill.phone} mono />
          </dl>

          <div className="mt-6 pt-5 border-t border-[var(--line)] flex items-baseline justify-between">
            <span className="field-label">Amount due</span>
            <span className="font-mono text-2xl font-medium tabular-nums">
              {currency.format(bill.price)}
            </span>
          </div>

          {!isPaid && <PayButton id={bill.id} />}
          {isPaid && (
            <p className="mt-5 text-center text-sm text-[var(--paid)] font-medium">
              This bill is settled — no further action needed.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

function Row({
  label,
  value,
  mono = false,
}: {
  label: string;
  value: string;
  mono?: boolean;
}) {
  return (
    <div className="flex items-baseline justify-between gap-4">
      <dt className="field-label shrink-0">{label}</dt>
      <dd
        className={`text-right text-[15px] text-[var(--ink)] truncate ${
          mono ? "font-mono" : ""
        }`}
      >
        {value}
      </dd>
    </div>
  );
}
