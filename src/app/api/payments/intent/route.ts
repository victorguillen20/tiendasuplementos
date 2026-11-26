import { NextResponse } from "next/server";
import { getStripe, recomputeTotal, stripeEnabled } from "@/lib/payments";
import type { CartLine } from "@/lib/types";

type Body = { lines?: CartLine[] };

export async function POST(request: Request) {
  if (!stripeEnabled()) {
    return NextResponse.json({ configured: false }, { status: 200 });
  }

  let body: Body;
  try {
    body = (await request.json()) as Body;
  } catch {
    return NextResponse.json({ error: "Cuerpo inválido" }, { status: 400 });
  }

  const lines = Array.isArray(body.lines)
    ? body.lines.filter(
        (line): line is CartLine =>
          typeof line?.slug === "string" && Number.isInteger(line?.qty) && line.qty > 0,
      )
    : [];

  const totals = recomputeTotal(lines);
  if (!totals) {
    return NextResponse.json({ error: "El carrito está vacío" }, { status: 400 });
  }

  try {
    const intent = await getStripe().paymentIntents.create({
      amount: totals.amount,
      currency: "cop",
      description: totals.label.join(" · ").slice(0, 240),
      // Link appears as a payment method as soon as it is enabled in the account.
      automatic_payment_methods: { enabled: true },
      metadata: { lines: JSON.stringify(lines).slice(0, 480) },
    });

    return NextResponse.json({
      configured: true,
      clientSecret: intent.client_secret,
      amount: totals.amount,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Error desconocido de Stripe";
    return NextResponse.json({ error: message }, { status: 502 });
  }
}
