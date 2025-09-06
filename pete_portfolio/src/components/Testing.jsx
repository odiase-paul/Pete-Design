import { motion } from "framer-motion";
import React from "react";

const Testing = () => {
  const words = "God is good and his goodness endureth forever";

  return (
    <div>
      <p className="text-2xl font-bold text-white">
        {words.split(" ").map((word, index) => (
          <motion.span
            key={index}
            className="inline-block mr-2"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.2, duration: 0.6 }}
          >
            {word}
          </motion.span>
        ))}
      </p>
    </div>
  );
};

export default Testing;
