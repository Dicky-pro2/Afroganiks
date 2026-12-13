import { getSupabase } from "../utils/supabase";
import type { Distributor, Product, Treatment } from "../types/catalog";
import type { CorporateProduct, ProductStatus } from "../data/corporate";

type Faq = {
  id: string;
  question: string;
  answer: string;
  category: string;
};

type Testimonial = {
  id: string;
  name: string;
  location: string;
  quote: string;
};

async function getRows<T>(table: string): Promise<T[]> {
  const { data, error } = await getSupabase()
    .from(table)
    .select("*")
    .order("id", { ascending: true });

  if (error) throw error;
  return (data ?? []) as T[];
}

export const api = {
  async products() {
    return getRows<Product>("products");
  },
  async product(slug: string) {
    const products = await getRows<Product>("products");
    return products.find((product) => product.slug === slug) ?? products[0];
  },
  async treatments() {
    return getRows<Treatment>("treatments");
  },
  async distributors() {
    return getRows<Distributor>("distributors");
  },
  async faqs() {
    return getRows<Faq>("faqs");
  },
  async testimonials() {
    return getRows<Testimonial>("testimonials");
  },
};

export type AdminWriteUp = { id: string; title: string; category: string; status: "Draft" | "Published"; date: string };
export type AdminSale = { id: string; customer: string; product: string; amount: number; status: "Paid" | "Pending"; date: string };
type AdminProductRow = Omit<CorporateProduct, "status"> & { status: ProductStatus; created_at: string };
const toCorporateProduct = (product: AdminProductRow): CorporateProduct => ({ ...product, image: product.image || undefined });

export const adminApi = {
  async products() {
    const { data, error } = await getSupabase().from("admin_products").select("*").order("created_at", { ascending: false });
    if (error) throw error;
    return (data ?? []).map((product) => toCorporateProduct(product as AdminProductRow));
  },
  async createProduct(product: Omit<CorporateProduct, "id" | "image"> & { image?: string }) {
    const { data, error } = await getSupabase().from("admin_products").insert(product).select("*").single();
    if (error) throw error;
    return toCorporateProduct(data as AdminProductRow);
  },
  async updateProduct(id: string, product: Partial<Omit<CorporateProduct, "id">>) {
    const { data, error } = await getSupabase().from("admin_products").update(product).eq("id", id).select("*").single();
    if (error) throw error;
    return toCorporateProduct(data as AdminProductRow);
  },
  async deleteProduct(id: string) {
    const { error } = await getSupabase().from("admin_products").delete().eq("id", id);
    if (error) throw error;
  },
  async uploadProductImage(file: File) {
    const extension = file.name.split(".").pop()?.toLowerCase() || "jpg";
    const path = `products/${crypto.randomUUID()}.${extension}`;
    const { error } = await getSupabase().storage.from("product-images").upload(path, file, { upsert: false, contentType: file.type });
    if (error) throw error;
    return getSupabase().storage.from("product-images").getPublicUrl(path).data.publicUrl;
  },
  async writeUps() {
    const { data, error } = await getSupabase().from("admin_writeups").select("*").order("created_at", { ascending: false });
    if (error) throw error;
    return (data ?? []).map((item) => ({ ...item, date: new Date(item.created_at).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }) })) as AdminWriteUp[];
  },
  async createWriteUp(writeUp: Pick<AdminWriteUp, "title" | "category" | "status">) {
    const { data, error } = await getSupabase().from("admin_writeups").insert(writeUp).select("*").single();
    if (error) throw error;
    return data as AdminWriteUp;
  },
  async sales() {
    const { data, error } = await getSupabase().from("admin_sales").select("*").order("created_at", { ascending: false });
    if (error) throw error;
    return (data ?? []).map((sale) => ({ ...sale, date: new Date(sale.created_at).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }) })) as AdminSale[];
  },
  async submitEnquiry(enquiry: Record<string, string>) {
    const { error } = await getSupabase().from("contact_enquiries").insert(enquiry);
    if (error) throw error;
  },
};
