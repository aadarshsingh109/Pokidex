export const POKEMON_URLS = {
  getAllPokemon:    'pokemon?limit=1024',
  getPokemonById:  (id: number | string) => `pokemon/${id}`,
  getType:         (type: string) => `type/${type}`,
  getSpecies:      (id: number) => `pokemon-species/${id}`,
};