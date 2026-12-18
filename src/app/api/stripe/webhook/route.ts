import { handleStripeEvent, stripe } from "@/lib/server/stripe";

export async function POST(req: Request) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  const signature = req.headers.get("stripe-signature");
  if (!secret || !signature) return new Response("Webhook non configuré", { status: 400 });
  const body = await req.text();
  let event;
  try {
    event = stripe().webhooks.constructEvent(body, signature, secret);
  } catch {
    return new Response("Signature invalide", { status: 400 });
  }
  try {
    await handleStripeEvent(event as unknown as { id: string; type: string; data: { object: unknown } });
  } catch (e) {
    console.error("[stripe] webhook", e);
    return new Response("Erreur", { status: 500 });
  }
  return Response.json({ received: true });
}
