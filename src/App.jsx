import React, { useState, useEffect } from "react";
import "./App.css";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import About from "./pages/About";
import Register from "./pages/Register";
import Login from "./pages/Login";
import AdminDashboard from "./pages/AdminDashboard";
import UserDashboard from "./pages/UserDashboard";
import AddBookPage from "./components/AddBookPage";

export default function App() {
  const [page, setPage] = useState("home");
  const [currentUser, setCurrentUser] = useState(null);

  const [books, setBooks] = useState(() => {
    const saved = localStorage.getItem("books");
    return saved ? JSON.parse(saved) : [];
  });

  const [orders, setOrders] = useState(() => {
    const saved = localStorage.getItem("orders");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("books", JSON.stringify(books));
  }, [books]);

  useEffect(() => {
    localStorage.setItem("orders", JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem("books", JSON.stringify(books));
  }, [books]);

  useEffect(() => {
    localStorage.setItem("orders", JSON.stringify(orders));
  }, [orders]);

  const addBook = (book) => {
    setBooks([...books, book]);
  };

  const deleteBook = (id) => {
    setBooks(books.filter((b) => b.id !== id));
  };

  const buyBook = (book) => {
    setOrders([
      ...orders,
      {
        id: Date.now(),
        user: currentUser.username,
        bookName: book.name,
        status: "Pending"
      }
    ]);
  };

  const updateOrder = (id, status) => {
    setOrders(
      orders.map((o) =>
        o.id === id ? { ...o, status } : o
      )
    );
  };

  const cancelOrder = (id) => {
    setOrders(orders.filter((o) => o.id !== id));
  };

  const logout = () => {
    setCurrentUser(null);
    setPage("home");
  };

  return (
    <div className="App">

      {/* TITLE */}
      <h1 className="title">📚 Digital Library</h1>

      <Navbar
        setPage={setPage}
        currentUser={currentUser}
        logout={logout}
      />

      {page === "home" && <Home books={books} />}
      {page === "about" && <About />}
      {page === "register" && <Register />}
      {page === "login" && (
        <Login
          setPage={setPage}
          setCurrentUser={setCurrentUser}
        />
      )}

      {page === "admin" && (
        <AdminDashboard
          books={books}
          orders={orders}
          updateOrder={updateOrder}
          deleteBook={deleteBook}   // ✅ added (you already created it)
          setPage={setPage}
        />
      )}

      {page === "user" && currentUser && (
        <UserDashboard
          books={books}
          buyBook={buyBook}
          orders={orders.filter(
            (o) => o.user === currentUser.username
          )}
          cancelOrder={cancelOrder}  
        />
      )}

      {page === "addBook" && (
        <AddBookPage addBook={addBook} setPage={setPage} />
      )}

    </div>
  );
}