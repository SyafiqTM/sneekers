import { ShoppingBag, Heart, Package, LogOut, User } from "lucide-react";
import { Link } from "react-router-dom";
import { useStore } from "@/context/StoreContext";
import { useUser } from "@/context/UserContext";
import { motion, AnimatePresence } from "framer-motion";

export default function Header() {
  const { cartCount, setCartOpen, wishlist } = useStore();
  const { userName, isAuthenticated, logout } = useUser();

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="container mx-auto flex items-center justify-between h-16 px-4">
        <Link to="/" className="text-xl font-extrabold tracking-tighter uppercase">
          SneeKers
        </Link>

        <nav className="hidden md:flex items-center gap-8 text-sm font-semibold uppercase tracking-wide">
          <Link to="/" className="hover:text-accent transition-colors">Shop</Link>
          <Link to="/wishlist" className="hover:text-accent transition-colors">Wishlist</Link>
          <Link to="/inventory" className="hover:text-accent transition-colors flex items-center gap-1.5">
            <Package className="w-4 h-4" />
            Inventory
          </Link>
        </nav>

        <div className="flex items-center gap-4">
          {isAuthenticated && userName && (
            <>
              <div className="hidden sm:flex items-center gap-1.5 text-sm font-medium text-muted-foreground">
                <User className="w-4 h-4" />
                <span>{userName}</span>
              </div>
              <button
                onClick={logout}
                title="Logout"
                className="p-2 text-muted-foreground hover:text-foreground transition-colors"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </>
          )}
          <Link to="/wishlist" className="relative p-2 hover:text-accent transition-colors">
            <Heart className="w-5 h-5" />
            <AnimatePresence>
              {wishlist.length > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-accent text-accent-foreground text-[10px] font-bold flex items-center justify-center"
                >
                  {wishlist.length}
                </motion.span>
              )}
            </AnimatePresence>
          </Link>

          <button
            onClick={() => setCartOpen(true)}
            className="relative p-2 hover:text-accent transition-colors"
          >
            <ShoppingBag className="w-5 h-5" />
            <AnimatePresence>
              {cartCount > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-accent text-accent-foreground text-[10px] font-bold flex items-center justify-center"
                >
                  {cartCount}
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>
      </div>
    </header>
  );
}
