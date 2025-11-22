import React from "react";
import ProductForm from "./ProductForm";
import ProductList from "./ProductList";
import "./Home.css";

export default function Home() {
  return (
    <div className="home-container">

      {/* 🔥 Full Screen Image Section */}
      <div className="hero-image"></div>

      <h1>Home Page</h1>

      <ProductList />
    </div>
  );
}
