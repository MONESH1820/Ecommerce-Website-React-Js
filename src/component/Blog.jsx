import React from "react";
import ReactStars from "react-stars";
import './Blog.css'


const reviewData = [
  { id: 1, name: "Aisha Kumar", rating: 4.5, comment: "Love the fit, very comfortable and stylish!" },
  { id: 2, name: "Rahul Singh", rating: 5, comment: "Great service, fast delivery and good quality." },
  { id: 3, name: "Priya Reddy", rating: 4, comment: "Excellent product, but packaging could be better." },
];

const services = [
  { title: "Cash on Delivery", description: "Pay when you receive at your doorstep." },
  { title: "Online Payment", description: "Secure payment options with cards & wallets." },
  { title: "Easy Returns", description: "30‑day hassle free returns policy." },
  { title: "Store Locations", description: "Visit our showrooms in major cities." },
];

const Blog = () => {
  return (
    <div className="blog-page">
      <header className="blog-header">
        <h1>Welcome to UrbanWardrobe Blog</h1>
        <p>Your source for fashion, quality & service.</p>
      </header>

      <section className="services-section">
        <h2>Our Services</h2>
        <div className="services-list">
          {services.map((s, idx) => (
            <div key={idx} className="service-card">
              <h3>{s.title}</h3>
              <p>{s.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="reviews-section">
        <h2>Customer Reviews</h2>
        <div className="reviews-list">
          {reviewData.map((review) => (
            <div key={review.id} className="review-card">
              <div className="review-name">{review.name}</div>
              <ReactStars
                count={5}
                value={review.rating}
                size={24}
                color2={"#ffd700"}  /* filled star color */
                edit={false}         /* read‑only rating */
              />
              <p className="review-comment">"{review.comment}"</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="blog-footer">
        <p>Thank you for being a part of UrbanWardrobe community.</p>
        <p>Contact us at: <a href="mailto:support@urbanwardrobe.com">support@urbanwardrobe.com</a></p>
      </footer>
    </div>
  );
};

export default Blog;
