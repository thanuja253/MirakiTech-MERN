"use client";
import React from "react";

interface AISuccessStory {
  id: number;
  title: string;
  image: string;
  description?: string;
  readMore?: string;
}

const aiStories: AISuccessStory[] = [
  {
    id: 1,
    title: "Premier Tech University Transforms Academic Process with Our Platform!",
    image: "https://cdn.mirakitech.com/home/jntu.png",
    description:
      "Jawaharlal Nehru Technological University (JNTU) partnered with MirakiTech to streamline and modernize its PhD thesis submission process.",
    readMore: "Read More →",
  },
];

const SuccessStoriesAI: React.FC = () => {
  return (
    <section className="py-16 md:py-20 lg:py-24 bg-white">
      <div className="max-w-[1248px] mx-auto px-4 lg:px-8">
        <div className="flex justify-between items-center mb-12 md:mb-16">
          <div></div>
          <h2
            style={{
              color: "#000000",
              fontFamily: '"Nunito Sans", Sans-serif',
              fontSize: "36px",
              fontWeight: 700,
              lineHeight: "50px",
            }}
          >
            Success Stories That Keep us Motivating
          </h2>
          <div></div>
        </div>

        {/* Two column layout - left fixed image size, right text styles */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          {/* Left image with exact size on lg */}
          <div className="w-full lg:w-[670px] lg:h-[510px] overflow-hidden rounded-2xl">
            <img
              src={aiStories[0].image}
              alt={aiStories[0].title}
              className="w-full h-full object-cover"
            />
          </div>

        {/* Right content */}
          <div>
            <h3
              style={{
                fontFamily: '"Nunito Sans", Sans-serif',
                fontSize: "27px",
                fontWeight: 700,
                lineHeight: "43px",
                color: "#0d0925",
                paddingBottom: "6px",
                margin: 0,
              }}
            >
              {aiStories[0].title}
            </h3>
            {/* Category pill */}
            <div className="inline-flex items-center px-5 py-3 rounded-full border border-[#F2CDBE] text-[#FF7D4D] mb-4" style={{ backgroundColor: '#FFF3ED' }}>
              Education
            </div>
            <p style={{ fontSize: 18, marginTop: 12 }}>
              {aiStories[0].description}
            </p>
            <div className="mt-4 text-[#0d0925] font-semibold cursor-pointer">Read More</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SuccessStoriesAI;


