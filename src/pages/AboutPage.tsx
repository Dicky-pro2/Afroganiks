import { Leaf, Microscope, UsersRound, type LucideIcon } from "lucide-react";

export function AboutPage() {
  return (
    <section className="container-shell py-12">
      <div className="grid items-center gap-8 lg:grid-cols-2">
        <div>
          <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-forest-700">About AfrOganiks</p>
          <h1 className="mt-3 font-serif text-5xl font-semibold leading-tight">Natural wellness with a stronger digital experience.</h1>
          <p className="mt-5 text-base leading-8 text-charcoal/70">
            AfrOganiks is presented as a natural wellness and nutraceutical brand serving African customers with products, treatments, and distributor access.
          </p>
        </div>
        <img src="https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=1000&q=80" alt="Wellness professional" className="h-[420px] w-full rounded-2xl object-cover shadow-soft" />
      </div>
      <div className="mt-12 grid gap-5 md:grid-cols-3">
        {([
          ["Natural", "A botanical wellness identity.", Leaf],
          ["Scientific", "A careful formulation message.", Microscope],
          ["Human", "Clear access for customers and distributors.", UsersRound],
        ] as [string, string, LucideIcon][]).map(([title, text, Icon]) => (
          <article key={String(title)} className="rounded-xl border border-forest-900/10 bg-white p-6">
            <Icon className="h-8 w-8 text-forest-800" />
            <h2 className="mt-4 font-serif text-2xl font-semibold">{title}</h2>
            <p className="mt-2 text-sm leading-6 text-charcoal/65">{text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
