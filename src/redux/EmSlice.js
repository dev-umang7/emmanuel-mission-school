import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { clientGET } from "../api/fetchEM";

const initialState = {
  status: "",
  emdata: {
    noteboard: [],
    posts: [],
    spotlight: [],
  },
  error: "",
};

// https://ebe.emmanuelmissionschool.org/wp-json/missionschool/v1/get-all-post/

export const EmFetchData = createAsyncThunk(
  "FETCH/EMDATA",
  clientGET("/wp-json/missionschool/v1/get-all-post/")
);

export const EmSlice = createSlice({
  name: "Emmanuel",
  initialState,
  reducers: {
    increment: (state) => {},
  },

  extraReducers: (builder) => {
    builder.addCase(EmFetchData.pending, (state, action) => {
      console.log("Action is pendind");
    });
    builder.addCase(EmFetchData.fulfilled, (state, action) => {
      const p = action.payload || {};
      state.emdata.noteboard = Array.isArray(p.noteboard) ? p.noteboard : [];
      state.emdata.posts = Array.isArray(p.post) ? p.post : [];
      state.emdata.spotlight = Array.isArray(p.spotlight) ? p.spotlight : [];
      state.status = "success";

      console.log("its in Fetch Events", action.payload);
    });
    builder.addCase(EmFetchData.rejected, (state, action) => {
      console.log("event rejected", action.payload);
      state.status = "failed";
      state.error = action.payload || action.error?.message || "";
    });
  },
});

export const SelectEMhome = (state) => state.em;
export const SelectNoteboard = (state) => state.em.emdata.noteboard ?? [];
export const SelectPosts = (state) => state.em.emdata.posts ?? [];
export const SelectSpotlight = (state) => state.em.emdata.spotlight ?? [];

export const EmReducer = EmSlice.reducer;
