import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom"; // For navigation to edit page
import "./ProductList.css";

export default function ProductList({ isAdmin = false }) {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/products")
      .then((res) => setProducts(res.data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="product-container">
      <h2>Our Products</h2>
      <div className="product-grid">
        {products.map((p) => (
          <div className="product-card" key={p._id}>
            <div className="product-img-wrapper">
              <img
                src={`http://localhost:5000/uploads/${p.image}`}
                alt={p.name}
                className="product-img"
              />
            </div>
            <div className="product-info">
              <h3 className="product-name">{p.name}</h3>
              <p className="product-description">{p.description}</p>
              <div className="product-bottom">
                <span className="product-price">₹{p.price}</span>
                <span className="product-category">{p.category}</span>
              </div>

              {/* ✅ Show Edit button only for admin */}
              {isAdmin && (
                <button
                  className="edit-btn"
                  onClick={() => navigate(`/admin/edit-product/${p._id}`)}
                >
                  ✏️ Edit
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
