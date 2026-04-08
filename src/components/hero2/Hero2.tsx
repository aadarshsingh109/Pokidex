import { useNavigate } from "react-router-dom";
import type { types } from "../../pages/details/types.type";
import type { Hero2Props } from "./hero2.type";
const Hero2 = ({ primaryColor, name, types, image, number }: Hero2Props) => {
  const navigate = useNavigate();
  return (
    <div className={`${primaryColor} relative overflow-hidden`}>
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "radial-gradient(circle at 70% 50%, white 0%, transparent 60%)",
        }}
      />

      <div className="relative z-10 px-6 pt-5 pb-0 flex items-start justify-between">
        <button
          onClick={() => navigate(-1)}
          className="bg-white/30 hover:bg-white/50 transition text-white font-bold px-4 py-2 rounded-xl text-sm backdrop-blur-sm"
        >
          ← Back
        </button>
        <span className="text-white/70 font-black text-4xl">{number}</span>
      </div>

      <div className="relative z-10 flex flex-col items-center pb-0 pt-2 gap-3">
        <h1 className="text-white font-black text-4xl tracking-tight drop-shadow-lg">
          {name}
        </h1>
        <div className="flex gap-2">
          {types.map((t: types) => (
            <span
              key={t.name}
              className="bg-white/30 text-white text-xs font-bold px-3 py-1 rounded-full backdrop-blur-sm"
            >
              {t.name}
            </span>
          ))}
        </div>
        <img
          src={image}
          alt={name}
          className="w-42 h-42 object-contain drop-shadow-2xl my-2"
        />
      </div>
    </div>
  );
};

export default Hero2;
