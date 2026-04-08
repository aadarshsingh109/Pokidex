import Button from "../button/Button";
import "../../App.css";
import type { BoxProps } from "./box.type";
import { useNavigate } from "react-router-dom";

const Box = ({ image, number, name, types, isFlex }: BoxProps) => {
  const navigate = useNavigate();
  const id = number.replace("#", "").replace(/^0+/, "");

  return (
    <div onClick={() => navigate(`/details/${id}`)} className="w-full ">
      {isFlex ? (
        <div className=" shadow-sm w-full flex items-center justify-between gap-10 max-md:gap-2 px-8 max-md:px-5  p-3 backdrop-blur-sm rounded-2xl border border-neutral-400 bg-white/90 ">
          <div className="flex items-center justify-start gap-5  max-md:gap-2">
            <h1 className="text-red-700 font-bold  max-md:text-[12px]">
              {number}
            </h1>
            <img
              loading="lazy"
              className="w-9  max-md:w-5 "
              src={image}
              alt=""
              onError={(e) => {
                e.currentTarget.src = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;
              }}
            />

            <h1 className="text-red-400 font-bold text-xl max-md:text-[12px]">
              {name}
            </h1>
          </div>
          <div className="flex justify-start items-center gap-2">
            {types.map((type) => (
              <div key={type.name}>
                <Button type={type.name} color={type.color}></Button>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="card-hover cursor-pointer shadow-md flex flex-col items-center gap-3 p-4 backdrop-blur-sm rounded-2xl border border-neutral-400 bg-white/90 ">
          <img
            loading="lazy"
            className="w-40 h-30"
            src={image}
            style={{ objectFit: "contain" }}
            alt=""
            onError={(e) => {
              e.currentTarget.src = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;
            }}
          />
          <h1 className="text-red-700 font-bold">{number}</h1>
          <h1 className="text-red-400 font-bold text-xl">{name}</h1>
          <div className="flex justify-start items-center gap-2">
            {types.map((type) => (
              <div key={type.name}>
                <Button type={type.name} color={type.color}></Button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Box;
