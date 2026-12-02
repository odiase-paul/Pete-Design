import { useEffect, useRef, useState } from "react";
import image1 from "/src/assets/image1.webp";
import image2 from "/src/assets/image2.webp";
import image3 from "/src/assets/image3.webp";
import image4 from "/src/assets/image4.webp";
import image5 from "/src/assets/image5.webp";
import image6 from "/src/assets/image6.webp";
import logo from "/src/assets/Asset 1.png";
import { AnimatePresence, motion } from "framer-motion";
import { Link } from "react-router-dom";
const First = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [visible, setVisible] = useState(false);
  const [index, setIndex] = useState(0);
  const containerRef = useRef(null);
  const hideTimerRef = useRef(null);
  const [overlap, setOverlap] = useState(0);

  useEffect(() => {
    return () => {
      if (hideTimerRef.current) {
        clearTimeout(hideTimerRef.current);
      }
    };
  }, []);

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

    if (hideTimerRef.current) {
      clearTimeout(hideTimerRef.current);
    }
    hideTimerRef.current = setTimeout(() => setVisible(false), 800);
  };

  const handleMouseLeave = () => {
    if (hideTimerRef.current) {
      clearTimeout(hideTimerRef.current);
    }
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
          <div className="flex-centralize gap-10">
            <motion.div
              initial={{ y: -100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.4, ease: "easeInOut", delay: 0.5 }}
              className="font-share-signature "
            >
              <img className="" src={logo} alt="" />
            </motion.div>
            <motion.p
              initial={{ y: 100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.4, ease: "easeOut", delay: 0.3 }}
              className="text-[min(1.5vw,2rem)] font-helvetica font-medium text-center -tracking-tight"
              style={{ wordSpacing: "2px" }}
            >
              WHERE DESIGN ISN'T JUST DECORATION BUT ALSO COMMUNICATION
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
              <div className="absolute bottom-0 w-full h-20 bg-gradient-to-t from-black via-black/80 to-transparent z-12" />
            </motion.div>
          </div>

          <div className="flex-centralize gap-5">
            <motion.div
              initial={{ y: -100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.4, ease: "easeInOut", delay: 0.2 }}
            >
              <h1 className="text-[min(8vw,5rem)] font-raleway text-balance text-center font-medium leading-[min(10vw,5rem)]">
                Creating Timeless <span className="text-red-700 ">Logo</span>{" "}
                Design
              </h1>
            </motion.div>
            <motion.div
              initial={{ y: 100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="flex-centralize"
            >
              <p className="font-helvetica text-center text-[min(6vw,1rem)] w-3/4">
                Let’s transform your vision into visuals that stand out,
                inspire, and leave a lasting impression
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default First;
