import { useState, useMemo } from "react";
import useBreakpoint from "../../hooks/useBreakpoint.ts";
import Sidebar from "../sidebar/Sidebar.tsx";
import PokemonCard from "./PokemonCard.tsx";
import { useAppSelector, useAppDispatch } from "../../setup/store.ts";
import { useParams } from "react-router-dom";
import { setFalse } from "../../services/slices/category.ts";
import { useGetAllPokemonQuery, useGetPokemonByTypeQuery } from "../../services/request/request.ts";

const Hero = () => {
  const { type } = useParams();
  const dispatch = useAppDispatch();
  const search = useAppSelector((state) => state.search.search);
  const isFlex = useAppSelector((state) => state.flex.isFlex);
  const { isXsm } = useBreakpoint();
  const [showTypes, setShowTypes] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [currentType, setCurrentType] = useState(type);

  const { data: pokemonResponse, isSuccess: isReady } = useGetAllPokemonQuery();

  const hasTypeFilter = !!type && type !== "all";
  const { data: typeData } = useGetPokemonByTypeQuery(type!, {
    skip: !hasTypeFilter,
  });

  const itemsPerPage = 20;

  const startIndex = (currentPage - 1) * itemsPerPage;
  if (type !== currentType) {
    setCurrentType(type);
    setCurrentPage(1);
  }

  const typePokemonNames = useMemo(() => {
    if (!typeData) return new Set<string>();
    return new Set(typeData.pokemon.map((p) => p.pokemon.name));
  }, [typeData]);

  const rawList = useMemo(() => {
    const allData = pokemonResponse?.results ?? [];
    if (search) {
      return allData.filter((p: { name: string; url: string }) =>
        p.name.toLowerCase().includes(search),
      );
    }
    if (!hasTypeFilter) {
      return allData;
    }
    return allData.filter((p: { name: string; url: string }) =>
      typePokemonNames.has(p.name),
    );
  }, [pokemonResponse, search, hasTypeFilter, typePokemonNames]);

  const visibleList = rawList.slice(startIndex, startIndex + itemsPerPage);
  const totalPages = Math.ceil(rawList.length / itemsPerPage);

  if (!isReady) return <p className="p-8 text-lg">Loading Pokemon...</p>;

  return (
    <div
      className="pt-5 pb-5 w-full h-full bg-neutral-300 relative"
      onClick={() => setShowTypes(false)}
    >
      <div className="relative sm:hidden">
        <div onClick={() => setShowTypes(!showTypes)} className="pl-8">
          <button
            onClick={(e) => {
              e.stopPropagation();
              setShowTypes(!showTypes);
            }}
            className="px-3 w-30 py-1 rounded-2xl flex justify-center items-center bg-white/90 cursor-pointer"
          >
            Typessss
          </button>
          {showTypes && (
            <div className="absolute z-50 top-full mt-2">
              <Sidebar isMobile={true} />
            </div>
          )}
        </div>
      </div>

      {rawList.length > 0 ? (
        <div
          className={`${
            isFlex
              ? `flex flex-col items-start justify-start`
              : `grid ${isXsm ? `grid-cols-1` : `grid-cols-5 max-2xl:grid-cols-4 max-xl:grid-cols-3 max-lg:grid-cols-2`}`
          } gap-5 pt-5 px-8 pb-6 w-full bg-neutral-300 overflow-visible`}
        >
          {visibleList.map((p: { name: string; url: string }) => (
            <PokemonCard
              key={p.name}
              name={p.name}
              url={p.url}
              isFlex={isFlex}
            />
          ))}

          {rawList.length > itemsPerPage && (
            <div className="flex justify-center items-center gap-3 w-full py-6 col-span-full">
              <button
                onClick={() => {
                  dispatch(setFalse());
                  setCurrentPage((p) => Math.max(1, p - 1));
                }}
                disabled={currentPage === 1}
                className="px-3 py-2 bg-red-700 text-white rounded-2xl disabled:opacity-40"
              >
                prev
              </button>

              <button className="px-5 py-2 bg-white text-black rounded-2xl">
                {`${currentPage} / ${totalPages}`}
              </button>

              <button
                onClick={() => {
                  setCurrentPage((p) => Math.min(totalPages, p + 1));
                }}
                disabled={currentPage === totalPages}
                className="px-3 py-2 bg-red-700 text-white rounded-2xl disabled:opacity-40"
              >
                next
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="text-6xl mb-4">🚫</div>
          <h2 className="text-2xl font-bold text-neutral-600">
            No such Pokémons
          </h2>
          <p className="text-neutral-500 mt-2">
            It seems there are no{" "}
            <span className="font-bold text-red-500">{type}</span> types in your
            collection.
          </p>
        </div>
      )}
      <footer className="w-full text-center py-3 flex justify-center items-center gap-3 bg-neutral-300">
        <span className="text-md">Made by Aadarsh :D</span>
        <button className="cursor-pointer">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
            <circle cx="12" cy="12" r="4" />
            <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
          </svg>
        </button>
      </footer>
    </div>
  );
};

export default Hero;
