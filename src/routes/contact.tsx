import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Mail, Phone, MapPin, MessageCircle } from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact & Support — Atelier Noir" },
      { name: "description", content: "Return policy, shipping info, contact form and WhatsApp support." },
    ],
  }),
  component: Contact,
});

function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <header className="mb-12 max-w-2xl fade-up">
        <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Support</p>
        <h1 className="mt-3 font-display text-5xl">We're here to help.</h1>
        <p className="mt-3 text-muted-foreground">Questions about an order, sizing, or repairs — our team replies within 24 hours.</p>
      </header>

      <div className="grid gap-12 lg:grid-cols-[1fr_360px]">
        <form onSubmit={(e) => { e.preventDefault(); setSent(true); (e.currentTarget as HTMLFormElement).reset(); }}
          className="space-y-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Name" required />
            <Field label="Email" type="email" required />
          </div>
          <Field label="Subject" required />
          <label className="block">
            <span className="mb-1.5 block text-xs uppercase tracking-widest text-muted-foreground">Message</span>
            <textarea required rows={6} className="w-full border border-border bg-background px-3 py-2.5 text-sm outline-none focus:border-accent" />
          </label>
          <button className="bg-primary px-8 py-3.5 text-xs uppercase tracking-widest text-primary-foreground hover:bg-accent">Send message</button>
          {sent && <p className="text-sm text-accent">Thank you — we'll be in touch shortly.</p>}
        </form>

        <aside className="space-y-6 border border-border bg-secondary/30 p-8">
          <Info icon={<Mail size={18} />} label="Email" value="care@ateliernoir.co" />
          <Info icon={<Phone size={18} />} label="Phone" value="+1 (415) 555-0118" />
          <Info icon={<MapPin size={18} />} label="Studio" value="42 Rua das Flores, Lisbon" />
          <a href="https://wa.me/14155550118" target="_blank" rel="noreferrer"
            className="mt-2 flex items-center justify-center gap-2 bg-[#25D366] py-3 text-xs font-semibold uppercase tracking-widest text-white hover:opacity-90">
            <MessageCircle size={16} /> WhatsApp chat
          </a>
        </aside>
      </div>

      <section className="mt-20 grid gap-8 md:grid-cols-2">
        <Policy title="Shipping" body="Complimentary shipping on orders over $150. Worldwide express delivery in 3–6 business days." />
        <Policy title="Returns" body="30-day returns on unworn pieces. Email care@ateliernoir.co to start a return — we'll send a prepaid label." />
      </section>
    </div>
  );
}

function Field({ label, ...p }: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs uppercase tracking-widest text-muted-foreground">{label}</span>
      <input {...p} className="w-full border border-border bg-background px-3 py-2.5 text-sm outline-none focus:border-accent" />
    </label>
  );
}

function Info({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex items-start gap-3">
      <span className="mt-0.5 text-accent">{icon}</span>
      <div>
        <p className="text-xs uppercase tracking-widest text-muted-foreground">{label}</p>
        <p className="mt-0.5 text-sm">{value}</p>
      </div>
    </div>
  );
}

function Policy({ title, body }: { title: string; body: string }) {
  return (
    <div className="border border-border p-8">
      <h3 className="font-display text-2xl">{title}</h3>
      <p className="mt-3 text-sm text-muted-foreground">{body}</p>
    </div>
  );
}
