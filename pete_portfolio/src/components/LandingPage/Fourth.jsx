import React from "react";
import { useInView } from "react-intersection-observer";
import { motion } from "framer-motion";
import profilePicture from "../../assets/profielPicture.jpg";
import { useMediaQuery } from "react-responsive";

const Fourth = () => {
  const { ref, inView } = useInView({
    triggerOnce: false,
    threshold: 0.6, // triggers when 20% of the parent is visible
  });

  const isSmallScreen = useMediaQuery({ minWidth: 200, maxWidth: 430 });
  const isSmallScreenX2 = useMediaQuery({ minWidth: 431, maxWidth: 639 });
  return (
    <div className="font-clash-display text-white underline-section">
      <div className="px-5 flex justify-between items-center text-sm font-medium tracking-wide">
        <p className="text-dark-gray hidden md:block">03</p>
        <p>//WHO I AM</p>
        <p className="text-dark-gray">PETE'S DESIGN</p>
      </div>
      <div className="px-5 flex-centralize my-10 font-semibold text-[min(9vw,6rem)] md:text-[min(8vw,4rem)] space-y-0">
        <p
          className={`${isSmallScreen ? "leading-8 " : ""} ${
            isSmallScreenX2 ? "leading-12" : ""
          } sm:leading-15`}
        >
          MORE ABOUT
        </p>
        <p className="leading-8 sm:leading-10 md:leading-18 text-[min(9.5vw,6rem)]">
          PETE
        </p>
      </div>

      <div className="mt-20 flex items-center justify-center px-5">
        <div
          ref={ref}
          className={`${isSmallScreen ? "h-[350px] w-[350px]" : ""} ${
            isSmallScreenX2 ? "w-[400px] h-[400px]" : ""
          } sm:w-[500px] sm:h-[500px] overflow-hidden relative rounded-3xl brightness-75`}
        >
          <motion.img
            src={profilePicture} // your image
            alt="Zoom Effect"
            className="w-full object-cover absolute bottom-10"
            animate={{
              scale: inView ? 2 : 1.4, // zooms in/out
            }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
          />
        </div>
      </div>
      <div className="flex-centralize px-5 mt-20">
        <p className="center text-[min(4vw,1.5rem)] leading-6 font-semibold text-center uppercase">
          I combine creativity with technical expertise in tools like Adobe
          Photoshop, Illustrator, Figma, and Canva to deliver professional
          designs optimized for both web and print.
        </p>
        <p className="center text-balance text-[min(8vw,1.05rem)] leading-6 text-center font-light font-nunito mt-5 ">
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
