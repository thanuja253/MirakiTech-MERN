import React from "react";

const TalkToUs: React.FC = () => {
  return (
    <section
      className="relative min-h-[400px] px-6 py-16 md:py-20 lg:py-24"
      style={{
        backgroundColor: "#0B142D",
        backgroundImage:
          "url(https://mirakitech.com/wp-content/uploads/2024/12/globe-1-1.png)",
        backgroundPosition: "880px 50px",
        backgroundRepeat: "no-repeat",
        backgroundSize: "35% auto",
      }}
    >
      <div className="container mx-auto max-w-7xl">
        <div className="flex flex-col justify-center h-full">
          {/* Main Heading */}
          <h2 className=" text-[40px] font-[800] text-[#fff] leading-14 max-w-2xl">
            Looking for project assistance? Our experts are here to assist
          </h2>

          {/* CTA Button */}
          <div className="mt-8 md:mt-10">
            <button className="group inline-flex items-center gap-3 px-6 py-3 border-2 border-white text-white font-medium text-lg hover:bg-white hover:text-[#0B142D] transition-all duration-300 ease-in-out">
              Talk to us
              <svg
                className="w-5 h-5 transform group-hover:translate-x-1 transition-transform duration-300"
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
      </div>
    </section>
  );
};

export default TalkToUs;
