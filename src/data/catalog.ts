import {
  BadgeCheck,
  FlaskConical,
  HeartPulse,
  Leaf,
  ShieldCheck,
  Sparkles,
  Sprout,
  Stethoscope,
  UserRound,
  UsersRound,
} from "lucide-react";
import type { Distributor, Product, Treatment, WellnessTile } from "../types/catalog";

const productImage =
  "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?auto=format&fit=crop&w=900&q=80";
const bottleImage =
  "https://images.unsplash.com/photo-1611073615830-8f6e1f4d3d0f?auto=format&fit=crop&w=900&q=80";
const teaImage =
  "https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=900&q=80";

export const products: Product[] = [
  {
    id: "p1",
    slug: "oligocaps-capsules",
    name: "Oligocaps Capsules",
    category: "Capsules",
    wellness: ["Men's Wellness"],
    price: 9500,
    rating: 4.8,
    reviews: 120,
    badge: "Featured",
    image: productImage,
    summary:
      "A herbal supplement listed by AfrOganiks for male reproductive wellness support.",
    details: [
      "Designed for adult wellness routines.",
      "Use according to product guidance and speak with a qualified professional where appropriate.",
      "If symptoms persist or you are pregnant, consult your physician for advice.",
    ],
    availability: "In stock",
  },
  {
    id: "p2",
    slug: "afroganiks-bitters",
    name: "Afroganiks Bitters",
    category: "Bitters",
    wellness: ["Digestive Wellness", "General Wellness"],
    price: 3500,
    rating: 4.7,
    reviews: 96,
    badge: "Popular",
    image: bottleImage,
    summary:
      "A zero-alcohol natural bitters product listed by AfrOganiks and approved by NAFDAC.",
    details: [
      "Made in Nigeria.",
      "Pack size: 200ml.",
      "Store in a cool dry place and keep out of the reach of children.",
    ],
    ingredients: ["Cinnamon extract", "Piper nigrum extract"],
    availability: "In stock",
  },
  {
    id: "p3",
    slug: "greenolax-capsules",
    name: "Greenolax Capsules",
    category: "Capsules",
    wellness: ["Digestive Wellness", "General Wellness"],
    price: 5000,
    rating: 4.6,
    reviews: 74,
    image: productImage,
    summary: "A capsule product from AfrOganiks' natural wellness catalogue.",
    details: [
      "Created for general wellness support.",
      "Follow packaging directions.",
      "Keep product sealed and stored properly.",
    ],
    availability: "In stock",
  },
  {
    id: "p4",
    slug: "prostagen-herbal-capsules",
    name: "Prostagen Herbal Capsules",
    category: "Capsules",
    wellness: ["Men's Wellness"],
    price: 9500,
    rating: 4.7,
    reviews: 81,
    image: productImage,
    summary: "A men's wellness capsule product listed in the AfrOganiks catalogue.",
    details: [
      "Designed as part of adult men's wellness routines.",
      "Do not use this website as a diagnosis tool.",
      "Speak with a qualified healthcare professional when needed.",
    ],
    availability: "Limited stock",
  },
  {
    id: "p5",
    slug: "freeflow-herbal-capsule-for-women",
    name: "FreeFlow Herbal Capsule",
    category: "Capsules",
    wellness: ["Women's Wellness"],
    price: 8500,
    rating: 4.8,
    reviews: 108,
    badge: "Best Seller",
    image: productImage,
    summary: "A women's wellness capsule product available from AfrOganiks.",
    details: [
      "For adult wellness use.",
      "Follow product directions carefully.",
      "Stop use and seek professional guidance where appropriate.",
    ],
    availability: "In stock",
  },
  {
    id: "p6",
    slug: "afroganiks-wellness-tea",
    name: "Afroganiks Wellness Tea",
    category: "Tea",
    wellness: ["General Wellness"],
    price: 10980,
    rating: 4.5,
    reviews: 52,
    image: teaImage,
    summary: "A natural wellness tea listed in AfrOganiks' shop.",
    details: [
      "Created for gentle wellness routines.",
      "Prepare according to packaging instructions.",
      "Keep sealed between uses.",
    ],
    availability: "In stock",
  },
];

export const treatments: Treatment[] = [
  {
    id: "t1",
    name: "Azoospermia",
    category: "Men's Wellness",
    price: 81999,
    summary: "Explore available AfrOganiks wellness solutions and product kits for this topic.",
  },
  {
    id: "t2",
    name: "Low-sperm Count",
    category: "Men's Wellness",
    price: 45000,
    summary: "Browse information and product support without treating the site as diagnosis.",
  },
  {
    id: "t3",
    name: "High-Prolactin",
    category: "Women's Wellness",
    price: 75000,
    summary: "Learn about relevant wellness information and speak with a professional where appropriate.",
  },
  {
    id: "t4",
    name: "Candidiasis",
    category: "General Wellness",
    price: 30000,
    summary: "See available treatment-oriented products and care guidance from AfrOganiks.",
  },
  {
    id: "t5",
    name: "High Blood Pressure",
    category: "General Wellness",
    price: 73799,
    summary: "Explore product information and always follow qualified medical advice.",
  },
  {
    id: "t6",
    name: "Anuovulation / Lack of Ovulation",
    category: "Women's Wellness",
    price: 45000,
    summary: "Review AfrOganiks wellness solutions for reproductive wellness topics.",
  },
];

export const distributors: Distributor[] = [
  {
    id: "d1",
    name: "AfrOganiks HeadQuarters",
    country: "Nigeria",
    city: "Owerri",
    address: "No. 1 Afroganiks Avenue, Chevron Road, Orogwe, Owerri, Imo State, Nigeria.",
    phone: "+2348107057055",
  },
  {
    id: "d2",
    name: "AfrOganiks Lagos Office",
    country: "Nigeria",
    city: "Lagos",
    address: "Omotola Plaza, Afolabi Aina Street, Allen, Ikeja, Lagos, Nigeria.",
    phone: "+2348103886962",
  },
  {
    id: "d3",
    name: "Okota Partner Pickup",
    country: "Nigeria",
    city: "Lagos",
    address: "41/44 Okota Road by Akiti Bus Stop, Okota, Lagos.",
    phone: "+2348107057055",
  },
];

export const wellnessTiles: WellnessTile[] = [
  { label: "Women's Wellness", description: "Explore care for women's wellness routines.", icon: Sparkles },
  { label: "Men's Wellness", description: "Products and topics for men's wellness.", icon: UserRound },
  { label: "Immune Support", description: "Everyday support for resilient living.", icon: ShieldCheck },
  { label: "Digestive Wellness", description: "Gentle options for digestive routines.", icon: HeartPulse },
  { label: "General Wellness", description: "Daily natural wellness essentials.", icon: Leaf },
  { label: "Treatments", description: "Browse treatment-oriented solutions.", icon: Stethoscope },
];

export const trustBadges = [
  { title: "100% Natural", text: "Natural wellness formulas", icon: Sprout },
  { title: "NAFDAC Approved", text: "Listed product approval claim", icon: BadgeCheck },
  { title: "Clinically Tested", text: "Careful formulation focus", icon: FlaskConical },
  { title: "Made for Africa", text: "African wellness relevance", icon: UsersRound },
];

export const faqs = [
  {
    question: "What are the prices of your products?",
    answer: "Visit the online shop to view current prices for each product.",
    category: "Products",
  },
  {
    question: "How can I become a distributor or partner?",
    answer: "Use the distributor signup path and follow the instructions. AfrOganiks says the process takes a few minutes.",
    category: "Distributors",
  },
  {
    question: "Do you have products for men too?",
    answer: "Yes. AfrOganiks lists men's wellness products such as Oligocaps and related FreeFlow products.",
    category: "Products",
  },
  {
    question: "Can I pay online and have products shipped?",
    answer: "AfrOganiks states that customers can pay through the online shop and arrange shipping.",
    category: "Orders",
  },
];

export const testimonials = [
  {
    name: "Ama K.",
    location: "Lagos",
    quote: "The experience felt straightforward and the product packaging made the brand feel serious.",
  },
  {
    name: "Chinedu M.",
    location: "Abuja",
    quote: "I could understand what to buy and where to ask questions before ordering.",
  },
  {
    name: "Nana Y.",
    location: "Accra",
    quote: "The distributor information makes access much easier for customers outside one city.",
  },
];

export const formatNaira = (value: number) =>
  new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(value);
