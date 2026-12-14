
import React from 'react';
import './header.css';
import { Link } from 'react-router';

function Header() {
  return (
    <header className="navbar">

      <div className="origine">
        <h5>💎 Parfums 100 % originaux – Authenticité garantie ✨🌹</h5>
        <p>Livraison gratuite à partir de 50€ d'achat</p>
      </div>

      <div className="nav-container">

        <h1 className="logo">Anas Fragrance</h1>

        <nav>
          <ul>
            <li><Link to="/">Accueil</Link></li>
            <li><Link to="/parfum-homme">Parfum homme</Link></li>
            <li><Link to="/parfum-femme">Parfum femme</Link></li>
            <li><Link to="/users">Users</Link></li>
          </ul>
        </nav>

        <div className="nav-actions">
          <button><Link to="/login">Se connecter</Link></button>
          <button className="cart-button">
            🛒 Panier
          </button>
        </div>

      </div>
    </header>
  );
}

export default Header;
