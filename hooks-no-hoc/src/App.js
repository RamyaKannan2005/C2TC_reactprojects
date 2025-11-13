import React, { useState, useMemo } from "react";
import ProductInfo from "./ProductInfo";
import UserInfo from "./UserInfo";
import "./index.css";

export default function App() {
  const [productName, setProductName] = useState("Mobile");
  const [price, setPrice] = useState(50000);
  const [userName, setUserName] = useState("Shiva");
  const [age, setAge] = useState(23);

  const discountedPrice = useMemo(() => Math.round(price * 0.9), [price]);
  const nextYearAge = useMemo(() => age + 1, [age]);

  return (
    <div className="page">
      <h1 className="title">React Hooks Example (Without HOC)</h1>
      <div className="cards">
        <ProductInfo
          name={productName}
          price={price}
          discountedPrice={discountedPrice}
          onNameChange={setProductName}
          onIncreasePrice={() => setPrice((p) => p + 1000)}
        />
        <UserInfo
          name={userName}
          age={age}
          nextYearAge={nextYearAge}
          onNameChange={setUserName}
          onIncreaseAge={() => setAge((a) => a + 1)}
        />
      </div>
    </div>
  );
}
