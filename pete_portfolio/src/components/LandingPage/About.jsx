import herel from "../../assets/HEREL/Beyond.webp";
import love from "../../assets/image4.webp";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useInView } from "react-intersection-observer";
import ProjectCard from "../Common/ProjectCard";

const Third = () => {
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
            className="font-semibold text-[min(9vw,6rem)] md:text-[min(6vw,4rem)] w-full md:w-[60%] lg:w-[73%] leading-[min(10vw,5rem)] md:leading-[min(6vw,4rem)] lg:pe-[25%] max-md:mb-2 text-balance  space-y-20"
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
            className="font-semibold text-[min(8vw,6rem)] md:text-[min(6vw,4rem)] lg:text-[min(8vw,7rem)] w-[72%] md:w-[60%] lg:w-[73%] max-md:mb-2 md:text-balance leading-[min(9vw,5rem)] md:leading-[min(7vw,5rem)] lg:leading-[min(8vw,7rem)] space-y-20"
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
        <div className="grid grid-cols-1 sm:grid-cols-2 py-10 px-5 sm:px-10 gap-10 sm:gap-7">
          {Images.map((items) => (
            <ProjectCard
              key={items.id}
              id={items.id}
              image={items.image}
              title={items.paragraph}
              year={items.year}
            />
          ))}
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
