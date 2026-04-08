import flex from "../../assets/images/icons8-list-50.png";
import grid from "../../assets/images/icons8-grid-64.png";
import Logo from "../Logo";
import useBreakpoint from "../../hooks/useBreakpoint";
import "../../App.css";
import Button2 from "../button/Button2";
import type { NavbarProps } from "./navbar.type";
import { useAppDispatch } from "../../setup/store";
import { setTrue, setFalse } from "../../services/slices/isFlex";
import { setSearch } from "../../services/slices/search";
const Navbar = ({ id }: NavbarProps) => {
  const { isSm } = useBreakpoint();
  const dispatch = useAppDispatch();

  return (
    <div className="w-full sticky top-0 z-100">
      {isSm ? (
        <div className=" t-0 w-full flex-1 flex flex-col justify-center items-between gap-2 px-5 py-5 max-md:pt-3  backdrop-blur-sm bg-red-700 ">
          <div className="flex justify-between items-center">
            <Logo />

            {id ? (
              <div className="flex justify-center items-center gap-5">
                <Button2 id={Number(id) - 1} sign={"<"} prev={true}></Button2>
                <Button2 id={Number(id) + 1} sign={">"} prev={false}></Button2>
              </div>
            ) : (
              <div className="flex justify-center items-center gap-5">
                <img
                  style={{ filter: " invert(1)" }}
                  className="h-10 cursor-pointer max-sm:h-7 invert"
                  onClick={() => {
                    dispatch(setTrue());
                  }}
                  src={flex}
                  alt=""
                />

                <img
                  style={{ filter: " invert(1)" }}
                  className="h-10 cursor-pointer max-sm:h-7"
                  onClick={() => {
                    dispatch(setFalse());
                  }}
                  src={grid}
                  alt=""
                />
              </div>
            )}
          </div>
          <div>
            <input
              className="bg-purple-300 py-1 w-full px-2 shrink rounded-2xl  border border-neutral-300 focus:outline-0"
              placeholder="search pokemon"
              type="search"
              name=""
              id=""
              onChange={(e) => dispatch(setSearch(e.target.value))}
            />
          </div>
        </div>
      ) : (
        <div className=" t-0 w-full flex-1 flex justify-between items-center px-5 py-2 max-md:py-2 backdrop-blur-sm bg-red-700 ">
          <Logo />
          <div>
            <input
              className="bg-purple-300 py-2 px-2 max-xl:w-150 max-lg:w-90 max-md:w-60 max-sm:w-50 max-sm:py-0.5 max-sm:px-2  shrink rounded-2xl w-200 border border-neutral-300 focus:outline-0"
              placeholder="search pokemon"
              type="search"
              name=""
              id=""
              onChange={(e) => dispatch(setSearch(e.target.value))}
            />
          </div>
          {id ? (
            <div className="flex justify-center items-center gap-5">
              <Button2 id={Number(id) - 1} sign={"<"} prev={true}></Button2>
              <Button2 id={Number(id) + 1} sign={">"} prev={false}></Button2>
            </div>
          ) : (
            <div className="flex justify-center items-center gap-5">
              <img
                style={{ filter: " invert(1)" }}
                className="h-10 cursor-pointer max-sm:h-7"
                onClick={() => {
                  dispatch(setTrue());
                }}
                src={flex}
                alt=""
              />
              <img
                style={{ filter: " invert(1)" }}
                className="h-10 cursor-pointer max-sm:h-7"
                onClick={() => {
                  dispatch(setFalse());
                }}
                src={grid}
                alt=""
              />
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Navbar;
