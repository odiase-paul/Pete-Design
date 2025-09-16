import React from "react";
import { useInView } from "react-intersection-observer";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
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
  const { ref: ref4, inView: inView4 } = useInView({
    triggerOnce: true,
    threshold: 0.4,
  });
  return (
    <div className="underline-section text-white font-clash-display">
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
          className="px-5"
        >
          <p className="text-center font-clash-display font-medium text-[min(6vw,1.3rem)]">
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
          <h1 className="text-[min(17.5vw,20rem)] md:text-[min(12vw,15rem)] lg:text-[min(15vw,20rem)]">
            Pete Design
          </h1>
        </motion.div>
      </div>

      <div className="">
        <motion.div
          ref={ref2}
          initial={{ y: 100, opacity: 0 }}
          animate={inView2 ? { y: 0, opacity: 1 } : {}}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="flex-centralize sm:flex-row sm:justify-between gap-5 px-5 lg:px-20 mt-10 lg:mt-15 font-medium"
        >
          <div className="flex-centralize gap-5 lg:gap-10">
            <div className="flex-centralize">
              <p className="">BASED IN BENIN,</p>
              <p className="text-dark-gray">NIGERIA</p>
            </div>
            <div className="text-dark-gray">
              <Link className="relative inline-block after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-full after:h-[2px] after:bg-dark-gray after:origin-left after:scale-x-0 after:transition-transform after:duration-300 hover:after:scale-x-100">
                WEBSITE BUILT BY PAKH
              </Link>
            </div>
          </div>
          <div className="flex-centralize gap-5 lg:gap-10">
            <div>
              <p className="">GRAPHICS DESIGNER</p>
              <div className="flex justify-center items-center gap-2">
                <p className="text-gray-400">AVAILABLE</p>
                <span className="bg-green-400 w-1.5 h-1.5 rounded"></span>
              </div>
            </div>

            <div>
              <div className="flex">
                <HashLink
                  smooth
                  to="#homeTop"
                  className="relative inline-block after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-full after:h-[2px] after:bg-white after:origin-left after:scale-x-0 after:transition-transform after:duration-300 hover:after:scale-x-100"
                >
                  BACK TO TOP
                </HashLink>
                <ArrowUp />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Footer;
