import React from "react";
import firstOne from "../../assets/image1.webp";
import firstTwo from "../../assets/image2.webp";
import second from "../../assets/image6.webp";
import thirdOne from "../../assets/image4.webp";
import thirdTwo from "../../assets/image5.webp";
import fourth from "../../assets/image3.webp";
import { useInView } from "react-intersection-observer";
import { motion } from "framer-motion";
const Fifth = () => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });
  const { ref: peteRef, inView: peteInView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });
  const { ref: imageRef1, inView: imageInView1 } = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });
  const { ref: imageRef2, inView: imageInView2 } = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });
  const { ref: imageRef3, inView: imageInView3 } = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });
  const { ref: imageRef4, inView: imageInView4 } = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });
  return (
    <div className="font-helvetica text-white underline-section">
      <div className="px-5 flex justify-between items-center text-sm font-medium tracking-wide">
        <p className="text-dark-gray hidden md:block">04</p>
        <p>//PEETE'S DESIGN</p>
        <p className="text-dark-gray">SAMPLES</p>
      </div>
      <div className="flex-centralize mt-10 px-5">
        <motion.p
          ref={ref}
          initial={{ y: 80, opacity: 0 }}
          animate={inView ? { y: 0, opacity: 1 } : {}}
          transition={{ duration: 0.4, ease: "easeIn" }}
          className="font-semibold text-center text-[min(5.5vw,2rem)] uppercase leading-[min(6vw,2rem)] lg:leading-[min(6vw,2.5rem)]"
        >
          Colors whisper, shapes align, A story unfolds in every line. Pixels
          dance, a canvas wide, Ideas and dreams in hues collide.
        </motion.p>
        <motion.p
          ref={peteRef}
          initial={{ y: 40, opacity: 0 }}
          animate={peteInView ? { y: 0, opacity: 1 } : {}}
          transition={{ duration: 0.4, ease: "easeIn" }}
          className="font-share-signature font-normal text-[min(8vw,2rem)] mt-10"
        >
          Peete Design
        </motion.p>
      </div>
      <motion.div
        ref={imageRef1}
        initial={{ y: 40, opacity: 0 }}
        animate={imageInView1 ? { y: 0, opacity: 1 } : {}}
        transition={{ duration: 0.4, ease: "easeIn" }}
        className="flex justify-between items-center mt-10 md:mt-20 px-5 brightness-90"
      >
        <div className="w-[48%] lg:w-[40%] h-fit ">
          <img
            className="w-full h-full rounded-2xl"
            src={firstOne}
            alt=""
            loading="lazy"
            decoding="async"
          />
        </div>
        <div className="w-[48%] lg:w-[40%] h-fit">
          <img
            className="w-full h-full rounded-2xl"
            src={firstTwo}
            alt=""
            loading="lazy"
            decoding="async"
          />
        </div>
      </motion.div>
      <motion.div
        ref={imageRef2}
        initial={{ y: 40, opacity: 0 }}
        animate={imageInView2 ? { y: 0, opacity: 1 } : {}}
        transition={{ duration: 0.4, ease: "easeIn" }}
        className="flex justify-center items-center mt-7 md:mt-30 px-5 brightness-90"
      >
        <div className="w-[55%] lg:w-[50%] h-fit">
          <img
            className="w-full h-full rounded-2xl"
            src={second}
            alt=""
            loading="lazy"
            decoding="async"
          />
        </div>
      </motion.div>
      <motion.div
        ref={imageRef3}
        initial={{ y: 40, opacity: 0 }}
        animate={imageInView3 ? { y: 0, opacity: 1 } : {}}
        transition={{ duration: 0.4, ease: "easeIn" }}
        className="flex justify-between items-center mt-7 md:mt-30 px-5 brightness-90"
      >
        <div className="w-[48%]  lg:w-[40%] h-fit">
          <img
            className="w-full h-full rounded-2xl"
            src={thirdOne}
            alt=""
            loading="lazy"
            decoding="async"
          />
        </div>
        <div className="w-[48%]  lg:w-[40%] h-fit">
          <img
            className="w-full h-full rounded-2xl"
            src={thirdTwo}
            alt=""
            loading="lazy"
            decoding="async"
          />
        </div>
      </motion.div>
      <motion.div
        ref={imageRef4}
        initial={{ y: 40, opacity: 0 }}
        animate={imageInView4 ? { y: 0, opacity: 1 } : {}}
        transition={{ duration: 0.4, ease: "easeIn" }}
        className="flex justify-center items-center mt-7 md:mt-30 px-5 brightness-90"
      >
        <div className="w-[55%] lg:w-[50%] h-fit">
          <img
            className="w-full h-full rounded-2xl"
            src={fourth}
            alt=""
            loading="lazy"
            decoding="async"
          />
        </div>
      </motion.div>
    </div>
  );
};

export default Fifth;
