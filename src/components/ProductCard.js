import React from "react";
import { Icon } from "./Icons";

function ProductCard({ product, liked, onLike, onQuickView, onAdd }) {
  return (
    <article className="product-card">
      <div className="product-media">
        <img src={product.image} alt={product.name} />
        <span className="product-badge">{product.badge}</span>
        <button className={liked ? "heart-button active" : "heart-button"} onClick={() => onLike(product.id)} aria-label="Toggle wishlist">
          <Icon name="heart" />
        </button>
        <button className="quick-view" onClick={() => onQuickView(product)}>Quick view</button>
      </div>
      <div className="product-copy">
        <div>
          <p className="eyebrow">{product.category} · {product.color}</p>
          <h3>{product.name}</h3>
        </div>
        <strong>${product.price}</strong>
      </div>
      <div className="product-meta">
        <span>★ {product.rating}</span>
        <button onClick={() => onAdd(product)}><span>Add to bag</span><Icon name="arrow" size={17}/></button>
      </div>
    </article>
  );
}

export default ProductCard;
