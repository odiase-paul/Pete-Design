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
      question: "What is your return policy?",
      answer:
        "You can return any item within 30 days of purchase for a full refund. thejshdyhndh dheyjdehd eeyth",
    },
    {
      serialNumber: "02",
      question: "How long does shipping take?",
      answer:
        "Shipping usually takes 5–7 business days depending on your location.",
    },
    {
      serialNumber: "03",
      question: "Do you offer customer support?",
      answer:
        "Yes! We offer 24/7 customer support through email and live chat.",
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
        {faqs.map((faq, index) => (
          <div
            key={index}
            onClick={() => toggleFAQ(index)}
            className="border-gray-800 border-y py-7 cursor-pointer"
          >
            <button className="w-full flex justify-between items-center text-left font-semibold text-lg cursor-pointer">
              <div className="flex items-center gap-5 flex-1">
                <span className="text-dark-gray font-medium text-sm">
                  {faq.serialNumber}
                </span>
                <span className="uppercase text-[min(4vw,1.2rem)]">
                  {faq.question}
                </span>
              </div>
              <span className="cursor-pointer">
                {openItems.includes(index) ? <Minus /> : <Plus />}
              </span>
            </button>
            {openItems.includes(index) && (
              <div className="pl-12 px-6 py-2 text-dark-gray text-[min(4vw,1rem)] leading-[min(5vw,1.8rem)]">
                {faq.answer}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Faq;
