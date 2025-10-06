import React, { useEffect, useState } from "react";
import { NavLink } from "react-router";
import './Pro.css'

export default function Products() {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    fetch("https://fakestoreapi.com/products")
      .then((response) => response.json())
      .then((data) => {
        setProducts(data);
        setFilteredProducts(data); // Initialize filtered list
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error appeared", error);
        setLoading(false);
      });
  }, []);

  const Loading = () => {
    return <h4 className="text-center">Loading...</h4>;
  };

  const filterProducts = (category) => {
    if (category === "all") {
      setFilteredProducts(products);
    } else {
      const updatedList = products.filter((x) => x.category === category);
      setFilteredProducts(updatedList);
    }
  };
  const ShowProducts = () => {
    return (
      <>
        <div className="category-buttons text-center mb-4">
          <button className="btn btn-outline-dark me-2" onClick={() => filterProducts("all")}>
            All
          </button>
          <button className="btn btn-outline-dark me-2 " onClick={() => filterProducts("men's clothing")}>
            Men's Clothing 👓
          </button>
          <button className="btn btn-outline-dark me-2" onClick={() => filterProducts("women's clothing")}>
            Women's Clothing 👗
          </button>
          <button className="btn btn-outline-dark me-2" onClick={() => filterProducts("jewelery")}>
            Jewelry 💍
          </button>
          <button className="btn btn-outline-dark me-2" onClick={() => filterProducts("electronics")}>
            Electronics 💾
          </button>
        </div>
        <div className="row">
          {filteredProducts.map((product) => (
            <div className="col-md-3 mb-4" key={product.id}>
              <div className="card h-100 text-center p-3 product-card">
                <img
                  src={product.image}
                  className="card-img-top"
                  alt={product.title}
                  style={{ height: "200px", objectFit: "contain" }}
                />
                <div className="card-body">
                  <h5 className="card-title" style={{ fontSize: "1rem" }}>
                    {product.title}
                  </h5>
                  <p className="card-text fw-bold">${product.price}</p>
                  <NavLink to={`/product/${product.id}`} className="btn btn-success">
                    Buy Now
                  </NavLink>
                </div>
              </div>
            </div>
          ))}
        </div>
      </>
    );
  };
  return (
    <div className="container my-5">
      <h1 className="text-center mb-4"> 🛍️ Latest Products</h1>
      {loading ? <Loading /> : <ShowProducts />}
    </div>
  );
}