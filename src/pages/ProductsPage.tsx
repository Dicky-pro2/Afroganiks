import { Filter, Search } from "lucide-react";
import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { api } from "../lib/api";
import { ProductCard } from "../components/ProductCard";
import { ProductSkeleton } from "../components/Skeleton";
import { SectionHeader } from "../components/ui/SectionHeader";
import { Button } from "../components/ui/Button";

export function ProductsPage() {
  const { data, isLoading } = useQuery({ queryKey: ["products"], queryFn: api.products });
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("popular");

  const filtered = useMemo(() => {
    const items = [...(data ?? [])].filter((product) => {
      const matchesCategory = category === "All" || product.category === category;
      const matchesQuery = product.name.toLowerCase().includes(query.toLowerCase()) || product.wellness.join(" ").toLowerCase().includes(query.toLowerCase());
      return matchesCategory && matchesQuery;
    });
    if (sort === "low") items.sort((a, b) => a.price - b.price);
    if (sort === "high") items.sort((a, b) => b.price - a.price);
    if (sort === "rated") items.sort((a, b) => b.rating - a.rating);
    return items;
  }, [category, data, query, sort]);

  return (
    <section className="container-shell py-12">
      <SectionHeader eyebrow="Shop" title="Product Catalogue" text="Browse AfrOganiks products with search, category filtering, sorting, and mobile-friendly controls." />
      <div className="mb-6 grid gap-3 rounded-xl border border-forest-900/10 bg-white p-4 md:grid-cols-[1fr_auto_auto]">
        <label className="flex min-h-11 items-center gap-3 rounded-lg border border-forest-900/10 px-3">
          <Search className="h-4 w-4 text-forest-800" />
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search products" className="min-w-0 flex-1 text-sm outline-none" />
        </label>
        <select value={category} onChange={(event) => setCategory(event.target.value)} className="min-h-11 rounded-lg border border-forest-900/10 px-3 text-sm font-bold">
          {["All", "Capsules", "Bitters", "Tea", "Treatment"].map((item) => <option key={item}>{item}</option>)}
        </select>
        <select value={sort} onChange={(event) => setSort(event.target.value)} className="min-h-11 rounded-lg border border-forest-900/10 px-3 text-sm font-bold">
          <option value="popular">Popular</option>
          <option value="low">Price low to high</option>
          <option value="high">Price high to low</option>
          <option value="rated">Highest rated</option>
        </select>
        <Button variant="outline" className="md:hidden"><Filter className="h-4 w-4" /> Filters</Button>
      </div>
      {filtered.length === 0 && !isLoading ? (
        <div className="rounded-xl bg-white p-8 text-center">
          <h2 className="font-serif text-2xl font-semibold">No products match your current filters.</h2>
          <Button className="mt-5" onClick={() => { setQuery(""); setCategory("All"); }}>Clear Filters</Button>
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {isLoading ? Array.from({ length: 8 }).map((_, index) => <ProductSkeleton key={index} />) : filtered.map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
      )}
    </section>
  );
}
