
import { Link } from "react-router-dom";

function BlogCard({ blog }) {

  // Remove any accidental spaces from blog ID
  const blogId = String(blog.id).trim();

  return (
    <>
      <Link
        to={`/blog/${blogId}`}
        className="blog-card"
      >

        <img
          src={blog.image}
          alt={blog.title}
          className="blog-image"
          onError={(e) => {
            e.target.src =
              "https://images.unsplash.com/photo-1499750310107-5fef28a66643";
          }}
        />

        <div className="blog-content">

          <span className="blog-category">
            {blog.category}
          </span>

          <h3>{blog.title}</h3>

          <p>{blog.description}</p>

          <div className="blog-bottom">

            <span className="blog-author">
              By {blog.author}
            </span>

            <span className="read-more">
              Read More →
            </span>

          </div>

        </div>

      </Link>

      <style>{`

    .blog-card {
    display: block;
    background: white;
    border-radius: 15px;
    overflow: hidden;
    box-shadow: 0 5px 20px rgba(0, 0, 0, 0.08);
    transition: 0.3s;
    text-decoration: none;
    color: inherit;
    cursor: pointer;
}

        .blog-card:hover {
    transform: translateY(-5px);
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.12);
}

        .blog-image {
      width: 100%;
    height: 210px;
    object-fit: cover;
    display: block;
}

        .blog-content {
    padding: 20px;
}

        .blog-category {
      display: inline-block;
    color: #6c63ff;
    font-size: 13px;
    font-weight: 600;
    margin-bottom: 10px;
}

        .blog-content h3 {
    margin: 0 0 10px;
    font-size: 21px;
    color: #222;
}

        .blog-content p {
    color: #666;
    line-height: 1.6;
    font-size: 14px;
    margin: 0;
}

        .blog-bottom {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-top: 20px;
}

        .blog-author {
      font-size: 13px;
    color: #777;
}

        .read-more {
    color: #6c63ff;
    font-weight: 600;
    font-size: 14px;
}

@media(max-width: 500px) {

          .blog-bottom {
        flex-direction: column;
        align-items: flex-start;
        gap: 10px;
    }

}

`}</style>

    </>
  );
}

export default BlogCard;
