// import React from 'react'

// import About from './component/Product'


// const App = () => {
//   return (
//     <div>
      
//       <About/>
//     </div>
//   )
// }

// export default App


 
// import { useState } from "react";

// function App() {
//   const [color, setColor] = useState("white");

//   return (
//     <div
//       style={{
//         backgroundColor: color,
//         height: "100vh",
//         textAlign: "center",
//         padding: "50px"
//       }}
//     >
//       <h1>Colour Changing Application</h1>

//       <h2>Current Colour: {color}</h2>

//       <button onClick={() => setColor("red")}>
//         Red
//       </button>

//       <button onClick={() => setColor("blue")}>
//         Blue
//       </button>

//       <button onClick={() => setColor("green")}>
//         Green
//       </button>

//       <button onClick={() => setColor("yellow")}>
//         Yellow
//       </button>

//       <button onClick={() => setColor("pink")}>
//         Pink
//       </button>

//       <button onClick={() => setColor("purple")}>
//         Purple
//       </button>

//       <button onClick={() => setColor("white")}>
//         Reset
//       </button>

//     </div>
//   );
// }

// export default App;



// import { useState } from "react";

// function App() {
//   const [name, setName] = useState("");

//   return (
//     <div
//       style={{
//         textAlign: "center",
//         padding: "50px",
//         marginTop: "100px"
//       }}
//     >
//       <h1>onChange Event Example</h1>

//       <input
//         type="text"
//         placeholder="Enter your name"
//         value={name}
//         onChange={(e) => setName(e.target.value)}
//         style={{
//           padding: "10px",
//           fontSize: "16px"
//         }}
//       />

//       <button onClick={() => setName("")}>
//         Clear
//       </button>

//       <h2>Your Name: {name}</h2>

//     </div>
//   );
// }

// export default App;



// import { useState } from "react";

// function App() {
//   const [form, setForm] = useState({
//     name: "",
//     email: "",
//     password: "",
//     phone: "",
//     gender: ""
//   });

//   const handleChange = (e) => {
//     setForm({
//       ...form,
//       [e.target.name]: e.target.value
//     });
//   };

//   const handleClear = () => {
//     setForm({
//       name: "",
//       email: "",
//       password: "",
//       phone: "",
//       gender: ""
//     });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     alert("Registration Successful!");
//   };

//   return (
//     <div style={{
//       backgroundColor: "#eaf0ff",
//       minHeight: "100vh",
//       padding: "50px 20px",
//       display: "flex",
//       justifyContent: "center",
//       alignItems: "center"
//     }}>

//       <div style={{
//         backgroundColor: "white",
//         width: "100%",
//         maxWidth: "650px",
//         padding: "45px",
//         borderRadius: "20px",
//         boxShadow: "0 5px 25px rgba(0,0,0,0.15)"
//       }}>

//         <h1 style={{
//           textAlign: "center",
//           color: "#263b80",
//           fontSize: "38px",
//           marginBottom: "35px"
//         }}>
//           Registration Form
//         </h1>

//         <form onSubmit={handleSubmit}>

//           <label style={{fontSize:"20px"}}>Full Name</label>
//           <input
//             type="text"
//             name="name"
//             placeholder="Enter your name"
//             value={form.name}
//             onChange={handleChange}
//             required
//             style={inputStyle}
//           />

//           <label style={{fontSize:"20px"}}>Email Address</label>
//           <input
//             type="email"
//             name="email"
//             placeholder="Enter your email"
//             value={form.email}
//             onChange={handleChange}
//             required
//             style={inputStyle}
//           />

//           <label style={{fontSize:"20px"}}>Password</label>
//           <input
//             type="password"
//             name="password"
//             placeholder="Enter your password"
//             value={form.password}
//             onChange={handleChange}
//             required
//             style={inputStyle}
//           />

//           <label style={{fontSize:"20px"}}>Phone Number</label>
//           <input
//             type="tel"
//             name="phone"
//             placeholder="Enter your phone number"
//             value={form.phone}
//             onChange={handleChange}
//             required
//             style={inputStyle}
//           />

//           <label style={{fontSize:"20px"}}>Gender</label>
//           <select
//             name="gender"
//             value={form.gender}
//             onChange={handleChange}
//             required
//             style={inputStyle}
//           >
//             <option value="">Select Gender</option>
//             <option value="Male">Male</option>
//             <option value="Female">Female</option>
//             <option value="Other">Other</option>
//           </select>

//           <div style={{
//             display: "flex",
//             gap: "15px",
//             marginTop: "25px"
//           }}>

//             <button type="submit" style={buttonStyle}>
//               Register
//             </button>

//             <button
//               type="button"
//               onClick={handleClear}
//               style={{
//                 ...buttonStyle,
//                 backgroundColor: "#dc3545"
//               }}
//             >
//               Clear
//             </button>

//           </div>

//         </form>

//         <h2 style={{
//           color: "#263b80",
//           fontSize: "27px",
//           marginTop: "35px"
//         }}>
//           Registration Details
//         </h2>

//         <p style={resultStyle}>Name: {form.name}</p>
//         <p style={resultStyle}>Email: {form.email}</p>
//         <p style={resultStyle}>Phone: {form.phone}</p>
//         <p style={resultStyle}>Gender: {form.gender}</p>

//       </div>
//     </div>
//   );
// }

// const inputStyle = {
//   width: "100%",
//   padding: "16px",
//   marginTop: "10px",
//   marginBottom: "25px",
//   fontSize: "18px",
//   border: "2px solid #c5cce0",
//   borderRadius: "10px",
//   boxSizing: "border-box"
// };

// const buttonStyle = {
//   flex: 1,
//   padding: "16px",
//   backgroundColor: "#263bba",
//   color: "white",
//   border: "none",
//   borderRadius: "10px",
//   fontSize: "18px",
//   cursor: "pointer"
// };

// const resultStyle = {
//   fontSize: "18px",
//   color: "#222",
//   margin: "15px 0"
// };

// export default App;


// import React, { useState } from "react";

// function App() {
//   const [name, setName] = useState("");
//   const [submittedName, setSubmittedName] = useState("");

//   function handleSubmit(event) {
//     // Prevent page refresh
//     event.preventDefault();

//     // Get the entered name
//     if (name.trim() === "") {
//       alert("Please enter your name!");
//       return;
//     }

//     // Display the submitted name
//     setSubmittedName(name);

//     // Clear the input field
//     setName("");
//   }

//   return (
//     <div style={{ textAlign: "center", marginTop: "50px" }}>

//       <h1>Submit Your Name</h1>

//       <form onSubmit={handleSubmit}>
//         <input
//           type="text"
//           placeholder="Enter name"
//           value={name}
//           onChange={(event) => setName(event.target.value)}
//           style={{
//             padding: "12px",
//             fontSize: "18px"
//           }}
//         />

//         <button
//           type="submit"
//           style={{
//             padding: "12px 25px",
//             fontSize: "18px",
//             marginLeft: "10px",
//             cursor: "pointer"
//           }}
//         >
//           Submit
//         </button>
//       </form>

//       {submittedName && (
//         <h1 style={{
//           fontSize: "50px",
//           color: "blue",
//           marginTop: "40px"
//         }}>
//           Welcome, {submittedName}!
//         </h1>
//       )}

//     </div>
//   );
// }

// export default App;

//


// import React, { useState, useEffect } from "react";

// function App() {

//   // Product Details and Initial Stock
//   const products = [
//     { id: 1, name: "Apple", price: 100, stock: 50, emoji: "🍎" },
//     { id: 2, name: "Milk", price: 50, stock: 40, emoji: "🥛" },
//     { id: 3, name: "Bread", price: 40, stock: 30, emoji: "🍞" },
//     { id: 4, name: "Rice", price: 60, stock: 25, emoji: "🍚" }
//   ];

//   // Cart State
//   const [cart, setCart] = useState({
//     Apple: 0,
//     Milk: 0,
//     Bread: 0,
//     Rice: 0
//   });

//   // Total Cart Items
//   const totalItems = Object.values(cart).reduce(
//     (sum, value) => sum + value, 0
//   );

//   // Total Cart Amount
//   const totalAmount = products.reduce(
//     (sum, product) =>
//       sum + product.price * cart[product.name], 0
//   );

//   // Available Stock
//   const totalStock = products.reduce(
//     (sum, product) =>
//       sum + product.stock - cart[product.name], 0
//   );

//   // Update Browser Title
//   useEffect(() => {
//     document.title = "Cart Items: " + totalItems;
//   }, [totalItems]);

//   // Add Product to Cart
//   function addToCart(product) {

//     const availableStock =
//       product.stock - cart[product.name];

//     if (availableStock <= 0) {
//       alert("Sorry! " + product.name + " is Out of Stock");
//       return;
//     }

//     setCart(prev => ({
//       ...prev,
//       [product.name]: prev[product.name] + 1
//     }));
//   }

//   // Clear Individual Product
//   function clearProduct(productName) {
//     setCart(prev => ({
//       ...prev,
//       [productName]: 0
//     }));
//   }

//   // Clear All Cart
//   function clearAll() {
//     setCart({
//       Apple: 0,
//       Milk: 0,
//       Bread: 0,
//       Rice: 0
//     });
//   }

//   return (

//     <div style={mainStyle}>

//       <h1>🛒 Super Market</h1>

//       <h2>Shopping Dashboard</h2>

//       {/* Dashboard */}
//       <div style={dashboardStyle}>

//         <div style={boxStyle}>
//           <h3>Total Products</h3>
//           <h2>{products.length}</h2>
//         </div>

//         <div style={boxStyle}>
//           <h3>Available Stock</h3>
//           <h2>{totalStock}</h2>
//         </div>

//         <div style={boxStyle}>
//           <h3>Cart Items</h3>
//           <h2>{totalItems}</h2>
//         </div>

//         <div style={boxStyle}>
//           <h3>Total Amount</h3>
//           <h2>₹{totalAmount}</h2>
//         </div>

//       </div>

//       <hr />

//       {/* Product Details */}
//       <h2>📦 Product Details</h2>

//       <div style={productContainer}>

//         {products.map(product => {

//           const availableStock =
//             product.stock - cart[product.name];

//           return (

//             <div style={cardStyle} key={product.id}>

//               <h1>{product.emoji}</h1>

//               <h2>{product.name}</h2>

//               <h3>Price: ₹{product.price}</h3>

//               <p>
//                 Initial Stock: {product.stock}
//               </p>

//               <p>
//                 Available Stock: {availableStock}
//               </p>

//               <p>
//                 Cart Quantity: {cart[product.name]}
//               </p>

//               <h3 style={{
//                 color: availableStock > 0 ? "green" : "red"
//               }}>
//                 {availableStock > 0
//                   ? "In Stock"
//                   : "Out of Stock"}
//               </h3>

//               <button
//                 style={addButton}
//                 disabled={availableStock === 0}
//                 onClick={() => addToCart(product)}
//               >
//                 Add to Cart +
//               </button>

//               <br /><br />

//               <button
//                 style={clearButton}
//                 onClick={() => clearProduct(product.name)}
//               >
//                 Clear
//               </button>

//             </div>

//           );

//         })}

//       </div>

//       <hr />

//       {/* Stock Details Table */}
//       <h2>📊 Stock Details</h2>

//       <table style={tableStyle}>

//         <thead>
//           <tr>
//             <th>Product</th>
//             <th>Initial Stock</th>
//             <th>Sold</th>
//             <th>Available Stock</th>
//           </tr>
//         </thead>

//         <tbody>

//           {products.map(product => (

//             <tr key={product.id}>

//               <td>{product.emoji} {product.name}</td>

//               <td>{product.stock}</td>

//               <td>{cart[product.name]}</td>

//               <td style={{
//                 color:
//                   product.stock - cart[product.name] === 0
//                     ? "red"
//                     : "green"
//               }}>
//                 {product.stock - cart[product.name]}
//               </td>

//             </tr>

//           ))}

//         </tbody>

//       </table>

//       <hr />

//       {/* Cart Details */}
//       <h2>🛒 Shopping Cart Details</h2>

//       {products.map(product => (

//         <div key={product.id} style={cartStyle}>

//           <h3>
//             {product.emoji} {product.name}
//           </h3>

//           <p>Price: ₹{product.price}</p>

//           <p>Quantity: {cart[product.name]}</p>

//           <p>
//             Subtotal: ₹
//             {product.price * cart[product.name]}
//           </p>

//         </div>

//       ))}

//       <h2>Total Items: {totalItems}</h2>

//       <h1>Total Amount: ₹{totalAmount}</h1>

//       <button
//         style={clearAllButton}
//         onClick={clearAll}
//       >
//         Clear All
//       </button>

//     </div>
//   );
// }


// // CSS Styles

// const mainStyle = {
//   textAlign: "center",
//   padding: "25px",
//   fontFamily: "Arial",
//   backgroundColor: "#f4f6f8"
// };

// const dashboardStyle = {
//   display: "flex",
//   justifyContent: "center",
//   flexWrap: "wrap",
//   gap: "15px",
//   margin: "25px"
// };

// const boxStyle = {
//   backgroundColor: "#d1fae5",
//   padding: "15px",
//   width: "180px",
//   borderRadius: "10px"
// };

// const productContainer = {
//   display: "flex",
//   justifyContent: "center",
//   flexWrap: "wrap",
//   gap: "20px"
// };

// const cardStyle = {
//   backgroundColor: "white",
//   border: "1px solid #ddd",
//   borderRadius: "12px",
//   padding: "20px",
//   width: "210px",
//   boxShadow: "0 3px 8px #00000015"
// };

// const addButton = {
//   backgroundColor: "#087f5b",
//   color: "white",
//   padding: "10px 20px",
//   border: "none",
//   borderRadius: "5px",
//   cursor: "pointer"
// };

// const clearButton = {
//   backgroundColor: "#f59e0b",
//   color: "white",
//   padding: "10px 25px",
//   border: "none",
//   borderRadius: "5px",
//   cursor: "pointer"
// };

// const clearAllButton = {
//   backgroundColor: "red",
//   color: "white",
//   padding: "12px 30px",
//   border: "none",
//   borderRadius: "5px",
//   fontSize: "18px",
//   cursor: "pointer"
// };

// const cartStyle = {
//   backgroundColor: "white",
//   padding: "12px",
//   margin: "10px auto",
//   maxWidth: "400px",
//   borderRadius: "8px"
// };

// const tableStyle = {
//   width: "100%",
//   maxWidth: "800px",
//   margin: "20px auto",
//   borderCollapse: "collapse",
//   backgroundColor: "white"
// };

// export default App;


// import React, { useState } from "react";

// function App() {

//   const [isLoggedIn, setIsLoggedIn] = useState(false);

//   function handleLogin() {
//     setIsLoggedIn(true);
//   }

//   function handleLogout() {
//     setIsLoggedIn(false);
//   }

//   if (isLoggedIn) {
//     return (
//       <div style={{ textAlign: "center", marginTop: "50px" }}>

//         <h1>Welcome User! 🎉</h1>

//         <button
//           onClick={handleLogout}
//           style={{
//             backgroundColor: "red",
//             color: "white",
//             padding: "12px 25px",
//             border: "none",
//             borderRadius: "5px",
//             cursor: "pointer"
//           }}
//         >
//           Logout
//         </button>

//       </div>
//     );
//   }

//   return (
//     <div style={{ textAlign: "center", marginTop: "50px" }}>

//       <h1>Please Login</h1>

//       <button
//         onClick={handleLogin}
//         style={{
//           backgroundColor: "green",
//           color: "white",
//           padding: "12px 25px",
//           border: "none",
//           borderRadius: "5px",
//           cursor: "pointer"
//         }}
//       >
//         Login
//       </button>

//     </div>
//   );
// }

// export default App;


// import React, { useState } from "react";

// function App() {
//   const [marks, setMarks] = useState(["", "", "", "", ""]);

//   const getGrade = (mark) => {
//     if (mark === "") return "";

//     const num = Number(mark);

//     if (num < 0 || num > 100) {
//       return "Invalid Marks";
//     }
//     else if (num >= 90) {
//       return "Grade A - Excellent!";
//     }
//     else if (num >= 75) {
//       return "Grade B - Very Good!";
//     }
//     else if (num >= 50) {
//       return "Grade C - Good!";
//     }
//     else {
//       return "Fail";
//     }
//   };

//   const handleChange = (index, value) => {
//     const updatedMarks = [...marks];
//     updatedMarks[index] = value;
//     setMarks(updatedMarks);
//   };

//   return (
//     <div style={{
//       textAlign: "center",
//       marginTop: "50px",
//       fontFamily: "Arial"
//     }}>

//       <h1>🎓 Student Results</h1>

//       {[0, 1, 2, 3, 4].map((student, index) => (
//         <div key={index} style={{ margin: "20px" }}>

//           <h3>Student {index + 1}</h3>

//           <input
//             type="number"
//             placeholder="Enter marks"
//             value={marks[index]}
//             onChange={(e) =>
//               handleChange(index, e.target.value)
//             }
//             style={{
//               padding: "10px",
//               fontSize: "18px",
//               width: "150px",
//               appearance: "textfield"
//             }}
//           />

//           <h3>{getGrade(marks[index])}</h3>

//         </div>
//       ))}

//     </div>
//   );
// }

// export default App;


// import React, { useState } from "react";

// function App() {
//   const [amount, setAmount] = useState("");

//   let discount = 0;

//   if (amount !== "") {
//     if (Number(amount) >= 5000) {
//       discount = 20;
//     }
//     else if (Number(amount) >= 3000) {
//       discount = 10;
//     }
//     else if (Number(amount) >= 1000) {
//       discount = 5;
//     }
//   }

//   const discountAmount = (Number(amount) * discount) / 100;
//   const finalAmount = Number(amount) - discountAmount;

//   return (
//     <div style={{
//       textAlign: "center",
//       marginTop: "50px",
//       fontFamily: "Arial"
//     }}>

//       <h1>🛒 Discount Calculator</h1>

//       <h3>Enter Purchase Amount</h3>

//       <input
//         type="number"
//         placeholder="Enter amount"
//         value={amount}
//         onChange={(e) => setAmount(e.target.value)}
//         style={{
//           padding: "10px",
//           fontSize: "18px",
//           width: "180px",
//           appearance: "textfield"
//         }}
//       />

//       {amount !== "" && Number(amount) >= 0 && (
//         <div>
//           <h2>Discount: {discount}%</h2>

//           <h3>Discount Amount: ₹{discountAmount}</h3>

//           <h2>Final Amount: ₹{finalAmount}</h2>
//         </div>
//       )}

//     </div>
//   );
// }

// export default App;


// 
// import React, { useState } from "react";

// function App() {
//   const [password, setPassword] = useState("");
//   const [showPassword, setShowPassword] = useState(false);

//   let strength = "";
//   let color = "gray";
//   let score = 0;

//   if (password.length >= 8) score++;
//   if (/[A-Z]/.test(password)) score++;
//   if (/[a-z]/.test(password)) score++;
//   if (/[0-9]/.test(password)) score++;
//   if (/[^A-Za-z0-9]/.test(password)) score++;

//   if (password !== "") {
//     if (score <= 2) {
//       strength = "Weak Password";
//       color = "red";
//     }
//     else if (score <= 4) {
//       strength = "Medium Password";
//       color = "orange";
//     }
//     else {
//       strength = "Strong Password";
//       color = "green";
//     }
//   }

//   return (
//     <div style={{
//       textAlign: "center",
//       marginTop: "60px",
//       fontFamily: "Arial"
//     }}>

//       <h1>🔐 Password Strength Checker</h1>

//       <h3>Enter Your Password</h3>

//       <input
//         type={showPassword ? "text" : "password"}
//         placeholder="Enter password"
//         value={password}
//         onChange={(e) => setPassword(e.target.value)}
//         style={{
//           padding: "12px",
//           fontSize: "18px",
//           width: "220px"
//         }}
//       />

//       <br /><br />

//       <button
//         onClick={() => setShowPassword(!showPassword)}
//       >
//         {showPassword ? "Hide Password" : "Show Password"}
//       </button>

//       {password !== "" && (
//         <div>
//           <h2 style={{ color: color }}>
//             {strength}
//           </h2>

//           <h3>Password Requirements</h3>

//           <p>
//             {password.length >= 8 ? "✅" : "❌"}
//             Minimum 8 characters
//           </p>

//           <p>
//             {/[A-Z]/.test(password) ? "✅" : "❌"}
//             Uppercase letter
//           </p>

//           <p>
//             {/[a-z]/.test(password) ? "✅" : "❌"}
//             Lowercase letter
//           </p>

//           <p>
//             {/[0-9]/.test(password) ? "✅" : "❌"}
//             Number
//           </p>

//           <p>
//             {/[^A-Za-z0-9]/.test(password) ? "✅" : "❌"}
//             Special character
//           </p>
//         </div>
//       )}

//     </div>
//   );
// }

// export default App;



// import React from "react";
// import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

// import Home from "./component/Home";
// import About from "./component/About";
// import Contact from "./component/Contact";
// import Login from "./component/Login";

// function App() {
//   return (
//     <BrowserRouter>
//       <div>
//         <h1>React Router Navigation</h1>

//         <nav>
//           <Link to="/">Home</Link> {" | "}
//           <Link to="/about">About</Link> {" | "}
//           <Link to="/contact">Contact</Link> {" | "}
//           <Link to="/login">Login</Link>
//         </nav>

//         <hr />

//         <Routes>
//           <Route path="/" element={<Home />} />
//           <Route path="/about" element={<About />} />
//           <Route path="/contact" element={<Contact />} />
//           <Route path="/login" element={<Login />} />
//         </Routes>
//       </div>
//     </BrowserRouter>
//   );
// }

// export default App;


import React, { useState } from "react";

import {
  BrowserRouter,
  Routes,
  Route,
  Link
} from "react-router-dom";

import Home from "./pages/Home.jsx";
import Products from "./pages/Products.jsx";
import Cart from "./pages/Cart.jsx";
import Checkout from "./pages/Checkout.jsx";

import "./App.css";

function App() {

  const [cart, setCart] = useState([]);

  // Add product to cart
  const addToCart = (product) => {
    setCart((prevCart) => [...prevCart, product]);
    alert("Product Added Successfully!");
  };

  // Remove product from cart
  const removeFromCart = (index) => {
    setCart((prevCart) =>
      prevCart.filter((item, i) => i !== index)
    );
  };

  // Clear cart after successful order
  const clearCart = () => {
    setCart([]);
  };

  return (
    <BrowserRouter>

      <div className="app">

        {/* Header */}

        <header className="header">

          <h1>MyShop</h1>

          <nav>

            <Link to="/">Home</Link>

            <Link to="/products">Products</Link>

            <Link to="/cart">
              Cart ({cart.length})
            </Link>

            <Link to="/checkout">Checkout</Link>

          </nav>

        </header>

        {/* Main Pages */}

        <Routes>

          {/* Home Page */}

          <Route
            path="/"
            element={<Home />}
          />

          {/* Products Page */}

          <Route
            path="/products"
            element={
              <Products
                addToCart={addToCart}
              />
            }
          />

          {/* Cart Page */}

          <Route
            path="/cart"
            element={
              <Cart
                cart={cart}
                removeFromCart={removeFromCart}
              />
            }
          />

          {/* Checkout Page */}

          <Route
            path="/checkout"
            element={
              <Checkout
                cart={cart}
                clearCart={clearCart}
              />
            }
          />

          {/* Invalid Page */}

          <Route
            path="*"
            element={
              <div className="container">
                <h2>404 - Page Not Found</h2>
                <Link to="/">Go to Home</Link>
              </div>
            }
          />

        </Routes>

        {/* Footer */}

        <footer>
          <p>
            © 2026 MyShop. All Rights Reserved.
          </p>
        </footer>

      </div>

    </BrowserRouter>
  );
}

export default App;

