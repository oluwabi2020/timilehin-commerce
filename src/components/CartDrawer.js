import React from "react";
import { Icon } from "./Icons";

function CartDrawer({ open, onClose, items, changeQty, removeItem, checkout }) {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  return (
    <div className={open ? "drawer-shell show" : "drawer-shell"} aria-hidden={!open}>
      <button className="drawer-backdrop" onClick={onClose} aria-label="Close cart" />
      <aside className="drawer">
        <div className="drawer-header">
          <div><p className="eyebrow">Your selection</p><h2>Shopping bag</h2></div>
          <button className="plain-icon" onClick={onClose}><Icon name="close"/></button>
        </div>
        <div className="drawer-items">
          {items.length === 0 ? (
            <div className="empty-state"><Icon name="bag" size={34}/><h3>Your bag is empty</h3><p>Add a few pieces you love and they’ll appear here.</p></div>
          ) : items.map((item) => (
            <div className="cart-item" key={item.id}>
              <img src={item.image} alt={item.name}/>
              <div className="cart-item-copy">
                <div><h3>{item.name}</h3><p>${item.price}</p></div>
                <div className="qty-row">
                  <div className="qty-control">
                    <button onClick={() => changeQty(item.id, -1)}><Icon name="minus" size={15}/></button>
                    <span>{item.qty}</span>
                    <button onClick={() => changeQty(item.id, 1)}><Icon name="plus" size={15}/></button>
                  </div>
                  <button className="remove-button" onClick={() => removeItem(item.id)}><Icon name="trash" size={17}/></button>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="drawer-footer">
          <div className="subtotal"><span>Subtotal</span><strong>${subtotal.toFixed(2)}</strong></div>
          <p>Shipping calculated at checkout.</p>
          <button className="primary-button full" disabled={!items.length} onClick={checkout}>Checkout <Icon name="arrow" size={18}/></button>
        </div>
      </aside>
    </div>
  );
}

export default CartDrawer;
