import React, { useEffect, useState } from "react";
import SidebarFiltersComponent from "../components/SidebarFiltersComponent";
import ProductsGridComponent from "../components/ProductsGridComponent";

const MarketplacePage = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("https://dummyjson.com/products?limit=8")
      .then((res) => res.json())
      .then((data) => setProducts(data.products));
  }, []);

  return (
    <div className="flex bg-gradient-to-br from-[#0f0c29] via-[#302b63] to-[#24243e] min-h-screen text-white">
      <aside className="p-6">
        <SidebarFiltersComponent />
      </aside>
      <main className="flex-1 p-8">
        <h1 className="text-2xl font-bold mb-6">Marketplace</h1>
        <ProductsGridComponent products={products} />
      </main>
    </div>
  );
};

export default MarketplacePage;
