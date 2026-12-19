import { useQuery } from "@tanstack/react-query";
import { corporateProducts, type CorporateProduct } from "../data/corporate";
import { adminApi } from "../lib/api";
import { isSupabaseConfigured } from "../utils/supabase";

export const corporateProductsQueryKey = ["corporate-products"] as const;

export function mergeCorporateProducts(savedProducts: CorporateProduct[]): CorporateProduct[] {
  const savedSlugs = new Set(savedProducts.map((product) => product.slug));
  return [
    ...savedProducts,
    ...corporateProducts.filter((product) => !savedSlugs.has(product.slug)),
  ];
}

export function useCorporateProducts() {
  return useQuery({
    queryKey: corporateProductsQueryKey,
    queryFn: async () => mergeCorporateProducts(await adminApi.products()),
    enabled: isSupabaseConfigured,
    initialData: corporateProducts,
    staleTime: 0,
  });
}
