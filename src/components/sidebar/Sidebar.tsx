import "../../App.css";
import Button from "../button/Button.tsx";
import { typeColors } from "../../setup/typeColors.ts";
import type { SidebarProps } from "./sidebar.type.ts";

const Sidebar = ({ isMobile = false }: SidebarProps) => {
  return (
    <div
      className={
        isMobile
          ? "flex flex-col"
          : "flex flex-col w-50 max-md:w-30 h-screen max-sm:hidden"
      }
    >
      <div className="flex-1 w-full">
        <div
          className={`${
            isMobile
              ? `bg-white shadow-xl rounded-xl w-32 max-h-92 overflow-y-auto hide-scrollbar flex flex-col items-center gap-2 py-3`
              : `flex flex-col items-end gap-3 py-7 w-full`
          }`}
        >
          {Object.entries(typeColors).map(([type, color]) => (
            <Button
              key={type}
              type={type}
              color={color}
              side={true}
              isMobile={isMobile}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
