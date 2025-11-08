import React from "react";
import { Link } from "react-router-dom";
import "./Header.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faShoppingCart } from "@fortawesome/free-solid-svg-icons";

const Header = ({ cartItems }) => {
  return (
    <header className="header">
      
 
 <div className="logo">🛍️ <strong>MyShop</strong></div>

      <nav className="nav-menu">
        <ul>
          <li><Link to="/">Accueil</Link></li>
          <li><Link to="/add-product">Ajouter un Produit</Link></li>
          <li className="cart-container">
            <Link to="/cart" className="cart-link">
              <FontAwesomeIcon icon={faShoppingCart} size="lg" />
              {cartItems.length > 0 && (
                <span className="cart-badge">{cartItems.length}</span>
              )}
              <span> Mon Panier</span>
            </Link>
          </li> 
          <li><Link to="/about">À Propos</Link></li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;
