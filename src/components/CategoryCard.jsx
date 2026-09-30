
import { Link } from "react-router-dom";

function CategoryCard({ category, icon }) {
  return (
    <>
      <Link
        to={`/category/${encodeURIComponent(category)}`}
        className="category-card"
      >
        <h3>{category}</h3>
      </Link>

      <style>{`
    .category-card {
    display: inline-flex;
    align-items: center;
    text-decoration: none;
    background: #f1f3f6;
    border-radius: 999px;
    padding: 13px 22px;
    color: #222;
    box-shadow: none;
    transition: background 0.2s ease, color 0.2s ease, transform 0.2s ease;
}

        .category-card:hover {
    transform: translateY(-1px);
    background: #e3e7ed;
}

        .category-card h3 {
    margin: 0;
    font-size: 16px;
    font-weight: 600;
}

@media(max-width: 600px) {
          .category-card {
        padding: 11px 18px;
        font-size: 15px;
    }
}
`}</style>
    </>
  );
}

export default CategoryCard;

