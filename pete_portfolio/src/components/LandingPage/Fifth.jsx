import React from "react";
import firstOne from "../../assets/image1.jpg";
import firstTwo from "../../assets/image2.jpg";
import second from "../../assets/image6.jpg";
import thirdOne from "../../assets/image4.jpg";
import thirdTwo from "../../assets/image5.jpg";
import fourth from "../../assets/image3.jpg";
const Fifth = () => {
  return (
    <div className="font-clash-display text-white underline-section">
      <div className="px-5 flex justify-between items-center text-sm font-medium tracking-wide">
        <p className="text-dark-gray hidden md:block">04</p>
        <p>//PETE'S DESIGN</p>
        <p className="text-dark-gray">SAMPLES</p>
      </div>
      <div className="flex-centralize mt-10 px-5">
        <p className="font-semibold text-center text-[min(6vw,2.5rem)] uppercase leading-7 md:leading-9">
          Colors whisper, shapes align, A story unfolds in every line. Pixels
          dance, a canvas wide, Ideas and dreams in hues collide.
        </p>
        <p className="font-share-signature font-normal text-[min(8vw,2rem)] mt-10">
          Pete Design
        </p>
      </div>
      <div className="flex justify-between items-center mt-10 md:mt-20 px-5 brightness-90">
        <div className="w-[46%] lg:w-[40%] lg:h-[500px] ">
          <img className="w-full h-full rounded-2xl" src={firstOne} alt="" />
        </div>
        <div className="w-[46%] lg:w-[40%] lg:h-[500px]">
          <img className="w-full h-full rounded-2xl" src={firstTwo} alt="" />
        </div>
      </div>
      <div className="flex justify-center items-center mt-15 md:mt-30 px-5 brightness-90">
        <div className="w-[55%] lg:w-[50%] lg:h-[500px]">
          <img className="w-full h-full rounded-2xl" src={second} alt="" />
        </div>
      </div>
      <div className="flex justify-between items-center mt-15 md:mt-30 px-5 brightness-90">
        <div className="w-[46%]  lg:w-[40%] lg:h-[500px]">
          <img className="w-full h-full rounded-2xl" src={thirdOne} alt="" />
        </div>
        <div className="w-[46%]  lg:w-[40%] lg:h-[500px]">
          <img className="w-full h-full rounded-2xl" src={thirdTwo} alt="" />
        </div>
      </div>
      <div className="flex justify-center items-center mt-15 md:mt-30 px-5 brightness-90">
        <div className="w-[55%] lg:w-[50%] lg:h-[500px]">
          <img className="w-full h-full rounded-2xl" src={fourth} alt="" />
        </div>
      </div>
    </div>
  );
};

export default Fifth;
