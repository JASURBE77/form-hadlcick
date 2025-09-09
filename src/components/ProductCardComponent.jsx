import React from "react";

const ProductCardComponent = ({ product }) => {
  return (
    <div className="bg-[#1c1f3a] rounded-2xl shadow-lg p-4 w-[220px]">
      <img
        src={product.thumbnail}
        alt={product.title}
        className="rounded-xl mb-3 w-full h-40 object-cover"
      />
      <h3 className="text-white font-semibold">{product.title}</h3>
      <p className="text-sm text-gray-400">{product.category}</p>
      <p className="text-purple-400 font-bold">${product.price}</p>
      <button className="mt-3 w-full bg-gradient-to-r from-purple-500 to-pink-500 py-2 rounded-xl text-white">
        Buy Now
      </button>
    </div>
  );
};

export default ProductCardComponent;
