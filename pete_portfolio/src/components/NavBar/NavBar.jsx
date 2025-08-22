import { useState } from "react";
import profileImage from "/src/assets/face.jpg";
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
  Instagram,
  X,
} from "lucide-react";

const NavBar = () => {
  const [isOpen, setIsOpen] = useState(true);
  const footerDate = new Date().getFullYear();
  const [isActive, setIsActive] = useState("Home");
  const [mobileMenu, setMobileMenu] = useState(false);

  return (
    <div className="flex flex-col md:flex-row min-h-screen">
      <header className="md:hidden max-md:fixed w-screen bg-black text-gray-200 flex justify-between items-center p-4 ">
        <img
          src={profileImage}
          alt="profile"
          className={`rounded-full ${isOpen ? "w-10 h-10" : "w-10 h-7"}`}
        />
        <h1 className="text-xl font-signature">Pete Design</h1>
        <button
          className="relative w-6 h-4 flex flex-col justify-between"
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
            className="md:hidden fixed inset-0 top-15 bg-black text-gray-200 flex flex-col items-center justify-center p-4 space-y-2 overflow-hidden"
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
                  <X size={18} />
                </button>
                <button className="bg-gray-800 p-2 rounded-lg">
                  <Instagram size={18} />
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
      <aside
        className={`hidden md:flex ${
          isOpen ? "w-64" : "w-15"
        } h-screen fixed bg-black text-gray-200 flex flex-col justify-between transition-all duration-300 `}
      >
        <div>
          <div className={`flex items-center justify-between p-4`}>
            {isOpen ? (
              <h1 className="text-xl font-signature">Pete Design</h1>
            ) : (
              <h1 className="">P D</h1>
            )}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`bg-gray-800 p-2 rounded-full absolute transition-all duration-300 top-10 ${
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

        {/* Bottom Section */}
        <div className="p-4 border-t border-gray-800">
          {/* Profile Card */}
          <div className="flex items-center gap-3 mb-3">
            <img
              src={profileImage}
              alt="profile"
              className={`rounded-full ${isOpen ? "w-10 h-10" : "w-10 h-7"}`}
            />
            {isOpen && (
              <div>
                <p className="font-medium">Pete Design</p>
                <p className="text-xs text-gray-400">Graphics Designer</p>
              </div>
            )}
          </div>

          {isOpen && <p className="text-sm text-gray-400 mb-2">Follow me:</p>}
          {isOpen && (
            <div className="flex gap-2">
              <button className="bg-gray-800 p-2 rounded-lg">
                <X size={18} />
              </button>
              <button className="bg-gray-800 p-2 rounded-lg">
                <Instagram size={18} />
              </button>
            </div>
          )}

          {/* Footer */}
          {isOpen && (
            <div className="text-xs text-gray-500 mt-4">
              <p>© {footerDate} Pete Design. All rights reserved.</p>
              <p className="mt-2">Website by Pakh</p>
            </div>
          )}
        </div>
      </aside>
    </div>
  );
};

export default NavBar;
