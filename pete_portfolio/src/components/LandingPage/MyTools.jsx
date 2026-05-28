import React from "react";
import { useInView } from "react-intersection-observer";
import { motion } from "framer-motion";
const Seventh = () => {
  const tools = [
    {
      heading: "PHOTOSHOP",
      toolFunction: "IMAGE EDITING AND MANIPULATION SOFTWARE",
      about:
        "Adobe Photoshop is a powerfull image editing and graphic design software developed by Adobe Inc.",
    },
    {
      heading: "ILLUSTRATOR",
      toolFunction: "VECTOR GRAPHICS & LOGOS",
      about:
        "Adobe Illustrator is a professional vector graphics software developed by Adobe Inc.",
    },
    {
      heading: "INDESIGN",
      toolFunction: "multi-page layouts & handling large amounts of text",
      about:
        "Adobe InDesign is a professional desktop publishing (DTP) and layout design software developed by Adobe Inc.",
    },
    {
      heading: "LIGHTROOM",
      toolFunction: "PHOTO MANAGEMENT & EDITING",
      about:
        "Adobe Lightroom is a photo editing and management software developed by Adobe, mainly used for organizing, enhancing, and sharing images",
    },
  ];

  return (
    <div className=" text-white font-helvetica">
      <div className="px-5 flex justify-between items-center text-sm font-medium tracking-wide">
        <p className="text-dark-gray hidden md:block">06</p>
        <p>//MY TOOLS</p>
        <p className="text-dark-gray">HOW I CREATE</p>
      </div>
      <div className="flex flex-col lg:flex-row justify-center mt-10 px-5 gap-5">
        <div className="lg:w-[40%] max-lg:mb-5 font-semibold text-[min(8vw,2rem)] lg:text-[min(10vw,2.5rem)]">
          <p className="max-lg:text-center">STACK & TOOLS</p>
        </div>
        <div className="lg:w-[60%] flex flex-col gap-10">
          {tools.map((item, index) => {
            const { ref, inView } = useInView({
              triggerOnce: false,
              threshold: 0.5,
            });

            return (
              <motion.div
                ref={ref}
                initial={{ y: 50, opacity: 0 }}
                animate={inView ? { y: 0, opacity: 1 } : { y: 30, opacity: 0 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                key={index}
                className="flex flex-col gap-2"
              >
                <p className="font-semibold text-[min(7vw,1.4rem)] uppercase">
                  {item.heading}
                </p>
                <p className="text-[min(5vw,1rem) font-medium uppercase">
                  {item.toolFunction}
                </p>
                <p className="font-raleway text-dark-gray text-[min(4vw,1rem)]">
                  {item.about}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Seventh;
