import React, { useState } from "react";

function Checkout({ cart }) {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");

  const total = cart.reduce(
    (sum, item) => sum + item.price,
    0
  );

  const placeOrder = async () => {

    if (!name || !email || !address) {
      alert("Please fill all details");
      return;
    }

    if (cart.length === 0) {
      alert("Your cart is empty");
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          customerName: name,
          email: email,
          products: cart.map(item => ({
            productId: item._id,
            name: item.name,
            price: item.price,
            quantity: 1
          })),
          totalAmount: total,
          address
        })
      });

      const data = await res.json();

      if (res.ok) {
        alert("Order placed successfully!");
      } else {
        alert(data.message || "Order failed");
      }

    } catch (error) {
      alert("Server connection failed");
    }
  };

  return (
    <div className="container">

      <h2>Checkout</h2>

      <input
        placeholder="Customer Name"
        value={name}
        onChange={e => setName(e.target.value)}
      />

      <br /><br />

      <input
        placeholder="Email"
        value={email}
        onChange={e => setEmail(e.target.value)}
      />

      <br /><br />

      <textarea
        placeholder="Delivery Address"
        value={address}
        onChange={e => setAddress(e.target.value)}
      />

      <h3>Total Amount: ₹{total}</h3>

      <button onClick={placeOrder}>
        Place Order
      </button>

    </div>
  );
}

export default Checkout;