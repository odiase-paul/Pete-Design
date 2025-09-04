import React, { useEffect, useState } from "react";
import { useInView } from "react-intersection-observer";
import {
  motion,
  useMotionValue,
  useTransform,
  animate,
  useScroll,
} from "framer-motion";

import imageOne from "../../assets/image1.jpg";
import imageTwo from "../../assets/image2.jpg";
import imageThree from "../../assets/image3.jpg";
import imageFourth from "../../assets/image4.jpg";
import imageFive from "../../assets/image5.jpg";
import imageSix from "../../assets/image6.jpg";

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
      <p className="flex items-center justify-center w-full font-clash-display text-[min(10vw,5rem)] font-semibold rounded-xl">
        {display}
        {suffix}
      </p>

      <p className="uppercase text-dark-gray font-medium text-center text-[min(3vw,1rem)]">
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

  // working on

  const images = [imageOne, imageTwo, imageThree, imageFourth];

  return (
    <div className="font-clash-display text-white underline-section">
      <div className="px-5 flex justify-between items-center text-sm font-medium tracking-wide border-gray-800 border-b pb-10">
        <p className="text-dark-gray hidden md:block">05</p>
        <p>//EXPEREINCE</p>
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

      {/* working on */}

      <div className="w-full h-[400px] overflow-hidden flex items-center mt-10 bg-[radial-gradient(circle,_#161616_2px,_transparent_1px)]  [background-size:5px_5px] relative">
        <div className="hidden sm:block absolute left-0 top-0 h-full w-8 md:w-10 lg:w-16 pointer-events-none z-10 bg-gradient-to-r from-black/100 to-transparent"></div>

        <div className="hidden sm:block absolute right-0 top-0 h-full md:w-10 lg:w-16 pointer-events-none z-10 bg-gradient-to-l from-black/100 to-transparent"></div>
        <motion.div
          className="flex gap-5 h-[500px] items-center justify-center"
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            repeat: Infinity,
            ease: "linear",
            duration: 20,
          }}
        >
          {[...images, ...images].map((src, i) => (
            <img
              key={i}
              src={src}
              alt={`Slide ${i}`}
              className="w-[300px] h-[350px] object-cover flex-shrink-0 rounded-2xl"
            />
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default Sixth;
