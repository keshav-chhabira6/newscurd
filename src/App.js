import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const NEWS_API_KEY = "YOUR_NEWS_API_KEY_HERE";
  const NEWS_URL = `https://newsapi.org/v2/top-headlines?country=us&apiKey=${NEWS_API_KEY}`;

  const MOCK_URL = "https://jsonplaceholder.typicode.com/posts";

  const [articles, setArticles] = useState([]);
  const [customNews, setCustomNews] = useState([]);
  const [form, setForm] = useState({ title: "", description: "" });
  const [editId, setEditId] = useState(null);

  // Fetch Real News (GET)
  useEffect(() => {
    fetch(NEWS_URL)
      .then((res) => res.json())
      .then((data) => {
        setArticles(data.articles || []);
      })
      .catch(() => alert("Error fetching news"));
  }, []);

  // Handle Input
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // POST – Add News
  const handleAdd = () => {
    if (!form.title || !form.description) {
      alert("Fill all fields");
      return;
    }

    fetch(MOCK_URL, {
      method: "POST",
      body: JSON.stringify(form),
      headers: { "Content-type": "application/json" },
    })
      .then((res) => res.json())
      .then((data) => {
        setCustomNews([...customNews, data]);
        setForm({ title: "", description: "" });
        alert("News Added!");
      });
  };

  // PUT – Update News
  const handleUpdate = () => {
    fetch(`${MOCK_URL}/${editId}`, {
      method: "PUT",
      body: JSON.stringify(form),
      headers: { "Content-type": "application/json" },
    })
      .then((res) => res.json())
      .then((data) => {
        setCustomNews(
          customNews.map((item) => (item.id === editId ? data : item))
        );
        setForm({ title: "", description: "" });
        setEditId(null);
        alert("News Updated!");
      });
  };

  // DELETE – Remove News
  const handleDelete = (id) => {
    fetch(`${MOCK_URL}/${id}`, { method: "DELETE" }).then(() => {
      setCustomNews(customNews.filter((item) => item.id !== id));
      alert("News Deleted!");
    });
  };

  // Edit Button
  const handleEdit = (item) => {
    setEditId(item.id);
    setForm({ title: item.title, description: item.body || "" });
  };

  return (
    <div className="container">
      <h1 className="title">React News CRUD Application</h1>

      {/* ---------------------- NEWS FORM ---------------------- */}
      <div className="form-box">
        <h2>{editId ? "Update News" : "Add News"}</h2>

        <input
          type="text"
          name="title"
          placeholder="Enter news title"
          value={form.title}
          onChange={handleChange}
        />

        <textarea
          name="description"
          placeholder="Enter news description"
          value={form.description}
          onChange={handleChange}
        ></textarea>

        {editId ? (
          <button className="btn update" onClick={handleUpdate}>
            Update
          </button>
        ) : (
          <button className="btn add" onClick={handleAdd}>
            Add
          </button>
        )}
      </div>

      {/* ---------------------- CUSTOM NEWS ---------------------- */}
      <h2 className="section-title">Your Added News</h2>

      <div className="news-grid">
        {customNews.map((item) => (
          <div className="card" key={item.id}>
            <h3>{item.title}</h3>
            <p>{item.body}</p>

            <button className="btn edit" onClick={() => handleEdit(item)}>
              Edit
            </button>
            <button className="btn delete" onClick={() => handleDelete(item.id)}>
              Delete
            </button>
          </div>
        ))}
      </div>

      {/* ---------------------- REAL NEWS ---------------------- */}
      <h2 className="section-title">Latest Real News</h2>

      <div className="news-grid">
        {articles.map((a, index) => (
          <div className="card" key={index}>
            <img src={a.urlToImage} alt="" className="thumbnail" />
            <h3>{a.title}</h3>
            <p>{a.description}</p>
            <a href={a.url} target="_blank" rel="noreferrer">
              <button className="btn read">Read More</button>
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
