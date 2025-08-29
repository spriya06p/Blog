import React, { useState } from "react";

function App() {
  const [blogs, setBlogs] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editContent, setEditContent] = useState("");

  // Add blog
  const addBlog = (e) => {
    e.preventDefault();
    if (!title || !content) return;
    setBlogs([...blogs, { id: Date.now(), title, content }]);
    setTitle("");
    setContent("");
  };

  // Delete blog
  const deleteBlog = (id) => {
    setBlogs(blogs.filter((b) => b.id !== id));
  };

  // Edit blog (start editing)
  const handleEdit = (blog) => {
    setEditingId(blog.id);
    setEditTitle(blog.title);
    setEditContent(blog.content);
  };

  // Update blog (save changes)
  const handleUpdate = (id) => {
    setBlogs(
      blogs.map((b) =>
        b.id === id ? { ...b, title: editTitle, content: editContent } : b
      )
    );
    setEditingId(null);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #6a11cb 0%, #b825fcff 100%)",
        padding: "30px",
        fontFamily: "Arial, sans-serif",
        color: "#fff",
      }}
    >
      <div
        style={{
          maxWidth: "800px",
          margin: "auto",
          background: "#ffffff",
          borderRadius: "15px",
          padding: "25px",
          boxShadow: "0 8px 20px rgba(0,0,0,0.2)",
          color: "#333",
        }}
      >
        <h1 style={{ textAlign: "center", marginBottom: "20px" }}>
          📝 Blog Management System
        </h1>

        {/* Blog Form */}
        <form onSubmit={addBlog} style={{ marginBottom: "20px" }}>
          <input
            type="text"
            placeholder="Enter blog title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            style={{
              width: "100%",
              padding: "12px",
              marginBottom: "10px",
              borderRadius: "8px",
              border: "1px solid #ccc",
              fontSize: "16px",
            }}
          />
          <textarea
            placeholder="Enter blog content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            style={{
              width: "100%",
              padding: "12px",
              marginBottom: "10px",
              borderRadius: "8px",
              border: "1px solid #ccc",
              fontSize: "16px",
              minHeight: "100px",
            }}
          />
          <button
            type="submit"
            style={{
              background: "#2575fc",
              color: "#fff",
              padding: "10px 20px",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
              fontSize: "16px",
              transition: "0.3s",
            }}
          >
            ➕ Add Blog
          </button>
        </form>

        {/* Blog List */}
        {blogs.length === 0 ? (
          <p style={{ textAlign: "center" }}>No blogs yet. Add one!</p>
        ) : (
          blogs.map((blog) => (
            <div
              key={blog.id}
              style={{
                background: "#f9f9f9",
                padding: "15px",
                borderRadius: "10px",
                marginBottom: "15px",
                boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
              }}
            >
              {editingId === blog.id ? (
                <>
                  <input
                    value={editTitle}
                    onChange={(e) => setEditTitle(e.target.value)}
                    style={{
                      width: "100%",
                      marginBottom: "8px",
                      padding: "10px",
                      borderRadius: "6px",
                      border: "1px solid #ccc",
                    }}
                  />
                  <textarea
                    value={editContent}
                    onChange={(e) => setEditContent(e.target.value)}
                    style={{
                      width: "100%",
                      marginBottom: "8px",
                      padding: "10px",
                      borderRadius: "6px",
                      border: "1px solid #ccc",
                      minHeight: "80px",
                    }}
                  />
                  <button
                    onClick={() => handleUpdate(blog.id)}
                    style={{
                      background: "#28a745",
                      color: "white",
                      padding: "8px 15px",
                      border: "none",
                      borderRadius: "6px",
                      marginRight: "8px",
                      cursor: "pointer",
                    }}
                  >
                    💾 Save
                  </button>
                  <button
                    onClick={() => setEditingId(null)}
                    style={{
                      background: "#dc3545",
                      color: "white",
                      padding: "8px 15px",
                      border: "none",
                      borderRadius: "6px",
                      cursor: "pointer",
                    }}
                  >
                    ❌ Cancel
                  </button>
                </>
              ) : (
                <>
                  <h3 style={{ margin: "0 0 10px 0", color: "#2575fc" }}>
                    {blog.title}
                  </h3>
                  <p style={{ marginBottom: "10px" }}>{blog.content}</p>
                  <button
                    onClick={() => handleEdit(blog)}
                    style={{
                      background: "#ffc107",
                      color: "#333",
                      padding: "8px 15px",
                      border: "none",
                      borderRadius: "6px",
                      marginRight: "8px",
                      cursor: "pointer",
                    }}
                  >
                    ✏️ Edit
                  </button>
                  <button
                    onClick={() => deleteBlog(blog.id)}
                    style={{
                      background: "#e63946",
                      color: "white",
                      padding: "8px 15px",
                      border: "none",
                      borderRadius: "6px",
                      cursor: "pointer",
                    }}
                  >
                    🗑️ Delete
                  </button>
                </>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default App;
