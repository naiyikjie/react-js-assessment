const express = require("express");
const router = express.Router();

const { authenticateToken } = require("../middleware/auth");
const { getAllProducts, getProductById } = require("../controllers/productController");

// POST /api/products - Get all products
router.post("/", authenticateToken, getAllProducts);

// POST /api/products/:carid - Get specific product
router.post("/:carid", authenticateToken, getProductById);

module.exports = router;
