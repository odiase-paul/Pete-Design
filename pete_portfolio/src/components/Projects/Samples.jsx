import { useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import SampleDisplay from "./SampleDisplay";
import StatusPage from "../Common/StatusPage";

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
      aboutClient: "About Project",
      aboutClientWriteUp:
        "Brand campaign visuals, seasonal announcements, and social media graphics crafted to communicate HEREL's identity with clarity and consistency.",
      images: herelImages,
    },
    {
      id: "boardroom-samples",
      heading: "Boardroom",
      aboutClient: "About Project",
      aboutClientWriteUp:
        "Hospitality promotional flyers, curated menus, and event-focused visual designs tailored for Boardroom Apartments.",
      images: boardroomImages,
    },
    {
      id: "herelPlay-samples",
      heading: "HEREL PLAY",
      aboutClient: "About Project",
      aboutClientWriteUp:
        "Vibrant countdown teasers, event posters, and digital engagement graphics designed for HEREL Play experiences.",
      images: herelPlayImage,
    },
    {
      id: "anchoria-samples",
      heading: "ANCHORIA",
      aboutClient: "About Project",
      aboutClientWriteUp:
        "Financial highlights, product announcements, and clean informational graphics designed for Anchoria Asset Management.",
      images: anchoriaImages,
    },
  ];
  const { ref: ref1, inView: inView1 } = useInView({
    threshold: 0.2,
    triggerOnce: true,
  });
  const item = items.find((route) => route.id === id);
  if (!item) {
    return (
      <StatusPage
        eyebrow="//PROJECTS"
        title="Project Not Found"
        description="The requested project collection could not be found."
      />
    );
  }

  return (
    <div id="homeTop" className="mt-28 md:mt-16 text-white">
      <div className="px-5">
        <div className="flex-centralize px-5 mt-10">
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
            {item.images.map((src, index) => (
              <div
                key={index}
                className="aspect-[4/5] overflow-hidden rounded-lg bg-dark-left"
              >
                <img
                  src={src}
                  alt={`${item.heading} sample ${index + 1}`}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Samples;
