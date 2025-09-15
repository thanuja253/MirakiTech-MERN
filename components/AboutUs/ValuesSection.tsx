"use client"
import React, { useState } from 'react';

const ValuesSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const valuesData = [
    // First set of cards
    [
      {
        icon: "https://mirakitech.com/wp-content/uploads//2025/05/Vector-1.svg",
        title: "Employee Satisfaction",
        description: "With a culture of collaboration, and empowerment, we ensure our people are happy and fulfilled."
      },
      {
        icon: "https://mirakitech.com/wp-content/uploads//2025/06/revel.svg",
        title: "Reliable Strategies",
        description: "Our proven, data-driven approaches ensure sustainable growth, resilience, and enduring success."
      },
      {
        icon: "https://mirakitech.com/wp-content/uploads//2025/05/Vector-2.svg",
        title: "Global Network",
        description: "With a strong global presence, we provide localized expertise and innovative solutions to clients."
      }
    ],
    // Second set of cards
    [
      {
        icon: "https://mirakitech.com/wp-content/uploads//2025/05/s03.svg",
        title: "Innovation Excellence",
        description: "We continuously push boundaries with cutting-edge technology and creative problem-solving approaches."
      },
      {
        icon: "https://mirakitech.com/wp-content/uploads//2025/06/revel.svg",
        title: "Client Partnership",
        description: "Building lasting relationships through trust, transparency, and delivering exceptional value."
      },
      {
        icon: "https://mirakitech.com/wp-content/uploads//2025/05/s02.svg",
        title: "Agile Solutions",
        description: "Rapid deployment and flexible methodologies that adapt to your evolving business needs."
      }
    ]
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 py-16">
      {/* Values Section Heading */}
      <h2 className="mb-12 text-[#000000] font-nunito text-[36px] font-bold leading-[54px]">
        We embody VALUES that resonate, fueling our journey with purpose and passion
      </h2>

      {/* Values Cards Carousel */}
      <div className="mb-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {valuesData[currentSlide].map((value, index) => (
            <div 
              key={index}
              className="bg-white rounded-lg p-4 shadow-lg border border-gray-100 h-64"
            >
              {/* Icon */}
              <div className="mb-4 flex justify-center">
                <img 
                  src={value.icon} 
                  alt={value.title}
                  className="w-16 h-16 object-cover rounded-full"
                />
              </div>
              
              {/* Title */}
              <h3 className="font-nunito text-[20px] font-semibold leading-[37px] mb-3 text-center text-[#000000]">
                {value.title}
              </h3>
              
              {/* Description */}
              <p className="text-center text-[#000000] font-nunito text-[17px] font-normal leading-[24px]">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Pagination Dots */}
      <div className="flex justify-center gap-2">
        {valuesData.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-2 h-2 rounded-full transition-colors duration-200 ${
              currentSlide === index 
                ? 'bg-black' 
                : 'bg-gray-300 hover:bg-gray-400'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default ValuesSection;
