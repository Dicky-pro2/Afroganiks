import { MapPin, Phone, Search } from "lucide-react";
import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { api } from "../lib/api";
import { SectionHeader } from "../components/ui/SectionHeader";
import { Button } from "../components/ui/Button";

export function DistributorsPage() {
  const { data = [] } = useQuery({ queryKey: ["distributors"], queryFn: api.distributors });
  const [query, setQuery] = useState("");
  const results = useMemo(() => {
    const value = query.toLowerCase();
    return data.filter((item) => [item.name, item.city, item.country, item.address].join(" ").toLowerCase().includes(value));
  }, [data, query]);

  return (
    <section className="container-shell py-12">
      <SectionHeader eyebrow="Access" title="Find AfrOganiks Near You" text="Search country, city, or address to locate official AfrOganiks access points." />
      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <label className="mb-5 flex min-h-12 items-center gap-3 rounded-xl border border-forest-900/10 bg-white px-4 shadow-sm">
            <Search className="h-5 w-5 text-forest-800" />
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Enter country, city, or state" className="min-w-0 flex-1 text-sm outline-none" />
          </label>
          <div className="grid gap-4">
            {results.map((item) => (
              <article key={item.id} className="rounded-xl border border-forest-900/10 bg-white p-5 shadow-sm">
                <h2 className="font-serif text-2xl font-semibold">{item.name}</h2>
                <p className="mt-2 flex gap-2 text-sm leading-6 text-charcoal/68"><MapPin className="mt-0.5 h-4 w-4 text-forest-800" /> {item.address}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <a href={`tel:${item.phone}`}><Button><Phone className="h-4 w-4" /> Call</Button></a>
                  <a href={`https://wa.me/${item.phone.replace(/\D/g, "")}`}><Button variant="outline">WhatsApp</Button></a>
                  <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(item.address)}`}><Button variant="ghost">Directions</Button></a>
                </div>
              </article>
            ))}
          </div>
        </div>
        <div className="min-h-[420px] rounded-2xl border border-forest-900/10 bg-[linear-gradient(135deg,#dfe9d6,#ffffff)] p-6">
          <div className="grid h-full place-items-center rounded-xl border border-dashed border-forest-900/20 text-center">
            <div>
              <MapPin className="mx-auto h-12 w-12 text-forest-800" />
              <h2 className="mt-4 font-serif text-3xl font-semibold">Map-ready layout</h2>
              <p className="mt-2 max-w-sm text-sm leading-6 text-charcoal/65">A live map can be connected when distributor coordinates are available from the backend.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
