
import React from "react";
import { useDispatch } from "react-redux";
import { deleteProduct } from "../../redux/productSlice";
import "./ProductCard.css";

const ProductCard = ({ product }) => {
  const dispatch = useDispatch();

  return (
    <div className="product-card">
      <h3>{product.title}</h3>
      <p>₹ {product.price}</p>
      <p>{product.category}</p>
      <button onClick={() => dispatch(deleteProduct(product.id))}>
        Delete
      </button>
    </div>
  );
};

export default ProductCard;
