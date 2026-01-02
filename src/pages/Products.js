import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Layout from "../components/Layout";
import { productService } from "../services/productService";
import "./Products.css";

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const response = await productService.getProducts();
        setProducts(response.data || response);
      } catch (error) {
        setError(error.response?.data?.message || "Fail to load products");
        setLoading(false);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const getPriceRange = (variants) => {
    if (!variants || variants.length === 0) return "N/A";
    const prices = variants.map((v) => v.price || v.Price).filter((p) => p);
    if (prices.length === 0) return "N/A";
    const min = Math.min(...prices);
    const max = Math.max(...prices);
    return min === max ? `${min.toLocaleString()}` : `${min.toLocaleString()} - ${max.toLocaleString()}`;
  };

  // truncate description
  const truncateDescription = (text, maxLength = 80) => {
    if (!text) return "";
    return text.length > maxLength ? text.substring(0, maxLength) + "..." : text;
  };

  return (
    <Layout
      headerTitle="Products"
      customBreadcrumbs={[{ label: "Dashboard", link: "/dashboard" }, { label: "Products" }]}
    >
      <div className="products-container">
        <h2>Products</h2>

        {loading && <p>Loading products...</p>}
        {error && <div className="error-message">{error}</div>}

        {!loading && !error && (
          <table className="products-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Description</th>
                <th>Image</th>
                <th>Price Range (RM)</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product.id}>
                  <td>
                    <Link to={`/products/${product.id}`} className="product-name-link">
                      {product.name}
                    </Link>
                  </td>
                  <td className="description-cell">{truncateDescription(product.description)}</td>
                  <td>
                    <img src={product.imagePath} alt={product.name} className="product-thumbnail" />
                  </td>
                  <td className="price-cell">{getPriceRange(product.variants)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </Layout>
  );
};

export default Products;
