import React from "react";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="home">

      <h1>Welcome to MyShop</h1>

      <h2>Big Shopping Days!</h2>

      <p>Best products at affordable prices.</p>

      <Link to="/products">
        <button>Shop Now</button>
      </Link>

    </div>
  );
}

export default Home;