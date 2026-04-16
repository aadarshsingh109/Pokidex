import { configureStore } from "@reduxjs/toolkit";
import { useDispatch, useSelector } from "react-redux";
import isFlex from "../services/slices/isFlex.ts";
import searchSlice from "../services/slices/search.ts";
import typeMapReducer from "../services/asyncThunk/mapType.ts";
import categorySlice from "../services/slices/category.ts";
import { pokemonApi } from "../services/request/request.ts";
export const store = configureStore({
  reducer: {
    flex: isFlex,
    search: searchSlice,
    types: typeMapReducer,
    category: categorySlice,
    [pokemonApi.reducerPath]: pokemonApi.reducer,
  },

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(pokemonApi.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export const useAppSelector = useSelector.withTypes<RootState>();
export const useAppDispatch = useDispatch.withTypes<AppDispatch>();
