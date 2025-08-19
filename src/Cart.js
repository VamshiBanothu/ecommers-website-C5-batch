import React from "react";
function Cart({ cart, setCart }) {
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const remove = (id) => setCart(cart.filter(item => item.id !== id));
  return (
    <div className="cart-panel">
      <h3>Shopping Cart</h3>
      {cart.length === 0 && <p>Cart is empty.</p>}
      <ul>
        {cart.map(item => (
          <li key={item.id}>
            <b>{item.name}</b> (x{item.qty}) - ${(item.price * item.qty).toFixed(2)}
            <button onClick={() => remove(item.id)}>Remove</button>
          </li>
        ))}
      </ul>
      <div className="cart-total">Total: <b>${total.toFixed(2)}</b></div>
    </div>
  );
}
export default Cart;
