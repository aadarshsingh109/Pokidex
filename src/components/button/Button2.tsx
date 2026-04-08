import { useNavigate } from "react-router-dom";
import type { Button2Props } from "./button2.type";

const Button2 = ({ id, sign, prev }: Button2Props) => {
  const navigate = useNavigate();
  function idd(id: number) {
    if (id < 1 || id > 1024) {
      return "##";
    } else {
      return id;
    }
  }
  return (
    <button
      disabled={id === 0 || id === 1024}
      className="flex justify-center items-center px-4 py-2 bg-amber-400 border-2  max-xl:px-1.5 max-xl:py-1 max-sm:px-1 max-sm:py-0.5  border-black"
    >
      {prev ? (
        <div
          onClick={() => navigate(`/details/${id}`)}
          className=" indie-flower-regular text-2xl  max-xl:text-[16px] max-sm:text-[14px]"
        >
          <span className="indie-flower-regular text-2xl max-xl:text-[16px] max-sm:text-[14px]">
            {sign}
          </span>{" "}
          #{idd(id)}
        </div>
      ) : (
        <div
          onClick={() => navigate(`/details/${id}`)}
          className="indie-flower-regular text-2xl  max-xl:text-[16px] max-sm:text-[14px]"
        >
          #{idd(id)}{" "}
          <span className="indie-flower-regular text-2xl max-xl:text-[16px] max-sm:text-[14px]">
            {sign}
          </span>
        </div>
      )}
    </button>
  );
};

export default Button2;
