import { CartView } from "@/components/cart-view";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Cart and order",
  description: "Send your Gangajal, Kumbh kit and pandit service order on WhatsApp.",
  path: "/cart",
  index: false,
});

export default function CartPage() {
  return (
    <section className="section">
      <h1 className="text-4xl font-bold text-[var(--maroon)]">Your cart</h1>
      <p className="mt-3 text-[var(--muted)]">
        There is no payment gateway yet. The order goes to WhatsApp, and we confirm delivery and booking.
      </p>
      <div className="mt-8">
        <CartView />
      </div>
    </section>
  );
}
