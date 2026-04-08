import Box from "../box/Box.tsx";
import { typeColors } from "../../setup/typeColors.ts";
import { useAppSelector } from "../../setup/store.ts";

type PokemonCardProps = {
  name: string;
  url: string;
  isFlex: boolean;
  types?: string[];
};

const PokemonCard = ({ name, url, types }: PokemonCardProps) => {
  const isFlex = useAppSelector((state) => state.flex.isFlex);
  const id = url.split("/").filter(Boolean).pop();

  const mappedTypes = (types ?? []).map((t) => ({
    name: t,
    color: typeColors[t] ?? "bg-gray-400",
  }));

  const image = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/dream-world/${id}.svg`;
  const number = `#${String(id).padStart(3, "0")}`;

  return (
    <Box
      isFlex={isFlex}
      number={number}
      name={name}
      types={mappedTypes}
      image={image}
    />
  );
};

export default PokemonCard;
