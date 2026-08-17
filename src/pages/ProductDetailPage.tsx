import { Heart, ShieldCheck, Truck } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { useParams } from "react-router-dom";
import { api } from "../lib/api";
import { formatNaira } from "../data/catalog";
import { Button } from "../components/ui/Button";
import { Rating } from "../components/Rating";
import { useCartStore } from "../stores/cart";

export function ProductDetailPage() {
  const { slug = "" } = useParams();
  const { data: product } = useQuery({ queryKey: ["product", slug], queryFn: () => api.product(slug) });
  const addItem = useCartStore((state) => state.addItem);

  if (!product) return <section className="container-shell py-16">Loading product...</section>;

  return (
    <section className="container-shell py-12">
      <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="rounded-2xl border border-forest-900/10 bg-white p-4">
          <img src={product.image} alt={product.name} className="aspect-[4/3] w-full rounded-xl object-cover" />
          <div className="mt-3 grid grid-cols-4 gap-3">
            {Array.from({ length: 4 }).map((_, index) => <img key={index} src={product.image} alt="" className="aspect-square rounded-lg object-cover opacity-80" />)}
          </div>
        </div>
        <div>
          <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-forest-700">{product.category}</p>
          <h1 className="mt-3 font-serif text-4xl font-semibold leading-tight md:text-5xl">{product.name}</h1>
          <div className="mt-4"><Rating rating={product.rating} reviews={product.reviews} /></div>
          <p className="mt-5 text-3xl font-extrabold text-forest-900">{formatNaira(product.price)}</p>
          <p className="mt-4 text-base leading-7 text-charcoal/70">{product.summary}</p>
          <p className="mt-3 inline-flex rounded-full bg-forest-50 px-3 py-1 text-xs font-extrabold text-forest-800">{product.availability}</p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Button onClick={() => addItem(product)}>Add to Cart</Button>
            <Button variant="secondary" onClick={() => addItem(product)}>Buy Now</Button>
            <Button variant="outline"><Heart className="h-4 w-4" /> Wishlist</Button>
          </div>
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-forest-900/10 bg-white p-4"><ShieldCheck className="h-6 w-6 text-forest-800" /><p className="mt-2 text-sm font-extrabold">Quality assurance</p></div>
            <div className="rounded-xl border border-forest-900/10 bg-white p-4"><Truck className="h-6 w-6 text-forest-800" /><p className="mt-2 text-sm font-extrabold">Delivery information at checkout</p></div>
          </div>
        </div>
      </div>
      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {["Description", "Benefits", "How to Use"].map((title, index) => (
          <article key={title} className="rounded-xl border border-forest-900/10 bg-white p-5">
            <h2 className="font-serif text-2xl font-semibold">{title}</h2>
            <p className="mt-3 text-sm leading-7 text-charcoal/70">{product.details[index] ?? product.summary}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
