import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

interface PokemonDetail {
  id: number;
  name: string;
  gifUrl: string;
  types: { name: string }[];
  abilities: string[];
  stats: {
    hp: number;
    atk: number;
    def: number;
    spatk: number;
    spdef: number;
    speed: number;
  };

  radarData: { stat: string; value: number }[];
  height: string;
  weight: string;
  category: string;
  description: string;
  gender: string;
  primaryTypeName: string;
  weaknesses: { name: string }[];
  relatedPokemon: { name: string; url: string }[];
}

export const fetchPokemonDetails = createAsyncThunk(
  "details/fetch",
  async (id: number) => {
    const CACHE_KEY = `pokemon_details_${id}`;
    const cached = localStorage.getItem(CACHE_KEY);
    if (cached) return JSON.parse(cached) as PokemonDetail;

    const [pokemonRes, speciesRes] = await Promise.all([
      fetch(`https://pokeapi.co/api/v2/pokemon/${id}`),
      fetch(`https://pokeapi.co/api/v2/pokemon-species/${id}`),
    ]);

    const pokemon = await pokemonRes.json();
    const species = await speciesRes.json();

    const primaryTypeName: string = pokemon.types[0]?.type?.name ?? "";

    const typeRes = await fetch(
      `https://pokeapi.co/api/v2/type/${primaryTypeName}`,
    );
    const typeData = await typeRes.json();

    const result: PokemonDetail = {
      id,
      name: pokemon.name,
      gifUrl:
        pokemon.sprites?.other?.showdown?.front_default ??
        pokemon.sprites?.versions?.["generation-v"]?.["black-white"]?.animated
          ?.front_default ??
        pokemon.sprites?.front_default,
      types: pokemon.types.map((t: { type: { name: string } }) => ({
        name: t.type.name,
      })),
      abilities: pokemon.abilities.map(
        (a: { ability: { name: string } }) => a.ability.name,
      ),
      stats: pokemon.stats.reduce(
        (
          acc: Record<string, number>,
          curr: {
            base_stat: number;
            stat: {
              name: string;
              url: string;
            };
          },
        ) => {
          const key: string = curr.stat.name;
          if (key) {
            acc[key] = curr.base_stat;
          }
          return acc;
        },
        { },
      ),

      radarData: pokemon.stats.map(
        (s: { base_stat: number; stat: { name: string } }) => ({
          stat: s.stat.name,
          value: s.base_stat,
        }),
      ),
      height: `${(pokemon.height / 10).toFixed(1)} m`,
      weight: `${(pokemon.weight / 10).toFixed(1)} kg`,
      category:
        species.genera?.find(
          (g: { genus: string; language: { name: string } }) =>
            g.language.name === "en",
        )?.genus ?? "Unknown",
      description:
        species.flavor_text_entries
          ?.find(
            (f: { flavor_text: string; language: { name: string } }) =>
              f.language.name === "en",
          )
          ?.flavor_text?.replace(/\f/g, " ") ?? "No description available.",
      gender: (() => {
        const rate: number = species.gender_rate ?? -1;
        if (rate === -1) return "Genderless";
        if (rate === 8) return "Female only";
        if (rate === 0) return "Male only";
        return "Male / Female";
      })(),
      primaryTypeName,
      weaknesses:
        typeData.damage_relations?.double_damage_from?.map(
          (t: { name: string; url: string }) => ({ name: t.name }),
        ) ?? [],
      relatedPokemon: typeData.pokemon
        .filter(
          (p: { pokemon: { name: string; url: string } }) =>
            p.pokemon.name !== pokemon.name,
        )
        .slice(0, 4)
        .map((p: { pokemon: { name: string; url: string } }) => p.pokemon),
    };

    localStorage.setItem(CACHE_KEY, JSON.stringify(result));
    return result;
  },
);

const detailsSlice = createSlice({
  name: "details",
  initialState: {
    data: null as PokemonDetail | null,
    isLoading: false,
    error: null as string | null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchPokemonDetails.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchPokemonDetails.fulfilled, (state, action) => {
        state.data = action.payload;
        state.isLoading = false;
      })
      .addCase(fetchPokemonDetails.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message ?? "Failed to fetch details";
      });
  },
});

export default detailsSlice.reducer;
