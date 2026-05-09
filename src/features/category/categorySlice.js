import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import apiInstance from "../../api/api";

export const fetchCategories = createAsyncThunk(
  "category/fetchCategories",
  async () => {
    try {
      const { data } = await apiInstance.get("/categories");
      return data.data;
    } catch (error) {
        error.response?.data?.message || "Failed to fetch categories"
    }
  }
);

export const createCategory = createAsyncThunk(
  "category/createCategory",
  async (categoryData) => {
    try {
      const { data } = await apiInstance.post("/categories", categoryData);
      return data.data;
    } catch (error) {
        error.response?.data?.message || "Failed to create category"
    }
  }
);

const categorySlice = createSlice({
  name: "category",
  initialState: {
    categories: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCategories.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.loading = false;
        state.categories = action.payload;
      })
      .addCase(fetchCategories.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default categorySlice.reducer;