"use client";

import React from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

interface AwardItem {
  id: number;
  logo: string;
  description: string;
}

const Awards: React.FC = () => {
  const awards: AwardItem[] = [
    {
      id: 1,
      logo: "https://cdn.mirakitech.com/about/about/t-hub.png",
      description:
        "Miraki was handpicked to participate in T-Hub’s prestigious ‘Premium Accelerator Program’​",
    },
    {
      id: 2,
      logo: "https://cdn.mirakitech.com/about/about/abt-good-firms.png",
      description:
        "MirakiTech stands out with 5-star rating among top global web development companies!",
    },
    {
      id: 3,
      logo: "https://cdn.mirakitech.com/about/about/abt-silicon.png",
      description:
        "Crowned as the ‘Best Development Company of the Year’ by Silicon India​",
    },
    {
      id: 4,
      logo: "https://cdn.mirakitech.com/about/about/abt-trust.png",
      description:
        "MirakiTech shines with a 5-star TrustRadius rating for delivering top-tier software solutions!",
    },
    {
      id: 5,
      logo: "	https://cdn.mirakitech.com/about/about/abt-clutch.png",
      description:
        "MirakiTech secures top-rated reviews by clients on Clutch for delivering exceptional IT and Digital Marketing services!",
    },
    {
      id: 6,
      logo: "https://cdn.mirakitech.com/about/about/abt-insight-sucess.png",
      description:
        "MirakiTech was featured in the ‘Ambitious Women in Tech – 2019’ by Insights Success  ",
    },
  ];

  return (
    <section className="bg-[#F7F7F7] py-16 md:py-20 lg:py-24">
      <div className="max-w-[1248px] mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-[35%_75%] gap-8 lg:gap-12 items-center">
          {/* Left Side */}
          <div className="space-y-6">
            <h2 className="text-[36px] font-extrabold text-black leading-tight">
              Awards & Recognition
            </h2>
            <p className="text-gray-600 text-lg md:text-xl leading-relaxed">
              Awards Demand Dedication, and We’re Always Ready to Rise to the
              Occasion
            </p>
          </div>

          {/* Right Side */}
          <div className="relative">
            <div className="bg-[#F0F7FF] rounded-2xl p-6 lg:p-8">
              <Swiper
                modules={[Autoplay, Pagination]}
                spaceBetween={20}
                slidesPerView={3}
                autoplay={{
                  delay: 4000,
                  disableOnInteraction: false,
                  pauseOnMouseEnter: true,
                }}
                pagination={{
                  clickable: true,
                  bulletClass: "swiper-pagination-bullet awards-bullet",
                  bulletActiveClass:
                    "swiper-pagination-bullet-active awards-bullet-active",
                }}
                loop={true}
                speed={800}
                breakpoints={{
                  320: { slidesPerView: 1, spaceBetween: 15 },
                  768: { slidesPerView: 2, spaceBetween: 20 },
                  1024: { slidesPerView: 3, spaceBetween: 20 },
                }}
                className="awards-swiper"
              >
                {awards.map((award) => (
                  <SwiperSlide key={award.id}>
                    <div className="bg-white rounded-xl p-6 flex flex-col items-center text-center shadow-sm hover:shadow-md transition-shadow duration-300 h-[280px]">
                      {/* Logo */}
                      <div className="w-[124px] h-[120px] bg-gray-50 rounded-full flex items-center justify-center border-2 border-gray-100 overflow-hidden mb-4">
                        <Image
                          src={award.logo}
                          alt="award logo"
                          width={124}
                          height={120}
                          className="object-contain"
                        />
                      </div>

                      {/* Description */}
                      <p className="text-gray-600 text-[12px] leading-relaxed flex-grow flex items-center justify-center text-center">
                        {award.description}
                      </p>
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          </div>
        </div>
      </div>

      {/* Custom Styles */}
      <style jsx global>{`
        .awards-swiper {
          padding-bottom: 2.5rem !important; /* tighter */
        }

        .awards-swiper .swiper-pagination {
          display: none !important;
        }

        .awards-bullet {
          width: 8px !important;
          height: 8px !important;
          background-color: #d1d5db !important;
          border-radius: 50% !important;
          opacity: 1 !important;
          cursor: pointer !important;
          transition: all 0.3s ease !important;
        }

        .awards-bullet:hover {
          background-color: #9ca3af !important;
          transform: scale(1.15) !important;
        }

        .awards-bullet-active {
          background-color: #374151 !important;
          transform: scale(1.2) !important;
        }
      `}</style>
    </section>
  );
};

export default Awards;
