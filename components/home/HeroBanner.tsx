"use client";
import React, { useState } from "react";

interface BannerData {
  id: number;
  title: string;
  subtitle: string;
  buttonText: string;
  backgroundImage: string;
}

const HeroBanner: React.FC = () => {
  const [activeTab, setActiveTab] = useState<number>(0);
  const [hoveredTab, setHoveredTab] = useState<number>(-1);

  const bannerData: BannerData[] = [
    {
      id: 0,
      title: "Handcrafting Market-Dominating AI & ML Solutions for Your Success!",
      subtitle: "Automate insights and elevate performance with our top-notch AI & ML, preparing your business for an intelligent future.",
      buttonText: "READ MORE →",
      backgroundImage: "https://cdn.mirakitech.com/home/ai-ml-banner.jpg"
    },
    {
      id: 1,
      title: "Automation Maestro: Streamlining Your Business Operations",
      subtitle: "Transform your workflow with our cutting-edge automation solutions that reduce manual effort and boost productivity.",
      buttonText: "READ MORE →",
      backgroundImage: "https://cdn.mirakitech.com/home/automation-banner.jpg"
    },
    {
      id: 2,
      title: "SAP Services Excellence: Powering Your Digital Transformation",
      subtitle: "Leverage our comprehensive SAP expertise to optimize your business processes and drive digital innovation.",
      buttonText: "READ MORE →",
      backgroundImage: "https://cdn.mirakitech.com/home/sap-banner.jpg"
    },
    {
      id: 3,
      title: "Transformation Catalyst: Accelerating Your Digital Journey",
      subtitle: "Partner with us to navigate complex digital transformations and achieve sustainable business growth.",
      buttonText: "READ MORE →",
      backgroundImage: "https://cdn.mirakitech.com/home/transformation-banner.jpg"
    },
    {
      id: 4,
      title: "Resilience Expert: Building Robust Business Infrastructure",
      subtitle: "Strengthen your business foundation with our resilience solutions designed for long-term stability and growth.",
      buttonText: "READ MORE →",
      backgroundImage: "https://cdn.mirakitech.com/home/resilience-banner.jpg"
    },
    {
      id: 5,
      title: "Cloud Wizard: Mastering Cloud Solutions for Modern Business",
      subtitle: "Unlock the full potential of cloud technology with our expert guidance and innovative cloud strategies.",
      buttonText: "READ MORE →",
      backgroundImage: "https://cdn.mirakitech.com/home/cloud-banner.jpg"
    }
  ];

  const navigationItems = [
    "AI & ML Genius",
    "Automation Maestro", 
    "SAP Services",
    "Transformation Catalyst",
    "Resilience Expert",
    "Cloud Wizard"
  ];

  const handleTabClick = (index: number) => {
    setActiveTab(index);
  };

  return (
    <section className="relative w-full h-screen overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-all duration-1000"
        style={{
          backgroundImage: `url(${bannerData[activeTab].backgroundImage})`,
          backgroundColor: '#1A1A33'
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#1A1A33] via-[#1A1A33]/80 to-transparent"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-between">
        <div className="max-w-[1248px] mx-auto pl-4 lg:pl-8 pr-4 lg:pr-8 h-full flex flex-col justify-center">
          <div className="flex justify-start -ml-80">
           {/* Main Content */}
           <div>
             <h1 
               style={{
                 fontFamily: '"Nunito Sans", Sans-serif',
                 fontSize: '48px',
                 fontWeight: 700,
                 lineHeight: '1.2',
                 color: '#FFFFFF',
                 marginBottom: '24px',
                 width: '831px',
                 height: '132px'
               }}
             >
               {bannerData[activeTab].title}
             </h1>
             
             <p 
               style={{
                 fontFamily: '"Nunito Sans", Sans-serif',
                 fontSize: '18px',
                 fontWeight: 400,
                 lineHeight: '1.6',
                 color: '#FFFFFF',
                 marginBottom: '32px',
                 width: '654px',
                 height: '54px'
               }}
             >
               {bannerData[activeTab].subtitle}
             </p>

             <button 
               style={{
                 fontFamily: '"Nunito Sans", Sans-serif',
                 fontSize: '16px',
                 fontWeight: 600,
                 color: '#FFFFFF',
                 backgroundColor: 'transparent',
                 border: '1px solid #FFFFFF',
                 borderRadius: '4px',
                 padding: '0',
                 cursor: 'pointer',
                 textTransform: 'uppercase',
                 width: '163px',
                 height: '45px',
                 display: 'flex',
                 alignItems: 'center',
                 justifyContent: 'center'
               }}
             >
               READ MORE →
             </button>
           </div>
          </div>
        </div>

        {/* Navigation */}
        <div className="max-w-[1248px] mx-auto px-4 lg:px-8 pb-12">
          <div className="flex space-x-24">
            {navigationItems.map((item, index) => (
              <div key={index} className="relative">
                <button
                  onClick={() => handleTabClick(index)}
                  onMouseEnter={() => setHoveredTab(index)}
                  onMouseLeave={() => setHoveredTab(-1)}
                  style={{
                    fontFamily: '"Nunito Sans", Sans-serif',
                    fontSize: '14px',
                    fontWeight: 500,
                    color: activeTab === index ? '#FFFFFF' : '#B0B0B0',
                    backgroundColor: 'transparent',
                    border: 'none',
                    cursor: 'pointer',
                    padding: '8px 0',
                    textTransform: 'none',
                    transition: 'color 0.3s ease'
                  }}
                  className="hover:text-white"
                >
                  {item}
                </button>
                
                {/* Hover indicator line */}
                {hoveredTab === index && (
                  <div 
                    style={{
                      position: 'absolute',
                      top: '0',
                      left: '0',
                      right: '0',
                      height: '2px',
                      backgroundColor: '#FFFFFF'
                    }}
                  ></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroBanner;
