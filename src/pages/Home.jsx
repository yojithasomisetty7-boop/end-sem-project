import React from "react";
export default function Home({ books = [] }) {
  return (
    <div className="center">
      <div className="container">
        <h2 style={{ textAlign: "center" }}>BOOKS</h2>

        <p style={{ textAlign: "center", color: "gray" }}>
          Discover books available in our library
        </p>


        <div className="grid">
          {books.length === 0 ? (
            <p>No books available</p>
          ) : (
            books.map((b) => (
              <div key={b.id} className="book-card">
                <h3>{b.name}</h3>
                <p>{b.author}</p>
                <p>₹{b.price}</p>
                <p>{b.description}</p>
                {b.image && (
                  <img
                    src={b.image}
                    alt={b.name}
                    style={{ width: "100px", height: "150px" }}
                  />
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}