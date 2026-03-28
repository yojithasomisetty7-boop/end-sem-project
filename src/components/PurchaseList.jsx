import React from "react";
export default function PurchaseList({ purchases }) {
  return (
    <div>
      <h3>My Purchases</h3>
      {purchases.map((p, i) => (
        <div className="card" key={i}>{p.name} - ₹{p.price}</div>
      ))}
    </div>
  );
}