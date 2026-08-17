import type { LucideIcon } from "lucide-react";

export type WellnessCategory =
  | "Women's Wellness"
  | "Men's Wellness"
  | "Immune Support"
  | "Digestive Wellness"
  | "General Wellness"
  | "Treatments";

export type Product = {
  id: string;
  slug: string;
  name: string;
  category: "Capsules" | "Bitters" | "Tea" | "Treatment";
  wellness: WellnessCategory[];
  price: number;
  rating: number;
  reviews: number;
  badge?: string;
  image: string;
  summary: string;
  details: string[];
  ingredients?: string[];
  availability: "In stock" | "Limited stock";
};

export type Treatment = {
  id: string;
  name: string;
  category: WellnessCategory;
  price: number;
  summary: string;
};

export type Distributor = {
  id: string;
  name: string;
  country: string;
  city: string;
  address: string;
  phone: string;
};

export type NavItem = {
  label: string;
  href: string;
};

export type WellnessTile = {
  label: WellnessCategory;
  description: string;
  icon: LucideIcon;
};
