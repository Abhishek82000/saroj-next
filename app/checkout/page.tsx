import type { Metadata } from "next";
import CheckoutView from "@/components/cart/CheckoutView";
import { PixelEvent } from "@/components/seo/Tracking";

export const metadata: Metadata = { title: "Checkout", robots: { index: false, follow: false } };

/** /checkout — retail checkout, open to guests. */
export default function CheckoutPage() {
  return (
    <>
      <PixelEvent name="InitiateCheckout" />
      <CheckoutView />
    </>
  );
}
