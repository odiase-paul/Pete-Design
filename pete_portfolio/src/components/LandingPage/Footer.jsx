import React from "react";
import { useInView } from "react-intersection-observer";
import { motion } from "framer-motion";
import logo from "../../assets/Asset 1.png";

import { ArrowUp } from "lucide-react";
import { HashLink } from "react-router-hash-link";
const Footer = () => {
  const { ref: ref1, inView: inView1 } = useInView({
    triggerOnce: true,
    threshold: 0.4,
  });
  const { ref: ref2, inView: inView2 } = useInView({
    triggerOnce: true,
    threshold: 0.4,
  });
  const { ref: ref3, inView: inView3 } = useInView({
    triggerOnce: true,
    threshold: 0.4,
  });

  return (
    <div className="underline-section text-white font-helvetica">
      <div className="px-5 flex justify-between items-center text-sm font-medium tracking-wide">
        <p className="text-dark-gray hidden md:block">08</p>
        <p>//FOOTER</p>
        <p className="text-dark-gray">REACH ME</p>
      </div>
      <div className="flex-centralize px-5 mt-10 gap-10">
        <motion.div
          ref={ref3}
          initial={{ y: 100, opacity: 0 }}
          animate={inView3 ? { y: 0, opacity: 1 } : {}}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className=""
        >
          <p className="text-center font-helvetica font-medium text-[min(6vw,1.2rem)] leading-[min(7vw,1.5rem)]">
            WITH GREAT POWER COMES GREAT RESPONSIBILITY
          </p>
        </motion.div>

        <motion.div
          ref={ref1}
          initial={{ y: 100, opacity: 0 }}
          animate={inView1 ? { y: 0, opacity: 1 } : {}}
          transition={{ duration: 0.6, ease: "easeIn" }}
          className="font-share-signature px-5"
        >
          <img src={logo} alt="Peete Design logo" />
        </motion.div>
      </div>

      <div className="font-raleway">
        <motion.div
          ref={ref2}
          initial={{ y: 100, opacity: 0 }}
          animate={inView2 ? { y: 0, opacity: 1 } : {}}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="flex-centralize sm:flex-row sm:justify-between gap-5 px-5 lg:px-20 mt-10 lg:mt-15 font-medium"
        >
          <div className="flex-centralize gap-5 lg:gap-10">
            <div className="flex-centralize text-[min(5vw,0.8rem)] leading-[min(7vw,1.5rem)]">
              <p className="">BASED IN BENIN,</p>
              <p className="text-dark-gray">NIGERIA</p>
            </div>
            <div className="text-dark-gray">
              <a
                href="https://pauls-porfolio-ir2d.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="relative inline-block after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-full after:h-[2px] after:bg-dark-gray after:origin-left after:scale-x-0 after:transition-transform after:duration-300 hover:after:scale-x-100 text-[min(5vw,0.7rem)]"
              >
                WEBSITE BUILT BY PAKH
              </a>
            </div>
          </div>
          <div className="flex-centralize gap-5 lg:gap-10">
            <div>
              <p className="text-[min(5vw,0.8rem)] leading-[min(7vw,1.5rem)]">
                GRAPHICS DESIGNER
              </p>
              <div className="flex justify-center items-center gap-2">
                <p className="text-gray-400 text-[min(5vw,0.8rem)] leading-[min(7vw,1.5rem)]">
                  AVAILABLE
                </p>
                <span className="bg-green-400 w-1.5 h-1.5 rounded"></span>
              </div>
            </div>

            <div>
              <div className="flex">
                <HashLink
                  smooth
                  to="#homeTop"
                  className="relative inline-block after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-full after:h-[2px] after:bg-white after:origin-left after:scale-x-0 after:transition-transform after:duration-300 hover:after:scale-x-100 text-[min(5vw,0.8rem)] leading-[min(7vw,1.5rem)]"
                >
                  BACK TO TOP
                </HashLink>
                <ArrowUp size={20} />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Footer;
