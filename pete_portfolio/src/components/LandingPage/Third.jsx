import React, { useState } from "react";
import herel from "../../assets/image1.jpg";
import love from "../../assets/image4.jpg";
import { ArrowRight, PhoneCall } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { Link } from "react-router-dom";

const Third = () => {
  const year = new Date().getFullYear();

  const Images = [
    { id: 1, image: herel, paragraph: "HEREL" },
    {
      id: 1,
      image: love,
      paragraph: "BOARDROOM",
    },
  ];

  return (
    <div className="text-white font-clash-display ">
      <div className="p-5 py-10 pb-10 border-gray-800 border-b">
        <div className="flex justify-between items-center text-sm font-medium tracking-wide">
          <p className="text-dark-gray">01</p>
          <p>//ABOUT</p>
          <p className="text-dark-gray">PASSION</p>
        </div>
        <div className="flex justify-between mt-20">
          <h1 className="font-bold text-[min(7vw,4rem)] w-[73%] lg:pe-[25%] text-balance leading-17 space-y-20">
            I'M PETER ODIASE BASED IN BENIN, NG.
          </h1>
          <div className="flex-1 flex flex-start  text-balance justify-baseline items-end">
            <p className="text-[min(7vw,1rem)]">
              Passionate about transforming ideas into clean, impactful designs
              that stand out, inspire, engage, and communicate effectively.
            </p>
          </div>
        </div>
      </div>
      <div className="p-5 py-10 pb-10 ">
        <div className="flex justify-between items-center text-sm font-medium tracking-wide">
          <p className="text-dark-gray">02</p>
          <p>//PORTFOLIO</p>
          <p className="text-dark-gray">2021 - {year}</p>
        </div>
        <div className="flex justify-between mt-20">
          <h1 className="font-black text-[min(7vw,6rem)] w-[73%] text-balance leading-17 space-y-20">
            LATEST PROJECTS
          </h1>
          <div className="flex-1 flex flex-start text-balance justify-baseline items-end">
            <p className="text-[min(7vw,1rem)]">
              Passionate about transforming ideas into clean, impactful designs
              that stand out, inspire, engage, and communicate effectively.
            </p>
          </div>
        </div>
      </div>
      <div className="h-[60%] grid grid-cols-2 gap-7 pt-10 px-10">
        {Images.map((items, i) => {
          const [hovered, setHovered] = useState(false);
          return (
            <div
              onMouseEnter={() => setHovered(true)}
              onMouseLeave={() => setHovered(false)}
              key={i}
              className="h-[80%] flex flex-col gap-5"
            >
              <div className="overflow-hidden rounded-xl">
                <img
                  src={items.image}
                  alt=""
                  className={`block w-full h-auto transform transition-all duration-500 ease-out ${
                    hovered ? "scale-110 brightness-40" : ""
                  }`}
                />
              </div>
              <div className="flex justify-between font-medium font-clash-display text-[min(5vw,1.3rem)]">
                <p>{items.paragraph}</p>

                <div className="relative w-6 h-6 overflow-hidden">
                  <AnimatePresence mode="wait">
                    {hovered ? (
                      <motion.div
                        key="hover"
                        initial={{ x: -20, opacity: 0 }}
                        animate={{
                          x: 0,
                          opacity: 1,
                          transition: { delay: 0.1, duration: 0.3 },
                        }}
                        exit={{
                          x: -20,
                          opacity: 0,
                          transition: { duration: 0.3 },
                        }}
                        className="absolute"
                      >
                        <ArrowRight size={22} />
                      </motion.div>
                    ) : (
                      <motion.div
                        key="default"
                        initial={{ x: 20, opacity: 0 }}
                        animate={{
                          x: 0,
                          opacity: 1,
                          transition: { delay: 0.1, duration: 0.3 },
                        }}
                        exit={{
                          x: 20,
                          opacity: 0,
                          transition: { duration: 0.3 },
                        }}
                        className="absolute"
                      >
                        <ArrowRight size={22} />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <div className="flex justify-center items-center">
        <Link className="flex justify-center w-45 items-center gap-3 border-b-2 border-gray-800 bg-gradient-to-r from-light-left to-light-right rounded-t-2xl transition-color duration-500 ease-in-out font-medium  p-3">
          <p>Reach Me</p>
          <PhoneCall size={15} />
        </Link>
      </div>
    </div>
  );
};

export default Third;
