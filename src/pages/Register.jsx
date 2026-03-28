import { useState } from "react";

export default function Register() {
  const [form, setForm] = useState({ username: "", email: "", phone: "", password: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleRegister = () => {
    if (!form.username || !form.password) return alert("Fill required fields");

    const users = JSON.parse(localStorage.getItem("users")) || [];

    users.push(form);
    localStorage.setItem("users", JSON.stringify(users));
     alert("Registered Successfully ✅");
  };

  return (
    <div className="form">
      <h2>Register</h2>
      <input name="username" placeholder="Username" onChange={handleChange} />
      <input name="email" placeholder="Email" onChange={handleChange} />
      <input name="phone" placeholder="Phone" onChange={handleChange} />
      <input name="password" type="password" placeholder="Password" onChange={handleChange} />
      <input name="location" placeholder="Location" onChange={handleChange} />
      <button onClick={handleRegister}>Register</button>
    </div>
  );
}