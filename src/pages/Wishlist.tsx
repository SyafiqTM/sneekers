import { Heart } from "lucide-react";
import { Link } from "react-router-dom";
import { products } from "@/data/products";
import { useStore } from "@/context/StoreContext";
import ProductCard from "@/components/ProductCard";

export default function Wishlist() {
  const { wishlist } = useStore();
  const wishlistProducts = products.filter((p) => wishlist.includes(p.id));

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-2xl font-extrabold uppercase tracking-tight mb-8">
        Wishlist ({wishlist.length})
      </h1>

      {wishlistProducts.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-muted-foreground">
          <Heart className="w-16 h-16 mb-4" />
          <p className="font-medium">Your wishlist is empty</p>
          <Link
            to="/"
            className="mt-4 bg-primary text-primary-foreground px-6 py-3 text-sm font-bold uppercase tracking-wider hover:opacity-90 transition-opacity"
          >
            Browse Sneakers
          </Link>
        </div>
      ) : (
        <div className="sneaker-grid">
          {wishlistProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
