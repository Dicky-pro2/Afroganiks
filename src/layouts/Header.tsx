import { ChevronDown, Menu, Search, ShoppingCart, X } from "lucide-react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import { useUIStore } from "../stores/ui";
import { useCartStore } from "../stores/cart";
import { corporateNav, industries } from "../data/corporate";
import logo from "../assets/afroganiks-logo.png";

export function Header() {
  const { openSearch, menuOpen, toggleMenu, closeMenu } = useUIStore();
  const openCart = useCartStore((state) => state.openCart);
  const cartCount = useCartStore((state) => state.items.reduce((count, item) => count + item.quantity, 0));
  const [industriesOpen, setIndustriesOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const industriesMenuRef = useRef<HTMLDivElement>(null);
  const mobileIndustriesMenuRef = useRef<HTMLDivElement>(null);
  const moreMenuRef = useRef<HTMLDivElement>(null);
  const location = useLocation();
  const moreItems = corporateNav.slice(6, 11);
  const moreActive = moreItems.some(([, href]) => location.pathname.startsWith(href));

  useEffect(() => {
    const handlePointerDown = (event: MouseEvent) => {
      const target = event.target as Node;
      const insideDesktopMenu = industriesMenuRef.current?.contains(target);
      const insideMobileMenu = mobileIndustriesMenuRef.current?.contains(target);
      const insideMoreMenu = moreMenuRef.current?.contains(target);
      if (!insideDesktopMenu && !insideMobileMenu) setIndustriesOpen(false);
      if (!insideMoreMenu) setMoreOpen(false);
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIndustriesOpen(false);
      if (event.key === "Escape") setMoreOpen(false);
    };
    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-forest-900/10 bg-cream/95 backdrop-blur-xl">
      <div className="bg-forest-900 text-white">
        <div className="container-shell flex min-h-8 items-center justify-center text-center text-[10px] font-bold uppercase tracking-[0.12em]">
          Transforming African Resources. Engineering Industrial Value. Manufacturing for the World.
        </div>
      </div>
      <div className="container-shell flex h-16 items-center justify-between gap-4">
        <Link to="/" className="shrink-0" onClick={closeMenu}>
          <img src={logo} alt="Afroganiks Industries Limited" className="h-14 w-auto object-contain" />
        </Link>
        <nav className="hidden items-center gap-5 xl:flex">
          {corporateNav.slice(0, 6).map(([label, href]) => label === "Our Industries" ? (
            <div key={href} ref={industriesMenuRef} className="group relative" onMouseEnter={() => setIndustriesOpen(true)}>
              <button type="button" aria-haspopup="true" aria-expanded={industriesOpen} onClick={() => setIndustriesOpen((open) => !open)} className="inline-flex items-center gap-1 text-xs font-extrabold text-charcoal/75 hover:text-forest-800">
                {label}<ChevronDown className={`h-3.5 w-3.5 transition-transform ${industriesOpen ? "rotate-180" : ""}`} />
              </button>
              <div className={`${industriesOpen ? "visible opacity-100" : "invisible opacity-0 group-hover:visible group-hover:opacity-100"} absolute left-0 top-full mt-5 w-[560px] rounded-xl border border-forest-900/10 bg-white p-4 shadow-lift transition`}>
                <div className="grid grid-cols-2 gap-2">{industries.map((industry) => <Link key={industry.slug} to={`/industries/${industry.slug}`} onClick={() => setIndustriesOpen(false)} className="rounded-lg p-3 hover:bg-forest-50"><strong className="block text-sm text-forest-900">{industry.shortName}</strong><span className="mt-1 block text-xs leading-5 text-charcoal/60">{industry.headline}</span></Link>)}</div>
              </div>
            </div>
          ) : <NavLink key={href} to={href} className={({ isActive }) => `text-xs font-extrabold ${isActive ? "text-forest-800" : "text-charcoal/75 hover:text-forest-800"}`}>{label}</NavLink>)}
          <div ref={moreMenuRef} className="relative">
            <button type="button" aria-haspopup="true" aria-expanded={moreOpen} onClick={() => setMoreOpen((open) => !open)} className={`inline-flex items-center gap-1 text-xs font-extrabold ${moreActive ? "text-forest-800" : "text-charcoal/75 hover:text-forest-800"}`}>
              More<ChevronDown className={`h-3.5 w-3.5 transition-transform ${moreOpen ? "rotate-180" : ""}`} />
            </button>
            <div className={`${moreOpen ? "visible opacity-100" : "invisible opacity-0"} absolute right-0 top-full mt-5 w-64 rounded-xl border border-forest-900/10 bg-white p-2 shadow-lift transition`}>
              {moreItems.map(([label, href]) => <NavLink key={href} to={href} onClick={() => setMoreOpen(false)} className={({ isActive }) => `block rounded-lg px-3 py-3 text-sm font-extrabold ${isActive ? "bg-forest-50 text-forest-800" : "text-charcoal/75 hover:bg-forest-50 hover:text-forest-900"}`}>{label}</NavLink>)}
            </div>
          </div>
        </nav>
        <div className="flex items-center gap-1">
          <button aria-label="Search products" onClick={openSearch} className="grid h-10 w-10 place-items-center rounded-lg hover:bg-forest-50">
            <Search className="h-5 w-5" />
          </button>
          <button
            aria-label={`Open cart, ${cartCount} ${cartCount === 1 ? "item" : "items"}`}
            aria-haspopup="dialog"
            onClick={openCart}
            className="relative grid h-10 w-10 place-items-center rounded-lg hover:bg-forest-50"
          >
            <ShoppingCart aria-hidden="true" className="h-5 w-5" />
            {cartCount > 0 ? <span aria-hidden="true" className="absolute right-0.5 top-0.5 grid h-4 min-w-4 place-items-center rounded-full bg-gold px-1 text-[10px] font-extrabold text-forest-950">{cartCount}</span> : null}
          </button>
          <Link to="/distribution" className="ml-2 hidden rounded-lg bg-forest-800 px-5 py-3 text-xs font-extrabold text-white hover:bg-forest-700 lg:inline-flex">Find a Distributor</Link>
          <button aria-label="Toggle menu" onClick={toggleMenu} className="grid h-10 w-10 place-items-center rounded-lg hover:bg-forest-50 xl:hidden">
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>
      {menuOpen ? (
        <div className="border-t border-forest-900/10 bg-white p-4 xl:hidden">
          <nav className="container-shell grid gap-2">
            {corporateNav.map(([label, href]) => label === "Our Industries" ? (
              <div key={href} ref={mobileIndustriesMenuRef} className="rounded-lg border border-forest-900/10">
                <div className="flex items-center justify-between"><NavLink to={href} onClick={closeMenu} className="flex-1 rounded-lg px-4 py-3 text-sm font-extrabold text-charcoal hover:bg-forest-50">{label}</NavLink><button type="button" aria-label="Toggle industry links" aria-expanded={industriesOpen} onClick={() => setIndustriesOpen((open) => !open)} className="grid h-11 w-11 place-items-center"><ChevronDown className={`h-4 w-4 transition-transform ${industriesOpen ? "rotate-180" : ""}`} /></button></div>
                {industriesOpen ? <div className="grid gap-1 border-t border-forest-900/10 p-2">{industries.map((industry) => <Link key={industry.slug} to={`/industries/${industry.slug}`} onClick={closeMenu} className="rounded-md px-3 py-2 text-sm font-bold text-charcoal/75 hover:bg-forest-50">{industry.shortName}</Link>)}</div> : null}
              </div>
            ) : (
              <NavLink key={href} to={href} onClick={closeMenu} className="rounded-lg px-4 py-3 text-sm font-extrabold text-charcoal hover:bg-forest-50">{label}</NavLink>
            ))}
          </nav>
        </div>
      ) : null}
    </header>
  );
}
