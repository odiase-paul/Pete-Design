import React, { useState } from "react";
import { useInView } from "react-intersection-observer";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";
import herel from "../../assets/image1.jpg";
import love from "../../assets/image4.jpg";
import { useMediaQuery } from "react-responsive";
import { Link } from "react-router-dom";

const Projects = () => {
  const isDesktop = useMediaQuery({ minWidth: 1024, maxWidth: 1279 });
  const Images = [
    {
      image: herel,
      paragraph: "HEREL",
      year: "2021 - 2025",
      id: "herel-samples",
    },
    {
      image: love,
      paragraph: "BOARDROOM",
      year: "2024 - 2025",
      id: "boardroom-samples",
    },
  ];

  const { ref: ref1, inView: inView1 } = useInView({
    threshold: 0.2,
    triggerOnce: true,
  });

  return (
    <div id="homeTop" className="text-white">
      <div className="flex-centralize px-5 mt-40">
        <motion.div
          ref={ref1}
          initial={{ y: 100, opacity: 0 }}
          animate={inView1 ? { y: 0, opacity: 1 } : {}}
          transition={{ duration: 0.3, ease: "easeIn" }}
          className="font-clash-display px-5"
        >
          <h1 className="font-semibold text-[min(9vw,20rem)] md:text-[min(10vw,15rem)] lg:text-[min(12vw,20rem)]">
            PROJECTS
          </h1>
        </motion.div>
      </div>
      <div>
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
                <div className="flex justify-between font-medium font-clash-display text-[min(5vw,1.3rem)]">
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
      </div>
    </div>
  );
};

export default Projects;
