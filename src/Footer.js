import React from "react";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-section">
        <p>🚚 Livraison au Maroc et dans le monde | 🔒 Paiement sécurisé</p>
      </div>

      <div className="footer-links">
        <a href="https://www.aliexpress.com" target="_blank" rel="noopener noreferrer">Enligne magazin </a> |
        <a href="https://www.1688.com" target="_blank" rel="noopener noreferrer">2004.com</a> |
        <a href="https://www.tmall.com" target="_blank" rel="noopener noreferrer">Tmall</a> |
        <a href="https://world.taobao.com" target="_blank" rel="noopener noreferrer">Taobao World</a> |
        <a href="https://www.alipay.com" target="_blank" rel="noopener noreferrer">Alipay</a> |
        <a href="https://www.lazada.com" target="_blank" rel="noopener noreferrer">Lazada</a> |
        <a href="https://global.taobao.com" target="_blank" rel="noopener noreferrer">Taobao Global</a>
      </div>

      <div className="footer-browse">
        <p>Browse Alphabetically: <a href="#">Onetouch</a> | <a href="#">Country Search</a> | <a href="#">Affiliate</a></p>
      </div>

      <div className="footer-policies">
        <a href="#">Product Listing Policy</a> - 
        <a href="#"> Intellectual Property Protection</a> - 
        <a href="#"> Privacy Policy</a> - 
        <a href="#"> Terms of Use</a> - 
        <a href="#"> User Information Legal Enquiry Guide</a> - 
        <a href="#"> Integrity Compliance</a>
      </div>

      <div className="footer-copy">
        <p>© 2004-2025 GHIZO.com. All rights reserved.</p>
        <p>33010002000092 B2-20120091-4</p>
      </div>
    </footer>
  );
};

export default Footer;
