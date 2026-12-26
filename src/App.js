import React, { useEffect, useMemo, useState } from "react";
import Header from "./components/Header";
import ProductCard from "./components/ProductCard";
import ProductModal from "./components/ProductModal";
import CartDrawer from "./components/CartDrawer";
import WishlistDrawer from "./components/WishlistDrawer";
import CheckoutModal from "./components/CheckoutModal";
import { Icon } from "./components/Icons";
import products from "./data/products";
import AiShoppingAssistant from "./components/AiShoppingAssistant";

const categories = ["All", "Furniture", "Lighting", "Decor", "Textiles"];

function App() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("featured");
  const [cart, setCart] = useState(() => JSON.parse(localStorage.getItem("timilehin-commerce-cart") || "[]"));
  const [wishlist, setWishlist] = useState(() => JSON.parse(localStorage.getItem("timilehin-commerce-wishlist") || "[]"));
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [toast, setToast] = useState("");

  useEffect(() => localStorage.setItem("timilehin-commerce-cart", JSON.stringify(cart)), [cart]);
  useEffect(() => localStorage.setItem("timilehin-commerce-wishlist", JSON.stringify(wishlist)), [wishlist]);
  useEffect(() => { if (!toast) return; const t = setTimeout(() => setToast(""), 2200); return () => clearTimeout(t); }, [toast]);

  const filteredProducts = useMemo(() => {
    let list = products.filter((p) => (category === "All" || p.category === category) && p.name.toLowerCase().includes(search.toLowerCase()));
    if (sort === "low") list = [...list].sort((a,b)=>a.price-b.price);
    if (sort === "high") list = [...list].sort((a,b)=>b.price-a.price);
    if (sort === "rating") list = [...list].sort((a,b)=>b.rating-a.rating);
    return list;
  }, [search, category, sort]);

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const wishlistProducts = products.filter((p) => wishlist.includes(p.id));

  const addToCart = (product) => {
    setCart((current) => current.some((x) => x.id === product.id) ? current.map((x) => x.id === product.id ? { ...x, qty: x.qty + 1 } : x) : [...current, { ...product, qty: 1 }]);
    setToast(`${product.name} added to bag`);
  };
  const changeQty = (id, amount) => setCart((current) => current.map((x) => x.id === id ? { ...x, qty: Math.max(1, x.qty + amount) } : x));
  const removeItem = (id) => setCart((current) => current.filter((x) => x.id !== id));
  const toggleWishlist = (id) => setWishlist((current) => current.includes(id) ? current.filter((x) => x !== id) : [...current, id]);
  const beginCheckout = () => { setCartOpen(false); setCheckoutOpen(true); };
  const finishOrder = () => { setCheckoutOpen(false); setCart([]); setToast("Order preview completed"); };

  return (
    <div className="app" id="top">
      <div className="announcement"><span>Complimentary delivery on orders over $250</span><span>30-day returns</span></div>
      <Header onSearch={setSearch} search={search} wishlistCount={wishlist.length} cartCount={cartCount} onCart={()=>setCartOpen(true)} onWishlist={()=>setWishlistOpen(true)} menuOpen={menuOpen} setMenuOpen={setMenuOpen}/>

      <main>
        <section className="hero-section">
          <div className="hero-copy">
            <p className="eyebrow">Spring / Summer 2026</p>
            <h1>Objects that make a room <em>feel like yours.</em></h1>
            <p>Curated furniture, lighting and objects designed for calm, expressive interiors.</p>
            <div className="hero-actions"><a className="primary-button" href="#shop">Explore collection <Icon name="arrow" size={18}/></a><button className="text-button" onClick={()=>setSelectedProduct(products[1])}>View editor's pick</button></div>
            <div className="hero-proof"><span>4.9 average rating</span><span>12k+ pieces delivered</span><span>Designed to last</span></div>
          </div>
          <div className="hero-art">
            <img src="https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1400&q=85" alt="Modern interior"/>
            <div className="floating-card"><span>01</span><div><p className="eyebrow">Featured piece</p><strong>Forma Lounge Chair</strong><button onClick={()=>setSelectedProduct(products[1])}>Discover <Icon name="arrow" size={16}/></button></div></div>
          </div>
        </section>

        <section className="marquee" aria-label="Highlights"><span>Quiet luxury</span><span>Craft-led design</span><span>Responsibly sourced</span><span>Made for everyday living</span></section>

        <section className="shop-section" id="shop">
          <div className="section-heading"><div><p className="eyebrow">The collection</p><h2>Designed for the way you live.</h2></div><p>Explore considered pieces with tactile materials, sculptural shapes and effortless function.</p></div>
          <div className="shop-toolbar">
            <div className="category-tabs">{categories.map((item)=><button key={item} className={category===item?"active":""} onClick={()=>setCategory(item)}>{item}</button>)}</div>
            <label className="sort-control"><Icon name="filter" size={17}/><select value={sort} onChange={(e)=>setSort(e.target.value)}><option value="featured">Featured</option><option value="rating">Top rated</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option></select></label>
          </div>
          <div className="product-grid">
            {filteredProducts.map((product)=><ProductCard key={product.id} product={product} liked={wishlist.includes(product.id)} onLike={toggleWishlist} onQuickView={setSelectedProduct} onAdd={addToCart}/>) }
          </div>
          {!filteredProducts.length && <div className="no-results"><h3>No pieces found.</h3><p>Try another search or category.</p><button onClick={()=>{setSearch("");setCategory("All");}}>Reset filters</button></div>}
        </section>

        <section className="story-section" id="story">
          <div className="story-image"><img src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80" alt="Interior detail"/></div>
          <div className="story-copy"><p className="eyebrow">Our point of view</p><h2>Less noise. Better objects.</h2><p>Timilehin is built around a simple idea: your space should feel collected, not crowded. We choose fewer pieces, focus on better materials and celebrate forms that stay relevant beyond a season.</p><div className="story-stats"><div><strong>86%</strong><span>lower packaging plastic</span></div><div><strong>14</strong><span>independent makers</span></div><div><strong>5 yr</strong><span>product support</span></div></div></div>
        </section>

        <section className="journal-section" id="journal">
          <div className="section-heading"><div><p className="eyebrow">The journal</p><h2>Spaces, materials, rituals.</h2></div></div>
          <div className="journal-grid"><article><span>01</span><h3>How to build a room around one statement piece</h3><p>5 min read</p></article><article><span>02</span><h3>Warm minimalism without losing personality</h3><p>7 min read</p></article><article><span>03</span><h3>A practical guide to layered lighting</h3><p>4 min read</p></article></div>
        </section>

<section className="ai-shopping-section">
  <AiShoppingAssistant />
</section>

        <section className="newsletter"><div><p className="eyebrow">TIMILEHIN NOTES</p><h2>A better inbox, occasionally.</h2><p>New arrivals, interiors worth saving and thoughtful design notes.</p></div><form onSubmit={(e)=>{e.preventDefault();setToast("You're on the list — welcome to Timilehin");e.currentTarget.reset();}}><input type="email" required placeholder="Email address"/><button className="primary-button">Join the list <Icon name="arrow" size={18}/></button></form></section>
      </main>

      <footer><a className="brand" href="#top">TIMILEHIN<span>°</span></a><p>Timilehin Commerce · Modern interiors</p><div><a href="#shop">Shop</a><a href="#story">Story</a><a href="#journal">Journal</a></div></footer>

      <ProductModal product={selectedProduct} onClose={()=>setSelectedProduct(null)} onAdd={addToCart} liked={selectedProduct ? wishlist.includes(selectedProduct.id) : false} onLike={toggleWishlist}/>
      <CartDrawer open={cartOpen} onClose={()=>setCartOpen(false)} items={cart} changeQty={changeQty} removeItem={removeItem} checkout={beginCheckout}/>
      <WishlistDrawer open={wishlistOpen} onClose={()=>setWishlistOpen(false)} products={wishlistProducts} onAdd={addToCart} onRemove={toggleWishlist}/>
      <CheckoutModal open={checkoutOpen} onClose={()=>setCheckoutOpen(false)} total={cartTotal} onSuccess={finishOrder}/>
      {toast && <div className="toast"><Icon name="check" size={18}/>{toast}</div>}
    </div>
  );
}

export default App;
