
const ALL_POKEMON_KEY = "all_pokemon";


export const getAllPokemon = async (): Promise<{ name: string; url: string }[]> => {
  const cached = localStorage.getItem(ALL_POKEMON_KEY);
  

  if (cached ) {
    return JSON.parse(cached);
  }

  const res = await fetch("https://pokeapi.co/api/v2/pokemon?limit=1302");
  const data = await res.json();

  localStorage.setItem(ALL_POKEMON_KEY, JSON.stringify(data.results));
  

  return data.results;
};