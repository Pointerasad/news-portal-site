import { Link } from "react-router-dom";

const imageBaseUrl = import.meta.env.VITE_API_URL

const NewsCard = ({ news }) => {
  
  const imageUrl = news?.image && news.image.trim() !== "" ? `${imageBaseUrl}${news.image}` : "";

  return (
    <article className="news-card">
      <img src={imageUrl} alt={news.title} className="news-card-img" />

      <div className="news-card-body">
        <span className="news-category">{news?.category?.name || "General"}</span>

        <h3>
          <Link to={`/news/${news._id}`}>{news.title}</Link>
        </h3>

        <p>{news.summary}</p>

        <div className="news-meta">
          <span>{news?.author?.name || "Admin"}</span>
          <span>{new Date(news.createdAt).toLocaleDateString()}</span>
        </div>

        <Link to={`/news/${news._id}`} className="read-more">
          Read More
        </Link>
      </div>
    </article>
  );
};

export default NewsCard;