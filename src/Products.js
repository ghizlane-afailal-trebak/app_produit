import React from "react";
import Product from "./Product";

const Products = ({ lproducts, addToCart }) => {
  return (
    <div className="product-grid">
      {lproducts.map((product, index) => (
        <Product key={index} {...product} addToCart={addToCart} />
      ))}
    </div>
  );
};

export default Products;
