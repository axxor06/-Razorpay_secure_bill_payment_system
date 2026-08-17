import NavigateToPage from "./NavigateToPage";

export default function Home() {
  return (
    <div className="min-h-svh flex flex-col items-center justify-center px-6 py-16">
      <div className="w-full max-w-sm">
        <div className="mb-10 text-center">
          <span className="eyebrow">Code Malayalam · Billing</span>
          <h1 className="font-display italic text-4xl sm:text-5xl mt-3 leading-tight">
            Find your bill
          </h1>
          <p className="mt-3 text-[15px] text-[var(--ink-soft)] leading-relaxed">
            Enter the bill number from your invoice to view the details
            and pay securely with Razorpay.
          </p>
        </div>

        <NavigateToPage />

        <p className="mt-8 text-center text-xs text-[var(--ink-faint)] leading-relaxed">
          Lost your bill number? Ask the sender to resend your invoice
          link.
        </p>
      </div>
    </div>
  );
}
