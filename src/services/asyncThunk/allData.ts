import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
const ALL_POKEMON_KEY = "all_pokemon";
export const fetchAllPokemon = createAsyncThunk("/fetch", async () => {
  const cached = localStorage.getItem(ALL_POKEMON_KEY);
  if (cached) {
    return JSON.parse(cached) as { name: string; url: string }[];
  }

  const res = await fetch("https://pokeapi.co/api/v2/pokemon?limit=1302");
  const data = await res.json();

  localStorage.setItem(ALL_POKEMON_KEY, JSON.stringify(data.results));

  return data.results as { name: string; url: string }[];
});

const allPokemonSlice = createSlice({
  name: "allPokemon",
  initialState: {
    list: [] as { name: string; url: string }[],
    isReady: false,
    isLoading: false,
    error: null as string | null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchAllPokemon.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchAllPokemon.fulfilled, (state, action) => {
        state.list = action.payload;
        state.isReady = true;
        state.isLoading = false;
      })
      .addCase(fetchAllPokemon.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message ?? "Failed to fetch pokemon";
      });
  },
});

export default allPokemonSlice.reducer;
