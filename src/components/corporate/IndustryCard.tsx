import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import type { Industry } from "../../data/corporate";

export function IndustryCard({ industry }: { industry: Industry }) {
  const Icon = industry.icon;
  return <motion.div whileHover={{ y: -3 }} transition={{ duration: 0.2 }}><Link to={`/industries/${industry.slug}`} className="group relative block min-h-80 overflow-hidden rounded-2xl bg-forest-900 text-white shadow-sm">
    <img src={industry.image} alt={`${industry.shortName} division`} className="absolute inset-0 h-full w-full object-cover opacity-55 transition duration-500 group-hover:scale-[1.03]" />
    <div className="absolute inset-0 bg-gradient-to-t from-forest-950 via-forest-900/30 to-transparent" />
    <div className="relative flex h-full min-h-80 flex-col justify-end p-6">
      <Icon className="mb-auto h-8 w-8 text-[#e7d9b9]" />
      <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#e7d9b9]">Division</p>
      <h3 className="mt-2 font-serif text-3xl font-semibold">{industry.shortName}</h3>
      <p className="mt-2 max-w-sm text-sm leading-6 text-white/75">{industry.headline}</p>
      <span className="mt-5 inline-flex items-center gap-2 text-sm font-extrabold">Explore division <ArrowUpRight className="h-4 w-4" /></span>
    </div>
  </Link></motion.div>;
}
