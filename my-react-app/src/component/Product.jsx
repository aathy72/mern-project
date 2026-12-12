import React, { useEffect, useState } from "react";

function Products({ addToCart }) {

  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/products")
      .then(res => res.json())
      .then(data => setProducts(data))
      .catch(err => console.log(err));
  }, []);

  return (
    <div className="container">

      <h2>All Products</h2>

      <div className="products">

        {products.map(product => (

          <div className="product" key={product._id}>

            <img src={product.image} alt={product.name} />

            <h3>{product.name}</h3>

            <p>₹{product.price}</p>

            <p>{product.description}</p>

            <button onClick={() => addToCart(product)}>
              Add to Cart
            </button>

          </div>

        ))}

      </div>

    </div>
  );
}

export default Products;
