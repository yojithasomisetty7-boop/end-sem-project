import React from "react";
import "./Navbar.css";

export default function Navbar({ setPage, currentUser, logout }) {
  return (
    <div className="navbar">
      
      {/* LEFT SIDE */}
      <div className="nav-left" onClick={() => setPage("home")}>
        <img
          src="https://cdn-icons-png.flaticon.com/512/29/29302.png"
          alt="logo"
        />
        <h2>My Library</h2>
      </div>

      {/* RIGHT SIDE */}
      <div className="nav-right">
        <button onClick={() => setPage("home")}>Home</button>
        <button onClick={() => setPage("about")}>About</button>

        {/* IF NOT LOGGED IN */}
        {!currentUser && (
          <>
            <button onClick={() => setPage("register")}>Register</button>
            <button onClick={() => setPage("login")}>Login</button>
          </>
        )}

        {/* IF LOGGED IN */}
        {currentUser && (
          <>
            <button onClick={() => setPage("user")}>Dashboard</button>
            <button onClick={logout}>Logout</button>
          </>
        )}
      </div>
    </div>
  );
}