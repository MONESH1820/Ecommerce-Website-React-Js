import React from "react"; 
import { NavLink } from "react-router-dom";
import logo from '../Assets/logo.png'
import './Navbar.css'

export default function Navbar() {
  return (
    <>
      <nav className="navbar navbar-expand-lg shadow-sm  custom-navbar py-3" style={{ backgroundColor: "#e375a1ff" }} >
        <div className="container-fluid">
          <NavLink className="navbar-brand fw-bold fs-4" to="/">
            UrbanWardrobe <img src={logo} alt="" />
          </NavLink>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav mx-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <NavLink className="nav-link" to="/">
                  HOME
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link" to="/products">
                  PRODUCTS
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link" to="/about">
                  ABOUT
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link" to="/blog">
                  BLOG
                </NavLink>
              </li>
            </ul>

            <div className="buttons">
              <NavLink className="btn btn-outline-dark ms-1" to="/login">
                <i className="fa fa-sign-in me-1"></i> Login
              </NavLink>
              <NavLink className="btn btn-outline-dark ms-1" to="/register">
                <i className="fa fa-user-plus me-1"></i> Register
              </NavLink>
              <NavLink className="btn btn-outline-dark ms-1" to="/cart">
                <i className="fa fa-shopping-cart me-1"></i> Cart
              </NavLink>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}