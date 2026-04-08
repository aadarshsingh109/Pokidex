import { configureStore } from "@reduxjs/toolkit";
import { useDispatch, useSelector } from "react-redux";
import isFlex from "../services/slices/isFlex.ts";
import searchSlice from "../services/slices/search.ts";
import allPokemonReducer from "../services/asyncThunk/allData.ts";
import typeMapReducer from "../services/asyncThunk/mapType.ts";
import detailsReducer from "../services/asyncThunk/idData.ts";
import categorySlice from'../services/slices/category.ts'

export const store = configureStore({
  reducer: {
    flex: isFlex,
    search: searchSlice,
    allPokemon: allPokemonReducer,
    types: typeMapReducer,
    details: detailsReducer,
    category: categorySlice
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export const useAppSelector = useSelector.withTypes<RootState>();
export const useAppDispatch = useDispatch.withTypes<AppDispatch>();