import React from "react";
import logo from "../assets/logo.png";
import { FaArrowRight } from "react-icons/fa6";

const navItems = ["About Me", "Portfolio", "Services", "Blog"];
const Navbar = () => {
  return (
    <>
      <header className="w-full h-14">
        <nav className="flex justify-between mx-6 items-center h-full">
          <div className="left flex items-center h-full">
            <div className="logo h-9 w-9 mr-12">
              <img
                src={logo}
                alt="logo"
                className="w-full h-full mix-blend-multiply"
              />
            </div>
            <ul className="navitems flex gap-5 text-primary text-base">
              {navItems.map((item, index) => (
                <li
                  key={index}
                  className="cursor-pointer hover:text-black hover:text-sm hover:scale-95 duration-300 ease-in-out"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="right flex items-center justify-center">
            <button className="flex items-center justify-center cursor-pointer hover:text-black hover:text-sm hover:scale-95 duration-300 ease-in-out">
              <span className="mr-1 border-b-2 border-black">Hire me</span>
              <FaArrowRight className="transform -rotate-45" />
            </button>
          </div>
        </nav>
      </header>
    </>
  );
};

export default Navbar;
