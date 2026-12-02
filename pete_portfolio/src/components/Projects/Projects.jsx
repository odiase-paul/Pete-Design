import { useInView } from "react-intersection-observer";
import { motion } from "framer-motion";
import herel from "../../assets/HEREL/Legacy.webp";
import love from "../../assets/image4.webp";
import herelPlay from "../../assets/HEREL Play/Bvndle Coin.webp";
import anchoria from "../../assets/Anchoria Asset Management/Childrens Day 25.webp";
import ProjectCard from "../Common/ProjectCard";

const Projects = () => {
  const Images = [
    {
      image: herel,
      paragraph: "HEREL",
      year: "2021 - 2025",
      id: "herel-samples",
    },
    {
      image: herelPlay,
      paragraph: "HEREL PLAY",
      year: "2024 - 2025",
      id: "herelPlay-samples",
    },
    {
      image: love,
      paragraph: "BOARDROOM",
      year: "2024 - 2025",
      id: "boardroom-samples",
    },
    {
      image: anchoria,
      paragraph: "ANCHORIA ASSET MANAGEMENT",
      year: "2024 - 2025",
      id: "anchoria-samples",
    },
  ];

  const { ref: ref1, inView: inView1 } = useInView({
    threshold: 0.2,
    triggerOnce: true,
  });

  return (
    <div id="homeTop" className="text-white">
      <div className="flex-centralize px-5 mt-28 md:mt-20">
        <motion.div
          ref={ref1}
          initial={{ y: 100, opacity: 0 }}
          animate={inView1 ? { y: 0, opacity: 1 } : {}}
          transition={{ duration: 0.3, ease: "easeIn" }}
          className="font-helvetica px-5"
        >
          <h1 className="font-semibold text-[min(9vw,20rem)] md:text-[min(10vw,15rem)] lg:text-[min(12vw,20rem)]">
            PROJECTS
          </h1>
        </motion.div>
      </div>
      <div>
        <div className="grid grid-cols-1 sm:grid-cols-2 sm:gap-6 lg:gap-15 gap-10 pt-10 px-5 lg:px-10">
          {Images.map((items) => (
            <ProjectCard
              key={items.id}
              id={items.id}
              image={items.image}
              title={items.paragraph}
              year={items.year}
              metaClassName="font-raleway text-[min(5vw,1.1rem)]"
              arrowWrapperClassName="pr-5 lg:pr-0"
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Projects;
