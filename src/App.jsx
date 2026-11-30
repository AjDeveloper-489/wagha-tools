import { BrowserRouter, Routes, Route } from "react-router-dom";
import { CartProvider } from "./context/CartContext";
import Header      from "./components/Header";
import Footer      from "./components/Footer";
import CartDrawer  from "./components/CartDrawer";
import ScrollToTop from "./components/ScrollToTop";

import Home          from "./pages/Home";
import Shop          from "./pages/Shop";
import CategoryPage  from "./pages/CategoryPage";
import BrandPage     from "./pages/BrandPage";
import ProductPage   from "./pages/ProductPage";
import SearchResults from "./pages/SearchResults";
import About         from "./pages/About";
import Contact       from "./pages/Contact";
import Checkout      from "./pages/Checkout";
import OrderConfirm  from "./pages/OrderConfirm";
import OrderTrack    from "./pages/OrderTrack";
import NotFound      from "./pages/NotFound";

import AdminLogin       from "./pages/AdminLogin";
import AdminOrders      from "./pages/AdminOrders";
import AdminOrderDetail from "./pages/AdminOrderDetail";

function StoreLayout({ children }) {
  return (
    <>
      <Header />
      <CartDrawer />
      <main>{children}</main>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <CartProvider>
      <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <ScrollToTop />
        <Routes>
          <Route path="/admin"            element={<AdminLogin />} />
          <Route path="/admin/orders"     element={<AdminOrders />} />
          <Route path="/admin/orders/:id" element={<AdminOrderDetail />} />

          <Route path="/"              element={<StoreLayout><Home /></StoreLayout>} />
          <Route path="/shop"          element={<StoreLayout><Shop /></StoreLayout>} />
          <Route path="/category/:slug" element={<StoreLayout><CategoryPage /></StoreLayout>} />
          <Route path="/brand/:slug"   element={<StoreLayout><BrandPage /></StoreLayout>} />
          <Route path="/product/:id"   element={<StoreLayout><ProductPage /></StoreLayout>} />
          <Route path="/search"        element={<StoreLayout><SearchResults /></StoreLayout>} />
          <Route path="/about"         element={<StoreLayout><About /></StoreLayout>} />
          <Route path="/contact"       element={<StoreLayout><Contact /></StoreLayout>} />
          <Route path="/checkout"      element={<StoreLayout><Checkout /></StoreLayout>} />
          <Route path="/order-confirm" element={<StoreLayout><OrderConfirm /></StoreLayout>} />
          <Route path="/track-order"   element={<StoreLayout><OrderTrack /></StoreLayout>} />
          <Route path="*"              element={<StoreLayout><NotFound /></StoreLayout>} />
        </Routes>
      </BrowserRouter>
    </CartProvider>
  );
}
