import type { LucideIcon } from "lucide-react";
import { Beaker, Factory, Flame, Leaf, PackageSearch, Recycle, Sparkles, Wheat } from "lucide-react";

export type ProductStatus = "Available" | "In Development" | "Market Enquiry";
export type IndustrySlug = "nutraceuticals" | "foods" | "biomass" | "cosmetics";

export type Industry = {
  slug: IndustrySlug;
  name: string;
  shortName: string;
  headline: string;
  summary: string;
  focus: string[];
  color: string;
  icon: LucideIcon;
  image: string;
};

export type CorporateProduct = {
  id: string;
  slug: string;
  name: string;
  division: IndustrySlug;
  category: string;
  status: ProductStatus;
  summary: string;
  image?: string;
};

export const industries: Industry[] = [
  {
    slug: "nutraceuticals",
    name: "Afroganiks Nutraceuticals",
    shortName: "Nutraceuticals",
    headline: "Science-led wellness and nutritional innovation.",
    summary: "Botanical and nutritional wellness products developed with attention to ingredient quality, formulation rationale, product safety and responsible communication.",
    focus: ["Women's wellness", "Men's wellness", "Digestive and gut health", "General nutritional support"],
    color: "from-forest-900 to-forest-700",
    icon: Beaker,
    image: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?auto=format&fit=crop&w=1200&q=80",
  },
  {
    slug: "foods",
    name: "Afroganiks Foods",
    shortName: "Foods",
    headline: "Food processing and agricultural value addition.",
    summary: "A food and beverage division focused on connecting local sourcing, product innovation, processing and consumer needs.",
    focus: ["Botanical infusions and teas", "Coffee", "Spices", "Beverages"],
    color: "from-[#6b4b1f] to-[#b38a42]",
    icon: Wheat,
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=1200&q=80",
  },
  {
    slug: "biomass",
    name: "Afroganiks Biomass",
    shortName: "Biomass",
    headline: "Resource transformation and industrial materials.",
    summary: "A developing platform for converting suitable agricultural residues and renewable resources into useful energy and carbon products.",
    focus: ["Biomass charcoal briquettes", "Densified biomass fuel", "Biochar", "Feedstock evaluation"],
    color: "from-[#1f3329] to-[#536b4a]",
    icon: Recycle,
    image: "https://images.unsplash.com/photo-1532601224476-15c79f2f7a51?auto=format&fit=crop&w=1200&q=80",
  },
  {
    slug: "cosmetics",
    name: "Afroganiks Cosmetics",
    shortName: "Cosmetics",
    headline: "Beauty, personal care and formulation innovation.",
    summary: "A personal-care division focused on thoughtful formulation, suitable ingredients, user experience and responsible product quality.",
    focus: ["Skincare", "Haircare", "Bath and body care", "Botanical personal care"],
    color: "from-[#234333] to-[#9c8050]",
    icon: Sparkles,
    image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=1200&q=80",
  },
];

export const corporateProducts: CorporateProduct[] = [
  ...["Gynovit", "FreFlo", "Prostagen", "Aphrobido", "Greenolax", "Oligocaps", "Vamoose30", "Afroganiks Wellness Tea", "Afroganiks Bitters"].map((name, index) => ({
    id: `nutra-${index}`,
    slug: name.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
    name,
    division: "nutraceuticals" as IndustrySlug,
    category: "Nutraceutical brands",
    status: (name === "Oligocaps" || name === "Afroganiks Bitters" ? "Available" : "Market Enquiry") as ProductStatus,
    summary: "Product information is maintained according to approved company records.",
  })),
  { id: "food-coffee", slug: "afroganiks-origin-coffee", name: "Afroganiks Origin Coffee", division: "foods", category: "Foods and beverage brands", status: "In Development", summary: "A brand concept subject to product development and commercial readiness review." },
  { id: "food-coco", slug: "coco-pulse", name: "Coco Pulse", division: "foods", category: "Foods and beverage brands", status: "In Development", summary: "A food and beverage concept subject to product development and commercial readiness review." },
  { id: "food-nouripop", slug: "nouripop", name: "Nouripop", division: "foods", category: "Foods and beverage brands", status: "In Development", summary: "A food and beverage concept subject to product development and commercial readiness review." },
  { id: "biomass-briquettes", slug: "biomass-charcoal-briquettes", name: "Biomass Charcoal Briquettes", division: "biomass", category: "Biomass pathways", status: "Market Enquiry", summary: "A potential product pathway under phased technical, market and investment validation." },
  { id: "biomass-biochar", slug: "biochar", name: "Biochar", division: "biomass", category: "Biomass pathways", status: "Market Enquiry", summary: "A potential resource-transformation pathway subject to feasibility studies and pilot validation." },
  { id: "cosmetics-care", slug: "botanical-personal-care", name: "Botanical Personal Care", division: "cosmetics", category: "Cosmetics development", status: "In Development", summary: "A development category subject to formulation, safety, manufacturing and regulatory review." },
];

export const capabilities = [
  ["Product concept assessment", "We assess the opportunity, customer, product brief and relevant route to market.", PackageSearch],
  ["Formulation and development", "Science-informed product development with appropriate technical and quality review.", Beaker],
  ["Resource evaluation", "Raw-material and feedstock assessment for suitable consumer and industrial applications.", Leaf],
  ["Manufacturing preparation", "Process, packaging and quality preparation subject to technical and commercial conditions.", Factory],
] as const;

export const processSteps = ["Business enquiry", "Product and market assessment", "Technical and regulatory review", "Development proposal and commercial alignment", "Formulation or process development", "Manufacturing preparation and approval", "Commercial production and ongoing quality review"];

export const mediaCoverage = [
  {
    title: "Afroganiks eyes share of $6.3 trillion global wellness market",
    source: "The Guardian",
    date: "30 August 2025",
    category: "Business",
    summary: "The Guardian reports on Afroganiks' ambitions in the natural-health sector and its approach to African herbs, research and manufacturing.",
    image: "https://cdn.guardian.ng/wp-content/uploads/2025/08/IMG-20250829-WA0058.jpg",
    url: "https://guardian.ng/business-services/agro-care/afroganiks-eyes-share-of-6-3-trillion-global-wellness-market/",
  },
  {
    title: "Afroganiks showcases revolutionary organic fertility, wellness brands at Pharma West Africa 2025",
    source: "The Guardian",
    date: "23 March 2025",
    category: "Trade show",
    summary: "Coverage of Afroganiks' participation at the Pharma West Africa 2025 exhibition and its wellness brands.",
    image: "https://cdn.guardian.ng/wp-content/uploads/2025/03/Pharma.jpg",
    url: "https://guardian.ng/news/afroganiks-showcases-revolutionary-organic-fertility-wellness-brands-at-pharma-west-africa-2025/",
  },
  {
    title: "Afroganiks calls for more clinical trials on herbal-based drugs, partners LASUTH",
    source: "The Guardian",
    date: "13 December 2022",
    category: "Research",
    summary: "A report on Afroganiks' call for more clinical trials of herbal products and its partnership with LASUTH.",
    image: "https://cdn.guardian.ng/wp-content/uploads/2022/12/IMG-20221213-WA0015.jpg",
    url: "https://guardian.ng/news/afroganiks-calls-for-more-clinical-trials-on-herbal-based-drugs-partners-lasuth/",
  },
  {
    title: "Afroganiks launches six herbal products, expands operations",
    source: "BusinessDay",
    date: "7 December 2022",
    category: "Product launch",
    summary: "BusinessDay reports on the launch of six herbal products and Afroganiks' expansion into other African markets.",
    image: "https://cdn.businessday.ng/2022/12/IMG-20221205-WA0019.jpg",
    url: "https://businessday.ng/agriculture/article/afroganiks-launches-six-herbal-products-expands-operations/",
  },
];

export const corporateNav = [
  ["Home", "/"], ["About Us", "/about"], ["Our Industries", "/industries"], ["Products & Brands", "/products"], ["Manufacturing & Services", "/manufacturing"], ["Research & Innovation", "/research"], ["Quality & Compliance", "/quality"], ["Sustainability", "/sustainability"], ["Partnerships & Investment", "/partnerships"], ["Careers & Training", "/careers"], ["News & Media", "/insights"], ["Contact", "/contact"],
] as const;

export const statusStyles: Record<ProductStatus, string> = {
  Available: "bg-forest-50 text-forest-800",
  "In Development": "bg-amber-50 text-amber-800",
  "Market Enquiry": "bg-stone-100 text-stone-700",
};
