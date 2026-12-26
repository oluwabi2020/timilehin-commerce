import React, { useState, useEffect } from "react";
import { Icon } from "./Icons";

function ProductModal({ product, onClose, onAdd, liked, onLike }) {
  const [qty, setQty] = useState(1);
  useEffect(() => setQty(1), [product]);
  if (!product) return null;
  return (
    <div className="modal-shell">
      <button className="modal-backdrop" onClick={onClose} aria-label="Close product details" />
      <div className="product-modal">
        <button className="modal-close" onClick={onClose}><Icon name="close"/></button>
        <div className="modal-image"><img src={product.image} alt={product.name}/></div>
        <div className="modal-copy">
          <p className="eyebrow">{product.category} · {product.badge}</p>
          <h2>{product.name}</h2>
          <div className="modal-rating"><span>★ {product.rating}</span><span>126 reviews</span></div>
          <p className="modal-description">{product.description}</p>
          <div className="detail-row"><span>Finish</span><strong>{product.color}</strong></div>
          <div className="detail-row"><span>Delivery</span><strong>2–4 business days</strong></div>
          <div className="modal-price-row"><strong>${product.price}</strong>
            <div className="qty-control large">
              <button onClick={() => setQty(Math.max(1, qty - 1))}><Icon name="minus" size={15}/></button><span>{qty}</span><button onClick={() => setQty(qty + 1)}><Icon name="plus" size={15}/></button>
            </div>
          </div>
          <button className="primary-button full" onClick={() => { for(let i=0;i<qty;i++) onAdd(product); onClose(); }}>Add to bag <Icon name="bag" size={18}/></button>
          <button className={liked ? "secondary-button full active" : "secondary-button full"} onClick={() => onLike(product.id)}><Icon name="heart" size={18}/> {liked ? "Saved to wishlist" : "Save to wishlist"}</button>
        </div>
      </div>
    </div>
  );
}

export default ProductModal;
