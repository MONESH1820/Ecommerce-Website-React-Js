import React, { useContext } from "react";
import { CartContext } from "./CartProvider";
import { useNavigate } from "react-router-dom";


const Cart = () => {
  const {
  cartItems,
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
  clearCart, // ✅ Must be here
} = useContext(CartContext);


  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
 const navigate = useNavigate();
  const Order = () => {
  alert("Your order has been placed successfully!");
  clearCart();
  navigate("/"); // Redirect to homepage or thank-you page
};

  return (
    <div className="container my-5">
      <h2 className="text-center mb-5 fw-bold">🛒 Shopping Cart</h2>

      {cartItems.length === 0 ? (
        <div className="text-center py-5">
          <h4 className="text-muted">Your cart is empty.</h4>
          <p className="text-secondary">Browse products and add items to your cart.</p>
        </div>
      ) : (
        <div className="row">
          {/* Cart Items */}
          <div className="col-lg-8">
            <div className="row g-4">
              {cartItems.map((item) => (
                <div className="col-md-6" key={item.id}>
                  <div className="card shadow-sm border-0 h-100">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="card-img-top p-3"
                      style={{ height: "200px", objectFit: "contain" }}
                    />
                    <div className="card-body">
                      <h6 className="fw-semibold mb-2">{item.title}</h6>
                      <p className="text-success fw-bold mb-1">${item.price}</p>

                      <div className="d-flex justify-content-center align-items-center mb-2">
                        <button
                          className="btn btn-sm btn-outline-dark me-2"
                          onClick={() => decreaseQuantity(item.id)}
                          disabled={item.quantity === 1}
                        >
                          −
                        </button>
                        <span className="fw-bold px-2">{item.quantity}</span>
                        <button
                          className="btn btn-sm btn-outline-dark ms-2"
                          onClick={() => increaseQuantity(item.id)}
                        >
                          +
                        </button>
                      </div>

                      <p className="text-muted mb-2">
                        Subtotal: <strong>${(item.price * item.quantity).toFixed(2)}</strong>
                      </p>

                      <button
                        className="btn btn-outline-danger w-100"
                        onClick={() => removeFromCart(item.id)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Order Summary */}
          <div className="col-lg-4 mt-4 mt-lg-0">
            <div className="p-4 bg-light border rounded shadow-sm">
              <h5 className="text-muted mb-3">Order Summary</h5>
              <div className="d-flex justify-content-between mb-2">
                <span className="fw-semibold">Subtotal</span>
                <span>${total.toFixed(2)}</span>
              </div>
              <div className="d-flex justify-content-between mb-2">
                <span className="fw-semibold">Shipping</span>
                <span className="text-success">Free</span>
              </div>
              <hr />
              <div className="d-flex justify-content-between">
                <h6 className="fw-bold">Total</h6>
                <h6 className="fw-bold text-primary">${total.toFixed(2)}</h6>
              </div>
              <button className="btn btn-success w-100 mt-4" onClick={()=>{Order()}}>Proceed to Checkout</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;