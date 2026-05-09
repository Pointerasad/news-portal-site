import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import NewsCard from "../components/NewsCard";
import { fetchLatestNews, fetchTopNews } from "../features/news/newsSlice";
import { fetchCategories } from "../features/category/categorySlice";
import { Link } from "react-router-dom";

const Home = () => {
  const dispatch = useDispatch();

  const { topNews, latestNews, loading } = useSelector((state) => state.news);
  const { categories } = useSelector((state) => state.category);

  useEffect(() => {
    dispatch(fetchTopNews());
    dispatch(fetchLatestNews());
    dispatch(fetchCategories());
  }, [dispatch]);

  return (
    <main>
      <section className="hero-section">
        <div className="container hero-content">
          <h1>Latest News From Around The World</h1>
          <p>
            Stay updated with the most recent stories in sports, technology,
            business, Bangladesh and global news.
          </p>
          <Link to="/news" className="primary-btn">
            Explore News
          </Link>
        </div>
      </section>

      <section className="container section">
        <div className="section-heading">
          <h2>Top 6 News</h2>
          <Link to="/news">View All</Link>
        </div>

        {loading ? (
          <p>Loading...</p>
        ) : (
          <div className="grid-3">
            {topNews?.map((item) => (
              <NewsCard key={item._id} news={item} />
            ))}
          </div>
        )}
      </section>

      <section className="container section">
        <div className="section-heading">
          <h2>News Categories</h2>
        </div>

        <div className="category-list">
          {categories?.map((category) => (
            <Link
              key={category._id}
              to={`/news?category=${category._id}`}
              className="category-box"
            >
              {category.name}
            </Link>
          ))}
        </div>
      </section>

      <section className="container section">
        <div className="section-heading">
          <h2>Latest News</h2>
          <Link to="/news">More News</Link>
        </div>

        <div className="grid-4">
          {latestNews?.map((item) => (
            <NewsCard key={item._id} news={item} />
          ))}
        </div>
      </section>

      <section className="container section info-section">
        <div>
          <h2>Publish Your Own News</h2>
          <p>
            Registered users can create, edit and publish their own news from
            the dashboard.
          </p>
        </div>
        <Link to="/dashboard/create-news" className="primary-btn">
          Create News
        </Link>
      </section>
    </main>
  );
};

export default Home;