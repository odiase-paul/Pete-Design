import { Minus, Plus } from "lucide-react";
import React, { useState } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
const Faq = () => {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true });
  const [openItems, setOpenItems] = useState([]);

  const toggleFAQ = (index) => {
    if (openItems.includes(index)) {
      setOpenItems(openItems.filter((i) => i !== index));
    } else {
      setOpenItems([...openItems, index]);
    }
  };

  const faqs = [
    {
      serialNumber: "01",
      question: "What design services do you offer?",
      answer:
        "I craft brand identities, logos, social media graphics, event flyers, promotional visuals, and print-ready marketing materials tailored to your brand.",
    },
    {
      serialNumber: "02",
      question: "What tools do you use for your projects?",
      answer:
        "I primarily work with Adobe Photoshop, Illustrator, InDesign, and Lightroom to deliver crisp visuals optimized for both web and print.",
    },
    {
      serialNumber: "03",
      question: "How can we start a project together?",
      answer:
        "Head over to the Reach Me page to send your project brief, or reach out directly by phone or email so we can discuss your timeline and goals.",
    },
  ];

  return (
    <div className="text-white font-helvetica">
      <div className="px-5 flex justify-between items-center text-sm font-medium tracking-wide">
        <p className="text-dark-gray hidden md:block">07</p>
        <p>//FAQ</p>
        <p className="text-dark-gray">QUESTIONS</p>
      </div>
      <motion.div
        ref={ref}
        initial={{ y: 80, opacity: 0 }}
        animate={inView ? { y: 0, opacity: 1 } : {}}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="font-semibold mt-10 md:mt-20 text-[min(7vw,2rem)] leading-[min(7vw,2rem)] flex-centralize"
      >
        <p className="">FREQUENTLY</p>
        <p className="">ASKED QUESTIONS</p>
      </motion.div>

      <div className="w-full max-w-3xl mx-auto p-5 mt-10 font-raleway">
        {faqs.map((faq, index) => {
          const isItemOpen = openItems.includes(index);
          return (
            <div
              key={faq.serialNumber}
              className="border-gray-800 border-y py-7"
            >
              <button
                type="button"
                aria-expanded={isItemOpen}
                onClick={() => toggleFAQ(index)}
                className="w-full flex justify-between items-center text-left font-semibold text-lg cursor-pointer"
              >
                <div className="flex items-center gap-5 flex-1">
                  <span className="text-dark-gray font-medium text-sm">
                    {faq.serialNumber}
                  </span>
                  <span className="uppercase text-[min(4vw,1.2rem)]">
                    {faq.question}
                  </span>
                </div>
                <span className="cursor-pointer">
                  {isItemOpen ? <Minus /> : <Plus />}
                </span>
              </button>
              {isItemOpen && (
                <div className="pl-12 px-6 py-2 text-dark-gray text-[min(4vw,1rem)] leading-[min(5vw,1.8rem)]">
                  {faq.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Faq;
