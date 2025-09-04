import { motion } from "framer-motion";
import React from "react";
import img1 from "../assets/image1.jpg";
import img2 from "../assets/image2.jpg";
import img3 from "../assets/image3.jpg";
import img4 from "../assets/image4.jpg";
const Testing = () => {
  const images = [img1, img2, img3, img4];

  return (
    <div className="w-full h-[400px] overflow-hidden bg-black flex items-center">
      <motion.div
        className="flex gap-3"
        animate={{ x: ["0%", "-100%"] }}
        transition={{
          repeat: Infinity,
          ease: "linear",
          duration: 30, // adjust speed
        }}
      >
        {/* duplicate images so it loops seamlessly */}
        {[...images, ...images].map((src, i) => (
          <img
            key={i}
            src={src}
            alt={`Slide ${i}`}
            className="w-[400px] h-[400px] object-cover flex-shrink-0"
          />
        ))}
      </motion.div>
    </div>
  );
};

export default Testing;
