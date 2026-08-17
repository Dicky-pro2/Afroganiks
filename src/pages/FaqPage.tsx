import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { api } from "../lib/api";

export function FaqPage() {
  const { data = [] } = useQuery({ queryKey: ["faqs"], queryFn: api.faqs });
  const [query, setQuery] = useState("");
  const filtered = useMemo(() => data.filter((item) => [item.question, item.answer, item.category].join(" ").toLowerCase().includes(query.toLowerCase())), [data, query]);

  return (
    <section className="container-shell py-12">
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-forest-700">Help center</p>
        <h1 className="mt-3 font-serif text-5xl font-semibold">What can we help you with?</h1>
        <label className="mt-7 flex min-h-12 items-center gap-3 rounded-xl border border-forest-900/10 bg-white px-4 shadow-sm">
          <Search className="h-5 w-5 text-forest-800" />
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search FAQs" className="min-w-0 flex-1 text-left text-sm outline-none" />
        </label>
      </div>
      <div className="mx-auto mt-8 grid max-w-3xl gap-3">
        {filtered.map((item) => (
          <details key={item.question} className="rounded-xl border border-forest-900/10 bg-white p-5">
            <summary className="cursor-pointer font-extrabold">{item.question}</summary>
            <p className="mt-3 text-sm leading-7 text-charcoal/70">{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
