import React, { useEffect, useRef, useState } from "react";

import { Globe, MapPin, Paintbrush, PhoneCall } from "lucide-react";
import image1 from "/src/assets/image1.jpg";
import image2 from "/src/assets/image2.jpg";
import image3 from "/src/assets/image3.jpg";
import image4 from "/src/assets/image4.jpg";
import image5 from "/src/assets/image5.jpg";
import image6 from "/src/assets/image6.jpg";
import logo from "/src/assets/Asset 1.png";
import { AnimatePresence, motion } from "framer-motion";
import { Link } from "react-router-dom";
const First = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [visible, setVisible] = useState(false);
  const [index, setIndex] = useState(0);
  const containerRef = useRef(null);
  const [overlap, setOverlap] = useState(0);

  useEffect(() => {
    const updateOverlap = () => {
      if (!containerRef.current) return;

      const containerWidth = containerRef.current.offsetWidth;
      const imageWidth = 200;
      const totalWidth = imageWidth * 3;
      if (totalWidth > containerWidth) {
        setOverlap((totalWidth - containerWidth) / 2);
      } else {
        setOverlap(0);
      }
    };
    updateOverlap();

    const resizeObserver = new ResizeObserver(updateOverlap);
    if (containerRef.current) {
      resizeObserver.observe(containerRef.current);
    }
    window.addEventListener("resize", updateOverlap);
    return () => {
      window.removeEventListener("resize", updateOverlap);
      resizeObserver.disconnect();
    };
  }, []);

  const lastPos = useRef({ x: 0, y: 0 });
  const images = [image1, image2, image3, image4, image5, image6];

  const BOX_WIDTH = 200;
  const BOX_HEIGHT = 240;
  const MOVE_THRESHOLD = 30;

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    let x = e.clientX - rect.left;
    let y = e.clientY - rect.top;

    const halfW = BOX_WIDTH / 2;
    const halfH = BOX_HEIGHT / 2;

    x = Math.min(Math.max(x, halfW), rect.width - halfW);
    y = Math.min(Math.max(y, halfH), rect.height - halfH);

    setMousePos({ x, y });
    setVisible(true);

    const dx = Math.abs(x - lastPos.current.x);
    const dy = Math.abs(y - lastPos.current.y);
    if (dx > MOVE_THRESHOLD || dy > MOVE_THRESHOLD) {
      setIndex((prev) => (prev + 1) % images.length);
      lastPos.current = { x, y };
    }

    clearTimeout(window._hideTimer);
    window._hideTimer = setTimeout(() => setVisible(false), 800);
  };

  const handleMouseLeave = () => {
    setVisible(false);
  };
  return (
    <div
      id="homeTop"
      className="text-white h-fit md:h-2/4 lg:h-3/4 xl:h-full md:pb-0 flex-centralize md:mt-15 lg:mt-0"
    >
      <div className="w-full">
        <div
          className="hidden md:relative md:flex flex-col justify-center items-center mt-14 cursor-pointer border-gray-800 border-b px-2 pb-10"
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
        >
          <div className="flex-centralize gap-3">
            <motion.div
              initial={{ y: -100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.4, ease: "easeInOut", delay: 0.5 }}
              className="font-share-signature "
            >
              {/* <h1 className="text-[min(17.5vw,20rem)] max-lg:text-[min(12vw,20rem)] max-md:text-[min(10vw,20rem)]">
                Pete Design
              </h1> */}
              <img className="" src={logo} alt="" />
            </motion.div>
            <motion.p
              initial={{ y: 100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.4, ease: "easeOut", delay: 0.3 }}
              className="text-[min(1.5vw,2rem)] font-helvetica font-medium text-center -tracking-tight"
              style={{ wordSpacing: "2px" }}
            >
              WHERE DESIGN ISN'T JUST DECORTION BUT ALSO COMMUNICATION
            </motion.p>
          </div>

          <AnimatePresence>
            {visible && (
              <motion.img
                key={index + "-" + mousePos.x + "-" + mousePos.y}
                src={images[index]}
                alt="hover"
                className="absolute w-20 md:w-30 lg:w-50 h-30 md:h-40 lg:h-60 object-cover rounded-lg pointer-events-none"
                style={{
                  top: mousePos.y,
                  left: mousePos.x,
                  transform: "translate(-50%, -50%)",
                }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
              />
            )}
          </AnimatePresence>
        </div>
        <div className="md:hidden border-gray-800 border-b px-2 pb-10">
          <div className="mt-40 flex items-end justify-center h-80 px-4 overflow-hidden ">
            <motion.div
              initial={{ x: -100, y: 100, opacity: 0, rotate: -100 }}
              animate={{ x: 0, y: 0, opacity: 1, rotate: 0 }}
              transition={{
                duration: 0.3,
                ease: "easeInOut",
                delay: 0.8,
              }}
              ref={containerRef}
              className="relative w-full max-w-3xl flex justify-center"
            >
              <img
                src={image1}
                alt="Left"
                className="w-50 h-70  object-cover rounded-xl rotate-[-8deg] flex-shrink-0 transition-all duration-500 relative"
              />

              <img
                style={{ marginLeft: -overlap }}
                src={image5}
                alt="Middle"
                className="w-50 h-70 object-cover rounded-xl z-5 flex-shrink-0 transition-all duration-500 relative"
              />

              <img
                style={{ marginLeft: -overlap }}
                src={image2}
                alt="Right"
                className="w-50 h-70 object-cover rounded-xl rotate-[8deg] z-10 flex-shrink-0 transition-all duration-500 relative"
              />
              <div className="absolute bottom-0 w-screen h-20 bg-gradient-to-t from-black via-black/80 to-transparent z-12" />
            </motion.div>
          </div>

          <div className="flex-centralize gap-3">
            <motion.div
              initial={{ y: -100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.4, ease: "easeInOut", delay: 0.2 }}
            >
              <h1 className="text-[min(20vw,5rem)] font-share-signature ">
                Pete Design
              </h1>
            </motion.div>
            <motion.div
              initial={{ y: 100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="flex-centralize"
            >
              <p
                className="font-helvetica text-center text-[min(6vw,0.9rem)] uppercase w-3/4 font-medium"
                style={{ wordSpacing: "1px" }}
              >
                Let’s transform your vision into visuals that stand out,
                inspire, and leave a lasting impression
              </p>
              <Link className="flex justify-center w-45 items-center gap-3 border-b-2 border-gray-800 bg-gradient-to-r from-light-left to-light-right rounded-t-2xl transition-color duration-500 ease-in-out font-medium mt-4 p-3">
                <p>Reach Me</p>
                <PhoneCall size={15} />
              </Link>
            </motion.div>
          </div>
        </div>
        <div className="flex flex-col gap-y-3 md:flex-row justify-between min-w-9/12 items-center mt-5 md:px-4 lg:px-30 text-[min(3vw,14px)] md:text-[min(1.5vw,14px)] font-helvetica font-medium tracking-wide border-gray-800 border-b px-2 pb-5 ">
          <div className="flex-centralize">
            <MapPin color="red" />
            <p className="mt-1 md:mt-3 ">BASED IN EDO,</p>
            <p className="text-dark-gray ">NIGERIA</p>
          </div>
          <div className="flex-centralize gap-1">
            <Globe color="green" />
            <p className="mt-1 md:mt-3 ">AVAILABLE ALL AROUND</p>
            <p className="text-dark-gray ">WORLD WIDE</p>
          </div>
          <div className="flex-centralize">
            <Paintbrush color="blue" />
            <p className="mt-1 md:mt-3 ">GRAPHICS DESIGNER</p>
            <p className="text-dark-gray ">TURNING PIXELS</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default First;
