import { Heart, ShoppingBag } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { formatNaira } from "../data/catalog";
import { useCartStore } from "../stores/cart";
import { useWishlistStore } from "../stores/wishlist";
import type { Product } from "../types/catalog";
import { Button } from "./ui/Button";
import { Rating } from "./Rating";

export function ProductCard({ product }: { product: Product }) {
  const addItem = useCartStore((state) => state.addItem);
  const { ids, toggle } = useWishlistStore();
  const liked = ids.includes(product.id);

  return (
    <motion.article
      whileHover={{ y: -2 }}
      className="group relative overflow-hidden rounded-xl border border-forest-900/10 bg-white shadow-sm transition hover:shadow-lift"
    >
      <button
        aria-label={liked ? "Remove from wishlist" : "Add to wishlist"}
        onClick={() => toggle(product.id)}
        className="absolute right-3 top-3 z-10 grid h-10 w-10 place-items-center rounded-full border border-forest-900/10 bg-white/90 text-forest-900 backdrop-blur"
      >
        <Heart className={`h-4 w-4 ${liked ? "fill-forest-700" : ""}`} />
      </button>
      {product.badge ? (
        <span className="absolute left-3 top-3 z-10 rounded-full bg-forest-800 px-3 py-1 text-xs font-extrabold text-white">
          {product.badge}
        </span>
      ) : null}
      <Link to={`/products/${product.slug}`} className="block">
        <div className="aspect-[4/3] overflow-hidden bg-ivory">
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
            loading="lazy"
          />
        </div>
        <div className="p-4">
          <p className="text-xs font-extrabold uppercase text-forest-700">{product.category}</p>
          <h3 className="mt-1 min-h-12 text-base font-extrabold leading-snug text-charcoal">{product.name}</h3>
          <div className="mt-2"><Rating rating={product.rating} reviews={product.reviews} /></div>
          <p className="mt-3 text-lg font-extrabold text-forest-900">{formatNaira(product.price)}</p>
        </div>
      </Link>
      <div className="px-4 pb-4">
        <Button className="w-full" onClick={() => addItem(product)}>
          <ShoppingBag className="h-4 w-4" /> Add to Cart
        </Button>
      </div>
    </motion.article>
  );
}
