import React from "react";

const MarqueeSection = ({ className = "" }) => {
  return (
    <div className={`marquee-section ${className}`}>
      <div className="marquee">
        <div className="marquee-group">
          <div className="text">Making Every Corner Shine</div>
          <div className="text">Your Space, Our Care</div>
          <div className="text">Experience the Clean Difference</div>
          <div className="text">Professional Cleaning You Can Trust!</div>
          <div className="text">Making Every Corner Shine</div>
        </div>
        <div className="marquee-group">
          <div className="text">Making Every Corner Shine</div>
          <div className="text">Your Space, Our Care</div>
          <div className="text">Experience the Clean Difference</div>
          <div className="text">Professional Cleaning You Can Trust!</div>
          <div className="text">Making Every Corner Shine</div>
        </div>
      </div>
    </div>
  );
};

export default MarqueeSection;