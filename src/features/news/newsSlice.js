import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import apiInstance from "../../api/api";

export const fetchTopNews = createAsyncThunk(
  "news/fetchTopNews",
  async () => {
    try {
      const response  = await apiInstance.get("/news/top");
       console.log("TOP NEWS API RESPONSE:", response.data);

      return response.data.data;
    } catch (error) {
      return  error.response?.data?.message || "Failed to fetch top news"
    }
  }
);

export const fetchLatestNews = createAsyncThunk(
  "news/fetchLatestNews",
  async () => {
    try {
      const { data } = await apiInstance.get("/news/latest?limit=8");
      return data.data;
    } catch (error) {
        error.response?.data?.message || "Failed to fetch latest news"
    }
  }
);

export const fetchAllNews = createAsyncThunk(
  "news/fetchAllNews",
  async ({ page = 1, search = "", category = "" }) => {
    try {
      let url = `/news?page=${page}&limit=9`;

      if (search) {
        url += `&search=${search}`;
      }

      if (category) {
        url += `&category=${category}`;
      }

      const { data } = await apiInstance.get(url);
      return data;
    } catch (error) {
       return error.response?.data?.message || "Failed to fetch news"
    }
  }
);

export const fetchSingleNews = createAsyncThunk(
  "news/fetchSingleNews",
  async (id) => {
    try {
      const { data } = await apiInstance.get(`/news/${id}`);
      return data.data;
    } catch (error) {
      return  error.response?.data?.message || "Failed to fetch news details"
    }
  }
);

export const createNews = createAsyncThunk(
  "news/createNews",
  async (formData) => {
    try {
      const { data } = await apiInstance.post("/news", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      return data.data;
    } catch (error) {
      return  error.response?.data?.message || "Failed to create news"
    }
  }
);

export const fetchMyNews = createAsyncThunk(
  "news/fetchMyNews",
  async () => {
    try {
      const { data } = await apiInstance.get("/news/my-news");
      return data.data;
    } catch (error) {
       return error.response?.data?.message || "Failed to fetch your news"
    }
  }
);

export const updateNews = createAsyncThunk(
  "news/updateNews",
  async ({ id, formData }, thunkAPI) => {
    try {
      const { data } = await apiInstance.put(`/news/${id}`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      return data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Failed to update news"
      );
    }
  }
);

export const deleteNews = createAsyncThunk(
  "news/deleteNews",
  async (id) => {
    try {
      await apiInstance.delete(`/news/${id}`);
      return id;
    } catch (error) {
       return error.response?.data?.message || "Failed to delete news"
    }
  }
);

const newsSlice = createSlice({
  name: "news",
  initialState: {
    topNews: [],
    latestNews: [],
    newsList: [],
    singleNews: null,
    myNews: [],
    loading: false,
    error: null,
    success: false,
    page: 1,
    pages: 1,
    total: 0,
  },
  reducers: {
    clearNewsState: (state) => {
      state.error = null;
      state.success = false;
    },
    clearSingleNews: (state) => {
      state.singleNews = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTopNews.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchTopNews.fulfilled, (state, action) => {
        state.loading = false;
        state.topNews = action.payload;
      })
      .addCase(fetchTopNews.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(fetchLatestNews.fulfilled, (state, action) => {
        state.latestNews = action.payload;
      })

      .addCase(fetchAllNews.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchAllNews.fulfilled, (state, action) => {
        state.loading = false;
        state.newsList = action.payload.data;
        state.page = action.payload.page;
        state.pages = action.payload.pages;
        state.total = action.payload.total;
      })
      .addCase(fetchAllNews.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(fetchSingleNews.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchSingleNews.fulfilled, (state, action) => {
        state.loading = false;
        state.singleNews = action.payload;
      })
      .addCase(fetchSingleNews.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(createNews.pending, (state) => {
        state.loading = true;
        state.success = false;
      })
      .addCase(createNews.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;
        state.myNews.unshift(action.payload);
      })
      .addCase(createNews.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(fetchMyNews.fulfilled, (state, action) => {
        state.myNews = action.payload;
      })

      .addCase(updateNews.fulfilled, (state, action) => {
        state.success = true;
        state.myNews = state.myNews.map((item) =>
          item._id === action.payload._id ? action.payload : item
        );
      })

      .addCase(deleteNews.fulfilled, (state, action) => {
        state.myNews = state.myNews.filter((item) => item._id !== action.payload);
      });
  },
});

export const { clearNewsState, clearSingleNews } = newsSlice.actions;
export default newsSlice.reducer;