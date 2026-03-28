import React from "react";
export default function BookList({ books, buyBook }) {
  return (
    <div>
      <h3>Available Books</h3>
      {books.map((b) => (
        <div key={b.id} className="card">
          {b.name} - ₹{b.price}
          <button onClick={() => buyBook(b)}>Buy</button>
        </div>
      ))}
    </div>
  );
}