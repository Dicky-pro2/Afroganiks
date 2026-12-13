import { Facebook, Instagram, Linkedin, Mail, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import { industries } from "../data/corporate";

export function Footer() {
  return (
    <footer className="mt-16 bg-forest-900 text-white">
      <div className="container-shell grid gap-10 py-14 lg:grid-cols-[1.35fr_1fr_1fr_1fr]">
        <div>
          <Link to="/" className="font-serif text-3xl font-semibold">Afroganiks</Link>
          <p className="mt-4 max-w-md text-sm leading-7 text-white/72">
            Transforming African Resources. Engineering Industrial Value. Manufacturing for the World.
          </p>
          <div className="mt-6 grid gap-3 text-sm text-white/78">
            <span className="flex gap-3"><Mail className="h-5 w-5 text-sage" /> Contact the company for current details</span>
            <span className="flex gap-3"><MapPin className="h-5 w-5 text-sage" /> Orogwe, Owerri, Imo State, Nigeria</span>
          </div>
        </div>
        <div><h3 className="text-sm font-extrabold">Industries</h3><ul className="mt-4 grid gap-3 text-sm text-white/70">{industries.map((industry) => <li key={industry.slug}><Link to={`/industries/${industry.slug}`} className="hover:text-white">{industry.shortName}</Link></li>)}</ul></div>
        <div><h3 className="text-sm font-extrabold">Company</h3><ul className="mt-4 grid gap-3 text-sm text-white/70">{[["About Us","/about"],["Products & Brands","/products"],["Manufacturing & Services","/manufacturing"],["Research & Innovation","/research"],["Insights","/insights"]].map(([label, href]) => <li key={href}><Link to={href} className="hover:text-white">{label}</Link></li>)}</ul></div>
        <div><h3 className="text-sm font-extrabold">Engage</h3><ul className="mt-4 grid gap-3 text-sm text-white/70">{[["Quality & Compliance","/quality"],["Sustainability","/sustainability"],["Partnerships & Investment","/partnerships"],["Careers & Training","/careers"],["Contact","/contact"]].map(([label, href]) => <li key={href}><Link to={href} className="hover:text-white">{label}</Link></li>)}</ul></div>
      </div>
      <div className="container-shell border-t border-white/12 py-6">
        <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <span>© 2026 Afroganiks Industries Limited. All rights reserved.</span>
          <div className="flex items-center gap-3 text-white/70">
            <Linkedin className="h-5 w-5" />
            <Instagram className="h-5 w-5" />
            <Facebook className="h-5 w-5" />
          </div>
        </div>
      </div>
    </footer>
  );
}
