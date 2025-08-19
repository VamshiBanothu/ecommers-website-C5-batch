import React from "react";
import "./LandingPage.css";

function LandingPage({ onShopNow }) {
  return (
    <section className="landing-page">
      <div className="overlay" />
      <div className="content-wrapper">
        <h1>Discover Amazing Products</h1>
        <p>Shop the best electronics, fashion, and home essentials — all in one place.</p>
        <button className="btn-shop" onClick={onShopNow}>Shop Now</button>
      </div>
    </section>
  );
}

export default LandingPage;
