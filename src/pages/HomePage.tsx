import { ArrowRight, FlaskConical, Leaf, MapPin, ShieldCheck, type LucideIcon } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import { api } from "../lib/api";
import { formatNaira, trustBadges, wellnessTiles } from "../data/catalog";
import { Button } from "../components/ui/Button";
import { SectionHeader } from "../components/ui/SectionHeader";
import { ProductCard } from "../components/ProductCard";
import { ProductSkeleton } from "../components/Skeleton";

const labImage = "https://images.unsplash.com/photo-1576086213369-97a306d36557?auto=format&fit=crop&w=1200&q=80";
const botanicals = "https://images.unsplash.com/photo-1515586000433-45406d8e6662?auto=format&fit=crop&w=1200&q=80";

export function HomePage() {
  const productsQuery = useQuery({ queryKey: ["products"], queryFn: api.products });
  const testimonialsQuery = useQuery({ queryKey: ["testimonials"], queryFn: api.testimonials });

  return (
    <>
      <section className="overflow-hidden border-b border-forest-900/10 bg-gradient-to-br from-ivory via-white to-sage/55">
        <div className="container-shell grid min-h-[640px] items-center gap-10 py-12 lg:grid-cols-[0.95fr_1.05fr] lg:py-16">
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }}>
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-forest-700">Premium African wellness</p>
            <h1 className="mt-4 max-w-3xl font-serif text-5xl font-semibold leading-[0.98] text-charcoal sm:text-6xl lg:text-7xl">
              Nature has answers. Science makes them better.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-charcoal/72">
              Explore AfrOganiks natural wellness products and treatment-oriented solutions with a calmer, clearer way to shop.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link to="/products"><Button>Shop Products <ArrowRight className="h-4 w-4" /></Button></Link>
              <Link to="/treatments"><Button variant="outline">Explore Treatments <Leaf className="h-4 w-4" /></Button></Link>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.65 }} className="relative">
            <div className="overflow-hidden rounded-2xl border border-forest-900/10 bg-white shadow-soft">
              <img src={botanicals} alt="Botanical ingredients and natural wellness products" className="h-[360px] w-full object-cover sm:h-[500px]" />
            </div>
            <div className="absolute -bottom-5 right-5 rounded-full border border-forest-900/10 bg-white px-6 py-5 text-center shadow-soft">
              <strong className="block text-2xl text-forest-900">20+</strong>
              <span className="block text-[10px] font-extrabold uppercase leading-3 text-charcoal/65">Years<br />Experience</span>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="container-shell -mt-7 grid gap-3 md:grid-cols-4">
        {trustBadges.map((item) => {
          const Icon = item.icon;
          return (
            <article key={item.title} className="rounded-xl border border-forest-900/10 bg-white p-5 shadow-sm">
              <Icon className="h-7 w-7 text-forest-800" />
              <h3 className="mt-3 text-sm font-extrabold">{item.title}</h3>
              <p className="mt-1 text-xs text-charcoal/62">{item.text}</p>
            </article>
          );
        })}
      </section>

      <section className="container-shell py-16">
        <SectionHeader title="Shop by Wellness" text="Find the right solution for your wellness journey." />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {wellnessTiles.map((tile) => {
            const Icon = tile.icon;
            return (
              <Link key={tile.label} to={`/products?wellness=${encodeURIComponent(tile.label)}`} className="group rounded-xl border border-forest-900/10 bg-white p-5 transition hover:-translate-y-1 hover:shadow-lift">
                <Icon className="h-8 w-8 text-forest-800" />
                <h3 className="mt-4 font-extrabold">{tile.label}</h3>
                <p className="mt-1 text-sm leading-6 text-charcoal/65">{tile.description}</p>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="container-shell pb-16">
        <SectionHeader
          eyebrow="Featured products"
          title="Carefully formulated for your well-being"
          action={<Link to="/products" className="text-sm font-extrabold text-forest-800">View all categories <ArrowRight className="inline h-4 w-4" /></Link>}
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {productsQuery.isLoading
            ? Array.from({ length: 4 }).map((_, index) => <ProductSkeleton key={index} />)
            : productsQuery.data?.slice(0, 4).map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="container-shell grid items-center gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-forest-700">The AfrOganiks story</p>
            <h2 className="mt-3 font-serif text-4xl font-semibold leading-tight">Rooted in nature. Backed by science.</h2>
            <p className="mt-4 text-sm leading-7 text-charcoal/70">
              Since 2011, AfrOganiks has focused on natural wellness products for African customers, combining botanical thinking with careful product development.
            </p>
            <Link to="/about"><Button className="mt-6" variant="outline">Discover Our Story</Button></Link>
            <div className="mt-8 grid grid-cols-3 gap-4 text-center">
              {[["20+", "Years Experience"], ["21", "Listed Products"], ["3", "Access Points"]].map(([value, label]) => (
                <div key={label}><strong className="block text-2xl text-forest-800">{value}</strong><span className="text-xs text-charcoal/60">{label}</span></div>
              ))}
            </div>
          </div>
          <div className="relative overflow-hidden rounded-2xl">
            <img src={labImage} alt="Scientific lab quality process" className="h-[420px] w-full object-cover" />
            <div className="absolute bottom-4 right-4 rounded-xl bg-white p-4 shadow-soft">
              <FlaskConical className="h-6 w-6 text-forest-800" />
              <p className="mt-2 text-sm font-extrabold">Science + Nature</p>
            </div>
          </div>
        </div>
      </section>

      <section className="container-shell py-16">
        <SectionHeader title="Why Choose AfrOganiks?" />
        <div className="grid gap-4 md:grid-cols-4">
          {([
            ["Premium Ingredients", "Natural ingredients selected with care.", Leaf],
            ["Science Backed", "Products developed through research and formulation.", FlaskConical],
            ["Quality Assured", "Product standards and safety remain central.", ShieldCheck],
            ["Distributor Access", "Find AfrOganiks through official access points.", MapPin],
          ] as [string, string, LucideIcon][]).map(([title, text, Icon]) => (
            <article key={String(title)} className="rounded-xl border border-forest-900/10 bg-white p-5 shadow-sm">
              <Icon className="h-7 w-7 text-forest-800" />
              <h3 className="mt-4 text-sm font-extrabold">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-charcoal/65">{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-forest-900 py-16 text-white">
        <div className="container-shell">
          <SectionHeader title="What Our Customers Say" text="Short customer experiences presented as social proof placeholders until verified reviews are connected." />
          <div className="grid gap-5 md:grid-cols-3">
            {testimonialsQuery.data?.map((item) => (
              <article key={item.name} className="rounded-xl bg-white p-6 text-charcoal shadow-soft">
                <p className="text-gold">★★★★★</p>
                <p className="mt-3 text-sm leading-7">"{item.quote}"</p>
                <p className="mt-4 text-sm font-extrabold">{item.name}, {item.location}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="container-shell py-16">
        <div className="grid items-center gap-8 rounded-2xl bg-sage p-6 md:grid-cols-[1fr_auto] md:p-10">
          <div>
            <h2 className="font-serif text-3xl font-semibold">Find AfrOganiks Near You</h2>
            <p className="mt-2 text-sm leading-6 text-charcoal/70">Search official locations and distributor access points by country or city.</p>
          </div>
          <Link to="/distributors"><Button>Find Distributor</Button></Link>
        </div>
      </section>
    </>
  );
}
