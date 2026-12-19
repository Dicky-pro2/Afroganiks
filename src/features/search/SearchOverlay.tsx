import { Search, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { corporateProducts, industries } from "../../data/corporate";
import { useCorporateProducts } from "../../hooks/useCorporateProducts";
import { useUIStore } from "../../stores/ui";

export function SearchOverlay() {
  const { searchOpen, closeSearch } = useUIStore();
  const [query, setQuery] = useState("");
  const { data: products = corporateProducts } = useCorporateProducts();
  const results = useMemo(() => {
    const value = query.trim().toLowerCase();
    if (!value) return products.slice(0, 5);
    return products.filter((product) =>
      [product.name, product.category, product.summary, product.status].join(" ").toLowerCase().includes(value),
    );
  }, [products, query]);

  return (
    <AnimatePresence>
      {searchOpen ? (
        <div className="fixed inset-0 z-50 bg-charcoal/40 p-3 sm:p-6">
          <motion.div
            initial={{ opacity: 0, y: -18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -18 }}
            className="mx-auto max-w-3xl rounded-2xl bg-white shadow-lift"
          >
            <div className="flex items-center gap-3 border-b border-forest-900/10 p-4">
              <Search className="h-5 w-5 text-forest-800" />
              <input
                autoFocus
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search products, wellness categories, treatments"
                className="min-w-0 flex-1 text-base outline-none"
              />
              <button aria-label="Close search" onClick={closeSearch} className="grid h-9 w-9 place-items-center rounded-lg hover:bg-forest-50">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="max-h-[75vh] overflow-auto p-4">
              <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-forest-700">Suggestions</p>
              {results.length ? (
                <div className="mt-3 grid gap-3">
                  {results.map((product) => (
                    <Link key={product.id} to={`/products/${product.slug}`} onClick={closeSearch} className="grid grid-cols-[64px_1fr] gap-3 rounded-xl border border-forest-900/10 p-2 transition hover:bg-forest-50">
                      {product.image ? <img src={product.image} alt="" className="h-16 w-16 rounded-lg object-cover" /> : <span aria-hidden="true" className="grid h-16 w-16 place-items-center rounded-lg bg-ivory font-serif text-lg font-semibold text-forest-800">{product.name.slice(0, 1)}</span>}
                      <span>
                        <strong className="block text-sm">{product.name}</strong>
                        <span className="mt-1 block text-xs text-charcoal/65">{product.status} · {product.category}</span>
                      </span>
                    </Link>
                  ))}
                </div>
              ) : (
                <div className="mt-4 rounded-xl bg-ivory p-5">
                  <h3 className="font-serif text-xl font-semibold">We could not find anything matching your search.</h3>
                  <p className="mt-2 text-sm text-charcoal/65">Try wellness categories like immune, men, women, or digestive.</p>
                </div>
              )}
              <div className="mt-6 flex flex-wrap gap-2">
                {industries.map((industry) => (
                  <button key={industry.slug} onClick={() => setQuery(industry.shortName)} className="rounded-full bg-forest-50 px-3 py-2 text-xs font-extrabold text-forest-900">
                    {industry.shortName}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
