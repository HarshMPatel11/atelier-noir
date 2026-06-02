import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

export const Route = createFileRoute("/size-guide")({
  head: () => ({
    meta: [
      { title: "Size Guide — Atelier Noir" },
      { name: "description", content: "Measurement charts and fitting tips for women, men and kids." },
    ],
  }),
  component: SizeGuide,
});

const charts = {
  women: { headers: ["Size", "Bust", "Waist", "Hip"], rows: [
    ["XS", "32", "24", "34"], ["S", "34", "26", "36"], ["M", "36", "28", "38"],
    ["L", "38", "30", "40"], ["XL", "40", "32", "42"],
  ]},
  men: { headers: ["Size", "Chest", "Waist", "Hip"], rows: [
    ["S", "36", "30", "37"], ["M", "38", "32", "39"], ["L", "40", "34", "41"],
    ["XL", "42", "36", "43"], ["XXL", "44", "38", "45"],
  ]},
  kids: { headers: ["Age", "Height (cm)", "Chest (in)"], rows: [
    ["2Y", "92", "21"], ["4Y", "104", "22"], ["6Y", "116", "24"], ["8Y", "128", "26"],
  ]},
};

function SizeGuide() {
  const [tab, setTab] = useState<keyof typeof charts>("women");
  const c = charts[tab];
  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
      <header className="mb-10 text-center fade-up">
        <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Fit & Sizing</p>
        <h1 className="mt-3 font-display text-5xl">Size Guide</h1>
        <p className="mt-3 text-muted-foreground">Measurements are in inches unless noted. Between sizes? Size up for relaxed silhouettes.</p>
      </header>

      <div className="mb-6 flex justify-center gap-2 border-b border-border">
        {(Object.keys(charts) as Array<keyof typeof charts>).map((k) => (
          <button key={k} onClick={() => setTab(k)}
            className={`px-6 py-3 text-xs uppercase tracking-widest capitalize ${tab === k ? "border-b-2 border-foreground text-foreground" : "text-muted-foreground hover:text-foreground"}`}>
            {k}
          </button>
        ))}
      </div>

      <div className="overflow-x-auto fade-in">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border bg-secondary/50">
              {c.headers.map((h) => <th key={h} className="px-4 py-3 text-left font-semibold uppercase tracking-wider text-xs">{h}</th>)}
            </tr>
          </thead>
          <tbody>
            {c.rows.map((r, i) => (
              <tr key={i} className="border-b border-border">
                {r.map((cell, j) => <td key={j} className="px-4 py-3">{cell}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <section className="mt-12 grid gap-6 md:grid-cols-2">
        <div className="border border-border p-6">
          <h3 className="font-display text-xl">How to measure</h3>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li><b className="text-foreground">Bust/Chest:</b> Around the fullest part, arms relaxed.</li>
            <li><b className="text-foreground">Waist:</b> Around the narrowest point.</li>
            <li><b className="text-foreground">Hip:</b> Around the fullest part of the hip.</li>
          </ul>
        </div>
        <div className="border border-border p-6">
          <h3 className="font-display text-xl">Fabric guide</h3>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li><b className="text-foreground">Linen:</b> Softens with wear, expect a relaxed drape.</li>
            <li><b className="text-foreground">Silk:</b> Hand-wash cold, hang to dry.</li>
            <li><b className="text-foreground">Wool:</b> Air after wear, dry-clean sparingly.</li>
          </ul>
        </div>
      </section>
    </div>
  );
}
