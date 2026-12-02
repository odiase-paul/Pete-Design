import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

/**
 * Shared interactive project preview card used on the landing page and projects index.
 */
const ProjectCard = ({
  id,
  image,
  title,
  year,
  metaClassName = "font-helvetica text-[min(5vw,1.3rem)]",
  arrowWrapperClassName = "",
}) => {
  const [hovered, setHovered] = useState(false);

  return (
    <Link
      to={`/projects/${id}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="h-full flex flex-col gap-5"
    >
      <div className="aspect-[4/5] overflow-hidden rounded-xl">
        <img
          src={image}
          alt={title}
          loading="lazy"
          decoding="async"
          className={`block h-full w-full object-cover transform transition-all duration-500 ease-out ${
            hovered ? "scale-110 brightness-40" : ""
          }`}
        />
      </div>
      <div className={`flex justify-between gap-1 font-medium ${metaClassName}`}>
        <div className="flex flex-col">
          <p>{title}</p>
          <p className="text-dark-gray text-[min(5vw,0.8rem)]">{year}</p>
        </div>

        <div className={`relative w-6 h-6 overflow-hidden ${arrowWrapperClassName}`}>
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
};

export default ProjectCard;
