import { useState } from "react";
export default function Login({ setPage, setCurrentUser }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [type, setType] = useState("user");

  const handleLogin = () => {
    const u = username.trim();
    const p = password.trim();

    if (type === "admin") {
      if (u === "admin" && p === "admin123") {
        setCurrentUser({ username: "admin" });
        setPage("admin");
      } else alert("Invalid Admin");
      return;
    }

    const users = JSON.parse(localStorage.getItem("users")) || [];
    const found = users.find(x => x.username === u && x.password === p);
    if (found) {
      setCurrentUser(found);
      setPage("user");
    } else alert("Invalid User");
  };
   return (
    <div className="form">
      <h2>Login</h2>
      <select onChange={e => setType(e.target.value)}>
        <option value="user">User</option>
        <option value="admin">Admin</option>
      </select>
      <input placeholder="Username" onChange={e => setUsername(e.target.value)} />
      <input type="password" placeholder="Password" onChange={e => setPassword(e.target.value)} />
      <button onClick={handleLogin}>Login</button>
    </div>
  );
}