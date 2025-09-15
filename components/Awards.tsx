
"use client"
import React, { useState, useEffect } from 'react';

const Awards = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const awards = [
    {
      name: "Award 1",
      logo: "https://mirakitech.com/wp-content/uploads/2024/11/Frame-1321314757.png",
      alt: "Award 1"
    },
    {
      name: "Award 2",
      logo: "https://mirakitech.com/wp-content/uploads/2024/11/Frame-1321314758.png",
      alt: "Award 2"
    },
    {
      name: "Award 3",
      logo: "https://mirakitech.com/wp-content/uploads/2024/11/Frame-1321314759.png",
      alt: "Award 3"
    },
    {
      name: "Award 4",
      logo: "https://mirakitech.com/wp-content/uploads/2024/11/Awards-2.png",
      alt: "Award 4"
    },
    {
      name: "Award 5",
      logo: "https://mirakitech.com/wp-content/uploads/2024/11/Awards-3.png",
      alt: "Award 5"
    },
    {
      name: "Award 6",
      logo: "https://mirakitech.com/wp-content/uploads/2024/11/Awards-4.png",
      alt: "Award 6"
    }
  ];

  // Create extended array for infinite loop (triple the awards for seamless transitions)
  const extendedAwards = [...awards, ...awards, ...awards];

  // Initialize to middle section for consistent, smooth dot navigation
  useEffect(() => {
    setCurrentSlide(awards.length);
  }, [awards.length]);

  const goToSlide = (index: number) => {
    // Always navigate to the middle set to keep distance small and motion smooth
    setCurrentSlide(index + awards.length);
  };

  return (
    <div className="bg-white py-20">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          {/* Left Section - Text */}
          <div className="lg:w-2/5">
            <h2 
              className="text-left"
              style={{
                color: '#000000',
                fontFamily: '"Nunito Sans", Sans-serif',
                fontSize: '30px',
                fontWeight: 700,
                lineHeight: '37px'
              }}
            >
              
              It Takes a Lot to Achieve an<br/>
              Award, But We're Always<br/>
              Ready for it
            </h2>
          </div>

          {/* Right Section - Awards Carousel */}
          <div className="lg:w-3/5">
            <div className="bg-[#F3F6FC] rounded-2xl px-4 py-6" style={{ width: '650px', height: '277px' }}>
              {/* Awards Display with Smooth Transition */}
              <div className="relative overflow-hidden mb-3 h-full">
                <div 
                  className="flex transition-transform duration-700 ease-in-out h-full"
                  style={{
                    transform: `translateX(-${currentSlide * (100 / 3)}%)`
                  }}
                >
                  {extendedAwards.map((award, index) => (
                    <div key={index} className="w-1/3 flex-shrink-0 px-3">
                      <div 
                        className="bg-white rounded-lg p-0 flex items-center justify-center shadow-sm h-full overflow-hidden"
                        style={{ height: '230px' }}
                      >
                        <img 
                          src={award.logo} 
                          alt={award.alt}
                          className="w-full h-full object-contain scale-125"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Pagination Dots */}
              <div className="flex justify-center gap-2">
                {awards.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => goToSlide(index)}
                    className={`w-2 h-2 rounded-full transition-colors duration-200 ${
                      (currentSlide - awards.length) === index 
                        ? 'bg-black' 
                        : 'bg-gray-300 hover:bg-gray-400'
                    }`}
                    aria-label={`Go to slide ${index + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Awards;
