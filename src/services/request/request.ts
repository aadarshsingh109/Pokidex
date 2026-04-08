import { POKEMON_URLS } from "../urls/urls";
import { baseQuery } from "../apiClient/apiClient";
import type { Pokemon, PokemonListResponse, PokemonType, PokemonSpecies } from "../response/response";
import { createApi } from "@reduxjs/toolkit/query/react";

export const pokemonApi = createApi({
  reducerPath: 'pokemonApi',
  baseQuery,
  endpoints: (builder) => ({

    getAllPokemon: builder.query<PokemonListResponse, void>({
      query: () => POKEMON_URLS.getAllPokemon,
    }),

    getPokemonById: builder.query<Pokemon, number | string>({
      query: (id) => POKEMON_URLS.getPokemonById(id),
    }),

    getPokemonByType: builder.query<PokemonType, string>({
      query: (type) => POKEMON_URLS.getType(type),
    }),

    getPokemonSpecies: builder.query<PokemonSpecies, number>({
      query: (id) => POKEMON_URLS.getSpecies(id),
    }),

    getPokemonType: builder.query<PokemonType, string>({
      query: (type) => POKEMON_URLS.getType(type),
    }),  

  }),  
});

export const {
  useGetAllPokemonQuery,
  useGetPokemonByIdQuery,
  useGetPokemonByTypeQuery,
  useGetPokemonSpeciesQuery,
  useGetPokemonTypeQuery,   
} = pokemonApi;