"use client";
import React, { useState, useRef, useEffect } from "react";

interface HistoryItem {
  year: string;
  title: string;
  description: string;
  image: string;
}

const HistoryTimeline: React.FC = () => {
  const [activeYear, setActiveYear] = useState<number>(0);
  const sectionsRef = useRef<(HTMLElement | null)[]>([]);
  const indicatorRef = useRef<HTMLDivElement>(null);

  const historyData: HistoryItem[] = [
    {
      year: "2011",
      title: "The Beginning",
      description: "WISDOMKITES Was Founded By A 4-Member Team To Make Innovative Tech Solutions Accessible To All",
      image: "https://cdn.mirakitech.com/about/about/abt-beginning.png"
    },
    {
      year: "2012",
      title: "First Major Project",
      description: "Successfully delivered our first enterprise solution, establishing our reputation in the tech industry",
      image: "https://cdn.mirakitech.com/about/about/abt-first-product.png"
    },
    {
      year: "2014",
      title: "Team Expansion",
      description: "Grew our team to 20+ members and expanded our service offerings across multiple domains",
      image: "https://cdn.mirakitech.com/about/about/abt-horizons.png"
    },
    {
      year: "2015",
      title: "International Recognition",
      description: "Received our first international award for innovative technology solutions",
      image: "https://cdn.mirakitech.com/about/about/abt-Innovation.png"
    },
    {
      year: "2016",
      title: "Digital Transformation",
      description: "Pioneered digital transformation solutions for Fortune 500 companies",
      image: "	https://cdn.mirakitech.com/about/about/abt-new-chapter.png"
    },
    {
      year: "2017",
      title: "AI & ML Integration",
      description: "Launched our AI and Machine Learning division to provide cutting-edge solutions",
      image: "https://cdn.mirakitech.com/about/about/abt-milestone.png"
    },
    {
      year: "2018",
      title: "Global Expansion",
      description: "Expanded operations to multiple countries and established international partnerships",
      image: "	https://cdn.mirakitech.com/about/about/abt-global.png"
    },
    {
      year: "2019",
      title: "Strategic Alliance",
      description: "Became Robert  Marktech USA’s Offcial Offshore Partner",
      image: "	https://cdn.mirakitech.com/about/about/abt-strategic.png"
    },
    {
      year: "2022",
      title: "USA Office",
      description: "Opended An Offcie In The USA, Widening Our Global  Footprint",
      image: "https://cdn.mirakitech.com/about/about/abt-usa.png"
    },
    {
      year: "2023",
      title: "The Digital Expansion",
      description: "Launched Miraki Digital AI, Our AI Marketing Arm,Entering Digital Marketing",
      image: "https://cdn.mirakitech.com/about/about/abt-digital.png"
    },
    {
      year: "2024",
      title: "The Dubai & Canada Expansions ",
      description: "Established New Offices In Dubai  And Canada,Enhancing Our Influence Across The Middle East And North America",
      image: "	https://cdn.mirakitech.com/about/about/abt-expansions.png"
    }
  ];

  useEffect(() => {
    const handleScroll = () => {
      const scrollContainer = document.querySelector('.scroll-tab');
      if (scrollContainer) {
        const scrollTop = scrollContainer.scrollTop;
        const itemHeight = 500; // Height of each year section
        const newIndex = Math.round(scrollTop / itemHeight);
        const clampedIndex = Math.max(0, Math.min(historyData.length - 1, newIndex));
        setActiveYear(clampedIndex);
      }
    };

    const scrollContainer = document.querySelector('.scroll-tab');
    if (scrollContainer) {
      scrollContainer.addEventListener('scroll', handleScroll);
    }

    return () => {
      if (scrollContainer) {
        scrollContainer.removeEventListener('scroll', handleScroll);
      }
    };
  }, []);

  useEffect(() => {
    updateIndicator();
  }, [activeYear]);

  const updateIndicator = () => {
    if (indicatorRef.current) {
      indicatorRef.current.style.transform = `translateY(${activeYear * 60}px)`;
    }
  };

  const handleYearClick = (index: number) => {
    setActiveYear(index);
    const scrollContainer = document.querySelector('.scroll-tab');
    if (scrollContainer) {
      const itemHeight = 500;
      const scrollPosition = index * itemHeight;
      scrollContainer.scrollTo({
        top: scrollPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section className="bg-white pt-8 md:pt-10 lg:pt-12 pb-4 md:pb-6 lg:pb-6">
      <div className="max-w-[1248px] mx-auto px-2 lg:px-6">
        {/* Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 
            style={{
              fontFamily: '"Nunito Sans", Sans-serif',
              fontSize: '48px',
              fontWeight: 700,
              lineHeight: '1.2',
              color: '#000000',
              marginBottom: '0'
            }}
          >
            Our History
          </h2>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-[1fr_200px] gap-8 lg:gap-12 items-start">
          {/* Left Side - Scrollable Content */}
          <div className="order-2 lg:order-1">
            <div className="scroll-tab h-[500px] overflow-y-auto snap-y snap-mandatory [scrollbar-width]:none [-ms-overflow-style]:none [&::-webkit-scrollbar]:hidden">
              {historyData.map((item, index) => (
                <section
                  key={index}
                  id={index.toString()}
                  ref={(el) => { sectionsRef.current[index] = el; }}
                  className="h-[500px] flex items-start gap-8 p-8 snap-start"
                >
                  {/* Year Display */}
                  <div className="flex-shrink-0 relative">
                    <h3 
                      style={{
                        fontFamily: '"Nunito Sans", Sans-serif',
                        fontSize: '131px',
                        fontWeight: 700,
                        lineHeight: '1',
                        color: '#000000',
                        marginBottom: '0'
                      }}
                    >
                      {item.year}
                    </h3>
                    {/* Connecting line between years - only show if not the last year */}
                    {index < historyData.length - 1 && (
                      <div className="absolute left-1/2 transform -translate-x-1/2 w-0.5 bg-gray-300 text-center" 
                           style={{ 
                             top: 'calc(100% - 2px)',
                             height: '300px',
                             paddingBlockStart: '3px',
                             paddingBlockEnd: '3px'
                           }}>
                      </div>
                    )}
                  </div>

                  {/* Content Card */}
                  <div className="flex-1 flex flex-col items-start ml-16">
                    <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 mb-4 w-[105%]">
                      <img 
                        src={item.image} 
                        alt={item.title}
                        className="w-full h-80 object-cover"
                      />
                    </div>
                    
                    <h4 
                      className="w-[92%]"
                      style={{
                        fontFamily: '"Nunito Sans", Sans-serif',
                        fontSize: '21px',
                        fontWeight: 700,
                        lineHeight: '37px',
                        color: '#000000',
                        marginBottom: '8px',
                        textAlign: 'left'
                      }}
                    >
                      {item.title}
                    </h4>
                    
                    <p 
                      className="w-[92%]"
                      style={{
                        fontFamily: '"Roboto", Sans-serif',
                        fontSize: '21px',
                        fontWeight: 400,
                        lineHeight: '30px',
                        color: '#797979',
                        textTransform: 'capitalize',
                        textAlign: 'left'
                      }}
                    >
                      {item.description}
                    </p>
                  </div>
                </section>
              ))}
            </div>
          </div>

          {/* Right Side - Timeline Navigation */}
          <div className="order-1 lg:order-2">
            <div className="relative h-[500px] overflow-y-auto [scrollbar-width]:none [-ms-overflow-style]:none [&::-webkit-scrollbar]:hidden ml-24 pt-6 pb-6">
              <div className="text-left mb-3 relative z-10" style={{ fontSize: '1.75rem', marginBlockStart: '.5rem', marginBlockEnd: '1rem', fontFamily: 'inherit', fontWeight: 500, lineHeight: 1.2, color: 'inherit', marginLeft: '-6px' }}>
                {historyData[0]?.year}
              </div>
              <div className="space-y-6 pr-4">
                {historyData.map((item, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <button
                      onClick={() => handleYearClick(index)}
                      className={`w-3 h-3 rounded-full transition-all duration-300 ${
                        activeYear === index ? 'bg-black' : 'bg-gray-300'
                      }`}
                    />
                  </div>
                ))}
              </div>
              <div className="text-left mt-3 relative z-10" style={{ fontSize: '1.75rem', marginBlockStart: '.5rem', marginBlockEnd: '1rem', fontFamily: 'inherit', fontWeight: 500, lineHeight: 1.2, color: 'inherit', marginLeft: '-6px' }}>
                {historyData[historyData.length - 1]?.year}
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  );
};

export default HistoryTimeline;
