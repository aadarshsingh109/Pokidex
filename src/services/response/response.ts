// Basic list item
export interface PokemonListItem {
  name: string;
  url: string;
}

// getAllPokemon response
export interface PokemonListResponse {
  results: PokemonListItem[];
}

// getPokemonById response
export interface Pokemon {
  id: number;
  name: string;
  height: number;
  weight: number;
  base_experience: number;

  types: {
    slot: number;
    type: { name: string; url: string };
  }[];

  abilities: {
    ability: { name: string; url: string };
    is_hidden: boolean;
    slot: number;
  }[];

  stats: {
    base_stat: number;
    effort: number;
    stat: { name: string; url: string };
  }[];

  sprites: {
    front_default: string;
    back_default: string;
    other: {
      "official-artwork": {
        front_default: string;
      };
    };
  };
}

// getPokemonSpecies response
export interface PokemonSpecies {
  id: number;
  name: string;
  gender_rate: number;

  genera: {
    genus: string;
    language: { name: string };
  }[];

  flavor_text_entries: {
    flavor_text: string;
    language: { name: string };
    version: { name: string };
  }[];
}

// getType response
export interface PokemonType {
  name: string;
  damage_relations: {
    double_damage_from: { name: string; url: string }[];
    double_damage_to:   { name: string; url: string }[];
    half_damage_from:   { name: string; url: string }[];
    half_damage_to:     { name: string; url: string }[];
    no_damage_from:     { name: string; url: string }[];
    no_damage_to:       { name: string; url: string }[];
  };
  pokemon: {
    pokemon: { name: string; url: string };
  }[];
}