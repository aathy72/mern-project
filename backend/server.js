//  const express = require("express");
// const cors = require("cors");

// const app = express();

// // Middleware
// app.use(cors());
// app.use(express.json());

// // Home route
// app.get("/", (req, res) => {
//     res.send("Backend Server Running Successfully!");
// });

// // Test API
// app.get("/api", (req, res) => {
//     res.json({
//         message: "Welcome to Backend API",
//         status: "Success"
//     });
// });

// // Server port
// const PORT = 5000;

// app.listen(PORT, () => {
//     console.log(`Server running at http://localhost:${PORT}`);
// });

const express=require("express");
const cors=require("cors");
require("dotenv").config();
const connectDB=require("./config/db");
const app=express();
app.use(cors());
app.use(express.json());

//Student Routes
app.use("/api/student",require("./routes/studentRoutes"));

//Home Routes
app.get("/",(req,res)=>{
    res.send("Student CRUD Backend Running");
});

//Start Server after DB connection
const startServer =async ()=>{
    await connectDB();
    app.listen(process.env.PORT ||5000,()=>{
        console.log("Server running on port 5000");
    });
};
startServer();