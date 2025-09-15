"use client";
import React from "react";

interface SuccessStory {
  id: number;
  title: string;
  image: string;
  description?: string;
  readMore?: string;
}

const successStories: SuccessStory[] = [
  {
    id: 1,
    title: "AROGYA",
    image: "https://cdn.mirakitech.com/home/arogya.png",
    description: "Doctor-Patient Coordination Transformed with Our High-tech Clinic Management System!",
    readMore: "Read More →"
  },
  {
    id: 2,
    title: "PER SFT",
    image: "https://cdn.mirakitech.com/home/persft.png",
    description: "Modern Living Spaces Designed for Comfort and Style",
    readMore: "Read More →"
  },
  {
    id: 3,
    title: "FABPIK",
    image: "https://cdn.mirakitech.com/home/fabpik.png",
    description: "Your One-Stop Fashion Destination",
    readMore: "Read More →"
  },
  {
    id: 4,
    title: "JNTU",
    image: "https://cdn.mirakitech.com/home/jntu.png",
    description: "Educational Management System Streamlining Academic Operations",
    readMore: "Read More →"
  },
];

const SuccessStories: React.FC = () => {
  return (
    <section className="py-16 md:py-20 lg:py-24 bg-white">
      <div className="max-w-[1248px] mx-auto px-4 lg:px-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-12 md:mb-16" style={{ width: '100%', height: '106px' }}>
          <div></div>
          <h2 
            style={{
              color: '#000000',
              fontFamily: '"Nunito Sans", Sans-serif',
              fontSize: '36px',
              fontWeight: 700,
              lineHeight: '50px'
            }}
          >
            Success is inspiring! Here's to inspire you with our client's <span className="text-[#FF0000]">'Success Stories'</span>
          </h2>
          <button 
            className="hidden md:inline-flex items-center"
            style={{
              width: '200px',
              height: '50px',
              fontFamily: '"Nunito Sans", Sans-serif',
              fontSize: '16px',
              fontWeight: 700,
              textDecoration: 'none',
              fill: '#000000',
              color: '#000000',
              backgroundColor: '#FFFFFF00',
              borderStyle: 'solid',
              borderWidth: '2px 2px 2px 2px',
              borderColor: '#646267',
              borderRadius: '5px 5px 5px 5px',
              padding: '16px 91px 12px 31px',
              whiteSpace: 'nowrap',
              marginLeft: '60px'
            }}
          >
            View More →
          </button>
        </div>

        {/* Success Story Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {successStories.map((story) => (
            <div
              key={story.id}
              className="relative rounded-2xl overflow-hidden shadow-sm group"
            >
              <div className="aspect-[4/5] w-full overflow-hidden">
                <img
                  src={story.image}
                  alt={story.title}
                  className="w-full h-full object-cover"
                />
              </div>
              
              {/* Default Title - Always visible, hidden on hover */}
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/60 to-transparent group-hover:opacity-0 transition-opacity duration-300">
                <h3
                  className="text-white font-bold"
                  style={{ fontFamily: '"Nunito Sans", Sans-serif', fontSize: '27px', lineHeight: '43px' }}
                >
                  {story.title}
                </h3>
              </div>
              
              {/* Text Overlay - Hidden by default, visible on hover with smooth animation */}
              <div className="absolute inset-0 overflow-hidden">
                {/* Top gradient animation */}
                <div className="absolute top-0 left-0 right-0 h-0 group-hover:h-1/2 bg-gradient-to-b from-black/80 to-transparent transition-all duration-500 ease-out"></div>
                
                {/* Bottom gradient animation */}
                <div className="absolute bottom-0 left-0 right-0 h-0 group-hover:h-1/2 bg-gradient-to-t from-black/80 to-transparent transition-all duration-500 ease-out"></div>
                
                 {/* Text content - slides up from bottom */}
                 <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out">
                   <h3
                     className="text-white font-bold mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100"
                     style={{ fontFamily: '"Nunito Sans", Sans-serif', fontSize: '27px', lineHeight: '43px' }}
                   >
                     {story.title}
                   </h3>
                   {story.description && (
                     <p
                       className="text-white mb-2 leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-200"
                       style={{ fontSize: '18px' }}
                     >
                       {story.description}
                     </p>
                   )}
                   {story.readMore && (
                     <p className="text-white text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-300">{story.readMore}</p>
                   )}
                 </div>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile View More Button */}
        <div className="mt-10 md:hidden flex justify-center">
          <button 
            className="inline-flex items-center"
            style={{
              width: '200px',
              height: '50px',
              fontFamily: '"Nunito Sans", Sans-serif',
              fontSize: '16px',
              fontWeight: 700,
              textDecoration: 'none',
              fill: '#000000',
              color: '#000000',
              backgroundColor: '#FFFFFF00',
              borderStyle: 'solid',
              borderWidth: '2px 2px 2px 2px',
              borderColor: '#646267',
              borderRadius: '5px 5px 5px 5px',
              padding: '30px 31px 12px 31px',
              whiteSpace: 'nowrap'
            }}
          >
            View  →
          </button>
        </div>
      </div>
    </section>
  );
};

export default SuccessStories;
