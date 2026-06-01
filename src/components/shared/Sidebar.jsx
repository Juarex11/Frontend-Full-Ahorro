import React, { useState, useEffect } from "react";
import { useLocation, Link } from "react-router-dom";
import { RiHome6Line } from "react-icons/ri";
import { BsShieldCheck } from "react-icons/bs";
import { FaBook } from "react-icons/fa";

const Sidebar = ({ showMenu, darkMode }) => {
  const location = useLocation();
  const [active, setActive] = useState("/home");

  useEffect(() => {
    setActive(location.pathname);
  }, [location.pathname]);

  const bgSidebar = "bg-[#141414]";
  const bgItemHover = darkMode ? "hover:bg-[#262837]" : "hover:bg-gray-100";
const iconColor = "text-white";
const bgActive = "bg-red-600/25";

const bgButtonActive = "bg-red-600 text-white";

  const menuItems = [
    { path: "/home", icon: <RiHome6Line className="text-2xl" />, label: "Inicio" },
    { path: "/politicas", icon: <BsShieldCheck className="text-2xl" />, label: "Políticas" },
    { path: "/terminos", icon: <FaBook className="text-2xl" />, label: "Términos" },
  ];

  return (
    <div
      className={`${bgSidebar} fixed lg:left-0 top- w-28 h-full flex flex-col justify-between py-16 z-50 transition-all ${
        showMenu ? "left-0" : "-left-full"
      }`}
    >
      <div>
        <ul className="pl-4 flex flex-col gap-6">
          {menuItems.map((item, index) => {
            const isActive = active === item.path;
            return (
              <li
                key={index}
                className={`relative p-4 rounded-tl-xl rounded-bl-xl group transition-colors cursor-pointer ${
                  isActive ? bgActive : bgItemHover
                }`}
                onClick={() => setActive(item.path)}
              >
                <div className="relative flex justify-center">
                  <Link
                    to={item.path}
                    className={`flex justify-center items-center p-4 rounded-xl transition-colors ${
                      isActive
                        ? `${bgButtonActive}`
                        : `group-hover:bg-red-600 ${iconColor} group-hover:text-white`
                    }`}
                  >
                    {item.icon}
                  </Link>

                  <span
                    className="absolute top-full left-1/2 -translate-x-1/2 mt-2 opacity-0 group-hover:opacity-100
                    bg-red-600 text-white text-xs px-2 py-1 rounded-md transition-all duration-200
                    translate-y-2 group-hover:translate-y-0 whitespace-nowrap"
                  >
                    {item.label}
                  </span>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
};

export default Sidebar;
