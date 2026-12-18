import { ArrowRight, CheckCircle2, MapPin, Truck } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { Breadcrumbs } from "../components/corporate/Breadcrumbs";
import { CorporateHero } from "../components/corporate/CorporateHero";
import { Button } from "../components/ui/Button";
import { adminApi } from "../lib/api";

const input =
  "min-h-11 rounded-lg border border-forest-900/10 bg-white px-3 text-sm";
const divisions = [
  "Nutraceuticals",
  "Foods",
  "Biomass",
  "Cosmetics",
  "Multiple divisions",
];

export function BulkOrdersPage() {
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setError("");
    const data = new FormData(event.currentTarget);
    try {
      await adminApi.submitEnquiry({
        name: String(data.get("name")),
        organisation: String(data.get("organisation")),
        email: String(data.get("email")),
        telephone: String(data.get("telephone")),
        enquiry_type: "Bulk and wholesale enquiry",
        subject: "Bulk and wholesale enquiry",
        message: `Buyer: ${data.get("buyer")}\nDivision: ${data.get("division")}\nProducts: ${data.get("products")}\nQuantity: ${data.get("quantity")}\nLocation: ${data.get("location")}\nDetails: ${data.get("details")}`,
        consent: "true",
      });
      setSent(true);
      event.currentTarget.reset();
    } catch {
      setError("We could not submit your enquiry. Please try again.");
    } finally {
      setBusy(false);
    }
  }
  return (
    <>
      <Breadcrumbs current="Bulk Orders" />
      <CorporateHero
        eyebrow="Commercial Supply · Bulk Orders · Wholesale"
        title="Reliable supply begins with the right partnership."
        text="Afroganiks welcomes qualified enquiries from distributors, wholesalers, retailers, corporate buyers and institutional procurement teams seeking product supply or manufacturing partnerships."
        image="https://images.unsplash.com/photo-1586528116493-da8b5f7f5f0f?auto=format&fit=crop&w=1400&q=80"
        primaryHref="#request"
        primaryLabel="Request a Bulk Quote"
        secondaryHref="/products"
        secondaryLabel="Browse Products"
      />
      <section className="container-shell py-16">
        <div className="grid gap-5 md:grid-cols-3">
          {[
            [
              "Distributors and wholesalers",
              "Regional, national or export-market distribution opportunities.",
            ],
            [
              "Retail and trade",
              "Supply enquiries for pharmacies, supermarkets and approved retail channels.",
            ],
            [
              "Corporate and institutional",
              "Defined purchasing requirements for organisations and procurement teams.",
            ],
          ].map(([title, text]) => (
            <article
              key={title}
              className="rounded-xl border border-forest-900/10 bg-white p-6"
            >
              <Truck className="h-8 w-8 text-forest-800" />
              <h2 className="mt-5 font-serif text-2xl font-semibold">
                {title}
              </h2>
              <p className="mt-3 text-sm leading-7 text-charcoal/70">{text}</p>
            </article>
          ))}
        </div>
      </section>
      <section id="request" className="container-shell py-16">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-forest-700">
              Bulk order enquiry
            </p>
            <h2 className="mt-3 font-serif text-4xl font-semibold">
              Tell us what your business needs.
            </h2>
            <p className="mt-4 text-sm leading-7 text-charcoal/70">
              Share your products, quantities, location and timeline so the
              commercial team can review the opportunity.
            </p>
          </div>
          <form
            onSubmit={submit}
            className="grid gap-4 rounded-2xl border border-forest-900/10 bg-white p-6 shadow-sm md:grid-cols-2"
          >
            <Field name="name" label="Full name" required />
            <Field
              name="organisation"
              label="Company or organisation"
              required
            />
            <Field name="email" label="Business email" type="email" required />
            <Field name="telephone" label="Telephone or WhatsApp" required />
            <Select
              name="buyer"
              label="Buyer type"
              options={[
                "Distributor",
                "Wholesaler",
                "Retailer or reseller",
                "Corporate or institutional buyer",
                "Export buyer",
                "Other",
              ]}
            />
            <Select
              name="division"
              label="Product division"
              options={divisions}
            />
            <Field name="products" label="Products of interest" required />
            <Field name="quantity" label="Estimated order quantity" required />
            <Field
              name="location"
              label="Delivery country or location"
              required
            />
            <Field
              name="details"
              label="Additional requirements"
              className="md:col-span-2"
            />
            <label className="flex gap-3 text-sm leading-6 text-charcoal/70 md:col-span-2">
              <input type="checkbox" required className="mt-1" />I consent to
              Afroganiks contacting me about this commercial enquiry.
            </label>
            {sent ? (
              <p className="flex items-center gap-2 rounded-lg bg-forest-50 p-3 text-sm font-bold text-forest-800 md:col-span-2">
                <CheckCircle2 className="h-4 w-4" />
                Your enquiry has been received.
              </p>
            ) : null}
            {error ? (
              <p className="rounded-lg bg-red-50 p-3 text-sm font-bold text-red-700 md:col-span-2">
                {error}
              </p>
            ) : null}
            <Button type="submit" disabled={busy} className="md:col-span-2">
              {busy ? "Sending..." : "Submit Bulk Enquiry"}{" "}
              <ArrowRight className="h-4 w-4" />
            </Button>
          </form>
        </div>
      </section>
    </>
  );
}

export function DistributionPage() {
  return (
    <>
      <Breadcrumbs current="Distribution" />
      <CorporateHero
        eyebrow="Distribution Network"
        title="Take Afroganiks products to more markets."
        text="Explore an authorised distribution relationship or locate an approved distributor. Directory listings and appointments are published only after verification."
        image="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1400&q=80"
        primaryHref="/bulk-orders#request"
        primaryLabel="Become a Distributor"
        secondaryHref="/contact"
        secondaryLabel="Contact the Team"
      />
      <section className="container-shell grid gap-6 py-16 lg:grid-cols-2">
        <article className="rounded-2xl border border-forest-900/10 bg-white p-7">
          <MapPin className="h-8 w-8 text-forest-800" />
          <h2 className="mt-5 font-serif text-3xl font-semibold">
            Find a Distributor
          </h2>
          <p className="mt-3 text-sm leading-7 text-charcoal/70">
            Approved distributor records will be published here once verified.
          </p>
        </article>
        <article className="rounded-2xl bg-[#e7d9b9] p-7">
          <Truck className="h-8 w-8 text-forest-800" />
          <h2 className="mt-5 font-serif text-3xl font-semibold">
            Become a Distributor
          </h2>
          <p className="mt-3 text-sm leading-7 text-charcoal/70">
            Tell us about your business, market coverage and preferred
            divisions.
          </p>
          <Link to="/bulk-orders#request">
            <Button className="mt-6">
              Start an Enquiry <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </article>
      </section>
    </>
  );
}
function Field({
  name,
  label,
  type = "text",
  required = false,
  className = "",
}: {
  name: string;
  label: string;
  type?: string;
  required?: boolean;
  className?: string;
}) {
  return (
    <label className={`grid gap-2 text-sm font-extrabold ${className}`}>
      {label}
      <input name={name} type={type} required={required} className={input} />
    </label>
  );
}
function Select({
  name,
  label,
  options,
}: {
  name: string;
  label: string;
  options: string[];
}) {
  return (
    <label className="grid gap-2 text-sm font-extrabold">
      {label}
      <select name={name} required className={input}>
        <option value="">Select an option</option>
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
    </label>
  );
}
