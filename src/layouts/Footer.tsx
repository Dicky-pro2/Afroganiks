import { Facebook, Instagram, Mail, MapPin, Phone, Send } from "lucide-react";
import { Link } from "react-router-dom";

const groups = {
  Shop: ["Products", "Treatments", "Cart", "Checkout"],
  Company: ["About", "Gallery", "Distributors", "Contact"],
  Support: ["FAQs", "Shipping", "Returns", "Privacy Policy"],
};

export function Footer() {
  return (
    <footer className="mt-16 bg-forest-900 text-white">
      <div className="container-shell grid gap-10 py-12 lg:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <h2 className="font-serif text-3xl font-semibold">AfrOganiks</h2>
          <p className="mt-4 max-w-md text-sm leading-7 text-white/72">
            Natural wellness products geared towards helping Africans achieve total wellness using natural formulas, since 2011.
          </p>
          <div className="mt-6 grid gap-3 text-sm text-white/78">
            <span className="flex gap-3"><Phone className="h-5 w-5 text-sage" /> +234 810 705 7055</span>
            <span className="flex gap-3"><Mail className="h-5 w-5 text-sage" /> hello@afroganiks.com</span>
            <span className="flex gap-3"><MapPin className="h-5 w-5 text-sage" /> Orogwe, Owerri, Imo State, Nigeria</span>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-2">
          {Object.entries(groups).map(([title, links]) => (
            <div key={title}>
              <h3 className="text-sm font-extrabold">{title}</h3>
              <ul className="mt-4 grid gap-3 text-sm text-white/70">
                {links.map((link) => (
                  <li key={link}><Link to={`/${link.toLowerCase().replace(/\s+/g, "-")}`} className="hover:text-white">{link}</Link></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="container-shell border-t border-white/12 py-6">
        <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <form className="flex w-full max-w-md overflow-hidden rounded-lg bg-white p-1">
            <input aria-label="Email for newsletter" placeholder="Subscribe for health tips" className="min-w-0 flex-1 px-3 text-sm text-charcoal outline-none" />
            <button aria-label="Subscribe" className="grid h-10 w-11 place-items-center rounded-md bg-forest-800 text-white"><Send className="h-4 w-4" /></button>
          </form>
          <div className="flex items-center gap-3 text-white/70">
            <Instagram className="h-5 w-5" />
            <Facebook className="h-5 w-5" />
            <span className="text-xs">© 2026 AfrOganiks. All rights reserved.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
