import React from "react";
import { useInView } from "react-intersection-observer";
import { motion } from "framer-motion";
import { useMediaQuery } from "react-responsive";

const Fourth = () => {
  const { ref: ref, inView: inView } = useInView({
    triggerOnce: false,
    threshold: 0.6,
  });
  const { ref: ref1, inView: inView1 } = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  const isSmallScreen = useMediaQuery({ minWidth: 200, maxWidth: 430 });
  const isSmallScreenX2 = useMediaQuery({ minWidth: 431, maxWidth: 639 });

  const { ref: iCombineRef, inView: iCombineInView } = useInView({
    threshold: 0.2,
    triggerOnce: true,
  });
  const iCombineCreativity =
    "I combine creativity with technical expertise in tools like Adobe Photoshop, Illustrator, Lightroom, and InDesign to deliver professional designs optimized for both web and print.";
  return (
    <div className="font-helvetica text-white underline-section">
      <div className="px-5 flex justify-between items-center text-sm font-medium tracking-wide">
        <p className="text-dark-gray hidden md:block">03</p>
        <p>//WHO I AM</p>
        <p className="text-dark-gray">PEETE'S DESIGN</p>
      </div>
      <motion.div
        ref={ref1}
        initial={{ y: 60, opacity: 0 }}
        animate={inView1 ? { y: 0, opacity: 1 } : {}}
        transition={{ duration: 0.3, ease: "easeOut" }}
        className="px-5 flex-centralize my-10 font-semibold text-[min(9vw,6rem)] md:text-[min(8vw,4rem)] space-y-0"
      >
        <p
          className={`${isSmallScreen ? "leading-8 " : ""} ${
            isSmallScreenX2 ? "leading-14" : ""
          } sm:leading-15`}
        >
          MORE ABOUT
        </p>
        <p className="leading-8 sm:leading-10 md:leading-18 text-[min(9.5vw,5rem)]">
          PEETE
        </p>
      </motion.div>

      <div className="flex-centralize px-5 mt-10">
        <p
          ref={iCombineRef}
          className="text-[min(4vw,1rem)] leading-[min(7vw,1.3rem)] font-semibold text-center uppercase"
        >
          {iCombineCreativity.split("").map((word, index) => (
            <motion.span
              key={index}
              initial={{ opacity: 0, y: 10 }}
              animate={iCombineInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.1, duration: 0.1 }}
            >
              {word}
            </motion.span>
          ))}
        </p>
        <p className="center text-balance text-[min(7vw,0.9rem)] leading-[min(7vw,1.2rem)] text-center font-light font-raleway mt-5 ">
          I am a passionate and detail-oriented graphics designer specializing
          in crafting clean, modern, and visually engaging designs for digital
          platforms. With a strong eye for aesthetics and usability, I create
          graphics that not only capture attention but also communicate brand
          stories effectively. From website visuals and social media content to
          logos and marketing materials, my designs are tailored to enhance user
          experience and align with brand identity.
        </p>
      </div>
    </div>
  );
};

export default Fourth;
