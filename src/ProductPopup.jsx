import React, { useState } from "react";
import "./index.css";

const ProductPopup = () => {
  const products = [
    {
      id: 1,
      name: "KLU Hoodie",
      price: "₹999",
      shortDesc: "Comfortable cotton hoodie",
      image: "https://via.placeholder.com/200x150?text=KLU+Hoodie",
      fullDesc: "This KLU Hoodie is made from 100% cotton, perfect for daily wear. Available in multiple sizes and colors.",
    },
    {
      id: 2,
      name: "Campus Bag",
      price: "₹799",
      shortDesc: "Durable backpack",
      image: "https://via.placeholder.com/200x150?text=Campus+Bag",
      fullDesc: "A spacious and durable backpack ideal for students. Comes with laptop compartment and padded straps.",
    },
    {
      id: 3,
      name: "KLU Bottle",
      price: "₹299",
      shortDesc: "Reusable water bottle",
      image: "https://via.placeholder.com/200x150?text=KLU+Bottle",
      fullDesc: "Eco-friendly reusable water bottle with 1L capacity, perfect for students on the go.",
    },
  ];

  const [selectedProduct, setSelectedProduct] = useState(null);

  const openPopup = (product) => {
    setSelectedProduct(product);
  };

  const closePopup = () => {
    setSelectedProduct(null);
  };

  return (
    <div className="product-page">
      <h2>KL University Store</h2>
      <div className="product-list">
        {products.map((product) => (
          <div
            className="product-card"
            key={product.id}
            onClick={() => openPopup(product)}
          >
            <h3>{product.name}</h3>
            <p>{product.shortDesc}</p>
            <p className="price">{product.price}</p>
          </div>
        ))}
      </div>

      {selectedProduct && (
        <div className="popup-overlay">
          <div className="popup-content">
            <button className="close-btn" onClick={closePopup}>
              ✖
            </button>
            <h2>{selectedProduct.name}</h2>
            <img src={selectedProduct.image} alt={selectedProduct.name} />
            <p><strong>Price:</strong> {selectedProduct.price}</p>
            <p>{selectedProduct.fullDesc}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductPopup;
