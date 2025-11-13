import React from "react";

export default function ProductInfo({
  name,
  price,
  discountedPrice,
  onNameChange,
  onIncreasePrice,
}) {
  return (
    <div className="card">
      <h3>🛒 Product Info</h3>
      <input value={name} onChange={(e) => onNameChange(e.target.value)} />
      <p>Price: ₹{price}</p>
      <p>Discounted Price (useMemo): ₹{discountedPrice}</p>
      <button onClick={onIncreasePrice}>Increase Price</button>
    </div>
  );
}

