import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";
import "./Cart.css";

function Cart() {
  const { cart, setCart } = useContext(CartContext);

  // ❌ Remove Item
  function removeItem(id) {
    setCart(cart.filter((item) => item.id !== id));
  }

  // ➕ Increase Quantity
  function increase(id) {
    setCart(
      cart.map((item) =>
        item.id === id
          ? { ...item, quantity: (item.quantity || 1) + 1 }
          : item
      )
    );
  }

  // ➖ Decrease Quantity
  function decrease(id) {
    setCart(
      cart.map((item) =>
        item.id === id
          ? {
              ...item,
              quantity:
                (item.quantity || 1) > 1
                  ? (item.quantity || 1) - 1
                  : 1,
            }
          : item
      )
    );
  }

  // 💰 Total Price
  const total = cart.reduce(
    (acc, item) => acc + item.price * (item.quantity || 1),
    0
  );

  return (
    <div className="cart-page">
      <h1>Cart Page</h1>

      {cart.length === 0 ? (
        <p>No items in cart</p>
      ) : (
        <>
          {cart.map((item) => (
            <div key={item.id} className="cart-card">

              {/* IMAGE */}
              <img
                src={item.thumbnail}
                alt={item.title}
                className="cart-img"
              />

              {/* DETAILS */}
              <div className="cart-details">
                <h3>{item.title}</h3>
                <p>Price: ₹ {item.price}</p>
                <p>Quantity: {item.quantity || 1}</p>

                <div className="cart-actions">
                  <button onClick={() => increase(item.id)}>+</button>
                  <button onClick={() => decrease(item.id)}>-</button>
                  <button onClick={() => removeItem(item.id)}>
                    Remove
                  </button>
                </div>
              </div>

            </div>
          ))}

          <h2 className="cart-total">Total: ₹ {total}</h2>
        </>
      )}
    </div>
  );
}

export default Cart;