import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import { industries } from "../data/corporate";
import logo from "../assets/afroganiks-logo.png";

export function Footer() {
  return (
    <footer className="mt-16 bg-forest-900 text-white">
      <div className="container-shell grid gap-10 py-14 lg:grid-cols-[1.35fr_1fr_1fr_1fr]">
        <div>
          <Link to="/" className="inline-block"><img src={logo} alt="Afroganiks Industries Limited" className="h-14 w-auto object-contain" /></Link>
          <p className="mt-4 max-w-md text-sm leading-7 text-white/72">
            Transforming African Resources. Engineering Industrial Value. Manufacturing for the World.
          </p>
          <div className="mt-6 grid gap-3 text-sm text-white/78">
            <a href="mailto:hello@afroganiks.com" className="flex gap-3 hover:text-white"><Mail className="h-5 w-5 text-sage" /> hello@afroganiks.com</a>
            <span className="flex gap-3"><MapPin className="h-5 w-5 text-sage" /> No. 1 Afroganiks Avenue, Chevron Road, Chapter 1 Bus Stop, Orogwe, Owerri, Imo State, Nigeria.</span><a href="tel:+2348103886962" className="flex gap-3 hover:text-white"><Phone className="h-5 w-5 text-sage" /> +234 810 388 6962</a><a href="tel:+2348107057055" className="flex gap-3 hover:text-white"><Phone className="h-5 w-5 text-sage" /> +234 810 705 7055</a>
          </div>
        </div>
        <div><h3 className="text-sm font-extrabold">Industries</h3><ul className="mt-4 grid gap-3 text-sm text-white/70">{industries.map((industry) => <li key={industry.slug}><Link to={`/industries/${industry.slug}`} className="hover:text-white">{industry.shortName}</Link></li>)}</ul></div>
        <div><h3 className="text-sm font-extrabold">Company</h3><ul className="mt-4 grid gap-3 text-sm text-white/70">{[["About Us","/about"],["Products & Brands","/products"],["Manufacturing & Services","/manufacturing"],["Research & Innovation","/research"],["News & Media","/insights"]].map(([label, href]) => <li key={href}><Link to={href} className="hover:text-white">{label}</Link></li>)}</ul></div>
        <div><h3 className="text-sm font-extrabold">Engage</h3><ul className="mt-4 grid gap-3 text-sm text-white/70">{[["Quality & Compliance","/quality"],["Sustainability","/sustainability"],["Partnerships & Investment","/partnerships"],["Careers & Training","/careers"],["Contact","/contact"]].map(([label, href]) => <li key={href}><Link to={href} className="hover:text-white">{label}</Link></li>)}</ul></div>
      </div>
      <div className="container-shell border-t border-white/12 py-6">
        <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <span>© 2026 Afroganiks Industries Limited. All rights reserved.</span>
          <nav aria-label="Social media" className="flex items-center gap-2 text-white/70">
            <a href="https://www.linkedin.com/in/afroganiks-industries-limited-b09454254/" target="_blank" rel="noopener noreferrer" aria-label="Afroganiks on LinkedIn" className="rounded-full p-2 transition hover:bg-white/10 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sage">
              <Linkedin aria-hidden="true" className="h-5 w-5" />
            </a>
            <a href="https://www.instagram.com/afroganiksindustries/" target="_blank" rel="noopener noreferrer" aria-label="Afroganiks on Instagram" className="rounded-full p-2 transition hover:bg-white/10 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sage">
              <Instagram aria-hidden="true" className="h-5 w-5" />
            </a>
            <a href="https://facebook.com/afroganiksofficial" target="_blank" rel="noopener noreferrer" aria-label="Afroganiks on Facebook" className="rounded-full p-2 transition hover:bg-white/10 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sage">
              <Facebook aria-hidden="true" className="h-5 w-5" />
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
