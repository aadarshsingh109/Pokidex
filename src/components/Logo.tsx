import image from "../assets/images/Pokeball-PNG-Photo-Image.png";
import { useNavigate } from "react-router-dom";
const Logo = () => {
  const Navigate = useNavigate();
  return (
    <div
      onClick={() => Navigate(`/`)}
      className="flex justify-center gap-1 items-center bg-red-700 cursor-pointer "
    >
      <img className="h-20 max-sm:h-11" src={image} alt="" />
      <h1 className="text-yellow-400 font-extrabold indie-flower-regular text-3xl max-sm:text-xl font-serif text-shadow-md text-shadow-black">
        <span className="font-extrabold indie-flower-regular text-3xl max-sm:text-xl font-serif text-shadow-md text-shadow-black text-white">
          Pokie
        </span>
        Dex
      </h1>
    </div>
  );
};

export default Logo;
