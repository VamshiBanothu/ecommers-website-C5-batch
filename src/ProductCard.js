import React, { useState } from "react";
import "./ProductCard.css";

function ProductCard({ product, cart, setCart, wishlist, setWishlist }) {
  const [reviewText, setReviewText] = useState("");
  const [reviews, setReviews] = useState(product.reviews || []);

  const inCart = cart.find(item => item.id === product.id);
  const inWishlist = wishlist.includes(product.id);

  const updateCart = (amount) => {
    setCart(c =>
      c.some(item => item.id === product.id)
        ? c.map(item =>
            item.id === product.id
              ? { ...item, qty: Math.max(item.qty + amount, 1) }
              : item
          )
        : [...c, { ...product, qty: 1 }]
    );
  };

  const addToCart = () => {
    if (!inCart) setCart([...cart, { ...product, qty: 1 }]);
  };
  const removeFromCart = () => {
    setCart(cart.filter(item => item.id !== product.id));
  };

  const toggleWishlist = () => {
    inWishlist
      ? setWishlist(wishlist.filter(id => id !== product.id))
      : setWishlist([...wishlist, product.id]);
  };

  const submitReview = (e) => {
    e.preventDefault();
    // For demo: random rating
    const newReview = {
      user: "Anon",
      rating: Math.ceil(Math.random() * 5),
      comment: reviewText,
    };
    setReviews([newReview, ...reviews]);
    setReviewText("");
  };

  return (
    <div className="card">
      <img src={product.image} alt={product.name} loading="lazy" />
      <h4>{product.name}</h4>
      <div className="category">{product.category}</div>
      <div className="desc">{product.description}</div>
      <div className="rating">
        {"★".repeat(product.rating)}{"☆".repeat(5 - product.rating)}
        <span>({product.rating})</span>
      </div>
      <div className="price">${product.price.toFixed(2)}</div>
      <div className="actions">
        {inCart ? (
          <div className="qty-controls">
            <button onClick={() => updateCart(-1)}>-</button>
            <span>{inCart.qty}</span>
            <button onClick={() => updateCart(1)}>+</button>
            <button onClick={removeFromCart}>Remove</button>
          </div>
        ) : (
          <button onClick={addToCart}>Add to Cart</button>
        )}
        <button className={inWishlist ? "wish-active" : ""} onClick={toggleWishlist}>
          {inWishlist ? "♥" : "♡"}
        </button>
      </div>
      <details>
        <summary>Reviews</summary>
        <ul>
          {reviews.map((r, i) => (
            <li key={i}>
              <b>{r.user}:</b> {"★".repeat(r.rating)}{"☆".repeat(5 - r.rating)} {r.comment}
            </li>
          ))}
        </ul>
        <form onSubmit={submitReview}>
          <input
            type="text"
            value={reviewText}
            onChange={e => setReviewText(e.target.value)}
            placeholder="Write a review..."
            required
          />
          <button type="submit">Submit</button>
        </form>
      </details>
    </div>
  );
}
export default ProductCard;
