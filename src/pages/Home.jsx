import { useState } from "react";
import { useProducts } from "../hooks/useProducts";
import ProductCard from "../components/ProductCard";
import Filters from "../components/Filters";

function Home() {
  const { products, loading, error } = useProducts();
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("none");

  if (loading) return <p className="message">Loading...</p>;
  if (error) return <p className="message">Error: {error}</p>;

  const categories = [...new Set(products.map((p) => p.category))];

  let visibleProducts = products.filter(
    (p) => category === "all" || p.category === category
  );

  if (sort === "low") {
    visibleProducts = [...visibleProducts].sort((a, b) => a.price - b.price);
  } else if (sort === "high") {
    visibleProducts = [...visibleProducts].sort((a, b) => b.price - a.price);
  }

  return (
    <>
      <Filters
        categories={categories}
        category={category}
        setCategory={setCategory}
        sort={sort}
        setSort={setSort}
      />
      <div className="grid">
        {visibleProducts.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </>
  );
}

export default Home;