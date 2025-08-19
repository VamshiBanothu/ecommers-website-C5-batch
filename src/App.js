import React, { useState } from "react";
import LandingPage from "./LandingPage";
import ProductCatalog from "./ProductCatalog";
import Cart from "./Cart";
import Wishlist from "./Wishlist";
import ThemeToggle from "./ThemeToggle";
import "./App.css";

function App() {
  // State for cart, wishlist, dark mode, and landing page visibility
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [darkMode, setDarkMode] = useState(false);
  const [showLanding, setShowLanding] = useState(true);

  return (
    <div className={darkMode ? "app dark" : "app"}>
      {showLanding ? (
        // Show landing page initially
        <LandingPage onShopNow={() => setShowLanding(false)} />
      ) : (
        <>
          {/* Dark/light mode toggle */}
          <ThemeToggle darkMode={darkMode} setDarkMode={setDarkMode} />

          <header>
            <h1>E-Commerce Product Catalog</h1>
                        <button
              className="btn-back-home"
              onClick={() => setShowLanding(true)}
              style={{
                marginLeft: "1rem",
                padding: "0.4rem 1rem",
                cursor: "pointer",
                borderRadius: "0.4rem",
                border: "none",
                backgroundColor: "#4ca93eff",
                color: "white",
                fontWeight: "600",
                fontSize: "0.9rem",
              }}
              aria-label="Back to Home Page"
            >
              Back to Home
            </button>

          </header>

          <main>
            {/* Product listing with cart and wishlist data */}
            <ProductCatalog
              cart={cart}
              setCart={setCart}
              wishlist={wishlist}
              setWishlist={setWishlist}
            />

            <aside>
              {/* Sidebar with cart and wishlist */}
              <Cart cart={cart} setCart={setCart} />
              <Wishlist wishlist={wishlist} setWishlist={setWishlist} />
            </aside>
          </main>

          <footer>
            <small>Responsive Catalog &copy; 2025</small>
          </footer>
        </>
      )}
    </div>
  );
}

export default App;


