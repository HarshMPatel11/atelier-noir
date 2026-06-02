import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Minus, Plus, Trash2 } from "lucide-react";
import { useCart, itemKey } from "@/lib/cart-context";

export const Route = createFileRoute("/cart")({
  head: () => ({
    meta: [
      { title: "Cart & Checkout — Atelier Noir" },
      { name: "description", content: "Review your cart, apply a coupon and complete checkout securely." },
    ],
  }),
  component: Cart,
});

function Cart() {
  const { items, subtotal, setQty, remove, clear } = useCart();
  const [coupon, setCoupon] = useState("");
  const [applied, setApplied] = useState(0);
  const [step, setStep] = useState<"cart" | "address" | "payment" | "done">("cart");
  const shipping = subtotal > 150 || subtotal === 0 ? 0 : 12;
  const total = Math.max(0, subtotal + shipping - applied);

  const applyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (coupon.trim().toUpperCase() === "NOIR10") setApplied(Math.round(subtotal * 0.1));
    else { setApplied(0); alert("Invalid code. Try NOIR10."); }
  };

  if (step === "done") {
    return (
      <div className="mx-auto max-w-xl px-4 py-32 text-center fade-up">
        <p className="text-xs uppercase tracking-[0.3em] text-accent">Order #AN-{Math.floor(Math.random() * 90000 + 10000)}</p>
        <h1 className="mt-4 font-display text-5xl">Thank you.</h1>
        <p className="mt-4 text-muted-foreground">Your order is confirmed. We'll email you tracking shortly.</p>
        <Link to="/shop" onClick={clear} className="mt-10 inline-block border border-foreground px-8 py-3 text-xs uppercase tracking-widest hover:bg-foreground hover:text-background">Continue shopping</Link>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-md px-4 py-32 text-center">
        <h1 className="font-display text-4xl">Your cart is empty.</h1>
        <Link to="/shop" className="mt-8 inline-block border border-foreground px-7 py-3 text-xs uppercase tracking-widest hover:bg-foreground hover:text-background">Shop now</Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
      <h1 className="font-display text-4xl">Cart & Checkout</h1>
      <div className="mt-3 flex gap-3 text-xs uppercase tracking-widest text-muted-foreground">
        {["cart","address","payment"].map((s, i) => (
          <span key={s} className={step === s ? "text-foreground" : ""}>{i + 1}. {s}</span>
        ))}
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_360px]">
        <div className="space-y-6">
          {step === "cart" && items.map((i) => {
            const k = itemKey(i);
            return (
              <div key={k} className="flex gap-4 border-b border-border pb-6 fade-in">
                <img src={i.image} alt={i.name} className="h-28 w-24 object-cover" />
                <div className="flex-1">
                  <div className="flex justify-between">
                    <div>
                      <h3 className="font-medium">{i.name}</h3>
                      <p className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">Size {i.size}</p>
                    </div>
                    <p className="text-sm">${i.price * i.qty}</p>
                  </div>
                  <div className="mt-4 flex items-center justify-between">
                    <div className="flex items-center border border-border">
                      <button onClick={() => setQty(k, i.qty - 1)} className="px-2.5 py-2"><Minus size={12} /></button>
                      <span className="w-8 text-center text-sm">{i.qty}</span>
                      <button onClick={() => setQty(k, i.qty + 1)} className="px-2.5 py-2"><Plus size={12} /></button>
                    </div>
                    <button onClick={() => remove(k)} className="text-muted-foreground hover:text-destructive" aria-label="Remove">
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}

          {step === "address" && (
            <form onSubmit={(e) => { e.preventDefault(); setStep("payment"); }} className="grid gap-4 fade-in">
              <Input label="Full name" required />
              <Input label="Address" required />
              <div className="grid gap-4 sm:grid-cols-2">
                <Input label="City" required />
                <Input label="Postal code" required />
              </div>
              <Input label="Country" required defaultValue="United States" />
              <Input label="Phone" type="tel" required />
              <button className="mt-2 bg-primary py-3.5 text-xs uppercase tracking-widest text-primary-foreground hover:bg-accent">Continue to payment</button>
            </form>
          )}

          {step === "payment" && (
            <form onSubmit={(e) => { e.preventDefault(); setStep("done"); }} className="grid gap-4 fade-in">
              <Input label="Card number" required placeholder="4242 4242 4242 4242" />
              <div className="grid gap-4 sm:grid-cols-2">
                <Input label="Expiry" required placeholder="MM/YY" />
                <Input label="CVC" required placeholder="123" />
              </div>
              <Input label="Name on card" required />
              <button className="mt-2 bg-primary py-3.5 text-xs uppercase tracking-widest text-primary-foreground hover:bg-accent">Pay ${total}</button>
            </form>
          )}
        </div>

        <aside className="space-y-4 border border-border bg-secondary/30 p-6 lg:sticky lg:top-24 lg:self-start">
          <h3 className="font-display text-xl">Order summary</h3>
          <div className="space-y-2 text-sm">
            <Row label="Subtotal" value={`$${subtotal}`} />
            <Row label="Shipping" value={shipping === 0 ? "Free" : `$${shipping}`} />
            {applied > 0 && <Row label="Discount" value={`−$${applied}`} />}
            <div className="my-3 border-t border-border" />
            <Row label="Total" value={`$${total}`} bold />
          </div>
          {step === "cart" && (
            <>
              <form onSubmit={applyCoupon} className="flex">
                <input value={coupon} onChange={(e) => setCoupon(e.target.value)} placeholder="Coupon (try NOIR10)"
                  className="w-full border border-border bg-background px-3 py-2 text-sm outline-none focus:border-accent" />
                <button className="bg-foreground px-4 text-xs uppercase tracking-widest text-background">Apply</button>
              </form>
              <button onClick={() => setStep("address")} className="w-full bg-primary py-3.5 text-xs uppercase tracking-widest text-primary-foreground hover:bg-accent">
                Checkout
              </button>
            </>
          )}
        </aside>
      </div>
    </div>
  );
}

function Row({ label, value, bold }: { label: string; value: string; bold?: boolean }) {
  return (
    <div className={`flex justify-between ${bold ? "text-base font-semibold" : ""}`}>
      <span className="text-muted-foreground">{label}</span><span className="text-foreground">{value}</span>
    </div>
  );
}

function Input({ label, ...props }: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs uppercase tracking-widest text-muted-foreground">{label}</span>
      <input {...props} className="w-full border border-border bg-background px-3 py-2.5 text-sm outline-none focus:border-accent" />
    </label>
  );
}
