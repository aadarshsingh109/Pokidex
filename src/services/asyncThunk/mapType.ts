
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

const TYPE_MAP_KEY = "pokemon_type_map";
const TYPE_MAP_EXPIRY_KEY = "pokemon_type_map_expiry";
const EXPIRY_DAYS = 7;

const allTypes = [
  "fire", "water", "grass", "electric", "psychic",
  "ice", "dragon", "dark", "fairy", "normal",
  "fighting", "flying", "poison", "ground", "rock",
  "bug", "ghost", "steel"
];

export const fetchTypeMap = createAsyncThunk(
  "typeMap/fetch",
  async () => {
    const cached = localStorage.getItem(TYPE_MAP_KEY);
    const expiry = localStorage.getItem(TYPE_MAP_EXPIRY_KEY);
    const isExpired = !expiry || Date.now() > Number(expiry);

    if (cached && !isExpired) {
      return JSON.parse(cached) as Record<string, string[]>;
    }

    const typeMap: Record<string, string[]> = {};

    await Promise.all(
      allTypes.map(async (type) => {
        const res = await fetch(`https://pokeapi.co/api/v2/type/${type}`);
        const data = await res.json();
        data.pokemon.forEach(({ pokemon }: { pokemon: { name: string } }) => {
          if (!typeMap[pokemon.name]) typeMap[pokemon.name] = [];
          typeMap[pokemon.name].push(type);
        });
      })
    );

    localStorage.setItem(TYPE_MAP_KEY, JSON.stringify(typeMap));
    localStorage.setItem(
      TYPE_MAP_EXPIRY_KEY,
      String(Date.now() + EXPIRY_DAYS * 24 * 60 * 60 * 1000)
    );

    return typeMap;
  }
);

const typeMapSlice = createSlice({
  name: "typeMap",
  initialState: {
    typeMap: {} as Record<string, string[]>,
    isReady: false,
    isLoading: false,
    error: null as string | null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchTypeMap.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchTypeMap.fulfilled, (state, action) => {
        state.typeMap = action.payload;
        state.isReady = true;
        state.isLoading = false;
      })
      .addCase(fetchTypeMap.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message ?? "Failed to fetch type map";
      });
  },
});

export default typeMapSlice.reducer;