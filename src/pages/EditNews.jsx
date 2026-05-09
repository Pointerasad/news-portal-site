import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import { fetchCategories } from "../features/category/categorySlice";
import {
  clearNewsState,
  fetchSingleNews,
  updateNews,
} from "../features/news/newsSlice";

import { useNavigate, useParams } from "react-router-dom";

const EditNews = () => {
  const { id } = useParams();

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { categories } = useSelector((state) => state.category);
  const { singleNews, loading, error, success } = useSelector((state) => state.news);

  const [formData, setFormData] = useState({
    title: "",
    summary: "",
    description: "",
    category: "",
    status: "published",
    tags: "",
    image: null,
  });

  useEffect(() => {
    dispatch(fetchCategories());
    dispatch(fetchSingleNews(id));

    return () => {
      dispatch(clearNewsState());
    };
  }, [dispatch, id]);

  useEffect(() => {
    if (singleNews) {
      setFormData({
        title: singleNews.title || "",
        summary: singleNews.summary || "",
        description: singleNews.description || "",
        category: singleNews?.category?._id || "",
        status: singleNews.status || "published",
        tags: singleNews.tags?.join(",") || "",
        image: null,
      });
    }
  }, [singleNews]);

  useEffect(() => {
    if (success) {
      navigate("/dashboard");
    }
  }, [success, navigate]);

  const handleChange = (e) => {
    if (e.target.name === "image") {
      setFormData((prev) => ({
        ...prev,
        image: e.target.files[0],
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [e.target.name]: e.target.value,
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newsForm = new FormData();

    newsForm.append("title", formData.title);
    newsForm.append("summary", formData.summary);
    newsForm.append("description", formData.description);
    newsForm.append("category", formData.category);
    newsForm.append("status", formData.status);
    newsForm.append("tags", formData.tags);

    if (formData.image) {
      newsForm.append("image", formData.image);
    }

    dispatch(updateNews({ id, formData: newsForm }));
  };

  return (
    <main className="container section">
      <div className="form-page">
        <h1>Edit News</h1>
        <p>Update your news article.</p>

        {error && <p className="error-text">{error}</p>}

        <form className="news-form" onSubmit={handleSubmit}>
          <label>Title</label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
          />

          <label>Summary</label>
          <textarea
            name="summary"
            value={formData.summary}
            onChange={handleChange}
            required
          ></textarea>

          <label>Description</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            required
          ></textarea>

          <label>Category</label>
          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
            required
          >
            <option value="">Select Category</option>
            {categories?.map((item) => (
              <option key={item._id} value={item._id}>
                {item.name}
              </option>
            ))}
          </select>

          <label>Status</label>
          <select name="status" value={formData.status} onChange={handleChange}>
            <option value="published">Published</option>
            <option value="draft">Draft</option>
          </select>

          <label>Tags</label>
          <input
            type="text"
            name="tags"
            value={formData.tags}
            onChange={handleChange}
          />

          <label>Change Image</label>
          <input type="file" name="image" onChange={handleChange} />

          <button type="submit" disabled={loading}>
            {loading ? "Updating..." : "Update News"}
          </button>
        </form>
      </div>
    </main>
  );
};

export default EditNews;