'use client';

import { useState } from "react";
import { useRouter } from "next/navigation";
import { onPay, verifyPayment, type RazorpayResponseType } from "./razorpay-server-action";

const MERCHANT_NAME = process.env.NEXT_PUBLIC_MERCHANT_NAME || "Code Malayalam";

type RazorpayInstance = {
  open: () => void;
  on: (event: string, handler: (response: unknown) => void) => void;
};

type RazorpayConstructor = new (options: Record<string, unknown>) => RazorpayInstance;

declare global {
  interface Window {
    Razorpay?: RazorpayConstructor;
  }
}

export default function PayButton({ id }: { id: number }) {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handlePay = async () => {
    setError(null);
    setIsLoading(true);

    try {
      if (typeof window === "undefined" || !window.Razorpay) {
        setError("Payment could not load. Refresh the page and try again.");
        return;
      }

      const order = await onPay(id);

      if (!order) {
        setError("We couldn't start this payment. Refresh the page and try again.");
        return;
      }

      const options = {
        key: order.key,
        amount: order.amount,
        currency: "INR",
        name: MERCHANT_NAME,
        description: order.description,
        order_id: order.orderId,
        prefill: {
          name: order.name,
          email: order.email,
          contact: order.phone,
        },
        theme: {
          color: "#bc3b26",
        },
        modal: {
          ondismiss: () => setIsLoading(false),
        },
        handler: async function (response: RazorpayResponseType) {
          try {
            const isVerified = await verifyPayment(id, response);
            if (isVerified) {
              router.refresh();
            } else {
              setError("We couldn't verify that payment. Contact support if you were charged.");
            }
          } catch {
            setError("We couldn't verify that payment. Contact support if you were charged.");
          } finally {
            setIsLoading(false);
          }
        },
      };

      const razorpay = new window.Razorpay(options);
      razorpay.on("payment.failed", () => {
        setError("The payment failed. You have not been charged — try again.");
        setIsLoading(false);
      });
      razorpay.open();
    } catch {
      setError("Something went wrong starting the payment. Try again.");
      setIsLoading(false);
    }
  };

  return (
    <div className="mt-5">
      <button
        type="button"
        className="btn-stamp"
        onClick={handlePay}
        disabled={isLoading}
        aria-busy={isLoading}
      >
        {isLoading && <span className="spinner" aria-hidden="true" />}
        {isLoading ? "Opening secure checkout…" : "Pay now"}
      </button>
      {error && (
        <p role="alert" className="mt-2.5 text-sm text-[var(--stamp)] text-center">
          {error}
        </p>
      )}
    </div>
  );
}
