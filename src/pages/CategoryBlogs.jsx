import { useParams } from "react-router-dom";
import { useState } from "react";
import BlogCard from "../components/BlogCard";
import { getBlogs } from "../data/storage";

function CategoryBlogs() {
  const { category } = useParams();
  const [sortBy, setSortBy] = useState("best");
  const [view, setView] = useState("grid");

  const categoryName = decodeURIComponent(category || "");
  const allBlogs = getBlogs();

  const categoryBlogs = allBlogs.filter(
    (blog) => blog.category.toLowerCase() === categoryName.toLowerCase()
  );

  const sortedBlogs = [...categoryBlogs].sort((firstBlog, secondBlog) => {
    if (sortBy === "title-asc") {
      return firstBlog.title.localeCompare(secondBlog.title);
    }

    if (sortBy === "title-desc") {
      return secondBlog.title.localeCompare(firstBlog.title);
    }

    if (sortBy === "oldest") {
      return Number(firstBlog.id) - Number(secondBlog.id);
    }

    return Number(secondBlog.id) - Number(firstBlog.id);
  });

  return (
    <main className="category-page">
      <div className="category-page-container">
        <nav className="category-breadcrumb" aria-label="Breadcrumb">
          <a href="/">Home</a>
          <span>/</span>
          <strong>{categoryName}</strong>
        </nav>

        <header className="category-page-header">
          <div>
            <p className="category-page-label">CATEGORY</p>
            <h1>{categoryName}</h1>
            <p className="category-result-count">
              Showing {sortedBlogs.length} {sortedBlogs.length === 1 ? "article" : "articles"}
            </p>
          </div>

          <div className="category-controls">
            <label htmlFor="category-sort">Sort by:</label>
            <select
              id="category-sort"
              value={sortBy}
              onChange={(event) => setSortBy(event.target.value)}
            >
              <option value="best">Best Match</option>
              <option value="newest">Newest</option>
              <option value="oldest">Oldest</option>
              <option value="title-asc">Title A-Z</option>
              <option value="title-desc">Title Z-A</option>
            </select>

            <div className="view-controls" aria-label="Choose article view">
              <button
                type="button"
                className={view === "grid" ? "active" : ""}
                onClick={() => setView("grid")}
                aria-label="Grid view"
                title="Grid view"
              >
                ▦
              </button>
              <button
                type="button"
                className={view === "list" ? "active" : ""}
                onClick={() => setView("list")}
                aria-label="List view"
                title="List view"
              >
                ☰
              </button>
            </div>
          </div>
        </header>

        {sortedBlogs.length === 0 ? (
          <section className="category-empty-state">
            <h2>No articles found</h2>
            <p>There are no articles in this category yet.</p>
            <a href="/">Back to Home</a>
          </section>
        ) : (
          <section className={`category-blog-grid ${view}-view`}>
            {sortedBlogs.map((blog) => (
              <BlogCard key={blog.id} blog={blog} />
            ))}
          </section>
        )}
      </div>

      <style>{`
        .category-page {
          min-height: calc(100vh - 70px);
          background: #f8f9fc;
          padding: 42px 20px 80px;
        }

        .category-page-container {
          max-width: 1150px;
          margin: 0 auto;
        }

        .category-breadcrumb {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 12px;
          color: #6c63ff;
          font-size: 14px;
        }

        .category-breadcrumb a {
          color: #6c63ff;
          text-decoration: none;
        }

        .category-breadcrumb strong {
          color: #222;
          font-weight: 500;
        }

        .category-page-header {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 24px;
          border-bottom: 1px solid #222;
          padding-bottom: 20px;
        }

        .category-page-label {
          margin: 0 0 8px;
          color: #6c63ff;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 2px;
        }

        .category-page-header h1 {
          margin: 0;
          color: #111;
          font-size: 42px;
        }

        .category-result-count {
          margin: 6px 0 0;
          color: #64748b;
          font-size: 14px;
        }

        .category-controls {
          display: flex;
          align-items: center;
          gap: 10px;
          color: #222;
          font-size: 14px;
        }

        .category-controls select {
          min-width: 145px;
          border: 1px solid #cbd5e1;
          border-radius: 7px;
          background: white;
          padding: 9px 12px;
          color: #222;
          font: inherit;
        }

        .view-controls {
          display: flex;
          overflow: hidden;
          border: 1px solid #cbd5e1;
          border-radius: 7px;
          background: white;
        }

        .view-controls button {
          width: 38px;
          height: 36px;
          border: 0;
          background: white;
          color: #475569;
          cursor: pointer;
          font-size: 20px;
          line-height: 1;
        }

        .view-controls button + button {
          border-left: 1px solid #cbd5e1;
        }

        .view-controls button.active {
          background: #111;
          color: white;
        }

        .category-blog-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 24px;
          padding-top: 24px;
        }

        .category-blog-grid.list-view {
          grid-template-columns: 1fr;
        }

        .category-blog-grid.list-view .blog-card {
          display: grid;
          grid-template-columns: 220px 1fr;
          align-items: stretch;
        }

        .category-blog-grid.list-view .blog-image {
          height: 100%;
          min-height: 210px;
        }

        .category-empty-state {
          margin-top: 24px;
          padding: 70px 20px;
          background: white;
          text-align: center;
        }

        .category-empty-state h2 {
          margin: 0 0 8px;
          color: #222;
        }

        .category-empty-state p {
          margin: 0 0 20px;
          color: #64748b;
        }

        .category-empty-state a {
          color: #6c63ff;
          font-weight: 600;
          text-decoration: none;
        }

        @media (max-width: 900px) {
          .category-blog-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 650px) {
          .category-page {
            padding: 30px 15px 60px;
          }

          .category-page-header {
            align-items: flex-start;
            flex-direction: column;
          }

          .category-page-header h1 {
            font-size: 34px;
          }

          .category-controls {
            flex-wrap: wrap;
          }

          .category-blog-grid,
          .category-blog-grid.list-view {
            grid-template-columns: 1fr;
          }

          .category-blog-grid.list-view .blog-card {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </main>
  );
}

export default CategoryBlogs;
