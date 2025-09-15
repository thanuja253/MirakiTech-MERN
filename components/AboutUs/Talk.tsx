
"use client"
import React from 'react';

const Awards = () => {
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

  // Duplicate once for seamless, continuous scroll
  const loopedAwards = [...awards, ...awards];

  return (
    <>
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

          {/* Right Section - Awards Carousel (continuous, no dots) */}
          <div className="lg:w-3/5">
            <div className="bg-[#F3F6FC] rounded-2xl px-4 py-6" style={{ width: '650px', height: '277px' }}>
              {/* Continuous Awards Scroller */}
              <div className="relative overflow-hidden h-full">
                <div className="flex h-full animate-awards-scroll">
                  {loopedAwards.map((award, index) => (
                    <div key={index} className="px-3" style={{ flex: '0 0 33.3333%' }}>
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
            </div>
          </div>
        </div>
      </div>
    </div>
    <style jsx>{`
      @keyframes awards-scroll {
        0% { transform: translateX(0); }
        100% { transform: translateX(-50%); }
      }
      .animate-awards-scroll {
        width: 200%;
        animation: awards-scroll 25s linear infinite;
      }
    `}</style>
    </>
  );
};

export default Awards;
