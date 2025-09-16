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
      title: "Trend Analysis & Predictions",
      description:
        "MirakiTech's Trend Analysis & Predictions service goes beyond prediction - it shapes your future. Leveraging cutting-edge methodologies and industry partnerships, we analyze historical data, identify trends, and create predictive models. Our experts blend innovative approaches with advanced technology to deliver actionable insights that drive intelligent business decisions.",
      image: "https://cdn.mirakitech.com/ai-services/predictive-analytics/capabilites-pa.png",
    },
    {
      id: 2,
      title: "Decision Algorithms",
      description:
        "We empower you with cutting-edge tools powered with AI and ML to optimize complex decisions and streamline operations. Our approach transcends traditional analytics by developing intelligent algorithms that perform real-time data analysis. This enables us to deliver actionable insights swiftly, empowering your team to make efficient, data-driven decisions that propel your business forward.",
      image: "/images/landing-page-WhyChoose/ychoseus1.webp",
    },
    {
      id: 3,
      title: "Risk Identification",
      description:
        "It's time to see the threats before they become disasters. MirakiTech's Risk Identification service is your comprehensive shield against uncertainty. We go beyond basic identification, profiling every potential risk and monitoring them in real time. Our advanced data analysis and Utilitarian AI tactics act as your early-warning system, pinpointing threats before they disrupt your business.",
      image: "/images/landing-page-WhyChoose/ychoseus2.webp",
    },
    {
      id: 4,
      title: "Demand Forecasting",
      description:
        "Optimize your supply chain with our Demand Forecasting service. We use data-driven insights for personalized forecasting, analyze promotion impacts, and foster collaborative planning across your supply chain. Using historical data analysis, predictive modeling, and demand sensing, we anticipate future customer demands to unlock optimized inventory, cost savings, and increased profitability.",
      image: "/images/landing-page-WhyChoose/ychoseai.webp",
    },
  ];

  const handleAccordionClick = (index: number) => {
    if (activeIndex === index) {
      // closing current accordion → keep last opened
      setActiveIndex(-1);
    } else {
      // opening new accordion
      setActiveIndex(index);
      setLastOpenedIndex(index);
    }
  };

  // always show either active image OR last opened image
  const displayedIndex = activeIndex !== -1 ? activeIndex : lastOpenedIndex;

  return (
    <section className="bg-[#F7F7F7] py-16 md:py-20 lg:py-24">
      <div className="max-w-[1248px] mx-auto px-4 lg:px-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-3xl lg:text-4xl font-extrabold text-black-800">
            Our Predective Analytics Capabilities
          </h2>
          {/* <button className="hidden md:inline-flex items-center px-6 py-3 lg:px-8 lg:py-4 bg-white border border-gray-300 text-gray-800 font-medium rounded-lg hover:bg-gray-100 transition-all duration-300 group">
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
          </button> */}
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-[40%_60%] gap-10 lg:gap-16 items-stretch">
          {/* Left Side - Image */}
          <div className="order-2 lg:order-1 h-full">
            <div className="rounded-2xl overflow-hidden h-full flex items-center justify-center bg-white shadow-sm max-w-[520px] mx-auto">
              <img
                src="https://cdn.mirakitech.com/ai-services/predictive-analytics/capabilites-pa.png"
                alt={accordionData[displayedIndex].title}
                className="w-full h-[340px] lg:h-[480px] object-cover rounded-2xl transition-all duration-500"
                key={displayedIndex}
              />
            </div>
          </div>

          {/* Right Side - Accordion */}
          <div className="order-1 lg:order-2 divide-y divide-gray-300 self-center -ml-8 pl-8 md:-ml-12 md:pl-12">
            {accordionData.map((item, index) => (
              <div key={item.id}>
                <button
                  onClick={() => handleAccordionClick(index)}
                  className="w-full py-5 flex justify-between items-center text-left group"
                >
                  <h3
                    className="text-[24px] md:text-xl font-semibold text-black group-hover:text-gray-800 transition-colors inline-block"
                    style={{ paddingRight: 10 }}
                  >
                    {item.title}
                  </h3>
                  <svg
                    className={`w-6 h-6 text-gray-600 transition-transform duration-300 ${
                      activeIndex === index ? "rotate-180" : ""
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>

                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    activeIndex === index ? "max-h-40 pb-4" : "max-h-0"
                  }`}
                >
                  <p className="text-black-600 text-[18px] leading-relaxed pr-6">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile Talk to Us Button */}
        <div className="mt-10 md:hidden flex justify-center">
          {/* <button className="inline-flex items-center px-6 py-3 bg-white border border-gray-300 text-gray-800 font-medium rounded-lg hover:bg-gray-100 transition-all duration-300 group">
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
          </button> */}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
