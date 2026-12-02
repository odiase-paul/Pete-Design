import { Fragment, useState } from "react";
import profileImage from "/src/assets/profileImage.webp";
import { AnimatePresence, motion } from "framer-motion";
import NavItem from "./NavItem";
import logo from "../../assets/Asset 1.png";
import halfLogo from "../../assets/Asset 2.png";

import {
  Home,
  Briefcase,
  Mail,
  Calendar,
  ChevronLeft,
  PhoneCall,
} from "lucide-react";
import XIcon from "@mui/icons-material/X";
import InstagramIcon from "@mui/icons-material/Instagram";

import { Link, Outlet } from "react-router-dom";
import { useMediaQuery } from "react-responsive";
import Footer from "../LandingPage/Footer";
import Faq from "../LandingPage/Faq";
const NavBar = () => {
  const [isOpen, setIsOpen] = useState(true);
  const footerDate = new Date().getFullYear();

  const [mobileMenu, setMobileMenu] = useState(false);
  const isDesktop = useMediaQuery({ minWidth: 768 });

  return (
    <Fragment>
      <div className="flex h-screen w-full overflow-hidden font-raleway">
        <header className="md:hidden max-md:fixed w-full bg-black-trans-2 backdrop-blur-[5px] text-gray-200 flex justify-between items-center p-4 z-40">
          <img
            src={profileImage}
            alt="Peete Design profile"
            className="rounded-full w-10 h-10 object-cover"
          />

          <img className="w-25" src={logo} alt="Peete Design logo" />
          <button
            type="button"
            aria-label="Toggle navigation menu"
            className="relative w-6 h-4 flex flex-col justify-between transition-all duration-300 cursor-pointer"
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
                isOpen={true}
                setMobileMenu={setMobileMenu}
                route={"/"}
              />
              <NavItem
                icon={<Briefcase size={18} />}
                text="Projects"
                isOpen={true}
                setMobileMenu={setMobileMenu}
                route={"/projects"}
              />
              <NavItem
                icon={<Mail size={18} />}
                text="Reach Me"
                isOpen={true}
                setMobileMenu={setMobileMenu}
                route={"/reach-me"}
              />
              <p className="text-xs text-gray-500 m-2 px-3 font-raleway">
                GALLERY
              </p>
              <NavItem
                icon={<Calendar size={18} />}
                text="Events"
                isOpen={true}
                setMobileMenu={setMobileMenu}
                route={"/events"}
              />
              <div className="mt-6 flex flex-col items-center">
                <p className="text-sm text-gray-400 mb-2">Follow me:</p>
                <div className="flex gap-2">
                  <a
                    href="https://x.com/PeteOdiase?t=J1as9Axny3R_d34k_suqPw&s=09"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Follow Peete Design on X"
                    className="bg-gray-800 p-2 rounded-lg"
                  >
                    <XIcon />
                  </a>
                  <a
                    href="https://www.instagram.com/pete_odi?igsh=NTc4MTIwNjQ2YQ=="
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Follow Peete Design on Instagram"
                    className="bg-gray-800 p-2 rounded-lg"
                  >
                    <InstagramIcon />
                  </a>
                </div>
              </div>
              <div className="text-xs text-gray-500 mt-4 flex flex-col items-center gap-2">
                <p>© {footerDate} Peete Design. All rights reserved.</p>
                <p className="text-[#cac7c7]">Website by Pakh</p>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>

        {/* DESKTOP NAV ITEMS*/}

        <aside
          style={{ width: isOpen ? 255 : 60 }}
          className="hidden bg-black text-gray-200 md:flex flex-col border-e border-gray-800"
        >
          <div className="flex-1">
            <div
              className={`flex items-center justify-between p-3.5 border-b border-gray-800`}
            >
              {isOpen ? (
                <img className="w-25" src={logo} alt="" />
              ) : (
                <img className="w-25" src={halfLogo} alt="" />
              )}
              <button
                type="button"
                aria-label="Toggle sidebar"
                onClick={() => setIsOpen(!isOpen)}
                className={`bg-gray-800 p-2 rounded-full z-30 absolute transition-all duration-300 top-10 cursor-pointer ${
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
                route={"/"}
              />
              <NavItem
                icon={<Briefcase size={18} />}
                text="Projects"
                isOpen={isOpen}
                route={"/projects"}
              />
              <NavItem
                icon={<Mail size={18} />}
                text="Reach Me"
                isOpen={isOpen}
                route={"/reach-me"}
              />

              {isOpen && (
                <p className="text-xs text-gray-500 px-3 m-2">GALLERY</p>
              )}
              <NavItem
                icon={<Calendar size={18} />}
                text="Events"
                isOpen={isOpen}
                route={"/events"}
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
                  <p className="font-medium">Peete Design</p>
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
                  <a
                    href="https://x.com/PeteOdiase?t=J1as9Axny3R_d34k_suqPw&s=09"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Follow Peete Design on X"
                    className="bg-gray-800 p-3 rounded-t-lg border-b-2 border-gray-600 bg-gradient-to-r from-dark-left to-gray-right"
                  >
                    <XIcon />
                  </a>
                  <a
                    href="https://www.instagram.com/pete_odi?igsh=NTc4MTIwNjQ2YQ=="
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Follow Peete Design on Instagram"
                    className="bg-gray-800 p-3 rounded-t-lg border-b-2 border-gray-600 bg-gradient-to-r from-dark-left to-gray-right"
                  >
                    <InstagramIcon />
                  </a>
                </div>
              )}
            </div>
            {/* Footer */}
            {isOpen && (
              <div className="text-xs text-gray-500 mt-4 flex flex-col justify-center items-center">
                <p>© {footerDate} Peete Design. All rights reserved.</p>
                <p className="mt-2">Website by Pakh</p>
              </div>
            )}
          </div>
        </aside>
        <main
          style={{
            width: isDesktop
              ? isOpen
                ? "calc(100% - 255px)"
                : "calc(100% - 60px)"
              : "100%",
          }}
          className={`overflow-y-auto`}
          id="app-shell"
        >
          <nav className="hidden md:block sticky top-0 w-full bg-black-trans text-white p-2 px-3 backdrop-blur-[7px] border-b border-gray-800 z-20">
            <div className="flex gap-5 justify-end">
              <div className="flex justify-center items-center gap-2 p-2">
                <p className="text-gray-400">Available</p>
                <span className="bg-green-400 w-1.5 h-1.5 rounded"></span>
              </div>
              <Link
                to="/reach-me"
                className="flex justify-center w-35 items-center gap-2 border-b-2 border-gray-800 bg-dull-bg hover:bg-gradient-to-r from-light-left to-light-right rounded-t-2xl transition-color duration-500 ease-in-out font-medium"
              >
                <p>Reach Me</p>
                <PhoneCall size={15} />
              </Link>
            </div>
          </nav>
          <Outlet />
          <div className="border-t border-gray-800 pt-10 mt-10 md:mt-30">
            <Faq />
          </div>
          <div className="border-t border-gray-800 pt-10 mt-10 md:mt-30">
            <Footer />
          </div>
        </main>
      </div>
    </Fragment>
  );
};

export default NavBar;
