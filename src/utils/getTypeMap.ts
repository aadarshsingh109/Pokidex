const TYPE_MAP_KEY = "pokemon_type_map";


const allTypes = [
  "fire", "water", "grass", "electric", "psychic",
  "ice", "dragon", "dark", "fairy", "normal",
  "fighting", "flying", "poison", "ground", "rock",
  "bug", "ghost", "steel"
];

export const getTypeMap = async (): Promise<Record<string, string[]>> => {
  const cached = localStorage.getItem(TYPE_MAP_KEY);



  if (cached) {
    return JSON.parse(cached);
  }

  
  const typeMap: Record<string, string[]> = {};
  await Promise.all(
    allTypes.map(async (type) => {
      const res = await fetch(`https://pokeapi.co/api/v2/type/${type}`);
      const data = await res.json();
      data.pokemon.forEach(({ pokemon }: { pokemon: { name: string } }) => {
        if (!typeMap[pokemon.name]) typeMap[pokemon.name] = [];
        typeMap[pokemon.name].push(type);
      });
    })
  );

  
  localStorage.setItem(TYPE_MAP_KEY, JSON.stringify(typeMap));
  

  return typeMap;
};