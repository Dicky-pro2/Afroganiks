import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import type { CorporateProduct } from "../../data/corporate";
import { statusStyles } from "../../data/corporate";

export function CorporateProductCard({ product }: { product: CorporateProduct }) {
  return <motion.article initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.4 }} whileHover={{ y: -4 }} className="rounded-xl border border-forest-900/10 bg-white p-5 shadow-sm transition hover:shadow-lift">
    <div className="flex items-start justify-between gap-3"><span className={`rounded-full px-3 py-1 text-xs font-extrabold ${statusStyles[product.status]}`}>{product.status}</span><span className="text-xs font-bold text-charcoal/50">{product.category}</span></div>
    <div className="mt-6 grid min-h-28 place-items-center rounded-xl bg-ivory text-center"><div><p className="font-serif text-2xl font-semibold text-forest-900">{product.name}</p><p className="mt-1 text-xs text-charcoal/55">Temporary asset placeholder</p></div></div>
    <p className="mt-4 text-sm leading-6 text-charcoal/68">{product.summary}</p>
    <Link to={`/products/${product.slug}`} className="mt-5 inline-flex items-center gap-2 text-sm font-extrabold text-forest-800">View product information <ArrowRight className="h-4 w-4" /></Link>
  </motion.article>;
}
