import React, { useState } from "react";

function Blogs() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const [blogs, setBlogs] = useState([
    {
      id: 1,
      title: "React Basics",
      content:
        "React is a JavaScript library used for building user interfaces."
    },
    {
      id: 2,
      title: "React Routing",
      content:
        "React Router helps in navigating between pages in a React application."
    }
  ]);

  const addBlog = (e) => {
    e.preventDefault();

    if (title.trim() === "" || content.trim() === "") {
      alert("Please enter both title and content");
      return;
    }

    const newBlog = {
      id: blogs.length + 1,
      title: title,
      content: content
    };

    setBlogs([...blogs, newBlog]);
    setTitle("");
    setContent("");
  };

  return (
    <div className="page">
      <h1>Blog Posts</h1>

      <form className="blog-form" onSubmit={addBlog}>
        <input
          type="text"
          placeholder="Enter Blog Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          placeholder="Enter Blog Content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
        ></textarea>

        <button type="submit">Add Blog</button>
      </form>

      <div className="blog-container">
        {blogs.map((blog) => (
          <div key={blog.id} className="blog-card">
            <h2>{blog.title}</h2>
            <p>{blog.content}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Blogs;