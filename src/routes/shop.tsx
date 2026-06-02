import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { products } from "@/lib/products";
import { ProductCard } from "@/components/ProductCard";

export const Route = createFileRoute("/shop")({
  head: () => ({
    meta: [
      { title: "Shop All — Atelier Noir" },
      { name: "description", content: "Shop the full Atelier Noir collection. Filter by gender, size, color and price." },
    ],
  }),
  component: Shop,
});

function Shop() {
  const [gender, setGender] = useState<"all" | "men" | "women" | "kids">("all");
  const [size, setSize] = useState<string>("");
  const [maxPrice, setMaxPrice] = useState<number>(700);
  const [sort, setSort] = useState<"new" | "low" | "high">("new");

  const filtered = useMemo(() => {
    let list = products.filter((p) =>
      (gender === "all" || p.category === gender) &&
      (!size || p.sizes.includes(size)) &&
      p.price <= maxPrice
    );
    if (sort === "low") list = [...list].sort((a, b) => a.price - b.price);
    if (sort === "high") list = [...list].sort((a, b) => b.price - a.price);
    return list;
  }, [gender, size, maxPrice, sort]);

  const allSizes = Array.from(new Set(products.flatMap((p) => p.sizes)));

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <header className="mb-10">
        <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground">Shop</p>
        <h1 className="mt-2 font-display text-5xl">All Products</h1>
        <p className="mt-2 text-muted-foreground">{filtered.length} pieces</p>
      </header>

      <div className="grid gap-10 lg:grid-cols-[240px_1fr]">
        <aside className="space-y-8">
          <Filter title="Gender">
            {(["all","men","women","kids"] as const).map((g) => (
              <button key={g} onClick={() => setGender(g)}
                className={`block w-full text-left text-sm capitalize py-1 ${gender === g ? "text-accent" : "text-muted-foreground hover:text-foreground"}`}>
                {g === "all" ? "Everyone" : g}
              </button>
            ))}
          </Filter>
          <Filter title="Size">
            <div className="flex flex-wrap gap-2">
              <button onClick={() => setSize("")}
                className={`border px-3 py-1 text-xs ${!size ? "border-accent text-accent" : "border-border text-muted-foreground hover:border-foreground"}`}>All</button>
              {allSizes.map((s) => (
                <button key={s} onClick={() => setSize(s)}
                  className={`border px-3 py-1 text-xs ${size === s ? "border-accent text-accent" : "border-border text-muted-foreground hover:border-foreground"}`}>{s}</button>
              ))}
            </div>
          </Filter>
          <Filter title={`Price · up to $${maxPrice}`}>
            <input type="range" min={30} max={700} step={10} value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))} className="w-full accent-[oklch(0.72_0.14_25)]" />
          </Filter>
          <Filter title="Sort">
            <select value={sort} onChange={(e) => setSort(e.target.value as "new" | "low" | "high")}
              className="w-full border border-border bg-background px-3 py-2 text-sm">
              <option value="new">Newest</option>
              <option value="low">Price: Low → High</option>
              <option value="high">Price: High → Low</option>
            </select>
          </Filter>
        </aside>

        <section>
          {filtered.length === 0 ? (
            <p className="py-20 text-center text-muted-foreground">No pieces match your filters.</p>
          ) : (
            <div className="grid grid-cols-2 gap-6 md:grid-cols-3">
              {filtered.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

function Filter({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="mb-3 text-xs font-semibold uppercase tracking-widest">{title}</h3>
      {children}
    </div>
  );
}
