import { Link } from "@tanstack/react-router";
import { Heart } from "lucide-react";
import type { Product } from "@/lib/products";
import { useCart } from "@/lib/cart-context";

export function ProductCard({ product }: { product: Product }) {
  const { wishlist, toggleWish } = useCart();
  const wished = wishlist.includes(product.id);
  return (
    <div className="group fade-up">
      <div className="img-zoom relative aspect-[4/5] bg-muted">
        <Link to="/products/$id" params={{ id: product.id }}>
          <img src={product.image} alt={product.name} loading="lazy"
            className="h-full w-full object-cover" />
        </Link>
        <button onClick={() => toggleWish(product.id)} aria-label="Wishlist"
          className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-background/80 backdrop-blur transition hover:bg-background">
          <Heart size={16} className={wished ? "fill-accent text-accent" : ""} />
        </button>
      </div>
      <div className="mt-3 flex items-start justify-between gap-4">
        <div>
          <Link to="/products/$id" params={{ id: product.id }}
            className="text-sm font-medium hover:text-accent">{product.name}</Link>
          <p className="mt-0.5 text-xs uppercase tracking-wider text-muted-foreground">{product.collection}</p>
        </div>
        <p className="text-sm">${product.price}</p>
      </div>
    </div>
  );
}
