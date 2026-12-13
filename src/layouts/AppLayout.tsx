import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { SearchOverlay } from "../features/search/SearchOverlay";

const pageMeta: Record<string, { title: string; description: string }> = {
  "/": { title: "AfrOganiks Industries | Transforming African Resources", description: "AfrOganiks Industries transforms African resources through manufacturing, research, product development and responsible industrial value addition." },
  "/about": { title: "About AfrOganiks Industries", description: "Learn about AfrOganiks Industries, its divisions, values and approach to African manufacturing." },
  "/industries": { title: "Our Industries | AfrOganiks Industries", description: "Explore AfrOganiks Industries' nutraceuticals, foods, biomass and cosmetics platforms." },
  "/products": { title: "Products and Brands | AfrOganiks Industries", description: "Review AfrOganiks products, brands and development status." },
  "/manufacturing": { title: "Manufacturing and Services | AfrOganiks Industries", description: "Discover AfrOganiks' product development, manufacturing preparation and industrial services." },
  "/research": { title: "Research and Innovation | AfrOganiks Industries", description: "Explore research, formulation and innovation at AfrOganiks Industries." },
  "/quality": { title: "Quality and Compliance | AfrOganiks Industries", description: "Read about quality, safety, compliance and responsible product communication at AfrOganiks." },
  "/sustainability": { title: "Sustainability | AfrOganiks Industries", description: "See how AfrOganiks approaches responsible resource use and sustainable industrial development." },
  "/partnerships": { title: "Partnerships and Investment | AfrOganiks Industries", description: "Start a partnership or investment conversation with AfrOganiks Industries." },
  "/careers": { title: "Careers and Training | AfrOganiks Industries", description: "Explore careers, training and future opportunities with AfrOganiks Industries." },
  "/insights": { title: "Insights | AfrOganiks Industries", description: "Read AfrOganiks perspectives on African manufacturing, value addition and responsible development." },
  "/contact": { title: "Contact AfrOganiks Industries", description: "Contact AfrOganiks Industries about products, manufacturing, partnerships, research or distribution." },
};

export function AppLayout() {
  const { pathname } = useLocation();
  useEffect(() => {
    const meta = pageMeta[pathname] ?? (pathname.startsWith("/products/") ? { title: "Product Information | AfrOganiks Industries", description: "Review product information and status from AfrOganiks Industries." } : { title: "AfrOganiks Industries", description: "AfrOganiks Industries transforms African resources through industrial value addition." });
    document.title = meta.title;
    let description = document.querySelector('meta[name="description"]');
    if (!description) { description = document.createElement("meta"); description.setAttribute("name", "description"); document.head.appendChild(description); }
    description.setAttribute("content", meta.description);
  }, [pathname]);
  return <><Header /><main><Outlet /></main><Footer /><SearchOverlay /></>;
}