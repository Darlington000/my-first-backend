const express = require("express");

const router = express.Router();

const { createProduct } = require("../controller/productController");
const { getAllProducts } = require("../controller/productController");
const { getProductById } = require("../controller/productController");
const { updateProductById } = require("../controller/productController");
const { deleteProductById } = require("../controller/productController");
const { protect } = require("../middleware/authmiddleware.js");

// CREATE A NEW PRODUCT
router.post("/create", protect, createProduct);
// GET ALL PRODUCTS
router.get("/", getAllProducts);
// GET PRODUCT BY ID
router.get("/:id", getProductById);
// UPDATE PRODUCT BY ID
router.put("/:id", protect, updateProductById);
// DELETE PRODUCT BY ID
router.delete("/:id", protect, deleteProductById);

module.exports = router;
