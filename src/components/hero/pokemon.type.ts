import type { types } from "../../pages/details/types.type";

export type Pokemon = {
  id: number;
  number: string;
  name: string;
  types: types[];
  image: string;
};