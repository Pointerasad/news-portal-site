import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import NewsCard from "../components/NewsCard";
import { fetchAllNews } from "../features/news/newsSlice";
import { fetchCategories } from "../features/category/categorySlice";
import { useSearchParams } from "react-router-dom";

const NewsPage = () => {
  const dispatch = useDispatch();
  const [searchParams] = useSearchParams();

  const defaultCategory = searchParams.get("category") || "";

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState(defaultCategory);
  const [page, setPage] = useState(1);

  const { newsList, loading, error, pages } = useSelector((state) => state.news);
  const { categories } = useSelector((state) => state.category);

  useEffect(() => {
    dispatch(fetchCategories());
  }, [dispatch]);

  useEffect(() => {
    dispatch(fetchAllNews({ page, search, category }));
  }, [dispatch, page, search, category]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setPage(1);
    dispatch(fetchAllNews({ page: 1, search, category }));
  };

  return (
    <main className="container section">
      <div className="page-title">
        <h1>All News</h1>
        <p>Browse all published news from different categories.</p>
      </div>

      <form className="filter-box" onSubmit={handleSearchSubmit}>
        <input
          type="text"
          placeholder="Search news..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={category}
          onChange={(e) => {
            setCategory(e.target.value);
            setPage(1);
          }}
        >
          <option value="">All Categories</option>
          {categories?.map((item) => (
            <option key={item._id} value={item._id}>
              {item.name}
            </option>
          ))}
        </select>

        <button type="submit">Search</button>
      </form>

      {loading && <p>Loading news...</p>}
      {error && <p className="error-text">{error}</p>}

      <div className="grid-3">
        {newsList?.map((item) => (
          <NewsCard key={item._id} news={item} />
        ))}
      </div>

      <div className="pagination">
        {[...Array(pages).keys()].map((number) => (
          <button
            key={number + 1}
            onClick={() => setPage(number + 1)}
            className={page === number + 1 ? "active-page" : ""}
          >
            {number + 1}
          </button>
        ))}
      </div>
    </main>
  );
};

export default NewsPage;