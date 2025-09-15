"use client";
import React, { useState } from "react";

interface HappeningItem {
  id: number;
  title: string;
  image: string;
  isBlack?: boolean;
}

const RecentHappenings: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number>(0);

  const happenings: HappeningItem[] = [
    {
      id: 1,
      title: "MirakiTech All Set to Offer Superior Security & Support to the Middle East with Dubai NOC/SOC Center.",
      image: "https://cdn.mirakitech.com/home/middek-east.webp",
      isBlack: false
    },
    {
      id: 2,
      title: "MirakiTech Allies with LeadSquared to Elevate Clients' Marketing Success.",
      image: "https://cdn.mirakitech.com/home/allies.webp",
      isBlack: true
    },
    {
      id: 3,
      title: "MirakiTech and JNTU Ink MoU to Revolutionize PhD Thesis Submissions",
      image: "https://cdn.mirakitech.com/home/jntu.webp",
      isBlack: false
    },
    {
      id: 4,
      title: "MirakiTech Expands Global Footprint with New Office in Canada",
      image: "https://cdn.mirakitech.com/home/canada.webp",
      isBlack: true
    }
  ];

  const handleCardHover = (index: number) => {
    setActiveIndex(index);
  };

  return (
    <section className="py-16 md:py-20 lg:py-24 bg-white">
      <div className="max-w-[1248px] mx-auto px-4 lg:px-8">
        {/* Header */}
        <div className="mb-12 md:mb-16">
          <h2 
            style={{
              color: '#333333',
              fontFamily: '"Nunito Sans", Sans-serif',
              fontSize: '36px',
              fontWeight: 700,
              lineHeight: '53px'
            }}
          >
            Recent happenings at MirakiTech
          </h2>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-[599px_1fr] gap-8 items-start">
          {/* Left Side - Image */}
          <div className="order-1 lg:order-1">
            <div 
              className="rounded-2xl overflow-hidden"
              style={{ width: '599px', height: '766px' }}
            >
              <img
                src={happenings[activeIndex].image}
                alt={happenings[activeIndex].title}
                className="w-full h-full object-cover transition-all duration-500"
                key={activeIndex}
              />
            </div>
          </div>

          {/* Right Side - Cards Grid */}
          <div className="order-2 lg:order-2">
            <div className="grid grid-cols-2 gap-4">
              {happenings.map((item, index) => (
                <div
                  key={item.id}
                  className="relative cursor-pointer transition-all duration-300 bg-white text-black hover:bg-black hover:text-white hover:rounded-2xl"
                  style={{ width: '280px', height: '370px' }}
                  onMouseEnter={() => handleCardHover(index)}
                >
                  {/* Content */}
                  <div className="p-6">
                    <h3 className="text-lg font-semibold leading-tight mb-20">
                      {item.title}
                    </h3>
                    <div className="mt-auto pt-20">
                      <span className="text-sm font-medium">
                        Read More →
                      </span>
                    </div>
                  </div>
                  
                  {/* Top line for all cards */}
                  <div className="absolute top-0 left-4 right-4 border-t-2 border-gray-800"></div>
                  
                  {/* Bottom line - only for bottom row items to avoid double lines */}
                  {index >= 2 && (
                    <div className="absolute bottom-0 left-4 right-4 border-b-2 border-gray-800"></div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RecentHappenings;
