import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  getBlogs,
  getCategories,
  getUsers,
  saveBlogs,
  saveCategories
} from "../data/storage";
import "./Dashboard.css";

const emptyBlog = {
  title: "",
  category: "",
  author: "",
  image: "",
  description: "",
  content: ""
};

function Dashboard() {
  const navigate = useNavigate();
  const [authorized, setAuthorized] = useState(false);
  const [activeTab, setActiveTab] = useState("blogs");
  const [blogs, setBlogs] = useState(getBlogs);
  const [categories, setCategories] = useState(getCategories);
  const [users] = useState(getUsers);
  const [blogForm, setBlogForm] = useState(emptyBlog);
  const [editingBlogId, setEditingBlogId] = useState(null);
  const [categoryName, setCategoryName] = useState("");
  const [editingCategory, setEditingCategory] = useState(null);
  const [search, setSearch] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    try {
      const currentUser = JSON.parse(localStorage.getItem("currentUser"));
      if (currentUser?.role === "admin") {
        setAuthorized(true);
      } else {
        navigate("/login", { replace: true });
      }
    } catch {
      navigate("/login", { replace: true });
    }
  }, [navigate]);

  const updateBlogs = (nextBlogs) => {
    setBlogs(nextBlogs);
    saveBlogs(nextBlogs);
  };

  const updateCategories = (nextCategories) => {
    setCategories(nextCategories);
    saveCategories(nextCategories);
  };

  const resetBlogForm = () => {
    setBlogForm({ ...emptyBlog, category: categories[0]?.name || "" });
    setEditingBlogId(null);
    setMessage("");
  };

  const handleBlogSubmit = (event) => {
    event.preventDefault();
    const title = blogForm.title.trim();
    if (!title || !blogForm.category || !blogForm.description.trim() || !blogForm.content.trim()) {
      setMessage("Add a title, category, description, and article content.");
      return;
    }

    const nextBlog = {
      ...blogForm,
      title,
      description: blogForm.description.trim(),
      content: blogForm.content.trim(),
      image: blogForm.image.trim() || "https://images.unsplash.com/photo-1499750310107-5fef28a66643"
    };
    const nextBlogs = editingBlogId === null
      ? [{ ...nextBlog, id: Date.now(), author: nextBlog.author.trim() || "Admin" }, ...blogs]
      : blogs.map((blog) => String(blog.id) === String(editingBlogId) ? { ...blog, ...nextBlog } : blog);

    updateBlogs(nextBlogs);
    resetBlogForm();
    setMessage(editingBlogId === null ? "Blog published." : "Blog changes saved.");
  };

  const handleEditBlog = (blog) => {
    setBlogForm({ ...emptyBlog, ...blog, author: blog.author || "" });
    setEditingBlogId(blog.id);
    setMessage("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDeleteBlog = (blog) => {
    if (!window.confirm(`Delete “${blog.title}”? This cannot be undone.`)) return;
    updateBlogs(blogs.filter((item) => String(item.id) !== String(blog.id)));
    if (String(editingBlogId) === String(blog.id)) resetBlogForm();
  };

  const handleCategorySubmit = (event) => {
    event.preventDefault();
    const name = categoryName.trim();
    if (!name) return;
    if (categories.some((category) => category.name.toLowerCase() === name.toLowerCase() && category.name !== editingCategory)) {
      setMessage("That category already exists.");
      return;
    }

    if (editingCategory) {
      updateCategories(categories.map((category) => category.name === editingCategory ? { ...category, name } : category));
      updateBlogs(blogs.map((blog) => blog.category === editingCategory ? { ...blog, category: name } : blog));
    } else {
      updateCategories([...categories, { name }]);
    }
    setCategoryName("");
    setEditingCategory(null);
    setMessage("");
  };

  const handleDeleteCategory = (category) => {
    if (!window.confirm(`Delete “${category.name}”? Its blogs will be moved to Uncategorized.`)) return;
    updateCategories(categories.filter((item) => item.name !== category.name));
    updateBlogs(blogs.map((blog) => blog.category === category.name ? { ...blog, category: "Uncategorized" } : blog));
  };

  const filteredBlogs = blogs.filter((blog) =>
    `${blog.title} ${blog.author} ${blog.category}`.toLowerCase().includes(search.toLowerCase())
  );

  if (!authorized) return <div className="admin-loading">Checking administrator access...</div>;

  return (
    <main className="admin-page">
      <div className="admin-shell">
        <header className="admin-heading">
          <div>
            <p className="admin-kicker">MYBLOG / CONTROL ROOM</p>
            <h1>Admin dashboard</h1>
            <p className="admin-subtitle">Keep your publication in order.</p>
          </div>
          <a className="admin-view-site" href="/">View site <span aria-hidden="true">↗</span></a>
        </header>

        <section className="admin-overview" aria-label="Dashboard overview">
          <div><span>Published articles</span><strong>{blogs.length}</strong></div>
          <div><span>Categories</span><strong>{categories.length}</strong></div>
          <div><span>Registered users</span><strong>{users.length}</strong></div>
        </section>

        <nav className="admin-tabs" aria-label="Admin sections">
          {[
            ["blogs", "Articles", blogs.length],
            ["categories", "Categories", categories.length],
            ["users", "Users", users.length]
          ].map(([key, label, count]) => (
            <button key={key} type="button" className={activeTab === key ? "active" : ""} onClick={() => { setActiveTab(key); setMessage(""); }}>
              {label}<span>{count}</span>
            </button>
          ))}
        </nav>

        {activeTab === "blogs" && (
          <section className="admin-panel">
            <div className="admin-panel-heading">
              <div><p className="admin-kicker">CONTENT</p><h2>{editingBlogId === null ? "Articles" : "Edit article"}</h2></div>
              <button type="button" className="admin-primary" onClick={() => { resetBlogForm(); document.getElementById("admin-blog-title")?.focus(); }}>＋ New article</button>
            </div>

            <form className="admin-blog-form" onSubmit={handleBlogSubmit}>
              <div className="admin-form-grid">
                <label>Title<input id="admin-blog-title" value={blogForm.title} onChange={(event) => setBlogForm({ ...blogForm, title: event.target.value })} placeholder="Article title" /></label>
                <label>Category<select value={blogForm.category} onChange={(event) => setBlogForm({ ...blogForm, category: event.target.value })} required>
                  <option value="" disabled>Select a category</option>
                  {categories.map((category) => <option key={category.name} value={category.name}>{category.name}</option>)}
                </select></label>
                <label>Author<input value={blogForm.author} onChange={(event) => setBlogForm({ ...blogForm, author: event.target.value })} placeholder="Admin" /></label>
                <label>Image URL<input value={blogForm.image} onChange={(event) => setBlogForm({ ...blogForm, image: event.target.value })} placeholder="https://..." /></label>
                <label className="admin-form-wide">Short description<textarea rows="2" value={blogForm.description} onChange={(event) => setBlogForm({ ...blogForm, description: event.target.value })} placeholder="A short summary for the article card" /></label>
                <label className="admin-form-wide">Article content<textarea rows="5" value={blogForm.content} onChange={(event) => setBlogForm({ ...blogForm, content: event.target.value })} placeholder="Write the article..." /></label>
              </div>
              <div className="admin-form-actions">
                {message && <p role="status" className="admin-message">{message}</p>}
                <button className="admin-primary" type="submit">{editingBlogId === null ? "Publish article" : "Save changes"}</button>
                {editingBlogId !== null && <button className="admin-secondary" type="button" onClick={resetBlogForm}>Cancel</button>}
              </div>
            </form>

            <div className="admin-list-heading">
              <h3>All articles <span>{blogs.length}</span></h3>
              <input aria-label="Search articles" type="search" placeholder="Search articles" value={search} onChange={(event) => setSearch(event.target.value)} />
            </div>
            <div className="admin-table-wrap">
              <table className="admin-data-table">
                <thead><tr><th>Article</th><th>Category</th><th>Author</th><th>Actions</th></tr></thead>
                <tbody>{filteredBlogs.length ? filteredBlogs.map((blog) => (
                  <tr key={blog.id}>
                    <td><strong>{blog.title}</strong><small>{blog.description}</small></td>
                    <td>{blog.category}</td><td>{blog.author || "—"}</td>
                    <td className="admin-actions"><button type="button" onClick={() => handleEditBlog(blog)}>Edit</button><button type="button" className="admin-delete" onClick={() => handleDeleteBlog(blog)}>Delete</button></td>
                  </tr>
                )) : <tr><td colSpan="4" className="admin-empty">No articles found.</td></tr>}</tbody>
              </table>
            </div>
          </section>
        )}

        {activeTab === "categories" && (
          <section className="admin-panel">
            <div className="admin-panel-heading"><div><p className="admin-kicker">ORGANIZATION</p><h2>Categories</h2></div></div>
            <form className="admin-category-form" onSubmit={handleCategorySubmit}>
              <label htmlFor="admin-category-name">{editingCategory ? `Rename “${editingCategory}”` : "New category"}</label>
              <div><input id="admin-category-name" value={categoryName} onChange={(event) => setCategoryName(event.target.value)} placeholder="e.g. Design" /><button className="admin-primary" type="submit">{editingCategory ? "Save name" : "Add category"}</button>
                {editingCategory && <button type="button" className="admin-secondary" onClick={() => { setEditingCategory(null); setCategoryName(""); }}>Cancel</button>}</div>
              {message && <p role="status" className="admin-message">{message}</p>}
            </form>
            <div className="admin-table-wrap"><table className="admin-data-table">
              <thead><tr><th>Category</th><th>Articles</th><th>Actions</th></tr></thead>
              <tbody>{categories.map((category) => <tr key={category.name}>
                <td><strong>{category.name}</strong></td>
                <td>{blogs.filter((blog) => blog.category === category.name).length}</td>
                <td className="admin-actions"><button type="button" onClick={() => { setEditingCategory(category.name); setCategoryName(category.name); setMessage(""); }}>Edit</button><button type="button" className="admin-delete" onClick={() => handleDeleteCategory(category)}>Delete</button></td>
              </tr>)}{categories.length === 0 && <tr><td colSpan="3" className="admin-empty">No categories yet.</td></tr>}</tbody>
            </table></div>
          </section>
        )}

        {activeTab === "users" && (
          <section className="admin-panel">
            <div className="admin-panel-heading"><div><p className="admin-kicker">COMMUNITY</p><h2>Registered users</h2></div></div>
            <div className="admin-table-wrap"><table className="admin-data-table">
              <thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Joined</th></tr></thead>
              <tbody>{users.map((user) => <tr key={user.id || user.email}>
                <td><strong>{user.name || "Unnamed user"}</strong></td><td>{user.email}</td><td><span className={`admin-role ${user.role === "admin" ? "is-admin" : ""}`}>{user.role || "user"}</span></td>
                <td>{user.createdAt ? new Date(user.createdAt).toLocaleDateString() : "—"}</td>
              </tr>)}{users.length === 0 && <tr><td colSpan="4" className="admin-empty">No registered users yet.</td></tr>}</tbody>
            </table></div>
          </section>
        )}
      </div>
    </main>
  );
}

export default Dashboard;
