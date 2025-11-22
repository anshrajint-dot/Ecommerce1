import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

const EditProduct = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    category: "",
    image: "",      // filename
    file: null,     // actual file
  });

  // Fetch product data
  useEffect(() => {
    const fetchProduct = async () => {
      const res = await axios.get(`http://localhost:5000/api/products/${id}`);
      setFormData({ ...res.data, file: null });
    };
    fetchProduct();
  }, [id]);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (files) setFormData({ ...formData, file: files[0] });
    else setFormData({ ...formData, [name]: value });
  };

  // Submit form
  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData();
    data.append("name", formData.name);
    data.append("description", formData.description);
    data.append("price", formData.price);
    data.append("category", formData.category);
    if (formData.file) data.append("image", formData.file);
    else data.append("image", formData.image); // keep old if no new file

    await axios.put(`http://localhost:5000/api/products/${id}`, data);
    navigate("/productlist");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="name" value={formData.name} onChange={handleChange} placeholder="Name" />
      <input name="description" value={formData.description} onChange={handleChange} placeholder="Description" />
      <input name="price" value={formData.price} onChange={handleChange} placeholder="Price" />
      <input name="category" value={formData.category} onChange={handleChange} placeholder="Category" />
      <input type="file" name="image" onChange={handleChange} />
      <button type="submit">Update Product</button>
    </form>
  );
};

export default EditProduct;
