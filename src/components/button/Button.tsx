import { useState } from "react";
import type { ButtonProps } from "./button.type";
import { useNavigate } from "react-router-dom";
import { useAppDispatch } from "../../setup/store";
import { setTrue } from "../../services/slices/category.ts";

const Button = ({ type, color, side, isMobile = false }: ButtonProps) => {
  const [hovered, setHovered] = useState(false);
  const dispatch = useAppDispatch();

  const navigate = useNavigate();
  return (
    <div>
      <button
        onClick={() => {
          navigate(type === "all" ? `/` : `/type/${type}`);
          dispatch(setTrue());
        }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={
          side && !isMobile
            ? {
                paddingRight: hovered
                  ? window.innerWidth < 768
                    ? "3rem"
                    : "7rem"
                  : window.innerWidth < 768
                    ? "1.5rem"
                    : "2.5rem",
                transition: "padding-right 0.3s ease",
              }
            : {}
        }
        className={`${color} border-b-3 border-black/80 text-white font-bold py-2 max-md:py-1 max-md:text-[12px]  ${
          side
            ? `${isMobile ? `px-4` : `rounded-r-none pl-4`} rounded-2xl cursor-pointer`
            : `rounded-2xl px-4 max-md:px-2`
        }`}
      >
        {type.charAt(0).toUpperCase() + type.slice(1)}
      </button>
    </div>
  );
};

export default Button;
