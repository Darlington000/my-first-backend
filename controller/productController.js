const productModel = require("../model/productModel");

// create a new product
const createProduct = async (req, res) => {
  try {
    const { image, name, description, sku, price, category } = req.body;

    //check required fields
    if (!image || !name || !description || !sku || !price || !category) {
      return res.status(400).json({
        message: "All fields are required"
      });
    }

    const product = await productModel.create({
      image,
      name,
      description,
      sku,
      price,
      category
    });

    res.status(201).json({
      message: "Product created successfully",
      product
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// get all products
const getAllProducts = async (req, res) => {
  try {
    const products = await productModel.find();
    res.status(200).json({
      message: "Products fetched successfully",
      products
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// get product by id
const getProductById = async (req, res) => {
  try {
    const product = await productModel.findById(req.params.id);
    if (!product) {
      return res.status(404).json({
        message: "Product not found"
      });
    }
    res.status(200).json({
      message: "Product fetched successfully",
      product
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// update product by id
const updateProductById = async (req, res) => {
  try {
    const product = await productModel.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!product) {
      return res.status(404).json({
        message: "Product not found"
      });
    }
    res.status(200).json({
      message: "Product updated successfully",
      product
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// delete product by id
const deleteProductById = async (req, res) => {
  try {
    const product = await productModel.findByIdAndDelete(req.params.id);
    if (!product) {
      return res.status(404).json({
        message: "Product not found"
      });
    }
    res.status(200).json({
      message: "Product deleted successfully",
      product
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

module.exports = {
  createProduct,
  getAllProducts,
  getProductById,
  updateProductById,
  deleteProductById
};