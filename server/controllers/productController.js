const { StatusCodes } = require("http-status-codes");
const { mapErrorToStatusCode } = require("../utils/errorMapper");
const productService = require("../services/productService");

const getAllProducts = async (req, res) => {
  try {
    const products = await productService.getAllProducts();
    res.status(StatusCodes.OK).json({
      success: true,
      message: "Products retrieved successfully",
      data: products,
      count: products.length,
    });
  } catch (error) {
    const statusCode = mapErrorToStatusCode(error.message);
    res.status(statusCode).json({
      success: false,
      message: error.message,
      data: null,
    });
  }
};

const getProductById = async (req, res) => {
  try {
    const { carid } = req.params;
    const product = await productService.getProductById(carid);
    res.status(StatusCodes.OK).json({
      success: true,
      message: "Product retrieved successfully",
      data: product,
    });
  } catch (error) {
    const statusCode = mapErrorToStatusCode(error.message);
    res.status(statusCode).json({
      success: false,
      message: error.message,
      data: null,
    });
  }
};

module.exports = {
  getAllProducts,
  getProductById,
};
