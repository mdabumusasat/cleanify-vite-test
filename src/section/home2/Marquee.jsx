import React from "react";

const marqueeTexts = [
  "Making Every Corner Shine",
  "Your Space, Our Care",
  "Experience the Clean Difference",
  "Professional Cleaning You Can Trust!",
  "Making Every Corner Shine",
];

const MarqueeSection = () => {
  return (
    <div className="marquee-section pt-0">
      <div className="marquee">
        {[1, 2].map((group, idx) => (
          <div key={idx} className="marquee-group">
            {marqueeTexts.map((text, i) => (
              <div key={i} className="text">
                {text}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export default MarqueeSection;