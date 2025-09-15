"use client";
import React from "react";
import Image from "next/image";

const Recognitions: React.FC = () => {
  return (
    <section
      className="w-full py-7 px-14 sm:px-6 lg:px-8"
      style={{ backgroundColor: "#F0F7FF" }}
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        {/* Left: Text */}
        <div>
          <h2
            className="text-[36px] font-[700] text-[#333333]"
            style={{ fontFamily: '"Nunito Sans", Sans-serif', lineHeight: '53px' }}
          >
            We draw strength from
            <br className="hidden sm:block" />
            the <span className="text-[#FF0000]">Recognitions</span> for our
            <br className="hidden sm:block" />
            excellence
          </h2>
        </div>

        {/* Right: Image 655x533 */}
        <div className="flex justify-center lg:justify-end">
          <div style={{ width: 655, height: 533 }} className="relative">
            <Image
              src="https://cdn.mirakitech.com/home/recognitions.png"
              alt="Recognitions graphic"
              fill
              sizes="655px"
              className="object-contain"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Recognitions;


