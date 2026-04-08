import type { types } from "./types.type";
 
 export type PokemonDetail = {
    id: number;
    number: string;
    name: string;
    image: string;
    types: types[];
    height: string;
    weight: string;
    category: string;
    abilities: string[];
    gender: string;
    stats: Stats;
    weaknesses: types[];
    description: string;
  };
  
  type Stats = {
    hp: number;
    attack: number;
    defense: number;
    spAttack: number;
    spDefense: number;
    speed: number;
  };