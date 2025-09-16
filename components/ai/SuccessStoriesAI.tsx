"use client";
import React, { useState } from "react";

interface AISuccessStory {
  id: number;
  title: string;
  image: string;
  description?: string;
  readMore?: string;
  category?: string;
}

const aiStories: AISuccessStory[] = [
  {
    id: 1,
    title: "Premier Tech University Transforms Academic Process with Our Platform!",
    image: "https://cdn.mirakitech.com/buzz/Success/jntu.png",
    description:
      "Jawaharlal Nehru Technological University (JNTU) partnered with MirakiTech to streamline and modernize its PhD thesis submission process.",
    readMore: "Read More →",
    category: "Education",
  },
  {
    id: 2,
    title: "Doctor-Patient Coordination Transformed with Our High-tech Clinic Management System!",
    image: "https://cdn.mirakitech.com/buzz/Success/aroygra.png",
    description:
      "Aarogya, an Indian healthcare firm, needed a robust, scalable, cloud-based Clinic Management System (CMS) to streamline operations, enhance patient experience, manage complex workflows, integrate with healthcare devices, and deliver actionable insights for better decision-making.",
    readMore: "Read More →",
    category: "Healthcare",
  },
];

const SuccessStoriesAI: React.FC = () => {
  const [index, setIndex] = useState<number>(0);
  const current = aiStories[index];

  const next = () => setIndex((prev) => (prev + 1) % aiStories.length);
  const prev = () => setIndex((prev) => (prev - 1 + aiStories.length) % aiStories.length);

  return (
    <section className="py-20 md:py-24 lg:py-28 bg-white">
      <div className="max-w-[1248px] mx-auto px-4 lg:px-8">
        <div className="flex justify-between items-center mb-12 md:mb-16">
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
          <button
            className="hidden md:inline-flex items-center gap-2 elementor-button"
            style={{
              fontFamily: '"Nunito Sans", Sans-serif',
              fontSize: 16,
              fontWeight: 500,
              textDecoration: 'none',
              fill: '#000000',
              color: '#000000',
              backgroundColor: '#FFFFFF00',
              transitionDuration: '0.4s',
              borderStyle: 'solid',
              borderWidth: 1,
              borderColor: '#000000FA',
              borderRadius: 6,
              padding: '17px 28px 13px 28px'
            }}
          >
            <span>View All</span>
            <span className="ml-2">→</span>
          </button>
        </div>

        {/* Two column layout - left fixed image size, right text styles */}
        <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-16 items-center z-0">
          {/* Left image with exact size on lg */}
          <div className="w-full lg:w-[670px] lg:h-[510px] overflow-hidden rounded-l-2xl rounded-r-none lg:ml-8 relative z-10 bg-white">
            <img
              src={current.image}
              alt={current.title}
              className="w-full h-full object-cover"
            />
          </div>

        {/* Right content */}
          <div className="pl-6 lg:pl-28 -mt-2 lg:-mt-4">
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
              {current.title}
            </h3>
            {/* Category pill */}
            <div
              className="inline-flex items-center mb-4"
              style={{
                color: '#FF5E19',
                border: '1px solid #FF5E19',
                padding: '8px 18px',
                borderRadius: 24,
                fontSize: 16,
                fontWeight: 500,
              }}
            >
              {current.category}
            </div>
            <p style={{ fontSize: 18, marginTop: 12 }}>
              {current.description}
            </p>
            <div className="mt-4 text-[#0d0925] font-bold cursor-pointer">Read More</div>
          </div>

          {/* Side arrows placed next to image and content */}
          <button
            onClick={prev}
            aria-label="Previous"
            className="hidden lg:flex absolute top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white border border-gray-300 flex items-center justify-center hover:bg-gray-50 transition-colors shadow-sm"
            style={{ left: '-20px' }}
          >
            <svg className="w-6 h-6 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={3}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            onClick={next}
            aria-label="Next"
            className="hidden lg:flex absolute top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white border border-gray-300 flex items-center justify-center hover:bg-gray-50 transition-colors shadow-sm"
            style={{ right: '-24px' }}
          >
            <svg className="w-6 h-6 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={3}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        {/* Dots */}
        <div className="flex items-center justify-center gap-2 mt-6">
          {aiStories.map((s, i) => (
            <span key={s.id} className={`w-2 h-2 rounded-full ${i === index ? 'bg-black' : 'bg-gray-300'}`}></span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SuccessStoriesAI;


