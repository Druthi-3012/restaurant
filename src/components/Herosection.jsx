import React from "react";

const HeroSection = () => {
  return (
    <section className="heroSection" id="heroSection">
      <div className="container">
        <div className="banner">
          <div className="largeBox">
            <h1 className="title">Food</h1>
          </div>
          <div className="combined_boxes">
            <div className="imageBox">
              <img src="./hero1.png" alt="hero1" />
            </div>
            <div className="textAndLogo">
              <div className="textWithSvg">
                <h1 className="title">Fiesta</h1>
                <img src="./vite.svg" alt="vite" />
              </div>
            </div>
          </div>
        </div>
        <div className="banner">
          <div className="imageBox">
            <img src="./hero2.png" alt="hero" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;