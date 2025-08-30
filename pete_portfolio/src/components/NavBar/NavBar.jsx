import { Fragment, useState } from "react";
import profileImage from "/src/assets/profileImage.jpg";
import { AnimatePresence, motion } from "framer-motion";
import NavItem from "./NavItem";

import {
  Home,
  Briefcase,
  Mail,
  Heart,
  Image,
  Calendar,
  ChevronLeft,
  PhoneCall,
} from "lucide-react";
import XIcon from "@mui/icons-material/X";
import InstagramIcon from "@mui/icons-material/Instagram";

import { Link, Outlet } from "react-router-dom";
import { useMediaQuery } from "react-responsive";
const NavBar = () => {
  const [isOpen, setIsOpen] = useState(true);
  const footerDate = new Date().getFullYear();
  const [isActive, setIsActive] = useState("Home");
  const [mobileMenu, setMobileMenu] = useState(false);
  const isDesktop = useMediaQuery({ minWidth: 768 });

  return (
    <Fragment>
      <div className="flex h-screen w-full overflow-hidden">
        <header className="md:hidden max-md:fixed w-full bg-black-trans-2 backdrop-blur-[5px] text-gray-200 flex justify-between items-center p-4 z-40">
          <img
            src={profileImage}
            alt="profile"
            className={`rounded-full ${isOpen ? "w-10 h-10" : "w-10 h-7"}`}
          />
          <h1 className="text-xl font-signature">Pete Design</h1>
          <button
            className="relative w-6 h-4 flex flex-col justify-between transition-all duration-300"
            onClick={() => setMobileMenu(!mobileMenu)}
          >
            <motion.span
              className="block h-0.5 w-6 bg-white rounded origin-center"
              animate={{
                rotate: mobileMenu === true ? 45 : 0,
                y: mobileMenu === true ? 7 : 0,
              }}
              transition={{ duration: 0.3 }}
            ></motion.span>
            <motion.span
              className="block h-0.5 w-6 bg-white rounded origin-center"
              animate={{
                opacity: mobileMenu === true ? 0 : 1,
              }}
              transition={{ duration: 0.2 }}
            ></motion.span>
            <motion.span
              className="block h-0.5 w-6 bg-white rounded origin-center"
              animate={{
                rotate: mobileMenu === true ? -45 : 0,
                y: mobileMenu === true ? -7 : 0,
              }}
              transition={{ duration: 0.3 }}
            ></motion.span>
          </button>
        </header>

        {/* MOBILE NAV ITEMS */}

        <AnimatePresence>
          {mobileMenu && (
            <motion.nav
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2, ease: "easeInOut" }}
              className="md:hidden fixed inset-0 top-15 bg-black text-gray-200 flex flex-col items-center justify-center p-4 space-y-2 overflow-hidden z-40 gap-3"
            >
              <NavItem
                icon={<Home size={18} />}
                text="Home"
                isActive={isActive}
                setIsActive={setIsActive}
                isOpen={true}
                setMobileMenu={setMobileMenu}
              />
              <NavItem
                icon={<Briefcase size={18} />}
                text="Projects"
                isActive={isActive}
                setIsActive={setIsActive}
                isOpen={true}
                setMobileMenu={setMobileMenu}
              />
              <NavItem
                icon={<Mail size={18} />}
                text="Reach Me"
                isActive={isActive}
                setIsActive={setIsActive}
                isOpen={true}
                setMobileMenu={setMobileMenu}
              />
              <p className="text-xs text-gray-500 m-2 px-3 ">GALLERY</p>
              <NavItem
                icon={<Heart size={18} />}
                text="Weddings"
                isActive={isActive}
                setIsActive={setIsActive}
                isOpen={true}
                setMobileMenu={setMobileMenu}
              />
              <NavItem
                icon={<Image size={18} />}
                text="Portraits"
                isActive={isActive}
                setIsActive={setIsActive}
                isOpen={true}
                setMobileMenu={setMobileMenu}
              />
              <NavItem
                icon={<Calendar size={18} />}
                text="Events"
                isActive={isActive}
                setIsActive={setIsActive}
                isOpen={true}
                setMobileMenu={setMobileMenu}
              />
              <div className="mt-6 flex flex-col items-center">
                <p className="text-sm text-gray-400 mb-2">Follow me:</p>
                <div className="flex gap-2">
                  <button className="bg-gray-800 p-2 rounded-lg">
                    <XIcon />
                  </button>
                  <button className="bg-gray-800 p-2 rounded-lg">
                    <InstagramIcon />
                  </button>
                </div>
              </div>
              <div className="text-xs text-gray-500 mt-4 flex flex-col items-center gap-2">
                <p>© {footerDate} Pete Design. All rights reserved.</p>
                <p className="text-[#cac7c7]">Website by Pakh</p>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>

        {/* DESKTOP NAV ITEMS*/}

        <motion.aside
          animate={{ width: isOpen ? 255 : 60 }}
          className="hidden bg-black text-gray-200 md:flex flex-col border-e border-gray-800"
        >
          <div className="flex-1">
            <div
              className={`flex items-center justify-between p-3.5 border-b border-gray-800`}
            >
              {isOpen ? (
                <h1 className="text-xl font-signature">Pete Design</h1>
              ) : (
                <h1 className="font-signature">P D</h1>
              )}
              <button
                onClick={() => setIsOpen(!isOpen)}
                className={`bg-gray-800 p-2 rounded-full z-30 absolute transition-all duration-300 top-10 ${
                  isOpen ? "left-60" : "left-11"
                }`}
              >
                <ChevronLeft
                  size={12}
                  className={`${!isOpen && "rotate-180"} transition-transform`}
                />
              </button>
            </div>
            {/*Desktop Nav Items */}
            <ul
              className={`${
                isOpen ? "" : "justify-center items-center"
              } flex flex-col mt-3`}
            >
              <NavItem
                icon={<Home size={18} />}
                text="Home"
                isOpen={isOpen}
                isActive={isActive}
                setIsActive={setIsActive}
              />
              <NavItem
                icon={<Briefcase size={18} />}
                text="Projects"
                isOpen={isOpen}
                isActive={isActive}
                setIsActive={setIsActive}
              />
              <NavItem
                icon={<Mail size={18} />}
                text="Reach Me"
                isOpen={isOpen}
                isActive={isActive}
                setIsActive={setIsActive}
              />

              {isOpen && (
                <p className="text-xs text-gray-500 px-3 m-2">GALLERY</p>
              )}
              <NavItem
                icon={<Heart size={18} />}
                text="Weddings"
                isOpen={isOpen}
                isActive={isActive}
                setIsActive={setIsActive}
              />
              <NavItem
                icon={<Image size={18} />}
                text="Portraits"
                isOpen={isOpen}
                isActive={isActive}
                setIsActive={setIsActive}
              />
              <NavItem
                icon={<Calendar size={18} />}
                text="Events"
                isOpen={isOpen}
                isActive={isActive}
                setIsActive={setIsActive}
              />
            </ul>
          </div>
          <div className="p-5 border-t border-gray-800 flex flex-col justify-center items-center">
            <div
              className={`flex justify-center items-center gap-3 mb-3  ${
                isOpen
                  ? "py-3 w-full border-b-2 rounded-t-3xl border-gray-500 bg-gradient-to-r from-dark-left to-gray-right"
                  : "w-10 "
              }  `}
            >
              <img
                src={profileImage}
                alt="profile"
                className={`rounded-full ${isOpen ? "w-10 h-10" : "w-10 h-9"}`}
              />
              {isOpen && (
                <div>
                  <p className="font-medium">Pete Design</p>
                  <p className="text-xs text-gray-400">Graphics Designer</p>
                </div>
              )}
            </div>
            <div className="flex justify-center items-center gap-3">
              {isOpen && (
                <p className="text-[12px] text-gray-400 mb-2">Follow me:</p>
              )}
              {isOpen && (
                <div className="flex gap-1">
                  <button className="bg-gray-800 p-3 rounded-t-lg border-b-2 border-gray-600 bg-gradient-to-r from-dark-left to-gray-right">
                    <XIcon />
                  </button>
                  <button className="bg-gray-800 p-3 rounded-t-lg border-b-2 border-gray-600 bg-gradient-to-r from-dark-left to-gray-right">
                    <InstagramIcon />
                  </button>
                </div>
              )}
            </div>
            {/* Footer */}
            {isOpen && (
              <div className="text-xs text-gray-500 mt-4 flex flex-col justify-center items-center">
                <p>© {footerDate} Pete Design. All rights reserved.</p>
                <p className="mt-2">Website by Pakh</p>
              </div>
            )}
          </div>
        </motion.aside>
        <motion.main
          animate={{
            width: isDesktop
              ? isOpen
                ? "calc(100% - 255px)"
                : "calc(100% - 60px)"
              : "100%",
          }}
          className={`overflow-y-auto`}
        >
          <motion.nav
            animate={{
              width: isOpen ? "calc(98.8% - 255px)" : "calc(98.8% - 60px)",
            }}
            className={`hidden md:block fixed bg-black-trans text-white p-2 px-3 backdrop-blur-[7px] 
      border-b border-gray-800 z-20`}
          >
            <div className="flex gap-5 justify-end">
              <div className="flex justify-center items-center gap-2 p-2">
                <p className="text-gray-400">Available</p>
                <span className="bg-green-400 w-1.5 h-1.5 rounded"></span>
              </div>
              <Link className="flex justify-center w-35 items-center gap-2 border-b-2 border-gray-800 bg-dull-bg hover:bg-gradient-to-r from-light-left to-light-right rounded-t-2xl transition-color duration-500 ease-in-out font-medium">
                <p>Reach Me</p>
                <PhoneCall size={15} />
              </Link>
            </div>
          </motion.nav>
          <Outlet />
        </motion.main>
      </div>
    </Fragment>
  );
};

export default NavBar;
