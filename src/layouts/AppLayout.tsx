import { Outlet } from "react-router-dom";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { SearchOverlay } from "../features/search/SearchOverlay";
import { CartDrawer } from "../features/cart/CartDrawer";

export function AppLayout() {
  return (
    <>
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
      <SearchOverlay />
      <CartDrawer />
    </>
  );
}
