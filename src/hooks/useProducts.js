import{useState,useEffect} from "react";
let cachedProducts = null;
export function useProducts(){
const [products, setProducts] = useState(cachedProducts || []);
const [loading, setLoading] = useState(!cachedProducts);
const [error, setError] = useState(null);

useEffect(() => {
  if (cachedProducts) return;

  async function loadProducts() {
    try {
      const res = await fetch("https://fakestoreapi.com/products");
      if (!res.ok) throw new Error("Failed to fetch products");
      const data = await res.json();
      cachedProducts = data;
      setProducts(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }
  loadProducts();
}, []);
  return { products, loading, error };
}
