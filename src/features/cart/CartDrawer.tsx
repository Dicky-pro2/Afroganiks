import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { formatNaira } from "../../data/catalog";
import { cartSubtotal, useCartStore } from "../../stores/cart";
import { Button } from "../../components/ui/Button";

export function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, setQuantity } = useCartStore();
  const subtotal = cartSubtotal(items);

  return (
    <AnimatePresence>
      {isOpen ? (
        <div className="fixed inset-0 z-50">
          <motion.button
            aria-label="Close cart"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="absolute inset-0 bg-charcoal/35"
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", bounce: 0, duration: 0.38 }}
            className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-white shadow-lift"
          >
            <div className="flex items-center justify-between border-b border-forest-900/10 p-5">
              <h2 className="font-serif text-2xl font-semibold">Your Cart</h2>
              <button aria-label="Close cart" onClick={closeCart} className="grid h-10 w-10 place-items-center rounded-lg hover:bg-forest-50">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="flex-1 overflow-auto p-5">
              {items.length === 0 ? (
                <div className="grid h-full place-items-center text-center">
                  <div>
                    <ShoppingBag className="mx-auto h-12 w-12 text-forest-800" />
                    <h3 className="mt-4 font-serif text-2xl font-semibold">Your cart is waiting.</h3>
                    <p className="mt-2 text-sm text-charcoal/65">Explore wellness products and add what you need.</p>
                    <Link to="/products" onClick={closeCart} className="mt-5 inline-flex rounded-lg bg-forest-800 px-5 py-3 text-sm font-extrabold text-white">
                      Explore Products
                    </Link>
                  </div>
                </div>
              ) : (
                <div className="grid gap-4">
                  {items.map((item) => (
                    <article key={item.product.id} className="grid grid-cols-[82px_1fr] gap-4 rounded-xl border border-forest-900/10 p-3">
                      <img src={item.product.image} alt={item.product.name} className="h-24 w-full rounded-lg object-cover" />
                      <div>
                        <div className="flex justify-between gap-3">
                          <h3 className="text-sm font-extrabold">{item.product.name}</h3>
                          <button aria-label="Remove item" onClick={() => removeItem(item.product.id)} className="text-charcoal/45 hover:text-forest-900">
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                        <p className="mt-1 text-sm font-bold text-forest-800">{formatNaira(item.product.price)}</p>
                        <div className="mt-3 inline-flex items-center rounded-lg border border-forest-900/10">
                          <button aria-label="Decrease quantity" onClick={() => setQuantity(item.product.id, item.quantity - 1)} className="grid h-8 w-8 place-items-center">
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="w-8 text-center text-sm font-extrabold">{item.quantity}</span>
                          <button aria-label="Increase quantity" onClick={() => setQuantity(item.product.id, item.quantity + 1)} className="grid h-8 w-8 place-items-center">
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>
            {items.length ? (
              <div className="border-t border-forest-900/10 p-5">
                <div className="flex justify-between text-base font-extrabold">
                  <span>Subtotal</span>
                  <span>{formatNaira(subtotal)}</span>
                </div>
                <p className="mt-2 text-xs text-charcoal/60">Delivery and payment are confirmed at checkout. Frontend prices must be validated server-side.</p>
                <Link to="/checkout" onClick={closeCart}>
                  <Button className="mt-5 w-full">Checkout</Button>
                </Link>
              </div>
            ) : null}
          </motion.aside>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
