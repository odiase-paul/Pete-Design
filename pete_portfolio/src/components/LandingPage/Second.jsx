import React from "react";
import profileImage from "/src/assets/largeProfileImage.jpg";

const Second = () => {
  return (
    <div className="p-10 lg:py-10 lg:px-20 md:p-5 pb-10 border-gray-800 border-b">
      <img
        className="bg-cover lg:w-full brightness-70 rounded-lg"
        src={profileImage}
        alt=""
      />
    </div>
  );
};

export default Second;
