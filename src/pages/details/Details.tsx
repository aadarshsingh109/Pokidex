import { useParams } from "react-router-dom";
import Navbar from "../../components/navbar/Navbar";
import Statbar from "../../components/Statbar";
import HexaGraph from "../../components/HexaGraph";
import Hero2 from "../../components/hero2/Hero2";
import Profile from "../../components/profile/Profile";
import { typeColors } from "../../setup/typeColors";
import PokemonCard from "../../components/hero/PokemonCard";
import {
  useGetPokemonByIdQuery,
  useGetPokemonSpeciesQuery,
  useGetPokemonByTypeQuery,
} from "../../services/request/request";

interface FlavorTextEntry {
  flavor_text: string;
  language: { name: string; url?: string };
  version: { name: string; url?: string };
}

interface Genus {
  genus: string;
  language: { name: string; url?: string };
}

const Details = () => {
  const { id } = useParams();

  const { data, isLoading, error } = useGetPokemonByIdQuery(Number(id), {
    skip: !id,
  });

  const { data: speciesData } = useGetPokemonSpeciesQuery(Number(id), {
    skip: !id,
  });

  const primaryTypeName = data?.types[0]?.type.name ?? "";

  const { data: typeData } = useGetPokemonByTypeQuery(primaryTypeName, {
    skip: !primaryTypeName,
  });



  if (isLoading)
    return (
      <div className="flex items-center justify-center h-screen text-gray-500 text-xl">
        Loading...
      </div>
    );

  if (error || !data)
    return (
      <div className="flex items-center justify-center h-screen text-gray-500 text-xl">
        Pokémon not found
      </div>
    );

  const types = data.types.map((t) => ({
    name: t.type.name,
    color: typeColors[t.type.name] ?? "bg-gray-400",
  }));

  const primaryColor = typeColors[primaryTypeName] ?? "bg-gray-400";
  const number = `#${String(data.id).padStart(3, "0")}`;

  const weaknesses: { name: string; color: string }[] =
    typeData?.damage_relations?.double_damage_from?.map((t) => ({
      name: t.name,
      color: typeColors[t.name] ?? "bg-gray-400",
    })) ?? [];

  const description =
    speciesData?.flavor_text_entries
      ?.find((f: FlavorTextEntry) => f.language.name === "en")
      ?.flavor_text.replace(/[\n\f\r]/g, " ") || "No description available.";

  const category =
    speciesData?.genera?.find((g: Genus) => g.language.name === "en")?.genus ||
    "Unknown";

  const gender =
    speciesData?.gender_rate === -1 ? "Genderless" : "Male / Female";

  const abilities = data.abilities.map((a) => a.ability.name);

  const radarData = data.stats.map((s) => ({
    subject: s.stat.name,
    value: s.base_stat,
    fullMark: 255,
  }));

  const relatedPokemon =
    typeData?.pokemon
      ?.filter((p) => p.pokemon.name !== data.name)
      .slice(0, 4)
      .map((p) => p.pokemon) ?? [];

  return (
    <>
      <Navbar id={id} />
      <div className="min-h-screen bg-neutral-100">
        <Hero2
          primaryColor={primaryColor}
          number={number}
          name={data.name}
          types={types}
          image={
            data.sprites?.other?.["official-artwork"]?.front_default ||
            data.sprites?.front_default
          }
        />

        <div className="px-5 py-6 max-w-4xl mx-auto space-y-5">
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-neutral-200">
            <p className="text-gray-600 text-sm leading-relaxed italic">
              "{description}"
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <Profile
              pokemon={{
                height: `${data.height / 10} m`,
                weight: `${data.weight / 10} kg`,
                category: category,
                gender: gender,
              }}
              abilities={abilities}
              weaknesses={weaknesses}
            />

            <div className="bg-white rounded-2xl p-5 shadow-sm border border-neutral-200 flex flex-col items-center">
              <h2 className="font-black text-gray-800 text-lg self-start mb-3">
                Stats Radar
              </h2>
              <HexaGraph data={radarData} />
            </div>
          </div>

          <div className="bg-white rounded-2xl p-5 shadow-sm border border-neutral-200 space-y-3">
            <h2 className="font-black text-gray-800 text-lg">Base Stats</h2>
            {data.stats.map((s) => (
              <Statbar
                key={s.stat.name}
                label={s.stat.name}
                value={s.base_stat}
              />
            ))}
          </div>

          {relatedPokemon.length > 0 && (
            <div>
              <h2 className="font-black text-gray-800 text-lg mb-3">
                Related Pokémon
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {relatedPokemon.map((p) => (
                  <PokemonCard
                    key={p.name}
                    name={p.name}
                    url={p.url}
                    isFlex={false}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Details;
