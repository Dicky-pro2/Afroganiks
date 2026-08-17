import { AlertCircle, ArrowRight } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { api } from "../lib/api";
import { formatNaira } from "../data/catalog";
import { SectionHeader } from "../components/ui/SectionHeader";
import { Button } from "../components/ui/Button";

export function TreatmentsPage() {
  const { data = [] } = useQuery({ queryKey: ["treatments"], queryFn: api.treatments });

  return (
    <section className="container-shell py-12">
      <SectionHeader
        eyebrow="Wellness solutions"
        title="Explore Our Wellness Solutions"
        text="Browse treatment-oriented topics for education and product discovery. This experience does not diagnose conditions."
      />
      <div className="mb-8 flex gap-3 rounded-xl bg-sage p-4 text-sm leading-6 text-charcoal/75">
        <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-forest-800" />
        Speak with a qualified healthcare professional where appropriate, especially for persistent symptoms, pregnancy, or existing medical conditions.
      </div>
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {data.map((treatment) => (
          <article key={treatment.id} className="rounded-xl border border-forest-900/10 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lift">
            <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-forest-700">{treatment.category}</p>
            <h2 className="mt-3 font-serif text-2xl font-semibold">{treatment.name}</h2>
            <p className="mt-3 text-sm leading-7 text-charcoal/68">{treatment.summary}</p>
            <p className="mt-4 text-lg font-extrabold text-forest-900">From {formatNaira(treatment.price)}</p>
            <Button variant="outline" className="mt-5">Learn More <ArrowRight className="h-4 w-4" /></Button>
          </article>
        ))}
      </div>
    </section>
  );
}
