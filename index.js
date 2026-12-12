require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db.js");
const userRoutes = require("./route/userRoute.js");
const blogRoutes = require("./route/blogRoute.js");
const productRoutes = require("./route/productRoute.js");

const index = express();
index.use(cors());
index.use(express.json());
// Home route
index.get("/", (req, res) => {
  res.send("Welcome to my API");
});

// general route
index.use("/api/users", userRoutes);
index.use("/api/blogs", blogRoutes);
index.use("/api/products", productRoutes);
index.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});
// connect to MongoDB
connectDB();
