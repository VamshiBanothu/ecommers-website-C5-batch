import React from "react";
import productsData from "./data/products";
function Wishlist({ wishlist, setWishlist }) {
  return (
    <div className="wishlist-panel">
      <h3>Wishlist</h3>
      {wishlist.length === 0 && <p>No favourites saved.</p>}
      <ul>
        {wishlist.map(id => {
          const p = productsData.find(prod => prod.id === id);
          return <li key={id}>{p ? p.name : "Unknown"}</li>;
        })}
      </ul>
    </div>
  );
}
export default Wishlist;
