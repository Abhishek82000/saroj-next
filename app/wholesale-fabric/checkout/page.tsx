import type { Metadata } from "next";
import CheckoutView from "@/components/cart/CheckoutView";
import { PixelEvent } from "@/components/seo/Tracking";

export const metadata: Metadata = { title: "Wholesale checkout", robots: { index: false, follow: false } };

/** /wholesale-fabric/checkout — the same page in wholesale mode (login required). */
export default function WholesaleCheckoutPage() {
  return (
    <>
      <PixelEvent name="InitiateCheckout" />
      <CheckoutView />
    </>
  );
}
