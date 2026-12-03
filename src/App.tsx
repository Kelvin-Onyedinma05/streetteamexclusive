import { lazy, Suspense, useEffect, type ReactNode } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import SiteHeader from "./components/SiteHeader";
import SiteFooter from "./components/SiteFooter";
import CartDrawer from "./components/CartDrawer";
import { StoreProvider } from "./store/StoreContext";
import Home from "./pages/Home";

const Collection = lazy(() => import("./pages/Collection"));
const ProductDetail = lazy(() => import("./pages/ProductDetail"));
const Checkout = lazy(() => import("./pages/Checkout"));
const Wishlist = lazy(() => import("./pages/Wishlist"));
const NotFound = lazy(() => import("./pages/NotFound"));

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function PageFade({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();

  return (
    <div key={pathname} className="page-enter">
      {children}
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <StoreProvider>
        <ScrollToTop />
        <div className="flex min-h-dvh flex-col bg-obsidian text-zinc-200">
          <SiteHeader />
          <main className="flex-1">
            <PageFade>
              <Suspense fallback={<div className="min-h-[60svh]" />}>
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/shop" element={<Collection />} />
                  <Route path="/collections/:slug" element={<Collection />} />
                  <Route path="/product/:slug" element={<ProductDetail />} />
                  <Route path="/checkout" element={<Checkout />} />
                  <Route path="/wishlist" element={<Wishlist />} />
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </Suspense>
            </PageFade>
          </main>
          <SiteFooter />
        </div>
        <CartDrawer />
      </StoreProvider>
    </BrowserRouter>
  );
}
