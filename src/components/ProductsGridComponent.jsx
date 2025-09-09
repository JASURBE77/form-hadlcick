import React from "react";
import ProductCardComponent from "./ProductCardComponent";

const ProductsGridComponent = ({ products }) => {
  return (
    <div className="grid grid-cols-4 gap-6">
      {products.map((p) => (
        <ProductCardComponent key={p.id} product={p} />
      ))}
    </div>
  );
};

export default ProductsGridComponent;
