import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "../ui/Button";

export function CorporateHero({ eyebrow, title, text, image, primaryHref = "/industries", primaryLabel = "Explore Our Industries", secondaryHref = "/contact", secondaryLabel = "Start a Conversation" }: { eyebrow?: string; title: string; text: string; image: string; primaryHref?: string; primaryLabel?: string; secondaryHref?: string; secondaryLabel?: string }) {
  return (
    <section className="relative overflow-hidden bg-forest-900 text-white">
      <div className="absolute inset-0 opacity-35"><img src={image} alt="" className="h-full w-full object-cover" /></div>
      <div className="absolute inset-0 bg-gradient-to-r from-forest-950 via-forest-900/80 to-forest-900/30" />
      <div className="container-shell relative grid min-h-[560px] items-end py-20 md:min-h-[650px] md:py-28">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65, ease: "easeOut" }} className="max-w-4xl">
          {eyebrow ? <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.12 }} className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#e7d9b9]">{eyebrow}</motion.p> : null}
          <h1 className="mt-4 max-w-4xl font-serif text-5xl font-semibold leading-[0.98] md:text-7xl">{title}</h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-white/80 md:text-lg">{text}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link to={primaryHref}><Button>{primaryLabel} <ArrowRight className="h-4 w-4" /></Button></Link>
            <Link to={secondaryHref}><Button variant="outline" className="border-white/30 bg-white/10 text-white hover:bg-white hover:text-forest-900">{secondaryLabel}</Button></Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
