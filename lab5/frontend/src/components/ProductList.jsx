import { useEffect, useState } from "react";
import Product from "./Product";

const ProductList = () => {
  const [mProducts, setMProducts] = useState([]);
  useEffect(() => {
    const fetchProducts = async () => {
      const resp = await fetch("https://dummyjson.com/products");
      if (!resp.ok) throw new Error("Unable to fetch products");
      const data = await resp.json();
      setMProducts(data.products);
    };
    fetchProducts();
  }, []);

  return (
    <>
      <h1>Products Found : {mProducts.length}</h1>
      {mProducts.map((item) => (
        <Product {...item} />
      ))}
    </>
  );
};
export default ProductList;
