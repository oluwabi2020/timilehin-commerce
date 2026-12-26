import React, { useState } from "react";
import { Icon } from "./Icons";

function CheckoutModal({ open, onClose, total, onSuccess }) {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ name: "", email: "", address: "", city: "" });
  const [error, setError] = useState("");
  if (!open) return null;
  const next = () => {
    if (step === 1 && Object.values(form).some((v) => !v.trim())) { setError("Please complete all delivery fields."); return; }
    setError("");
    if (step < 3) setStep(step + 1); else { onSuccess(); setStep(1); setForm({ name: "", email: "", address: "", city: "" }); }
  };
  return (
    <div className="modal-shell">
      <button className="modal-backdrop" onClick={onClose} aria-label="Close checkout" />
      <div className="checkout-modal">
        <button className="modal-close" onClick={onClose}><Icon name="close"/></button>
        <p className="eyebrow">Secure checkout · Step {step} of 3</p>
        <h2>{step === 1 ? "Delivery details" : step === 2 ? "Review your order" : "Ready to place order"}</h2>
        {step === 1 && <div className="checkout-form">
          <input placeholder="Full name" value={form.name} onChange={(e)=>setForm({...form,name:e.target.value})}/>
          <input placeholder="Email address" type="email" value={form.email} onChange={(e)=>setForm({...form,email:e.target.value})}/>
          <input placeholder="Street address" value={form.address} onChange={(e)=>setForm({...form,address:e.target.value})}/>
          <input placeholder="City" value={form.city} onChange={(e)=>setForm({...form,city:e.target.value})}/>
        </div>}
        {step === 2 && <div className="review-card"><div><span>Deliver to</span><strong>{form.name}</strong><p>{form.address}, {form.city}</p></div><div><span>Contact</span><strong>{form.email}</strong></div><div><span>Order total</span><strong>${total.toFixed(2)}</strong></div></div>}
        {step === 3 && <div className="payment-preview"><div className="card-visual"><span>TIMILEHIN</span><strong>•••• 4242</strong><small>CHECKOUT PREVIEW</small></div><p>Checkout preview only. No payment is processed.</p></div>}
        {error && <p className="form-error">{error}</p>}
        <div className="checkout-actions">{step > 1 && <button className="secondary-button" onClick={()=>setStep(step-1)}>Back</button>}<button className="primary-button" onClick={next}>{step === 3 ? "Complete preview" : "Continue"}<Icon name="arrow" size={18}/></button></div>
      </div>
    </div>
  );
}

export default CheckoutModal;
