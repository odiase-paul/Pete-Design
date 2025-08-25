import React from "react";

const NavItem = ({
  icon,
  text,
  isOpen,
  setIsActive,
  isActive,
  setMobileMenu,
}) => {
  const activeItem = isActive === text;
  return (
    <li
      onClick={() => {
        setIsActive(text);
        setMobileMenu(false);
      }}
      className={`flex items-center gap-3 text-[12px] text-gray-text hover:text-[#fff] hover:border-b-2 hover:border-gray-text p-2.5 m-0.5 me-2 ms-2 rounded-lg cursor-pointer transition-transform duration-200 hover:scale-103 max-md:px-10 max-md:text-[min(5vw,20px)] font-semibold ${
        activeItem
          ? "text-white border-b-2 border-gray-text bg-gradient-to-r from-dark-left to-gray-right scale-103"
          : ""
      }`}
    >
      {icon}
      {isOpen && <span className="tracking-wider font-normal">{text}</span>}
    </li>
  );
};

export default NavItem;
