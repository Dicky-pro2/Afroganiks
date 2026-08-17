import { Heart, MapPin, Package, Settings, UserRound, type LucideIcon } from "lucide-react";

export function AccountPage() {
  return (
    <section className="container-shell py-12">
      <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-forest-700">Account</p>
      <h1 className="mt-3 font-serif text-5xl font-semibold">Your wellness dashboard</h1>
      <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        {([
          ["Profile", "Manage customer information.", UserRound],
          ["Orders", "View order status and details.", Package],
          ["Wishlist", "Return to saved products.", Heart],
          ["Addresses", "Manage delivery information.", MapPin],
          ["Settings", "Account preferences.", Settings],
        ] as [string, string, LucideIcon][]).map(([title, text, Icon]) => (
          <article key={String(title)} className="rounded-xl border border-forest-900/10 bg-white p-6 shadow-sm">
            <Icon className="h-7 w-7 text-forest-800" />
            <h2 className="mt-4 font-serif text-2xl font-semibold">{title}</h2>
            <p className="mt-2 text-sm leading-6 text-charcoal/65">{text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
