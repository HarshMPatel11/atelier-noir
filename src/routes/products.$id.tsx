import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Heart, Minus, Plus, Truck, RotateCcw, Shield } from "lucide-react";
import { getProduct, products } from "@/lib/products";
import { useCart } from "@/lib/cart-context";
import { ProductCard } from "@/components/ProductCard";

export const Route = createFileRoute("/products/$id")({
  head: ({ params }) => {
    const p = getProduct(params.id);
    return {
      meta: [
        { title: p ? `${p.name} — Atelier Noir` : "Product — Atelier Noir" },
        { name: "description", content: p?.description ?? "Atelier Noir product" },
        { property: "og:title", content: p?.name ?? "Atelier Noir" },
        { property: "og:image", content: p?.image ?? "" },
      ],
    };
  },
  component: ProductPage,
});

function ProductPage() {
  const { id } = Route.useParams();
  const product = getProduct(id);
  const navigate = useNavigate();
  const { add, wishlist, toggleWish } = useCart();
  const [size, setSize] = useState(product?.sizes[0] ?? "");
  const [color, setColor] = useState(product?.colors[0] ?? "");
  const [qty, setQty] = useState(1);

  if (!product) {
    return (
      <div className="mx-auto max-w-md px-4 py-32 text-center">
        <h1 className="font-display text-3xl">Not found</h1>
        <Link to="/shop" className="mt-6 inline-block border-b border-foreground text-xs uppercase tracking-widest">Back to shop</Link>
      </div>
    );
  }

  const wished = wishlist.includes(product.id);
  const related = products.filter((p) => p.id !== product.id && p.collection === product.collection).slice(0, 4);

  const handleBuy = () => {
    add({ id: product.id, name: product.name, price: product.price, image: product.image, size, color, qty });
    navigate({ to: "/cart" });
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <nav className="mb-6 text-xs uppercase tracking-widest text-muted-foreground">
        <Link to="/" className="hover:text-foreground">Home</Link> / <Link to="/shop" className="hover:text-foreground">Shop</Link> / <span className="text-foreground">{product.name}</span>
      </nav>
      <div className="grid gap-10 lg:grid-cols-2">
        <div className="grid grid-cols-2 gap-3">
          <img src={product.image} alt={product.name} className="col-span-2 aspect-[4/5] w-full object-cover fade-in" />
          <img src={product.image + "&sat=-30"} alt="" className="aspect-square w-full object-cover" />
          <img src={product.image + "&blur=2"} alt="" className="aspect-square w-full object-cover" />
        </div>

        <div className="lg:sticky lg:top-24 lg:self-start fade-up">
          <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground">{product.collection} · {product.category}</p>
          <h1 className="mt-2 font-display text-4xl">{product.name}</h1>
          <p className="mt-3 text-2xl">${product.price}</p>
          <p className="mt-6 text-sm leading-relaxed text-muted-foreground">{product.description}</p>

          <div className="mt-8">
            <div className="mb-2 flex items-center justify-between">
              <h3 className="text-xs font-semibold uppercase tracking-widest">Color</h3>
              <span className="text-xs text-muted-foreground">{color}</span>
            </div>
            <div className="flex gap-2">
              {product.colors.map((c) => (
                <button key={c} onClick={() => setColor(c)} aria-label={c}
                  style={{ background: c }}
                  className={`h-9 w-9 rounded-full border-2 transition ${color === c ? "border-accent" : "border-border"}`} />
              ))}
            </div>
          </div>

          <div className="mt-6">
            <div className="mb-2 flex items-center justify-between">
              <h3 className="text-xs font-semibold uppercase tracking-widest">Size</h3>
              <Link to="/size-guide" className="text-xs underline hover:text-accent">Size guide</Link>
            </div>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((s) => (
                <button key={s} onClick={() => setSize(s)}
                  className={`border px-4 py-2 text-sm ${size === s ? "border-foreground bg-foreground text-background" : "border-border hover:border-foreground"}`}>{s}</button>
              ))}
            </div>
          </div>

          <div className="mt-6 flex items-center gap-3">
            <div className="flex items-center border border-border">
              <button onClick={() => setQty(Math.max(1, qty - 1))} className="px-3 py-3"><Minus size={14} /></button>
              <span className="w-8 text-center text-sm">{qty}</span>
              <button onClick={() => setQty(qty + 1)} className="px-3 py-3"><Plus size={14} /></button>
            </div>
            <button onClick={handleBuy} className="flex-1 bg-primary py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-primary-foreground transition hover:bg-accent">
              Buy now · ${product.price * qty}
            </button>
            <button onClick={() => toggleWish(product.id)} className="border border-border p-3.5 hover:border-foreground" aria-label="Wishlist">
              <Heart size={16} className={wished ? "fill-accent text-accent" : ""} />
            </button>
          </div>

          <div className="mt-10 grid grid-cols-3 gap-4 border-t border-border pt-6 text-xs text-muted-foreground">
            <div className="flex flex-col items-center gap-2 text-center"><Truck size={18} /><span>Free shipping over $150</span></div>
            <div className="flex flex-col items-center gap-2 text-center"><RotateCcw size={18} /><span>30-day returns</span></div>
            <div className="flex flex-col items-center gap-2 text-center"><Shield size={18} /><span>Lifetime repairs</span></div>
          </div>

          <details className="mt-8 border-t border-border pt-6">
            <summary className="cursor-pointer text-sm font-medium">Reviews · 4.8 ★ (132)</summary>
            <div className="mt-4 space-y-4 text-sm text-muted-foreground">
              <p>"Beautifully made — feels even better in person." — Maya R.</p>
              <p>"Worth every dollar. Fit is true to size." — James L.</p>
            </div>
          </details>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-24">
          <h2 className="mb-8 font-display text-3xl">You may also love</h2>
          <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
            {related.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </section>
      )}
    </div>
  );
}
