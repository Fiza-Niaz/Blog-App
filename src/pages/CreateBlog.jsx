
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getBlogs, getCategories, saveBlogs } from "../data/storage";

function CreateBlog() {
  const navigate = useNavigate();
  const categories = getCategories();

  const currentUser = JSON.parse(
    localStorage.getItem("currentUser")
  );

  const [form, setForm] = useState({
    title: "",
    category: categories[0]?.name || "",
    image: "",
    description: "",
    content: ""
  });

  const [message, setMessage] = useState("");

  if (!currentUser) {
    return (
      <div className="login-required">

        <h1>Create Your Blog</h1>

        <p>
          You need to login or register before
          creating a blog.
        </p>

        <div>
          <Link to="/login">
            Login
          </Link>

          <Link to="/register">
            Register
          </Link>
        </div>

        <style>{`

    .login - required {
    min - height: calc(100vh - 70px);
    display: flex;
    flex - direction: column;
    justify - content: center;
    align - items: center;
    text - align: center;
    background: #f8f9fc;
    padding: 20px;
}

          .login - required p {
    color: #666;
    margin: 10px 0 25px;
}

          .login - required a {
    display: inline - block;
    margin: 5px;
    padding: 12px 25px;
    background: #6c63ff;
    color: white;
    text - decoration: none;
    border - radius: 8px;
}

`}</style>

      </div>
    );
  }

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !form.title ||
      !form.description ||
      !form.content
    ) {
      setMessage("Please fill all required fields.");
      return;
    }

    const existingBlogs = getBlogs();

    const newBlog = {
      id: Date.now(),
      title: form.title,
      category: form.category,
      image:
        form.image ||
        "https://images.unsplash.com/photo-1499750310107-5fef28a66643",
      description: form.description,
      content: form.content,
      author: currentUser.name
    };

    existingBlogs.push(newBlog);

    saveBlogs(existingBlogs);

    setMessage("Blog published successfully!");

    setTimeout(() => {
      navigate("/");
    }, 1000);
  };

  return (
    <div className="create-page">

      <form
        className="create-form"
        onSubmit={handleSubmit}
      >

        <h1>Create New Blog</h1>

        <p>
          Share your ideas with the community.
        </p>

        {message && (
          <div className="message">
            {message}
          </div>
        )}

        <label>Blog Title *</label>

        <input
          type="text"
          name="title"
          placeholder="Enter blog title"
          value={form.title}
          onChange={handleChange}
        />

        <label>Category *</label>

        <select
          name="category"
          value={form.category}
          onChange={handleChange}
        >
          {categories.map((category) => (
            <option key={category.name} value={category.name}>
              {category.name}
            </option>
          ))}
        </select>

        <label>Image URL</label>

        <input
          type="text"
          name="image"
          placeholder="Paste image URL"
          value={form.image}
          onChange={handleChange}
        />

        <label>Short Description *</label>

        <textarea
          name="description"
          placeholder="Write a short description..."
          value={form.description}
          onChange={handleChange}
          rows="3"
        />

        <label>Blog Content *</label>

        <textarea
          name="content"
          placeholder="Write your blog..."
          value={form.content}
          onChange={handleChange}
          rows="10"
        />

        <button type="submit">
          Publish Blog
        </button>

      </form>

      <style>{`

    .create - page {
    min - height: calc(100vh - 70px);
    background: #f8f9fc;
    padding: 50px 20px;
}

        .create - form {
    max - width: 750px;
    margin: auto;
    background: white;
    padding: 40px;
    border - radius: 18px;
    box - shadow: 0 10px 35px rgba(0, 0, 0, 0.07);
}

        .create - form h1 {
    margin - bottom: 5px;
}

        .create - form > p {
    color: #777;
    margin - bottom: 30px;
}

        .create - form label {
    display: block;
    font - weight: 600;
    margin: 18px 0 7px;
}

        .create - form input,
        .create - form select,
        .create - form textarea {
    width: 100 %;
    box - sizing: border - box;
    padding: 13px;
    border: 1px solid #ddd;
    border - radius: 8px;
    outline: none;
    font - family: inherit;
}

        .create - form textarea {
    resize: vertical;
}

        .create - form input: focus,
        .create - form select: focus,
        .create - form textarea:focus {
    border - color: #6c63ff;
}

        .create - form button {
    width: 100 %;
    margin - top: 25px;
    padding: 15px;
    border: none;
    border - radius: 8px;
    background: #6c63ff;
    color: white;
    font - size: 16px;
    cursor: pointer;
}

        .message {
    padding: 12px;
    border - radius: 8px;
    background: #f1f0ff;
    color: #554dcc;
}

@media(max - width: 600px) {
          .create - form {
        padding: 25px;
    }
}

`}</style>

    </div>
  );
}

export default CreateBlog;

