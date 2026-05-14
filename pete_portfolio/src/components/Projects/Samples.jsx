import React from "react";
import { useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import SampleDisplay from "./SampleDisplay";

import {
  anchoriaImages,
  boardroomImages,
  herelImages,
  herelPlayImage,
} from "../../assets/images";

const Samples = () => {
  const { id } = useParams();
  const items = [
    {
      id: "herel-samples",
      heading: "Herel",
      aboutClient: "About Client",
      aboutClientWriteUp:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
      images: herelImages,
    },
    {
      id: "boardroom-samples",
      heading: "Boardroom",
      aboutClient: "About Client",
      aboutClientWriteUp:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
      images: boardroomImages,
    },
    {
      id: "herelPlay-samples",
      heading: "HEREL PLAY",
      aboutClient: "About Client",
      aboutClientWriteUp:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
      images: herelPlayImage,
    },
    {
      id: "anchoria-samples",
      heading: "ANCHORIA",
      aboutClient: "About Client",
      aboutClientWriteUp:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
      images: anchoriaImages,
    },
  ];
  const { ref: ref1, inView: inView1 } = useInView({
    threshold: 0.2,
    triggerOnce: true,
  });
  const item = items.find((route) => route.id === id);
  if (!item)
    return <h1 className="text-center font-raleway text-lg">Item not found</h1>;

  return (
    <div id="homeTop" className="mt-50 text-white">
      <div className="px-5">
        <div className="flex-centralize px-5 mt-40">
          <motion.div
            ref={ref1}
            initial={{ y: 100, opacity: 0 }}
            animate={inView1 ? { y: 0, opacity: 1 } : {}}
            transition={{ duration: 0.3, ease: "easeIn" }}
            className="font-helvetica px-5"
          >
            <h1 className="font-semibold text-[min(9vw,20rem)] md:text-[min(10vw,15rem)] lg:text-[min(12vw,7rem)] uppercase">
              {item.heading}
            </h1>
          </motion.div>
        </div>

        <div>
          <div className="max-md:flex-col flex justify-between gap-5 mt-10">
            <div className="lg:w-1/2 text-[min(5vw,1.3rem)] font-raleway font-semibold uppercase">
              <p>{item.aboutClient}</p>{" "}
            </div>
            <div className="lg:w-1/2 text-[min(5vw,1.1rem)] font-extralight font-raleway">
              <p>{item.aboutClientWriteUp}</p>
            </div>
          </div>
        </div>

        {/* sampleDisplayBanner */}
        <div className="mt-15">
          <SampleDisplay images={item.images} />
        </div>

        {/* sampleDisplay */}

        <div className="mt-15">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {item.images.map((items, index) => {
              return <img key={index} src={items} alt="" className="" />;
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Samples;
