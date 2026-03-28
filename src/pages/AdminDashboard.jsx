import React from "react";

export default function AdminDashboard({
  books,
  orders,
  updateOrder,
  deleteBook,
  setPage
}) {
  return (
    <div className="center">
      <div className="container">

        <h2>Admin Dashboard</h2>

        <button onClick={() => setPage("addBook")}>
          ➕ Add Book
        </button>

        {/* 📚 BOOKS */}
        <h3>Books</h3>
        {books.length === 0 ? (
          <p>No books available</p>
        ) : (
          books.map((b) => (
            <div key={b.id} className="card">
              <strong>{b.name}</strong><br />
              Author: {b.author} <br />
              Category: {b.category} <br />
              ₹{b.price} <br />

              {/* ✅ DELETE BUTTON */}
              <button onClick={() => deleteBook(b.id)}>
                ❌ Remove
              </button>
            </div>
          ))
        )}

        {/* 📦 ORDERS */}
        <h3>Orders</h3>
        {orders.length === 0 ? (
          <p>No orders placed</p>
        ) : (
          orders.map((o) => (
            <div key={o.id} className="card">
              <p>
                <strong>{o.bookName}</strong> <br />
                User: {o.user} <br />
                Status: 
                <span className={`status ${o.status.toLowerCase()}`}>
                  {" "}{o.status}
                </span>
              </p>

              {/* ✅ ACCEPT / REJECT */}
              {o.status === "Pending" && (
                <div>
                  <button onClick={() => updateOrder(o.id, "Accepted")}>
                    Accept
                  </button>

                  <button onClick={() => updateOrder(o.id, "Rejected")}>
                    Reject
                  </button>
                </div>
              )}
            </div>
          ))
        )}

      </div>
    </div>
  );
}