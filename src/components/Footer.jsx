import { Link } from "react-router-dom";
import { getCategories } from "../data/storage";

function Footer() {
  const categories = getCategories();

  return (
    <footer className="footer">
      <div className="footer-container">
        {/* About */}
        <div className="footer-column footer-about">
          <Link to="/" className="footer-logo">
            MyBlog
          </Link>

          <p>
            Explore interesting stories, technology, programming, ideas and
            inspiration from our blogging community.
          </p>

          <div className="social-links">
            <a
              href="https://www.facebook.com"
              target="_blank"
              rel="noreferrer"
            >
              Facebook
            </a>

            <a
              href="https://www.linkedin.com"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>

            <a
              href="https://www.instagram.com"
              target="_blank"
              rel="noreferrer"
            >
              Instagram
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="footer-column">
          <h3>Quick Links</h3>

          <Link to="/">Home</Link>
          <Link to="/create-blog">Create Blog</Link>
          <Link to="/login">Login</Link>
          <Link to="/register">Register</Link>
        </div>

        {/* Categories */}
        <div className="footer-column">
          <h3>Categories</h3>

          {categories.map(({ name }) => (
            <Link
              key={name}
              to={`/category/${encodeURIComponent(name)}`}
            >
              {name}
            </Link>
          ))}
        </div>

        {/* Contact */}
        <div className="footer-column">
          <h3>Contact</h3>

          <p>Email: info@myblog.com</p>

          <p>
            Have an interesting story or idea? Share it with our community.
          </p>

          <Link to="/create-blog" className="footer-button">
            Write a Blog →
          </Link>
        </div>
      </div>

      {/* Bottom */}
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} MyBlog. All rights reserved.</p>
        <p>Built with React</p>
      </div>

      <style>{`
        .footer {
          background: #171717;
          color: #ffffff;
          margin-top: 60px;
        }

        .footer-container {
          max-width: 1150px;
          margin: auto;
          padding: 70px 20px 50px;
          display: grid;
          grid-template-columns: 2fr 1fr 1fr 1.3fr;
          gap: 50px;
        }

        .footer-column {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
        }

        /* Logo */
        .footer-logo {
          text-decoration: none;
          color: #ffffff;
          font-size: 30px;
          font-weight: 700;
          margin-bottom: 18px;
        }

        .footer-about p {
          color: #bdbdbd;
          line-height: 1.7;
          font-size: 14px;
          max-width: 320px;
          margin: 0 0 20px;
        }

        /* Headings */
        .footer-column h3 {
          margin: 0 0 20px;
          font-size: 18px;
          color: #ffffff;
        }

        /* Clickable Links */
        .footer-column > a:not(.footer-logo):not(.footer-button) {
          text-decoration: none;
          color: #bdbdbd;
          font-size: 14px;
          margin-bottom: 12px;
          transition: color 0.3s ease;
          cursor: pointer;
        }

        .footer-column > a:not(.footer-logo):not(.footer-button):hover {
          color: #6c63ff;
        }

        /* Social Links */
        .social-links {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
        }

        .social-links a {
          text-decoration: none;
          color: #ffffff;
          font-size: 13px;
          border: 1px solid #444;
          padding: 8px 12px;
          border-radius: 6px;
          transition: 0.3s;
        }

        .social-links a:hover {
          background: #6c63ff;
          border-color: #6c63ff;
        }

        /* Contact */
        .footer-column p {
          color: #bdbdbd;
          font-size: 14px;
          line-height: 1.7;
          margin: 0 0 12px;
        }

        /* Button */
        .footer-button {
          display: inline-block;
          text-decoration: none;
          color: white;
          background: #6c63ff;
          padding: 11px 18px;
          border-radius: 7px;
          font-size: 14px;
          font-weight: 600;
          margin-top: 8px;
          transition: 0.3s;
        }

        .footer-button:hover {
          background: #554dcc;
          transform: translateY(-2px);
        }

        /* Bottom */
        .footer-bottom {
          border-top: 1px solid #333;
          max-width: 1150px;
          margin: auto;
          padding: 20px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
        }

        .footer-bottom p {
          margin: 0;
          color: #999;
          font-size: 13px;
        }

        /* Responsive Breakpoints */
        @media (max-width: 900px) {
          .footer-container {
            grid-template-columns: repeat(2, 1fr);
            gap: 40px;
          }
        }

        @media (max-width: 600px) {
          .footer-container {
            grid-template-columns: 1fr;
            padding: 50px 25px 35px;
            gap: 35px;
          }

          .footer-bottom {
            flex-direction: column;
            text-align: center;
          }

          .footer-logo {
            font-size: 26px;
          }
        }
      `}</style>
    </footer>
  );
}

export default Footer;