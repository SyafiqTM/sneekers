import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Outlet, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { StoreProvider } from "@/context/StoreContext";
import { UserProvider } from "@/context/UserContext";
import Header from "@/components/Header";
import CartDrawer from "@/components/CartDrawer";
import LoginModal from "@/components/LoginModal";
import Index from "./pages/Index";
import ProductDetail from "./pages/ProductDetail";
import Wishlist from "./pages/Wishlist";
import NotFound from "./pages/NotFound";
import InventoryPage from "./pages/InventoryPage";
import AddSneakerPage from "./pages/AddSneakerPage";
import UpdateSneakerPage from "./pages/UpdateSneakerPage";

const queryClient = new QueryClient();

function InventoryLayout() {
  return (
    <>
      <LoginModal />
      <Outlet />
    </>
  );
}

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Sonner />
      <BrowserRouter>
        <UserProvider>
          <StoreProvider>
            <Header />
            <CartDrawer />
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/product/:id" element={<ProductDetail />} />
              <Route path="/wishlist" element={<Wishlist />} />
              <Route element={<InventoryLayout />}>
                <Route path="/inventory" element={<InventoryPage />} />
                <Route path="/inventory/add" element={<AddSneakerPage />} />
                <Route path="/inventory/edit/:id" element={<UpdateSneakerPage />} />
              </Route>
              <Route path="*" element={<NotFound />} />
            </Routes>
          </StoreProvider>
        </UserProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
