import { Link } from "@tanstack/react-router";
import { Instagram, Twitter, Facebook } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-border bg-secondary/40">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 md:grid-cols-4 lg:px-8">
        <div>
          <div className="font-display text-xl tracking-[0.2em]">ATELIER·NOIR</div>
          <p className="mt-3 text-sm text-muted-foreground">
            Considered clothing for a quieter wardrobe. Crafted in small batches since 2019.
          </p>
          <div className="mt-5 flex gap-3 text-muted-foreground">
            <a href="#" aria-label="Instagram" className="hover:text-foreground"><Instagram size={18} /></a>
            <a href="#" aria-label="Twitter" className="hover:text-foreground"><Twitter size={18} /></a>
            <a href="#" aria-label="Facebook" className="hover:text-foreground"><Facebook size={18} /></a>
          </div>
        </div>
        <div>
          <h4 className="text-xs font-semibold uppercase tracking-widest">Shop</h4>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            <li><Link to="/shop" className="hover:text-foreground">All Products</Link></li>
            <li><Link to="/collections" className="hover:text-foreground">Collections</Link></li>
            <li><Link to="/size-guide" className="hover:text-foreground">Size Guide</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-xs font-semibold uppercase tracking-widest">Brand</h4>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            <li><Link to="/about" className="hover:text-foreground">Our Story</Link></li>
            <li><Link to="/blog" className="hover:text-foreground">Journal</Link></li>
            <li><Link to="/contact" className="hover:text-foreground">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-xs font-semibold uppercase tracking-widest">Newsletter</h4>
          <p className="mt-4 text-sm text-muted-foreground">First access to new drops.</p>
          <form className="mt-3 flex" onSubmit={(e) => { e.preventDefault(); (e.currentTarget as HTMLFormElement).reset(); alert("Subscribed."); }}>
            <input type="email" required placeholder="you@email.com"
              className="w-full border border-border bg-background px-3 py-2 text-sm outline-none focus:border-accent" />
            <button className="bg-primary px-4 text-xs uppercase tracking-widest text-primary-foreground hover:bg-accent">Join</button>
          </form>
        </div>
      </div>
      <div className="border-t border-border py-5 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} Atelier Noir. All rights reserved.
      </div>
    </footer>
  );
}
