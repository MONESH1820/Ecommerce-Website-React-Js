import React from "react";
import './About.css'

const About = () =>{
    return(
        <>
         <div className="about-page">
      <div className="about-header">
        <h1>About UrbanWardrobe</h1>
      </div>
      <div className="about-content container">
        <p>
          Welcome to <span className="brand-name">UrbanWardrobe</span>, your
          destination for modern, stylish, and sustainable fashion. We believe
          that style is a statement, comfort is essential, and every outfit
          tells a story.  
        </p>
        <p>
          Our mission is to bring you curated clothing pieces that combine quality
          craftsmanship with the trends you love. Whether it's casual wear or
          something for that special occasion, we've got you covered.
        </p>
        <div className="about-contact">
          <h2>Contact Us</h2>
          <p>
            If you have any questions, feedback, or just want to say hello, feel
            free to reach out:
          </p>
          <p>
            <strong>Email:</strong>{" "}
            <a href="mailto:support@urbanwardrobe.com">
              support@urbanwardrobe.com
            </a>
          </p>
        </div>
      </div>
      </div>
        
        
        </>
    )
}

export default About