import React, { useState } from "react";
import axios from "axios";
import "./Productform.css";

export default function ProductForm() {
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    category: "",
  });

  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);

  // Handle text fields
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle image upload
  const handleImageChange = (e) => {
    setImage(e.target.files[0]);
    setPreview(URL.createObjectURL(e.target.files[0]));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = new FormData();
    data.append("name", formData.name);
    data.append("description", formData.description);
    data.append("price", formData.price);
    data.append("category", formData.category);
    data.append("image", image);

    try {
      const res = await axios.post("http://localhost:5000/api/products", data, {
        headers: { "Content-Type": "multipart/form-data" }
      });

      alert("Product added!");
      setFormData({ name: "", description: "", price: "", category: "" });
      setImage(null);
      setPreview(null);

    } catch (error) {
      alert("Error adding product");
    }
  };

  return (
    <form className="product-form" onSubmit={handleSubmit}>
      
      <h2>Add Product</h2>

      <input name="name" placeholder="Product Name" onChange={handleChange} />

      <textarea name="description" placeholder="Description" onChange={handleChange} />

      <input name="price" type="number" placeholder="Price" onChange={handleChange} />

      <input name="category" placeholder="Category" onChange={handleChange} />

      <label>Upload Product Image</label>
      <input type="file" accept="image/*" onChange={handleImageChange} />

      {preview && <img src={preview} alt="Preview" className="preview-image" />}

      <button type="submit">Add Product</button>
    </form>
  );
}
