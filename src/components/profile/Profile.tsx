import type { types } from "../../pages/details/types.type";
type ProfileProps = {
  pokemon: {
    height: string;
    weight: string;
    category: string;
    gender: string;
  };
  abilities: string[];
  weaknesses: types[];
};
const Profile = ({ pokemon, abilities, weaknesses }: ProfileProps) => {
  const labels = [
    { label: "Height", value: pokemon.height },
    { label: "Weight", value: pokemon.weight },
    { label: "Category", value: pokemon.category },
    { label: "Gender", value: pokemon.gender },
  ];
  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm border border-neutral-200 space-y-4">
      <h2 className="font-black text-gray-800 text-lg">Profile</h2>
      <div className="grid grid-cols-2 gap-3 text-sm">
        {labels.map(({ label, value }) => (
          <div key={label} className="bg-neutral-50 rounded-xl p-3">
            <p className="text-xs text-gray-400 font-semibold uppercase tracking-wide">
              {label}
            </p>
            <p className="font-bold text-gray-800 mt-0.5">{value}</p>
          </div>
        ))}
      </div>

      <div>
        <p className="text-xs text-gray-400 font-semibold uppercase tracking-wide mb-2">
          Abilities
        </p>
        <div className="flex gap-2 flex-wrap">
          {abilities.map((a) => (
            <span
              key={a}
              className="bg-neutral-100 text-gray-700 text-xs font-bold px-3 py-1 rounded-full"
            >
              {a}
            </span>
          ))}
        </div>
      </div>

      <div>
        <p className="text-xs text-gray-400 font-semibold uppercase tracking-wide mb-2">
          Weaknesses
        </p>
        <div className="flex gap-2 flex-wrap">
          {weaknesses.map((w) => (
            <span
              key={w.name}
              className={`${w.color} text-white text-xs font-bold px-3 py-1 rounded-full`}
            >
              {w.name}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Profile;
