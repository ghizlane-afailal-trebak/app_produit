import React from "react";
import "./Cart.css"; 
const Cart = ({ cartItems }) => {
  return (
    <div className="cart-container">
      <h1>🛒 Votre Panier</h1>

      
      {cartItems.length === 0 ? (
        <div className="empty-cart">
          <p>Votre panier est vide.</p>
          <div className="protection-message">
            <p>Vous êtes protégé(e) sur <strong>MyShop.com</strong></p>
            <ul>
              <li> <strong>Paiement sécurisé</strong></li>
              <li><strong>Remboursement et retours</strong></li>
              <li> <strong>Expédition via MyShop.com Logistics</strong></li>
            </ul>
          </div>
        </div>
      ) : (
        <div className="cart-items">
          {cartItems.map((item, index) => (
            <div key={index} className="cart-item">
          
         
          <img src={`/pictures/${item.thumbnail}`} alt={item.title} />




              <div>
                <h3>{item.title}</h3>
                <p>{item.price}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Cart;
