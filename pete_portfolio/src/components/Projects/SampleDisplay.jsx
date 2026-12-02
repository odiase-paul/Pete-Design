import React from "react";
import { motion } from "framer-motion";

const SampleDisplay = ({ images }) => {
  if (!images.length) {
    return (
      <div className="text-center text-dark-gray mt-10">
        No images available
      </div>
    );
  }

  return (
    <div className="w-full h-[200px] overflow-hidden flex items-center mt-10 bg-[radial-gradient(circle,_#161616_2px,_transparent_1px)]  [background-size:5px_5px] relative">
      <div className="block absolute left-0 top-0 h-full w-8 md:w-10 lg:w-16 pointer-events-none z-10 bg-gradient-to-r from-black/100 to-transparent"></div>
      <div className="block absolute right-0 top-0 h-full w-8 md:w-10 lg:w-16 pointer-events-none z-10 bg-gradient-to-l from-black/100 to-transparent"></div>

      <motion.div
        key={images[0] || "empty"}
        className="flex w-max shrink-0 gap-5 pr-5 h-[200px] items-center will-change-transform"
        animate={{ x: ["0%", "-50%"] }}
        transition={{
          repeat: Infinity,
          ease: "linear",
          duration: Math.max(20, images.length * 2),
        }}
      >
        {[...images, ...images].map((src, i) => (
          <img
            key={i}
            src={src}
            alt={`Sample slide ${i + 1}`}
            loading="lazy"
            decoding="async"
            className="w-[160px] h-[170px] object-cover flex-shrink-0 rounded-2xl"
          />
        ))}
      </motion.div>
    </div>
  );
};

export default SampleDisplay;
