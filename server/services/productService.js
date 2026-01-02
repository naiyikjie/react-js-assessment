const { readJSONFile } = require("../utils/fileUtils");

class ProductService {
  async getAllProducts() {
    const products = readJSONFile("products.json");
    return products;
  }

  async getProductById(id) {
    const products = readJSONFile("products.json");

    const productId = Number.parseInt(id);

    if (Number.isNaN(productId)) {
      throw new TypeError("Invalid product ID");
    }

    const product = products.find((product) => product.id === productId);

    if (!product) {
      throw new Error("Product not found");
    }

    return product;
  }
}

module.exports = new ProductService();
