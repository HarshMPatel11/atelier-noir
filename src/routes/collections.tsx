import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { collections, products } from "@/lib/products";
import { ProductCard } from "@/components/ProductCard";

export const Route = createFileRoute("/collections")({
  head: () => ({
    meta: [
      { title: "Collections — Atelier Noir" },
      { name: "description", content: "Curated seasonal and thematic collections: Summer, Festive, Casual and Formal." },
    ],
  }),
  component: CollectionsPage,
});

function CollectionsPage() {
  const [active, setActive] = useState<string>("summer");
  const filtered = products.filter((p) => p.collection === active);
  return (
    <div>
      <section className="relative h-[50vh] min-h-[360px] overflow-hidden">
        <img src="https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=2000&q=80" alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative z-10 mx-auto flex h-full max-w-7xl items-center px-4 sm:px-6 lg:px-8">
          <div className="text-background fade-up">
            <p className="text-xs uppercase tracking-[0.3em] opacity-90">The Edits</p>
            <h1 className="mt-3 font-display text-5xl sm:text-6xl">Collections</h1>
            <p className="mt-3 max-w-xl opacity-90">Curated, seasonal, intentional.</p>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {collections.map((c) => (
            <button key={c.id} onClick={() => setActive(c.id)}
              className={`img-zoom group relative block aspect-[3/4] overflow-hidden text-left ${active === c.id ? "ring-2 ring-accent" : ""}`}>
              <img src={c.image} alt={c.name} className="h-full w-full object-cover" />
              <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/70 to-transparent p-5 text-background">
                <h3 className="font-display text-2xl">{c.name}</h3>
                <p className="text-xs opacity-90">{c.tagline}</p>
              </div>
            </button>
          ))}
        </div>

        <div className="mt-16">
          <h2 className="font-display text-3xl capitalize">{active} pieces</h2>
          <p className="mt-1 text-sm text-muted-foreground">{filtered.length} items</p>
          <div className="mt-8 grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-4">
            {filtered.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
          <div className="mt-10 text-center">
            <Link to="/shop" className="border border-foreground px-7 py-3 text-xs uppercase tracking-widest hover:bg-foreground hover:text-background">Shop all</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
