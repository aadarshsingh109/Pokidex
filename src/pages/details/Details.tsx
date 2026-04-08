import { useParams } from "react-router-dom";
import { useEffect } from "react";
import Navbar from "../../components/navbar/Navbar";
import Statbar from "../../components/Statbar";
import HexaGraph from "../../components/HexaGraph";
import Hero2 from "../../components/hero2/Hero2";
import Profile from "../../components/profile/Profile";
import { typeColors } from "../../setup/typeColors";
import PokemonCard from "../../components/hero/PokemonCard";
import { useAppDispatch, useAppSelector } from "../../setup/store";
import { fetchPokemonDetails } from "../../services/asyncThunk/idData.ts";

const Details = () => {
  const { id } = useParams();
  const dispatch = useAppDispatch();
  const { data, isLoading, error } = useAppSelector((state) => state.details);
  const typeMap = useAppSelector((state) => state.types.typeMap);
  console.log(data);

  useEffect(() => {
    if (id) dispatch(fetchPokemonDetails(Number(id)));
  }, [id, dispatch]);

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
    name: t.name,
    color: typeColors[t.name] ?? "bg-gray-400",
  }));

  const primaryColor = typeColors[data.primaryTypeName] ?? "bg-gray-400";
  const number = `#${String(id).padStart(3, "0")}`;

  const weaknesses = data.weaknesses.map((t) => ({
    name: t.name,
    color: typeColors[t.name] ?? "bg-gray-400",
  }));

  return (
    <>
      <Navbar id={id} />
      <div className="min-h-screen bg-neutral-100">
        <Hero2
          primaryColor={primaryColor}
          number={number}
          name={data.name}
          types={types}
          image={data.gifUrl}
        />

        <div className="px-5 py-6 max-w-4xl mx-auto space-y-5">
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-neutral-200">
            <p className="text-gray-600 text-sm leading-relaxed italic">
              "{data.description}"
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <Profile
              pokemon={{
                height: data.height,
                weight: data.weight,
                category: data.category,
                gender: data.gender,
              }}
              abilities={data.abilities}
              weaknesses={weaknesses}
            />

            <div className="bg-white rounded-2xl p-5 shadow-sm border border-neutral-200 flex flex-col items-center">
              <h2 className="font-black text-gray-800 text-lg self-start mb-3">
                Stats Radar
              </h2>
              <HexaGraph data={data.radarData} />
            </div>
          </div>

          <div className="bg-white rounded-2xl p-5 shadow-sm border border-neutral-200 space-y-3">
            <h2 className="font-black text-gray-800 text-lg">Base Stats</h2>
            {Object.entries(data.stats).map(([key, value]) => (
              <Statbar key={key} label={key} value={value} />
            ))}
          </div>

          {data.relatedPokemon.length > 0 && (
            <div>
              <h2 className="font-black text-gray-800 text-lg mb-3">
                Related Pokémon
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {data.relatedPokemon.map((p) => (
                  <PokemonCard
                    key={p.name}
                    name={p.name}
                    url={p.url}
                    isFlex={false}
                    types={typeMap[p.name] ?? []}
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
