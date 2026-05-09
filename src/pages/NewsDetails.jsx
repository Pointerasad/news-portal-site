import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchSingleNews, clearSingleNews } from "../features/news/newsSlice";
import { useParams } from "react-router-dom";

const imageBaseUrl = import.meta.env.VITE_API_URL;

const NewsDetails = () => {
  const { id } = useParams();
  const dispatch = useDispatch();

  const { singleNews, loading, error } = useSelector((state) => state.news);

  useEffect(() => {
    dispatch(fetchSingleNews(id));

    return () => {
      dispatch(clearSingleNews());
    };
  }, [dispatch, id]);

  if (loading) {
    return <main className="container section">Loading...</main>;
  }

  if (error) {
    return <main className="container section error-text">{error}</main>;
  }

  if (!singleNews) {
    return <main className="container section">News not found.</main>;
  }

  const imageUrl = singleNews.image ? `${imageBaseUrl}${singleNews.image}`: "";

  return (
    <main className="container section">
      <article className="details-card">
        <span className="news-category">
          {singleNews?.category?.name || "General"}
        </span>

        <h1>{singleNews.title}</h1>

        <div className="details-meta">
          <span>By {singleNews?.author?.name || "Admin"}</span>
          <span>{new Date(singleNews.createdAt).toLocaleDateString()}</span>
          <span>{singleNews.views} views</span>
        </div>

        <img src={imageUrl} alt={singleNews.title} className="details-img" />

        <h3>{singleNews.summary}</h3>

        <p className="details-description">{singleNews.description}</p>

        <div className="tag-list">
          {singleNews.tags?.map((tag) => (
            <span key={tag}>#{tag}</span>
          ))}
        </div>
      </article>
    </main>
  );
};

export default NewsDetails;