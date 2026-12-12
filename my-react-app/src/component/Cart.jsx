import React from "react";
import { Link } from "react-router-dom";

function Cart({ cart, setCart }) {

  const total = cart.reduce(
    (sum, item) => sum + item.price,
    0
  );

  const removeItem = (index) => {
    setCart(cart.filter((item, i) => i !== index));
  };

  return (
    <div className="container">

      <h2>My Shopping Cart</h2>

      {cart.length === 0 ? (
        <p>Your cart is empty!</p>
      ) : (

        <>
          {cart.map((item, index) => (

            <div className="cart-item" key={index}>

              <h3>{item.name}</h3>

              <p>Price: ₹{item.price}</p>

              <button onClick={() => removeItem(index)}>
                Remove
              </button>

            </div>

          ))}

          <h2>Total: ₹{total}</h2>

          <Link to="/checkout">
            <button>Proceed to Checkout</button>
          </Link>
        </>

      )}

    </div>
  );
}

export default Cart;