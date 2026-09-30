
import { Link, useParams } from "react-router-dom";
import { getBlogs } from "../data/storage";

function BlogDetails() {
  const { id } = useParams();

  const allBlogs = getBlogs();

  const blog = allBlogs.find(
    (item) => String(item.id) === String(id)
  );

  if (!blog) {
    return (
      <div className="not-found">

        <h1>Blog Not Found</h1>

        <p>
          Sorry, the blog post you are looking for
          does not exist.
        </p>

        <Link to="/">
          ← Back to Home
        </Link>

        <style>{`

    .not-found {
    min-height: calc(100vh - 70px);
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    text-align: center;
    background: #f8f9fc;
    padding: 30px;
}

              .not-found h1 {
            font-size: 36px;
    color: #222;
    margin-bottom: 10px;
}

          .not-found p {
    color: #777;
    margin-bottom: 25px;
}

              .not-found a {
            text-decoration: none;
    background: #6c63ff;
    color: white;
    padding: 12px 22px;
    border-radius: 8px;
}

`}</style>

      </div>
    );
  }

  return (
    <div className="blog-details">

      <article className="blog-post">

        {/* Category */}

        <span className="post-category">
          {blog.category}
        </span>

        {/* Title */}

        <h1>{blog.title}</h1>

        {/* Author */}

        <div className="post-author">
          By {blog.author}
        </div>

        {/* Image */}

        <img
          src={blog.image}
          alt={blog.title}
          className="post-image"
          onError={(e) => {
            e.target.src =
              "https://images.unsplash.com/photo-1499750310107-5fef28a66643";
          }}
        />

        {/* Description */}

        <p className="post-description">
          {blog.description}
        </p>

        {/* Content */}

        <div className="post-content">
          {blog.content.split("\n").map((paragraph, index) => (
            <p key={index}>
              {paragraph}
            </p>
          ))}
        </div>

        {/* Back button */}

        <Link
          to="/"
          className="back-button"
        >
          ← Back to Home
        </Link>

      </article>

      <style>{`

    .blog-details {
    min-height: calc(100vh - 70px);
    background: #f8f9fc;
    padding: 60px 20px;
}

        .blog-post {
      max-width: 850px;
    margin: auto;
    background: white;
    padding: 45px;
    border-radius: 18px;
    box-shadow: 0 10px 35px rgba(0, 0, 0, 0.07);
}

        .post-category {
      display: inline-block;
    color: #6c63ff;
    font-size: 14px;
    font-weight: 700;
    margin-bottom: 15px;
}

        .blog-post h1 {
    margin: 0;
    color: #222;
    font-size: 42px;
    line-height: 1.2;
}

        .post - author {
    color: #777;
    font-size: 14px;
    margin: 15px 0 30px;
}

        .post-image {
      width: 100%;
    height: 430px;
    object-fit: cover;
    border-radius: 14px;
    display: block;
}

        .post-description {
      font-size: 19px;
      font-weight: 500;
    color: #555;
    line-height: 1.7;
    margin: 30px 0 20px;
}

        .post-content {
    color: #444;
    font-size: 17px;
    line-height: 1.9;
}

        .post-content p {
      margin-bottom: 20px;
}

        .back-button {
      display: inline-block;
      margin-top: 25px;
    padding: 12px 22px;
    background: #6c63ff;
    color: white;
    text-decoration: none;
    border-radius: 8px;
    font-weight: 600;
}

        .back-button:hover {
    background: #554dcc;
}

@media(max-width: 700px) {

          .blog-details {
        padding: 30px 15px;
    }

          .blog-post {
        padding: 25px;
    }

          .blog-post h1 {
        font-size: 30px;
    }

          .post-image {
        height: 250px;
    }

          .post-description {
        font-size: 17px;
    }

          .post-content {
        font-size: 16px;
    }

}

`}</style>

    </div>
  );
}

export default BlogDetails;

