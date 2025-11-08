import React from "react";

const Product = ({ title, price, thumbnail, addToCart }) => {
  return (
    <div className="product">
      <img src={`pictures/${thumbnail}`} alt={title} className="product-image" />
      <h3 className="product-title">{title}</h3>
      <p className="product-price">{price}</p>
      <button onClick={() => addToCart({ title, price, thumbnail })}> Ajouter au panier 🛒 </button>
    </div>
  );
};

export default Product;
