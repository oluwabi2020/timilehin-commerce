import React from "react";
import { Icon } from "./Icons";

function Header({ onSearch, search, wishlistCount, cartCount, onCart, onWishlist, menuOpen, setMenuOpen }) {
  return (
    <header className="site-header">
      <a className="brand" href="#top" aria-label="Timilehin home">TIMILEHIN<span>°</span></a>
      <nav className={menuOpen ? "nav-links open" : "nav-links"}>
        <a href="#shop" onClick={() => setMenuOpen(false)}>Shop</a>
        <a href="#story" onClick={() => setMenuOpen(false)}>Our story</a>
        <a href="#journal" onClick={() => setMenuOpen(false)}>Journal</a>
      </nav>
      <div className="header-actions">
        <label className="search-box">
          <Icon name="search" size={18}/>
          <input value={search} onChange={(e) => onSearch(e.target.value)} placeholder="Search collection" />
        </label>
        <button className="icon-button" onClick={onWishlist} aria-label="Open wishlist">
          <Icon name="heart"/><span>{wishlistCount}</span>
        </button>
        <button className="icon-button" onClick={onCart} aria-label="Open cart">
          <Icon name="bag"/><span>{cartCount}</span>
        </button>
        <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
          <Icon name={menuOpen ? "close" : "menu"}/>
        </button>
      </div>
    </header>
  );
}

export default Header;
