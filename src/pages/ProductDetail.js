import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import Layout from "../components/Layout";
import { productService } from "../services/productService";
import "./ProductDetail.css";

const ProductDetail = () => {
  const { productId } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const response = await productService.getProductById(productId);
        setProduct(response.data || response);
      } catch (error) {
        setError(error.response?.data?.message || "Fail to load product");
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [productId]);

  return (
    <Layout
      headerTitle="Product Details"
      customBreadcrumbs={[
        { label: "Dashboard", link: "/dashboard" },
        { label: "Products", link: "/products" },
        { label: product?.name || "Product Details" },
      ]}
    >
      <div className="product-detail-container">
        {loading && <p>Loading product...</p>}

        {error && (
          <div className="invalid-product-container">
            <div className="invalid-product-content">
              <h1 className="invalid-product-title">Invalid Product ID</h1>
            </div>
          </div>
        )}

        {product && !loading && (
          <div className="product-detail">
            <div className="product-header">
              <h1>{product.name}</h1>
              <img src={product.imagePath} alt={product.name} className="product-image-large" />
            </div>

            <table className="product-details-table">
              <tbody>
                <tr>
                  <th>Description</th>
                  <td className="description-cell">{product.description}</td>
                </tr>
                <tr>
                  <th>Variants</th>
                  <td>
                    <table className="variants-table">
                      <thead>
                        <tr>
                          <th>Specification</th>
                          <th>Price (RM)</th>
                        </tr>
                      </thead>
                      <tbody>
                        {product.variants?.map((variant, index) => (
                          <tr key={index}>
                            <td className="variant-name">{variant.info}</td>
                            <td className="variant-price">{(variant.price || variant.Price)?.toLocaleString()}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </td>
                </tr>
              </tbody>
            </table>

            <Link to="/products" className="back-btn">
              Back
            </Link>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default ProductDetail;
