import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { allGalleryImages } from "../../assets/images";

const Events = () => {
  const { ref, inView } = useInView({
    threshold: 0.2,
    triggerOnce: true,
  });

  return (
    <div id="homeTop" className="text-white px-5 lg:px-10">
      <div className="flex-centralize px-5 mt-28 md:mt-20">
        <motion.div
          ref={ref}
          initial={{ y: 100, opacity: 0 }}
          animate={inView ? { y: 0, opacity: 1 } : {}}
          transition={{ duration: 0.3, ease: "easeIn" }}
          className="font-helvetica px-5 text-center"
        >
          <p className="text-sm font-medium tracking-wide text-dark-gray mb-3">
            //GALLERY
          </p>
          <h1 className="font-semibold text-[min(9vw,20rem)] md:text-[min(10vw,15rem)] lg:text-[min(12vw,10rem)] uppercase">
            EVENTS
          </h1>
        </motion.div>
      </div>

      <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {allGalleryImages.map((src, index) => (
          <div
            key={index}
            className="aspect-[4/5] overflow-hidden rounded-xl bg-dark-left"
          >
            <img
              src={src}
              alt={`Event design ${index + 1}`}
              loading="lazy"
              decoding="async"
              className="block h-full w-full object-contain transition-transform duration-300 hover:scale-105"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Events;
