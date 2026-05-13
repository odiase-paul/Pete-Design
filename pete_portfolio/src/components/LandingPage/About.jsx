import React, { useState } from "react";
import herel from "../../assets/image1.jpg";
import love from "../../assets/image4.jpg";
import { ArrowRight } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useMediaQuery } from "react-responsive";
import { useInView } from "react-intersection-observer";

const Third = () => {
  const isDesktop = useMediaQuery({ minWidth: 1024, maxWidth: 1279 });
  const year = new Date().getFullYear();

  const Images = [
    {
      id: "herel-samples",
      image: herel,
      paragraph: "HEREL",
      year: "2021 - 2025",
    },
    {
      id: "boardroom-samples",
      image: love,
      paragraph: "BOARDROOM",
      year: "2024 - 2025",
    },
  ];
  const peteOdiase = "I'M PETER ODIASE BASED IN BENIN, NG.";
  const { ref: peteRef, inView: peteInView } = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });
  const { ref, inView } = useInView({
    threshold: 0.2,
    triggerOnce: true,
  });
  return (
    <div className="text-white font-helvetica border-gray-800 border-b pb-10 mb-10">
      <div className="p-5 py-10">
        <div className="flex justify-between items-center text-sm font-medium tracking-wide">
          <p className="text-dark-gray hidden md:block">01</p>
          <p>//ABOUT</p>
          <p className="text-dark-gray">PASSION</p>
        </div>
        <div className="md:flex justify-between mt-10 md:mt-20 gap-2">
          <h1
            ref={peteRef}
            className="font-semibold text-[min(9vw,6rem)] md:text-[min(8vw,4rem)] w-[70%] md:w-[73%] lg:pe-[25%] max-md:mb-2 text-balance leading-11 sm:leading-13 md:leading-17 space-y-20"
          >
            {peteOdiase.split("").map((word, index) => (
              <motion.span
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={peteInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: index * 0.1, duration: 0.1 }}
              >
                {word}
              </motion.span>
            ))}
          </h1>
          <div className="flex-1 flex flex-start md:text-balance justify-baseline items-end">
            <p className="text-[min(8vw,1rem)]">
              Passionate about transforming ideas into clean, impactful designs
              that stand out, inspire, engage, and communicate effectively.
            </p>
          </div>
        </div>
      </div>
      <div className="p-5 py-10">
        <div className="flex justify-between items-center text-sm font-medium tracking-wide">
          <p className="text-dark-gray hidden md:block">02</p>
          <p>//PORTFOLIO</p>
          <p className="text-dark-gray">2021 - {year}</p>
        </div>
        <div className="md:flex justify-between mt-10 md:mt-20 gap-2">
          <motion.h1
            ref={ref}
            initial={{ y: 40, opacity: 0 }}
            animate={inView ? { y: 0, opacity: 1 } : {}}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="font-semibold text-[min(8vw,6rem)] w-[72%] max-md:mb-2 md:text-balance leading-10 sm:leading-12 md:leading-22 space-y-20"
          >
            LATEST PROJECTS
          </motion.h1>
          <div className="flex-1 flex flex-start md:text-balance justify-baseline items-end">
            <p className="text-[min(8vw,1rem)]">
              Passionate about transforming ideas into clean, impactful designs
              that stand out, inspire, engage, and communicate effectively.
            </p>
          </div>
        </div>
      </div>
      <div className="">
        <div
          className={`${
            isDesktop ? "h-[70vh]" : ""
          } xl:h-[100vh] max-sm:flex-col max-sm:gap-10 flex justify-between gap-7 py-10 px-5 sm:px-10`}
        >
          {Images.map((items, i) => {
            const [hovered, setHovered] = useState(false);
            return (
              <Link
                to={`/projects/${items.id}`}
                onMouseEnter={() => setHovered(true)}
                onMouseLeave={() => setHovered(false)}
                key={i}
                className="h-full flex flex-col gap-5"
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
                <div className="flex justify-between font-medium font-helvetica text-[min(5vw,1.3rem)]">
                  <div className="flex flex-col">
                    <p>{items.paragraph}</p>
                    <p className="text-dark-gray text-[min(5vw,0.8rem)]">
                      {items.year}
                    </p>
                  </div>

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
              </Link>
            );
          })}
        </div>
        <div className="flex justify-center items-center">
          <Link
            to={"/projects"}
            className="flex justify-center w-45 items-center gap-3 border-b-2 border-dark-gray bg-dull-bg hover:bg-gradient-to-r from-light-left to-light-right rounded-t-2xl transition-color duration-500 ease-in-out font-medium p-3"
          >
            View More
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Third;
