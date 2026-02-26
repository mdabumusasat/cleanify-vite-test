import React from "react";
import icon1 from "../../assets/images/icons/rating1-3.svg";
import icon2 from "../../assets/images/icons/rating1-2.svg";
import icon3 from "../../assets/images/icons/rating1-1.svg";
import title1 from "../../assets/images/resource/rating1-1.png";
import title2 from "../../assets/images/resource/rating1-2.png";
import title3 from "../../assets/images/resource/rating1-3.png";

const ratings = [
  { icon: icon1, title: title1, text: "4.8/5 (102 Reviews)" },
  { icon: icon2, title: title2, text: "4.8/5 (102 Reviews)" },
  { icon: icon3, title: title3, text: "4.8/5 (102 Reviews)" },
];

const RatingSection = () => {
  return (
    <section className="rating-section-layout2 pt-0">
      <div className="container">
        <div className="outer-box">
          <h3 className="rating-title">
            Our Customers Consistently Rated <span>4.8/5</span>
          </h3>
          <div className="rating-outer">
            {ratings.map((rating, idx) => (
              <div key={idx} className="rating-box">
                <div className="icon">
                  <img src={rating.icon} alt="Icon" />
                </div>
                <div className="content">
                  <div className="title">
                    <img src={rating.title} alt="Title" />
                  </div>
                  <div className="text">{rating.text}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default RatingSection;