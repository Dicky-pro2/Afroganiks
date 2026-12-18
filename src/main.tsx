import React from "react";
import ReactDOM from "react-dom/client";
import { MotionConfig } from "framer-motion";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "./index.css";
import { AppLayout } from "./layouts/AppLayout";
import { HomePage } from "./pages/HomePage";
import {
  AboutCorporatePage,
  CorporateProductPage,
  CorporateProductsPage,
  IndustriesPage,
  IndustryPage,
  InfoPage,
  InsightPage,
  InsightsPage,
  ManufacturingPage,
} from "./pages/CorporatePages";
import { ContactPage } from "./pages/ContactPage";
import { AdminPage } from "./pages/AdminPage";
import { BulkOrdersPage, DistributionPage } from "./pages/CommercialPages";
import { NotFoundPage } from "./pages/NotFoundPage";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5,
    },
  },
});

const router = createBrowserRouter([
  {
    element: <AppLayout />,
    children: [
      { path: "/", element: <HomePage /> },
      { path: "/about", element: <AboutCorporatePage /> },
      { path: "/industries", element: <IndustriesPage /> },
      { path: "/industries/:slug", element: <IndustryPage /> },
      { path: "/products", element: <CorporateProductsPage /> },
      { path: "/bulk-orders", element: <BulkOrdersPage /> },
      { path: "/distribution", element: <DistributionPage /> },
      { path: "/products/:slug", element: <CorporateProductPage /> },
      { path: "/manufacturing", element: <ManufacturingPage /> },
      { path: "/research", element: <InfoPage kind="research" /> },
      { path: "/quality", element: <InfoPage kind="quality" /> },
      { path: "/sustainability", element: <InfoPage kind="sustainability" /> },
      { path: "/partnerships", element: <InfoPage kind="partnerships" /> },
      { path: "/careers", element: <InfoPage kind="careers" /> },
      { path: "/insights", element: <InsightsPage /> },
      { path: "/insights/:slug", element: <InsightPage /> },
      { path: "/contact", element: <ContactPage /> },
      { path: "/admin", element: <AdminPage /> },
      { path: "*", element: <NotFoundPage /> },
    ],
  },
]);

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <MotionConfig reducedMotion="user">
      <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
      </QueryClientProvider>
    </MotionConfig>
  </React.StrictMode>,
);
