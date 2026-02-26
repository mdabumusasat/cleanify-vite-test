import { useState } from 'react';
import Slider from 'rc-slider';
import 'rc-slider/assets/index.css';

const PriceFilter = ({
  min = 0,
  max = 2000,
  defaultValue = [0, 1000],
  onSubmit,
}) => {
  const [price, setPrice] = useState(defaultValue);

  const handlePriceChange = (value) => {
    setPrice(value);
  };

  return (
    <div className="range-slider">
      {/* Range Slider */}
      <Slider
        range
        min={0}
        max={2000}
        value={price}
        onChange={handlePriceChange}
        allowCross={false}
      />

      {/* Display selected price */}
      <div className="price-display">
        <input
          type="text"
          className="property-amount"
          value={`$${price[0]} - $${price[1]}`}
          readOnly
        />
      </div>
    </div>
  );
};

export default PriceFilter;