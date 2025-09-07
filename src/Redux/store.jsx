import { configureStore } from "@reduxjs/toolkit";
import postsReducer from "./slice/Crud";

export const store = configureStore({
  reducer: {
    posts: postsReducer,
  },
});
