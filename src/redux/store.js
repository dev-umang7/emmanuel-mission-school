import { configureStore } from "@reduxjs/toolkit";
import { EmReducer } from "./EmSlice";

export const store = configureStore({
  reducer: {
    em: EmReducer,
  },
});
