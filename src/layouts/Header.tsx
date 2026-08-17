import { Menu, Search, ShoppingBag, UserRound, X } from "lucide-react";
import { Link, NavLink } from "react-router-dom";
import { useCartStore } from "../stores/cart";
import { useUIStore } from "../stores/ui";

const nav = [
  ["Home", "/"],
  ["Products", "/products"],
  ["Treatments", "/treatments"],
  ["About Us", "/about"],
  ["Distributors", "/distributors"],
  ["Gallery", "/gallery"],
  ["Resources", "/faqs"],
];

export function Header() {
  const cartCount = useCartStore((state) => state.items.reduce((total, item) => total + item.quantity, 0));
  const openCart = useCartStore((state) => state.openCart);
  const { openSearch, menuOpen, toggleMenu, closeMenu } = useUIStore();

  return (
    <header className="sticky top-0 z-40 border-b border-forest-900/10 bg-white/90 backdrop-blur-xl">
      <div className="bg-forest-900 text-white">
        <div className="container-shell flex h-8 items-center justify-between text-[11px] font-bold">
          <span>100% Natural</span>
          <span>NAFDAC Approved</span>
          <span className="hidden sm:inline">Clinically Tested</span>
          <span className="hidden md:inline">Need help? Call us: +234 810 705 7055</span>
        </div>
      </div>
      <div className="container-shell flex h-16 items-center justify-between gap-4">
        <Link to="/" className="font-serif text-2xl font-semibold text-forest-900" onClick={closeMenu}>
          AfrOganiks
        </Link>
        <nav className="hidden items-center gap-6 lg:flex">
          {nav.map(([label, href]) => (
            <NavLink
              key={href}
              to={href}
              className={({ isActive }) =>
                `text-sm font-extrabold transition ${isActive ? "text-forest-800" : "text-charcoal/75 hover:text-forest-800"}`
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="flex items-center gap-1">
          <button aria-label="Search products" onClick={openSearch} className="grid h-10 w-10 place-items-center rounded-lg hover:bg-forest-50">
            <Search className="h-5 w-5" />
          </button>
          <Link aria-label="Account" to="/account" className="hidden h-10 w-10 place-items-center rounded-lg hover:bg-forest-50 sm:grid">
            <UserRound className="h-5 w-5" />
          </Link>
          <button aria-label="Open cart" onClick={openCart} className="relative grid h-10 w-10 place-items-center rounded-lg hover:bg-forest-50">
            <ShoppingBag className="h-5 w-5" />
            {cartCount ? <span className="absolute right-1 top-1 grid h-5 min-w-5 place-items-center rounded-full bg-forest-800 px-1 text-[10px] font-extrabold text-white">{cartCount}</span> : null}
          </button>
          <Link to="/products" className="ml-2 hidden rounded-lg bg-forest-800 px-5 py-2.5 text-sm font-extrabold text-white shadow-soft hover:bg-forest-700 lg:inline-flex">
            Shop Now
          </Link>
          <button aria-label="Open menu" onClick={toggleMenu} className="grid h-10 w-10 place-items-center rounded-lg hover:bg-forest-50 lg:hidden">
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>
      {menuOpen ? (
        <div className="border-t border-forest-900/10 bg-white p-4 lg:hidden">
          <nav className="container-shell grid gap-2">
            {nav.map(([label, href]) => (
              <NavLink key={href} to={href} onClick={closeMenu} className="rounded-lg px-4 py-3 text-sm font-extrabold text-charcoal hover:bg-forest-50">
                {label}
              </NavLink>
            ))}
          </nav>
        </div>
      ) : null}
    </header>
  );
}
