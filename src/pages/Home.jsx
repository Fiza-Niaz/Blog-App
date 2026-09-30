import {  useState } from "react";
import { useNavigate } from "react-router-dom";
import BlogCard from "../components/BlogCard";
import CategoryCard from "../components/CategoryCard";
import { getBlogs, getCategories } from "../data/storage";
import Footer from "../components/Footer";

function Home() {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const categories = getCategories();
  const allBlogs = getBlogs();

  const handleSearch = (event) => {
    event.preventDefault();
    const query = search.trim().toLowerCase();

    if (!query) return;

    const categoryNames = [
      ...new Set([
        ...categories.map((category) => category.name),
        ...allBlogs.map((blog) => blog?.category).filter(Boolean)
      ])
    ];

    const matchedCategory =
      categoryNames.find((category) => category.toLowerCase() === query) ||
      categoryNames.find((category) => category.toLowerCase().includes(query));

    const matchingBlog = allBlogs.find((blog) =>
      blog?.title?.toLowerCase().includes(query)
    );

    const categoryToOpen = matchedCategory || matchingBlog?.category || search.trim();
    navigate(`/category/${encodeURIComponent(categoryToOpen)}`);
  };

  return (
    <div className="home">
      {/* Hero */}
      <section className="hero">
        <div className="hero-content">
          <span className="hero-small">WELCOME TO MYBlog</span>
          <h1>
            Discover Stories,
            <br />
            Ideas & Inspiration
          </h1>
          <p>
            Explore interesting articles, technology, programming and ideas from our community.
          </p>

          <form className="search-box" onSubmit={handleSearch}>
            <input
              type="text"
              placeholder="Search blogs..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <button type="submit" aria-label="Search categories">
              🔍
            </button>
          </form>
        </div>
      </section>

      {/* Categories */}
      <section className="section">
        <div className="section-heading">
          <span>EXPLORE</span>
          <h2>Browse Categories</h2>
        </div>

        <div className="category-grid">
          {categories.map((category) => (
            <CategoryCard
              key={category.name}
              category={category.name}
              icon={category.icon}
            />
          ))}
        </div>
      </section>

      {/* Blogs */}
      <section className="section">
        <div className="section-heading">
          <span>OUR BLOG</span>
          <h2>Latest Articles</h2>
        </div>

        {allBlogs.length === 0 ? (
          <div className="no-results">No blogs found.</div>
        ) : (
          <div className="blog-grid">
            {allBlogs.map((blog, index) => (
              <BlogCard key={blog.id || index} blog={blog} />
            ))}
          </div>
        )}
      </section>

      <Footer />

      <style>{`
        .home {
          background: #f8f9fc;
          min-height: 100vh;
        }

        .hero {
          min-height: 500px;
          display: flex;
          align-items: center;
          justify-content: center;
          text-align: center;
          padding: 60px 20px;
          background: linear-gradient(
              rgba(20, 20, 40, 0.7),
              rgba(20, 20, 40, 0.7)
            ),
            url("https://images.unsplash.com/photo-1499750310107-5fef28a66643")
              center / cover;
        }

        .hero-content {
          max-width: 750px;
          color: white;
        }

        .hero-small {
          font-size: 14px;
          letter-spacing: 3px;
          font-weight: 600;
        }

        .hero h1 {
          font-size: 55px;
          line-height: 1.15;
          margin: 20px 0;
        }

        .hero p {
          font-size: 18px;
          line-height: 1.7;
          opacity: 0.9;
        }

        .search-box {
          width: 100%;
          max-width: 550px;
          margin: 30px auto 0;
          background: white;
          border-radius: 50px;
          display: flex;
          align-items: center;
          padding: 5px 20px;
        }

        .search-box input {
          flex: 1;
          border: none;
          outline: none;
          padding: 15px;
          font-size: 15px;
        }

        .section {
          max-width: 1150px;
          margin: auto;
          padding: 70px 20px;
        }

        .section-heading {
          text-align: center;
          margin-bottom: 40px;
        }

        .section-heading span {
          color: #6c63ff;
          font-size: 13px;
          font-weight: 700;
          letter-spacing: 2px;
        }

        .section-heading h2 {
          font-size: 34px;
          margin-top: 8px;
          color: #222;
        }

        .category-grid {
          display: grid;
          grid-template-columns: repeat(6, 1fr);
          gap: 15px;
        }

        .blog-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 25px;
        }

        .no-results {
          text-align: center;
          padding: 50px;
          color: #777;
        }

        @media (max-width: 900px) {
          .category-grid {
            grid-template-columns: repeat(3, 1fr);
          }
          .blog-grid {
            grid-template-columns: repeat(2, 1fr);
          }
          .hero h1 {
            font-size: 42px;
          }
        }

        @media (max-width: 600px) {
          .category-grid {
            grid-template-columns: repeat(2, 1fr);
          }
          .blog-grid {
            grid-template-columns: 1fr;
          }
          .hero {
            min-height: 450px;
          }
          .hero h1 {
            font-size: 34px;
          }
          .hero p {
            font-size: 15px;
          }
        }
      `}</style>
    </div>
  );
}

export default Home;