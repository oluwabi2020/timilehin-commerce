import React from "react";
import { Icon } from "./Icons";

function WishlistDrawer({ open, onClose, products, onAdd, onRemove }) {
  return (
    <div className={open ? "drawer-shell show" : "drawer-shell"} aria-hidden={!open}>
      <button className="drawer-backdrop" onClick={onClose} aria-label="Close wishlist" />
      <aside className="drawer">
        <div className="drawer-header">
          <div><p className="eyebrow">Saved pieces</p><h2>Wishlist</h2></div>
          <button className="plain-icon" onClick={onClose}><Icon name="close"/></button>
        </div>
        <div className="drawer-items">
          {products.length === 0 ? <div className="empty-state"><Icon name="heart" size={34}/><h3>Nothing saved yet</h3><p>Tap the heart on any product to keep it here.</p></div> : products.map((item) => (
            <div className="wishlist-item" key={item.id}>
              <img src={item.image} alt={item.name}/>
              <div><p className="eyebrow">{item.category}</p><h3>{item.name}</h3><strong>${item.price}</strong><div className="wishlist-actions"><button onClick={() => onAdd(item)}>Add to bag</button><button onClick={() => onRemove(item.id)}>Remove</button></div></div>
            </div>
          ))}
        </div>
      </aside>
    </div>
  );
}

export default WishlistDrawer;
