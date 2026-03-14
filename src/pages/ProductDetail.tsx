import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Heart } from "lucide-react";
import { motion } from "framer-motion";
import { products } from "@/data/products";
import { useStore } from "@/context/StoreContext";
import SizeSelector from "@/components/SizeSelector";
import { toast } from "sonner";

export default function ProductDetail() {
  const { id } = useParams();
  const product = products.find((p) => p.id === id);
  const { addToCart, toggleWishlist, isInWishlist } = useStore();
  const [selectedSize, setSelectedSize] = useState<number | null>(null);
  const [sizeError, setSizeError] = useState(false);

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <p className="text-muted-foreground">Product not found.</p>
        <Link to="/" className="mt-4 inline-block text-sm font-bold underline">
          Back to Shop
        </Link>
      </div>
    );
  }

  const wishlisted = isInWishlist(product.id);

  const handleAddToCart = () => {
    if (!selectedSize) {
      setSizeError(true);
      return;
    }
    setSizeError(false);
    addToCart(product, selectedSize);
    toast.success(`${product.name} (EU ${selectedSize}) added to cart`);
  };

  return (
    <div className="container mx-auto px-4 py-6">
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors mb-6"
      >
        <ArrowLeft className="w-4 h-4" /> Back
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 lg:gap-16">
        {/* Image */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="aspect-square bg-card overflow-hidden"
        >
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
          />
        </motion.div>

        {/* Info */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="py-8 lg:py-0 lg:sticky lg:top-24 lg:self-start"
        >
          <div className="flex items-start gap-2">
            {product.isNew && (
              <span className="bg-accent text-accent-foreground text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 mt-1">
                New
              </span>
            )}
            <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              {product.category}
            </p>
          </div>

          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight mt-2">
            {product.name}
          </h1>

          <p className="text-2xl font-extrabold mt-4">
            {product.currency} {product.price.toFixed(2)}
          </p>

          <p className="text-sm text-muted-foreground mt-4 leading-relaxed max-w-md">
            {product.description}
          </p>

          <div className="mt-8">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold uppercase tracking-wider">Select Size</span>
              {sizeError && (
                <span className="text-xs font-medium text-destructive">Please select a size</span>
              )}
            </div>
            <SizeSelector
              sizes={product.sizes}
              selected={selectedSize}
              onSelect={(s) => {
                setSelectedSize(s);
                setSizeError(false);
              }}
            />
          </div>

          <div className="flex gap-3 mt-8">
            <button
              onClick={handleAddToCart}
              className="flex-1 bg-primary text-primary-foreground py-4 font-bold uppercase text-sm tracking-wider hover:opacity-90 transition-opacity"
            >
              Add to Cart
            </button>
            <button
              onClick={() => toggleWishlist(product.id)}
              className={`w-14 flex items-center justify-center border-2 transition-all ${
                wishlisted
                  ? "border-accent bg-accent/10 text-accent"
                  : "border-border text-foreground hover:border-foreground"
              }`}
            >
              <motion.div animate={wishlisted ? { scale: [1, 1.3, 1] } : {}} transition={{ duration: 0.3 }}>
                <Heart className={`w-5 h-5 ${wishlisted ? "fill-accent" : ""}`} />
              </motion.div>
            </button>
          </div>

          <p className="text-[11px] text-muted-foreground mt-3">SKU: {product.sku}</p>
        </motion.div>
      </div>
    </div>
  );
}
