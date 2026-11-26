"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import styles from "@/components/checkout/checkout.module.css";
import { Confirmation } from "@/components/checkout/confirmation";
import { useCheckout } from "@/lib/checkout-store";

export default function ConfirmationPage() {
  const router = useRouter();
  const order = useCheckout((state) => state.order);

  // Without a placed order there is nothing to confirm: send the user back.
  useEffect(() => {
    if (!order) router.replace("/checkout");
  }, [order, router]);

  if (!order) {
    return (
      <div className={`wrap ${styles.confirm}`}>
        <p className={styles.loading} role="status">
          No hay un pedido reciente. Volviendo al checkout…
        </p>
      </div>
    );
  }

  return <Confirmation order={order} />;
}
