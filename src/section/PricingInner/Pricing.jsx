import React from "react";

const pricingPlans = [
  {
    id: 1,
    subTitle: "Basic Package",
    title: "Fresh Start",
    offer: "Save 35%",
    price: "$50",
    priceText: "Per visit (up to 2 bed / 1 bath)",
    active: false,
    features: [
      { text: "Deep Cleaning Included", active: true },
      { text: "Eco-Friendly Products", active: true },
      { text: "Professional Equipment", active: true },
      { text: "Fast & Reliable Service", active: true },
      { text: "Satisfaction Guaranteed", active: false },
      { text: "Free Support", active: false },
    ],
  },
  {
    id: 2,
    subTitle: "Standard Package",
    title: "Comfort Clean",
    offer: "Save 50%",
    price: "$120",
    priceText: "Per visit (up to 3 bed / 2 bath)",
    active: true,
    features: [
      { text: "Deep Cleaning Included", active: true },
      { text: "Eco-Friendly Products", active: true },
      { text: "Professional Equipment", active: true },
      { text: "Fast & Reliable Service", active: true },
      { text: "Satisfaction Guaranteed", active: false },
      { text: "Free Support", active: false },
    ],
  },
  {
    id: 3,
    subTitle: "Standard Package",
    title: "Deep Refresh",
    offer: "Save 50%",
    price: "$170",
    priceText: "Per visit (up to 2 bed / 1 bath)",
    active: false,
    features: [
      { text: "Deep Cleaning Included", active: true },
      { text: "Eco-Friendly Products", active: true },
      { text: "Professional Equipment", active: true },


      
      { text: "Fast & Reliable Service", active: true },
      { text: "Satisfaction Guaranteed", active: false },
      { text: "Free Support", active: false },
    ],
  },
];

const PricingSection = () => {
  return (
    <section className="pricing-section pt-100 pb-100">
      <div className="container">
        <div className="row">
          {pricingPlans.map((plan) => (
            <div
              key={plan.id}
              className="price-block col-xl-4 col-lg-6 col-md-6">
              <div className={`inner-block ${plan.active ? "active" : ""}`}>
                <div className="pricing-header">
                  <div className="title-outer">
                    <div className="title-box">
                      <h6 className="sub-title">{plan.subTitle}</h6>
                      <h3 className="title">{plan.title}</h3>
                    </div>
                    <div className="offer">{plan.offer}</div>
                  </div>
                  <div className="price">{plan.price}</div>
                  <div className="price-text">{plan.priceText}</div>
                </div>
                <div className="pricing-bottom">
                  <div className="features">
                    <ul>
                      {plan.features.map((feature, index) => (
                        <li
                          key={index}
                          className={`${feature.active ? "active" : "disabled"} ${
                            index === plan.features.length - 1 ? "mb-0" : ""
                          }`}>
                          <i className="icon fa-regular fa-check"></i>
                          <span>{feature.text}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <a
                    href="/page-pricing"
                    className="theme-btn btn-style-two">
                    Select Plan
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PricingSection;