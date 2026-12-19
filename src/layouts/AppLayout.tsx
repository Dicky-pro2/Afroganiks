import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { SearchOverlay } from "../features/search/SearchOverlay";
import { CartDrawer } from "../features/cart/CartDrawer";

const pageMeta: Record<string, { title: string; description: string }> = {
  "/": { title: "Afroganiks Industries | Transforming African Resources", description: "Afroganiks Industries transforms African resources through manufacturing, research, product development and responsible industrial value addition." },
  "/about": { title: "About Afroganiks Industries", description: "Learn about Afroganiks Industries, its divisions, values and approach to African manufacturing." },
  "/industries": { title: "Our Industries | Afroganiks Industries", description: "Explore Afroganiks Industries' nutraceuticals, foods, biomass and cosmetics platforms." },
  "/bulk-orders": { title: "Bulk Orders and Wholesale | Afroganiks Industries", description: "Submit a bulk, wholesale, distribution or institutional supply enquiry to Afroganiks Industries." },
  "/distribution": { title: "Distribution Network | Afroganiks Industries", description: "Explore verified distribution opportunities with Afroganiks Industries." },
  "/products": { title: "Products and Brands | Afroganiks Industries", description: "Review Afroganiks products, brands and development status." },
  "/manufacturing": { title: "Manufacturing and Services | Afroganiks Industries", description: "Discover Afroganiks' product development, manufacturing preparation and industrial services." },
  "/research": { title: "Research and Innovation | Afroganiks Industries", description: "Explore research, formulation and innovation at Afroganiks Industries." },
  "/quality": { title: "Quality and Compliance | Afroganiks Industries", description: "Read about quality, safety, compliance and responsible product communication at Afroganiks." },
  "/sustainability": { title: "Sustainability | Afroganiks Industries", description: "See how Afroganiks approaches responsible resource use and sustainable industrial development." },
  "/partnerships": { title: "Partnerships and Investment | Afroganiks Industries", description: "Start a partnership or investment conversation with Afroganiks Industries." },
  "/careers": { title: "Careers and Training | Afroganiks Industries", description: "Explore careers, training and future opportunities with Afroganiks Industries." },
  "/insights": { title: "News & Media | Afroganiks Industries", description: "Read independent media coverage of Afroganiks Industries, its products and its work." },
  "/contact": { title: "Contact Afroganiks Industries", description: "Contact Afroganiks Industries about products, manufacturing, partnerships, research or distribution." },
};

export function AppLayout() {
  const { pathname } = useLocation();
  useEffect(() => {
    const meta = pageMeta[pathname] ?? (pathname.startsWith("/products/") ? { title: "Product Information | Afroganiks Industries", description: "Review product information and status from Afroganiks Industries." } : { title: "Afroganiks Industries", description: "Afroganiks Industries transforms African resources through industrial value addition." });
    document.title = meta.title;
    let description = document.querySelector('meta[name="description"]');
    if (!description) { description = document.createElement("meta"); description.setAttribute("name", "description"); document.head.appendChild(description); }
    description.setAttribute("content", meta.description);
  }, [pathname]);
  return <><Header /><main><Outlet /></main><Footer /><SearchOverlay /><CartDrawer /></>;
}