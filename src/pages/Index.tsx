import { products } from "@/data/products";
import ProductCard from "@/components/ProductCard";
import heroImage from "@/assets/hero-sneaker.jpg";

export default function Index() {
  return (
    <div>
      {/* Hero */}
      <section className="relative h-[70vh] min-h-[500px] overflow-hidden bg-card">
        <img
          src={heroImage}
          alt="Featured sneaker"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/20 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-8 md:p-16">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-accent mb-2">New Arrivals</p>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tighter uppercase leading-none">
            Step Into<br />The Future
          </h1>
          <p className="text-sm text-muted-foreground mt-3 max-w-md">
            Premium sneakers built for performance and style. Find your perfect pair.
          </p>
        </div>
      </section>

      {/* Products */}
      <section className="container mx-auto px-4 py-12">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-lg font-extrabold uppercase tracking-tight">All Sneakers</h2>
          <span className="text-xs text-muted-foreground font-medium">{products.length} Products</span>
        </div>
        <div className="sneaker-grid">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}
