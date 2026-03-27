import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import { getRecipes, type Recipe } from "@/shared/api/recipesApi";
import type { RootState } from "@/app/store";

export type RecipesState = {
  items: Recipe[];
  total: number;
  status: "idle" | "loading" | "succeeded" | "failed";
  error: string | null;

  // Query state (intentionally basic)
  query: string;
  page: number;
  pageSize: number;

  // NOTE: Advanced interview challenges are intentionally NOT implemented:
  // - URL sync (Router query params)
  // - request cancellation / stale response protection
  // - server-side search / sorting
  // - normalized entities caching
};

const searchQuery = new URLSearchParams(window.location.search);

const initialState: RecipesState = {
  items: [],
  total: 0,
  status: "idle",
  error: null,
  query: searchQuery.get("q") || "",
  page: Number(searchQuery.get("page")) || 1,
  pageSize: 10,
};

export const loadRecipes = createAsyncThunk(
  "recipes/load",
  async (_, { getState }) => {
    const state = getState() as RootState;
    const { page, pageSize, query } = state.recipes;
    const skip = (page - 1) * pageSize;
    const limit = pageSize;
    return await getRecipes({ limit, skip, q: query });
  },
);

const slice = createSlice({
  name: "recipes",
  initialState,
  reducers: {
    setQuery(state, action: PayloadAction<string>) {
      searchQuery.set("q", action.payload);
      window.history.replaceState(null, "", `?${searchQuery.toString()}`);

      state.query = action.payload;
      state.page = 1;
    },
    setPage(state, action: PayloadAction<number>) {
      searchQuery.set("page", action.payload.toString());
      window.history.replaceState(null, "", `?${searchQuery.toString()}`);

      state.page = action.payload;
    },
    setPageSize(state, action: PayloadAction<number>) {
      state.pageSize = action.payload;
      state.page = 1;
    },
  },
  extraReducers: (b) => {
    b.addCase(loadRecipes.pending, (state) => {
      state.status = "loading";
      state.error = null;
    });
    b.addCase(loadRecipes.fulfilled, (state, action) => {
      state.status = "succeeded";
      state.items = action.payload.recipes;
      state.total = action.payload.total;
    });
    b.addCase(loadRecipes.rejected, (state, action) => {
      state.status = "failed";
      state.error = action.error.message ?? "Request failed";
    });
  },
});

export const recipesReducer = slice.reducer;
export const recipesActions = slice.actions;

// Basic selector: apply client-side search (simple, no debounce required here).
export const selectVisibleRecipes = (state: RootState) => {
  return state.recipes.items;
};
