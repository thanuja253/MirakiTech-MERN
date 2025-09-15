import React from 'react';

const MissionVisionSection = () => {
  return (
    <div className="w-full mt-[18rem]">
      {/* Mission and Vision Banner */}
      <div className="flex h-[520px]">
        {/* Left Side - Mission */}
        <div className="relative w-1/2 h-full overflow-hidden">
          {/* Mission Background Image */}
          <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage: "url('https://cdn.mirakitech.com/about/about/abt-mission.png')"
            }}
          />
          
          {/* Mission Content */}
          <div className="relative z-10 h-full flex flex-col justify-end pl-32 pr-10 pb-10">
            <h2 className="text-white text-4xl font-bold mb-6">
              Mission
            </h2>
            <p
              className="text-white text-lg leading-relaxed"
              style={{
                display: '-webkit-box',
                WebkitLineClamp: 3,
                WebkitBoxOrient: 'vertical',
                overflow: 'hidden',
                maxWidth: '520px'
              }}
            >
              Our Mission is to make information technology an asset for every business, to grow a market leader by consistently surpassing our customer's expectations; equipping them 
            </p>
          </div>
        </div>

        {/* Right Side - Vision */}
        <div className="relative w-1/2 h-full overflow-hidden">
          {/* Vision Background Image */}
          <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage: "url('https://cdn.mirakitech.com/about/about/abt-vision.png')"
            }}
          />
          
          {/* Vision Content */}
          <div className="relative z-10 h-full flex flex-col justify-end px-12 py-10">
            <h2 className="text-white text-4xl font-bold mb-6">
              Vision
            </h2>
            <p className="text-white text-lg leading-relaxed max-w-md line-clamp-3">
              To enhance the strategic IT services for our worldwide clients and implement one-stop solutions to meet their technology and business needs.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MissionVisionSection;
