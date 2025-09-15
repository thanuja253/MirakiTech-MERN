"use client";
import React, { useState } from "react";

interface AccordionItem {
  id: number;
  title: string;
  description: string;
  image: string;
}

const WhyChooseUs: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [lastOpenedIndex, setLastOpenedIndex] = useState<number>(0);

  const accordionData: AccordionItem[] = [
    {
      id: 1,
      title: "AI & ML",
      description:
        "Our success stories speak volumes. Join a roster of satisfied clients who've witnessed remarkable growth with our tailored strategies.",
      image: "	 https://cdn.mirakitech.com/home/ai-ml.png",
    },
    {
      id: 2,
      title: "Enterprise Digital Resilience",
      description:
        "A team of seasoned professionals dedicated to understanding your unique business needs and crafting strategies that resonate with your target audience.",
      image: " https://cdn.mirakitech.com/home/digital.png ",
    },
    {
      id: 3,
      title: "Product Engineering",
      description:
        "Stay ahead of the curve with our innovative use of AI and the latest industry tools, ensuring you're always steps ahead in the dynamic digital landscape.",
      image: "	https://cdn.mirakitech.com/home/product.png ",
    },
    {
      id: 4,
      title: "Workload Automation",
      description:
        "Track your ROI with detailed, transparent reports. We believe in keeping you informed every step of the way.",
      image: " https://cdn.mirakitech.com/home/workload.png ",
    },
    {
      id: 4,
      title: "SAP Services",
      description:
        "Track your ROI with detailed, transparent reports. We believe in keeping you informed every step of the way.",
      image: "	https://cdn.mirakitech.com/home/sap.png ",
    },
    {
      id: 4,
      title: "Cloud",
      description:
        "Track your ROI with detailed, transparent reports. We believe in keeping you informed every step of the way.",
      image: "https://cdn.mirakitech.com/home/cloud.png",
    },

  ];

  const handleAccordionClick = (index: number) => {
    if (activeIndex === index) {
      setActiveIndex(-1);
    } else {
      setActiveIndex(index);
      setLastOpenedIndex(index);
    }
  };

  const displayedIndex = activeIndex !== -1 ? activeIndex : lastOpenedIndex;

  return (
    <section className=" py-16 md:py-20 lg:py-24">
      <div className="max-w-[1248px] mx-auto px-4 lg:px-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-3xl lg:text-4xl font-extrabold text-black-800 leading-[1.35]">
            From ideation to execution, <span className="text-[#FF0000]">'Our Services'</span> help you achieve
            <span className="block mt-4">technological excellence</span>
          </h2>
         
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-[60%_40%] gap-4 lg:gap-6 items-stretch">
          {/* Right Side - Image (moved to right) */}
          <div className="order-2 lg:order-2 h-[500px] lg:h-[600px]">
            <div className="rounded-2xl overflow-hidden h-full flex items-start justify-center bg-white shadow-sm pt-8">
              <img
                src={accordionData[displayedIndex].image}
                alt={accordionData[displayedIndex].title}
                className="w-[85%] lg:w-[75%] h-[380px] lg:h-[450px] object-cover rounded-2xl transition-all duration-500"
                key={displayedIndex}
              />
            </div>
          </div>

          {/* Left Side - Accordion */}
          <div className="order-1 lg:order-1 self-stretch">
            {accordionData.map((item, index) => (
              <div key={item.id} className="relative">
                <button
                  onClick={() => handleAccordionClick(index)}
                  className="w-full flex justify-between items-center text-left group"
                  style={{ width: '620px', height: '67px' }}
                >
                  <h3 className="text-[24px] md:text-xl font-semibold text-black group-hover:text-gray-800 transition-colors">
                    {item.title}
                  </h3>
                   <svg
                     className={`w-5 h-5 text-gray-600 transition-transform duration-300 ml-2 ${
                       activeIndex === index ? "rotate-180" : ""
                     }`}
                     fill="none"
                     stroke="currentColor"
                     viewBox="0 0 24 24"
                     strokeWidth={2.5}
                   >
                     <path
                       strokeLinecap="round"
                       strokeLinejoin="round"
                       d="M5 15l7-7 7 7"
                     />
                   </svg>
                </button>
                <div className="border-b border-gray-200" style={{ width: '620px' }}></div>

                <div
                  className={`overflow-hidden transition-all duration-300 mt-2 mb-2 ${
                    activeIndex === index ? "max-h-[54px] pb-4" : "max-h-0"
                  }`}
                  style={{ width: '445px' }}
                >
                  <p className="text-black-600 text-base leading-relaxed pr-6">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile Talk to Us Button */}
        <div className="mt-10 md:hidden flex justify-center">
          <button className="inline-flex items-center px-6 py-3 bg-white border border-gray-300 text-gray-800 font-medium rounded-lg hover:bg-gray-100 transition-all duration-300 group">
            Talk to Us
            <svg
              className="ml-2 w-5 h-5 transition-transform duration-300 group-hover:translate-x-1"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;


