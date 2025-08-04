const express = require("express");
const router = express.Router();

const Product = require("../model/ProductModal");
const Category = require("../model/CatModal");

/**
 * @route   GET /api/v1/product
 * @desc    Get all products
 */
router.get("/product", async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    console.error("Error fetching products:", err);
    res.status(500).json({ error: "Failed to fetch products" });
  }
});

/**
 * @route   GET /api/v1/category
 * @desc    Get all categories
 */
router.get("/category", async (req, res) => {
  try {
    const categories = await Category.find();
    res.json(categories);
  } catch (err) {
    console.error("Error fetching categories:", err);
    res.status(500).json({ error: "Failed to fetch categories" });
  }
});

/**
 * @route   GET /api/v1/product/:cat_name
 * @desc    Get products by category name (flat array of items)
 */
router.get("/product/:cat_name", async (req, res) => {
  try {
    const category = await Product.findOne({ routeName: req.params.cat_name });

    if (!category) {
      return res.status(404).json({ error: "Category not found" });
    }

    // Return only the items array so frontend can directly map products
    res.json(category.items);
  } catch (err) {
    console.error("Error fetching product by category:", err);
    res.status(500).json({ error: "Failed to fetch product by category" });
  }

});

module.exports = router;
