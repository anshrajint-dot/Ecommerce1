import { Link } from "react-router-dom";
import "./Admin.css";

export default function Admin() {
  return (
    <div className="admin-dashboard">

      <h1 className="admin-title">Admin Panel</h1>
      <p className="admin-subtitle">Choose an action</p>

      <div className="admin-box-grid">

        <Link to="/addproduct" className="admin-box">
          <h2>➕ Add Product</h2>
          <p>Add new products</p>
        </Link>

        <Link to="/productlist" className="admin-box">
          <h2>📦 View Products</h2>
          <p>See all products</p>
        </Link>

        <Link to="/Order-list" className="admin-box">
          <h2>🧺 Order List</h2>
          <p>View your order submissions</p>
        </Link>

        {/* ✅ New card for Edit Product */}
        <Link to="/edit-product" className="admin-box">
          <h2>✏️ Edit Product</h2>
          <p>Edit existing products</p>
        </Link>

      </div>
    </div>
  );
}
