import React from "react";
import hero_img from '../Assets/p1_product.png'
import Products from "./Products";
import './Home.css'
export default function Home() {
    return (
        <>
            <div className="hero">
                <div className="card text-white border-0">
                    <img src={hero_img} className="card-img" alt="Background" height="800px"/>
                    <div class="card-img-overlay d-flex flex-column justify-content-center">
                        <div className="container">
                            <h5 className="card-title display-3 fw-bolder mb-0">NEW SEASON ARRIVALS</h5>
                            <p className="card-text lead fs-2">Find Your Signature in Every Stitch 👗  </p>
                           
                            

                            
                            
                        </div>

                    </div>
                </div>
                <Products/>
            </div>
        </>
    )
}

