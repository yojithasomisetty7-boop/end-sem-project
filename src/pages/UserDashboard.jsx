import React from "react";

export default function UserDashboard({ books, buyBook, orders, cancelOrder }) {
  return (
    <div className="center">
      <div className="container">
        <h2>User Dashboard</h2>

        {/*  BOOKS */}
        <h3>Books</h3>
        {books.length === 0 ? (
          <p>No books available</p>
        ) : (
          books.map((b) => (
            <div key={b.id} className="card">
              <div>
                <strong>{b.name}</strong><br />
                Author: {b.author}<br />
                Category: {b.category}<br />
                ₹{b.price}
              </div>

              <button onClick={() => buyBook(b)}>Buy</button>
            </div>
          ))
        )}

        {/*  MY ORDERS */}
        <h3>My Orders</h3>
        {orders.length === 0 ? (
          <p>No orders</p>
        ) : (
          orders.map((o) => (
            <div key={o.id} className="card">
              <strong>{o.bookName}</strong>

              <span className={`status ${o.status.toLowerCase()}`}>
                {" "} - {o.status}
              </span>

              {/* CANCEL BUTTON */}
              {o.status === "Pending" && (
                <button onClick={() => cancelOrder(o.id)}>
                  ❌ Cancel
                </button>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}