import Box from "../box/Box.tsx";
import { typeColors } from "../../setup/typeColors.ts";
import { useAppSelector } from "../../setup/store.ts";
import { useGetPokemonByIdQuery } from "../../services/request/request.ts";

type PokemonCardProps = {
  name: string;
  url: string;
  isFlex: boolean;
  types?: string[];
};

const PokemonCard = ({ name, url, types }: PokemonCardProps) => {
  const isFlex = useAppSelector((state) => state.flex.isFlex);
  const id = url.split("/").filter(Boolean).pop()!;

  const { data } = useGetPokemonByIdQuery(id);

  const resolvedTypes = types ?? data?.types.map((t) => t.type.name) ?? [];
  const mappedTypes = resolvedTypes.map((t) => ({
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
