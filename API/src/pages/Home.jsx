import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addProduct } from "../redux/productSlice";
import ProductForm from "../components/ProductForm/ProductForm";
import ProductCard from "../components/ProductCard/ProductCard";
import "./Home.css";

const Home = () => {
  const dispatch = useDispatch();
  const { items } = useSelector((state) => state.products);
  const [showProducts, setShowProducts] = useState(false);

  const handleAddProduct = (product) => {
    dispatch(addProduct(product));
    setShowProducts(true);
  };

  return (
    <div className="home-container">
      <h1 className="title">🛒 Product Management System</h1>

      <div className="form-card">
        <h2>Add New Product</h2>
        <ProductForm onAdd={handleAddProduct} />
      </div>

      {showProducts && items.length > 0 && (
        <div className="product-grid">
          {items.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;
