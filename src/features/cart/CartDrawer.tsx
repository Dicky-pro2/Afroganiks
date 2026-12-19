import { MessageCircle, Minus, Package, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { useCartStore } from "../../stores/cart";

const whatsappNumber = "2348103886962";

export function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, setQuantity } = useCartStore();
  const whatsappMessage = [
    "Hello Afroganiks, I'd like to discuss an order for:",
    ...items.map(({ product, quantity }) => `- ${product.name} (quantity: ${quantity})`),
    "",
    "Please confirm current availability, pricing, delivery and payment instructions.",
  ].join("\n");
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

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
            role="dialog"
            aria-modal="true"
            aria-labelledby="cart-title"
            className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-white shadow-lift"
          >
            <div className="flex items-center justify-between border-b border-forest-900/10 p-5">
              <h2 id="cart-title" className="font-serif text-2xl font-semibold">Your Cart</h2>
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
                    <p className="mt-2 text-sm text-charcoal/65">Add products to start an order discussion with our team.</p>
                    <Link to="/products" onClick={closeCart} className="mt-5 inline-flex rounded-lg bg-forest-800 px-5 py-3 text-sm font-extrabold text-white">
                      Explore Products
                    </Link>
                  </div>
                </div>
              ) : (
                <div className="grid gap-4">
                  {items.map((item) => (
                    <article key={item.product.id} className="grid grid-cols-[82px_1fr] gap-4 rounded-xl border border-forest-900/10 p-3">
                      {item.product.image ? (
                        <img src={item.product.image} alt="" className="h-24 w-full rounded-lg object-cover" />
                      ) : (
                        <div className="grid h-24 place-items-center rounded-lg bg-ivory text-forest-800"><Package aria-hidden="true" className="h-8 w-8" /></div>
                      )}
                      <div>
                        <div className="flex justify-between gap-3">
                          <h3 className="text-sm font-extrabold">{item.product.name}</h3>
                          <button aria-label="Remove item" onClick={() => removeItem(item.product.id)} className="text-charcoal/45 hover:text-forest-900">
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                        {item.product.category ? <p className="mt-1 text-xs text-charcoal/55">{item.product.category}</p> : null}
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
                <p className="text-xs leading-5 text-charcoal/65">Availability, pricing, delivery and payment terms require confirmation. No payment is processed on this website.</p>
                <p className="mt-2 text-xs text-charcoal/65">Selecting Clear Cart opens WhatsApp with your items; it does not empty this cart.</p>
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" aria-label="Open WhatsApp with your cart items; cart remains unchanged" className="mt-4 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#25D366] px-5 py-2.5 text-center text-sm font-extrabold text-[#103b22] transition hover:bg-[#20bd5a] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest-800">
                  <MessageCircle aria-hidden="true" className="h-5 w-5" />
                  Clear Cart
                </a>
              </div>
            ) : null}
          </motion.aside>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
