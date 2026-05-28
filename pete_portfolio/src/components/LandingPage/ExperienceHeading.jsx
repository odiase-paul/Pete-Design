import React from "react";

const ExperienceHeading = () => {
  const experienceData = [
    {
      company: "FREELANCER",
      role: "",
      year: "2019 - PRESENT",
    },
    {
      company: "GRAFIX PALACE",
      role: "design lead",
      year: "2021 - 2022",
    },
    {
      company: "GIDDI LIFESTYLE",
      role: "graphic designer",
      year: "2021 - PRESENT",
    },
    {
      company: "ASSETAR",
      role: "design lead",
      year: "2021 - PRESENT",
    },
    {
      company: "HORIZON",
      role: "design lead",
      year: "2021 - PRESENT",
    },
    {
      company: "HEREL",
      role: "graphic designer",
      year: "2022 - PRESENT",
    },
    {
      company: "PRIME HAVANA",
      role: "graphic designer",
      year: "2022 - 2023",
    },
    {
      company: "BOARDROOM APARTMENTS",
      role: "graphic designer",
      year: "2023 - 2025",
    },
    {
      company: "HIGC HEALTH CONSULTANTS",
      role: "graphic designer",
      year: "2023 - PRESENT",
    },
    {
      company: "HEREL PLAY",
      role: "graphic designer",
      year: "2024 - PRESENT",
    },
    {
      company: "REGAL BUSINESS HUB",
      role: "graphic designer",
      year: "2023 - PRESENT",
    },
    {
      company: "ANCHORIA AM",
      role: "graphic designer",
      year: "2025",
    },
  ];

  return (
    <section className="relative text-white  px-6 md:px-14 py-5 overflow-hidden  before:content-[''] before:absolute before:inset-0 before:opacity-10 before:pointer-events-none">
      {/* EXPERIENCE GRID */}
      <div className="relative">
        {/* ONE CONTINUOUS LINE */}
        <div className="md:hidden absolute left-[7px] top-0 bottom-0 w-[1px] bg-white/40"></div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-10 gap-y-14 mt-16">
          {experienceData.map((item, i) => (
            <div key={i} className="relative pl-8">
              {/* EACH LINE */}
              <div className="hidden md:block absolute left-[7px] top-0 bottom-0 w-[1px] bg-white/40"></div>
              {/* DOT */}
              <div className="absolute left-0 top-2 w-4 h-4 rounded-full bg-white"></div>

              <h2 className="font-bold text-[min(5vw,1.4rem)] uppercase">
                {item.company}
              </h2>

              {item.role && (
                <p className="text-[min(4vw,1.2rem)] font-raleway font-semibold capitalize  text-white/90">
                  {item.role}
                </p>
              )}

              <p className="text-[min(4vw,1rem)] font-raleway font-normal lowercase text-white/70">
                {item.year}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceHeading;
