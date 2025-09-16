"use client";
import React from "react";

type Resource = {
  id: number;
  date: string;
  title: string;
  description: string;
  image: string;
};

const resources: Resource[] = [
  {
    id: 1,
    date: "06 Oct 2024",
    title: "Cloud Computing",
    description:
      "Cloud Computing Trends That are Set to Rule the Next Five Years",
    image: "		https://mirakitech.com/wp-content/uploads/2024/11/image-5-1024x609.png",
  },
  {
    id: 2,
    date: "16 Nov 2024",
    title: "Enterprise Observability",
    description:
      "Enterprise Observability: Your Lighthouse in the Digital Storm",
    image: "	https://mirakitech.com/wp-content/uploads/2024/11/image-4-1024x609.png",
  },
  {
    id: 3,
    date: "06 Sep 2024",
    title: "Workload Automation",
    description:
      "Trends that are Shaping the Future of Workload Automation",
    image: "	https://mirakitech.com/wp-content/uploads/2024/11/image-6-1024x609.png",
  },
];

const Resources: React.FC = () => {
  return (
    <section className="py-16 md:py-20 lg:py-24 bg-[#F7F9FF]">
      <div className="max-w-[1248px] mx-auto px-4 lg:px-8">
        {/* Heading */}
        <h2
          className="mb-10"
          style={{
            color: "var(--e-global-color-a7933dd)",
            fontFamily: '"Nunito Sans", Sans-serif',
            fontSize: "43px",
            fontWeight: 700,
            lineHeight: "48px",
          }}
        >
          From learners to experts, our library of <span style={{ color: "#FF0000" }}>'Resources'</span> offers
          <br className="hidden md:block" /> insights to everyone
        </h2>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {resources.map((item) => (
            <a
              key={item.id}
              href="#"
              className="group block rounded-2xl overflow-hidden border border-transparent bg-transparent hover:bg-white transition-colors duration-300"
            >
              <div className="aspect-[16/10] w-full overflow-hidden p-2 rounded-2xl">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover rounded-2xl"
                />
              </div>
              <div className="px-3 sm:px-4 lg:px-5 pt-4 pb-6">
                <div className="text-sm text-gray-500 mb-2">{item.date}</div>
                <h3 className="text-[20px] font-[800] text-black mb-2">{item.title}</h3>
                <p className="text-gray-600 text-[16px] leading-relaxed">{item.description}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Resources;


