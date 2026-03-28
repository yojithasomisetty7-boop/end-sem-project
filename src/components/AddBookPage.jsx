import { useState } from "react";

export default function AddBookPage({ addBook, setPage }) {
  const [form, setForm] = useState({
    name: "",
    author: "",
    price: "",
    publisher: "",
    category: "",
    description:"",
    image: ""  
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleAddBook = () => {
    if (!form.name || !form.author) return;

    
    addBook({
      id: Date.now(),
      ...form
    });

    setPage("admin");
  };

  return (
    <div className="form">
      <h2>Add Book</h2>

      <input name="name" placeholder="Book Name" onChange={handleChange} />
      <input name="author" placeholder="Author" onChange={handleChange} />
      <input name="price" placeholder="Price" onChange={handleChange} />
      <input name="Publisher" placeholder="Publisher" onChange={handleChange} />
      <input name="description" placeholder="Description" onChange={handleChange} />  
      <input name="category" placeholder="Category" onChange={handleChange} />
      <input name="image" placeholder="Image URL" onChange={handleChange} />

      <button onClick={handleAddBook}>Add Book</button>

      <button onClick={() => setPage("admin")}>
        ⬅ Back
      </button>
    </div>
  );
}