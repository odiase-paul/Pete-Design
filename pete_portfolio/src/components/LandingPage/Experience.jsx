import React, { useEffect, useState } from "react";
import { useInView } from "react-intersection-observer";
import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import {
  anchoriaImages,
  boardroomImages,
  herelImages,
  herelPlayImage,
} from "../../assets/images";
import ExperienceHeading from "./ExperienceHeading";

const featuredImages = [
  herelImages[0],
  herelImages[5],
  herelImages[10],
  herelPlayImage[0],
  herelPlayImage[7],
  herelPlayImage[14],
  boardroomImages[0],
  boardroomImages[6],
  boardroomImages[12],
  anchoriaImages[0],
  anchoriaImages[7],
  anchoriaImages[13],
];

function Counter({ countNumber, suffix, title, inView }) {
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => Math.round(latest));
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (inView) {
      const controls = animate(count, countNumber, {
        duration: 2,
        ease: "easeOut",
      });
      return () => controls.stop();
    }
  }, [inView, countNumber, count]);
  useEffect(() => {
    const unsubscribe = rounded.on("change", (v) => setDisplay(v));
    return () => unsubscribe();
  }, [rounded]);

  return (
    <div className="">
      <p className="flex items-center justify-center w-full font-helvetica text-[min(10vw,5rem)] font-semibold rounded-xl">
        {display}
        {suffix}
      </p>

      <p className="uppercase text-dark-gray font-medium text-center text-[min(3vw,1rem)] font-raleway">
        {title}
      </p>
    </div>
  );
}

const Sixth = () => {
  const { ref, inView } = useInView({ threshold: 0.5, triggerOnce: true });
  const counters = [
    { countNumber: 100, suffix: "+", title: "Projects done" },
    { countNumber: 5, suffix: "+", title: "Years of experience" },
    { countNumber: 2, suffix: "+", title: "Recognitions" },
    { countNumber: 95, suffix: "%", title: "Satisfaction" },
  ];
  const { ref: carouselRef, inView: carouselInView } = useInView({
    threshold: 0,
    rootMargin: "100px",
  });

  return (
    <div className="font-helvetica text-white underline-section">
      <div className="px-5 flex justify-between items-center text-sm font-medium tracking-wide border-gray-800 border-b pb-10">
        <p className="text-dark-gray hidden md:block">05</p>
        <p>//EXPERIENCE</p>
        <p className="text-dark-gray">STATS</p>
      </div>

      <div className="px-5 lg:px-15 border-gray-800 border-b pb-5">
        <div
          ref={ref}
          className="grid grid-cols-2 xl:grid-cols-4 justify-between items-center gap-5"
        >
          {counters.map((c, i) => (
            <Counter
              key={i}
              countNumber={c.countNumber}
              suffix={c.suffix}
              title={c.title}
              inView={inView}
            />
          ))}
        </div>
      </div>

      <ExperienceHeading />

      <div
        ref={carouselRef}
        className="w-full h-[250px] sm:h-[300px] md:h-[450px] overflow-hidden flex items-center mt-10 bg-[radial-gradient(circle,_#161616_2px,_transparent_1px)] [background-size:5px_5px] relative"
      >
        <div className="block absolute left-0 top-0 h-full w-8 md:w-10 lg:w-16 pointer-events-none z-10 bg-gradient-to-r from-black/100 to-transparent"></div>

        <div className="block absolute right-0 top-0 h-full w-8 md:w-10 lg:w-16 pointer-events-none z-10 bg-gradient-to-l from-black/100 to-transparent"></div>
        <motion.div
          className="flex w-max shrink-0 gap-5 pr-5 h-[350px] sm:h-[400px] md:h-[550px] items-center will-change-transform"
          animate={carouselInView ? { x: ["0%", "-50%"] } : { x: "0%" }}
          transition={
            carouselInView
              ? { repeat: Infinity, ease: "linear", duration: 150 }
              : { duration: 0 }
          }
        >
          {[...featuredImages, ...featuredImages].map((src, i) => (
            <img
              key={i}
              src={src}
              alt={`Portfolio design sample ${i + 1}`}
              loading="lazy"
              decoding="async"
              className="w-[180px] sm:w-[210px] md:w-[320px] h-[220px] sm:h-[250px] md:h-[400px] object-cover flex-shrink-0 rounded-2xl"
            />
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default Sixth;
