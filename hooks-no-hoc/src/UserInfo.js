import React from "react";

export default function UserInfo({
  name,
  age,
  nextYearAge,
  onNameChange,
  onIncreaseAge,
}) {
  return (
    <div className="card">
      <h3>👤 User Info</h3>
      <input value={name} onChange={(e) => onNameChange(e.target.value)} />
      <p>Age: {age}</p>
      <p>Next Year Age (useMemo): {nextYearAge}</p>
      <button onClick={onIncreaseAge}>Increase Age</button>
    </div>
  );
}
