import React, { useState, useEffect, useContext } from "react";
import { NavLink, useParams } from "react-router-dom";
import { CartContext } from "./CartProvider";
// ✅ Import context

const Product = () => {
  const { id } = useParams();
  const [product, setProduct] = useState({});
  const [loading, setLoading] = useState(false);
  const { addToCart } = useContext(CartContext); 

  useEffect(() => {
    setLoading(true);
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then((response) => response.json())
      .then((data) => {
        setProduct(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error appeared", error);
        setLoading(false);
      });
  }, [id]);

  const Loading = () => (
    <div className="text-center my-5">
      <div className="spinner-border text-dark" role="status"></div>
      <p className="mt-3">Loading product details...</p>
    </div>
  );

  const ShowProduct = () => (
    <div className="row py-5">
      <div className="col-md-6 text-center">
        <img
          src={product.image}
          alt={product.title}
          className="img-fluid"
          style={{ maxHeight: "400px", objectFit: "contain" }}
        />
      </div>
      <div className="col-md-6">
        <h5 className="text-uppercase text-muted">{product.category}</h5>
        <h2 className="fw-bold">{product.title}</h2>
        <p className="lead fw-semibold">
          Rating: {product.rating?.rate} <i className="fa fa-star text-warning"></i>
        </p>
        <h3 className="text-success fw-bold my-3">${product.price}</h3>
        <p className="text-muted">{product.description}</p>
        <div className="d-flex gap-3 mt-4">
          <button
            className="btn btn-outline-dark px-4 py-2"
            onClick={() => addToCart(product)} // ✅ Add to cart
          >
            Add to Cart
          </button>
          <NavLink to="/cart" className="btn btn-dark px-4 py-2">
            Go to Cart
          </NavLink>
        </div>
      </div>
    </div>
  );

  return <div className="container">{loading ? <Loading /> : <ShowProduct />}</div>;
};

export default Product;