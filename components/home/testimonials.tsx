"use client";

import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

const Testimonial: React.FC = () => {
  const testimonials = [
    {
      id: 1,
      quote:
        "What a supportive and customer-focused team! Partnering with Miraki has been a fantastic experience, truly a team that excels in every aspect.",
      name: "Ramesh Rathi",
      position: "GM, CipherCloud",
      image: "	https://cdn.mirakitech.com/home/test-03.png",
    },
    {
      id: 2,
      quote:
        "A super motivated team with customer-first approach. We’re loving their work and totally recommend them for nailing quality and delivering exactly what you need.",
      name: "Ashok Boddeda",
      position: "Director, Sysgain INC",
      image: "https://cdn.mirakitech.com/home/test-03.png",
    },
    {
      id: 3,
      quote:
        "A dynamic team with a clear vision and boundless energy. Their ownership, responsiveness and quick action are truly impressive. We look forward to continuing our collaboration",
      name: "Pradeep Reddy",
      position: "Senior Manager, Accenture",
      image: "https://cdn.mirakitech.com/home/testi-o2.png",
    },
    {
      id: 4,
      quote:
        "A dynamic team with a clear vision and boundless energy. Their ownership, responsiveness and quick action are truly impressive. We look forward to continuing our collaboration",
      name: "Pradeep Reddy",
      position: "Senior Manager, Accenture",
      image: "/images/landing-page-Testimonial/testimonial-3.png",
    },
  ];

  return (
    <section className="py-16 md:py-20 lg:py-24" style={{ backgroundColor: '#F4F7FE' }}>
      <div className="max-w-[1248px] mx-auto px-4 lg:px-8">
        {/* Heading */}
        <div className="text-left mb-12 md:mb-16">
          <h2 className="text-4xl md:text-4xl lg:text-4xl font-[800] text-[#000] leading-tight font-['Nunito_Sans']">
            More than just <span className="text-[#FF0000]">'Testimonials'</span> these are our motivating forces
          </h2>
        </div>

        {/* Slider */}
        <Swiper
          modules={[Autoplay, Pagination]}
          spaceBetween={30}
          slidesPerView={3}
          slidesPerGroup={1}
          loop={true}
          speed={1500} // Increased for smoother transition
          autoplay={{
            delay: 3000, // Reduced to 3s like Awards
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          pagination={{
            clickable: true,
            bulletClass: "swiper-pagination-bullet testimonial-bullet",
            bulletActiveClass:
              "swiper-pagination-bullet-active testimonial-bullet-active",
            renderBullet: (index, className) =>
              '<span class="' + className + '"></span>',
          }}
          breakpoints={{
            320: {
              slidesPerView: 1,
              spaceBetween: 20,
              speed: 800, // Slightly faster for mobile
            },
            768: {
              slidesPerView: 2,
              spaceBetween: 24,
              speed: 1200, // Medium speed for tablets
            },
            1024: {
              slidesPerView: 3,
              spaceBetween: 32,
              speed: 1500, // Full speed for desktop
            },
          }}
          className="testimonial-swiper"
        >
          {testimonials.map((t) => (
            <SwiperSlide key={t.id}>
              <div className="relative bg-white rounded-3xl p-8 md:p-7 shadow-md h-full text-center">
                {/* Quote icon top-left */}
                <div className="absolute left-6 pointer-events-none select-none" style={{ top: '-8px' }}>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="#EEEEEE"
                    style={{ width: '64px', height: 'auto', verticalAlign: 'middle' }}
                  >
                    <path d="M7.17 6.17A6 6 0 0 0 6 12h4v6H4a8 8 0 0 1 3.17-11.83zm10 0A6 6 0 0 0 16 12h4v6h-6a8 8 0 0 1 3.17-11.83z" />
                  </svg>
                </div>

                {/* Quote text */}
                <p className="text-[18px] font-[400] text-[#000] leading-6 mb-12 pt-10 font-['Nunito_Sans'] text-left">
                  {t.quote}
                </p>

                {/* Name + position */}
                <div className="mt-auto pb-2">
                  <h4 className="text-[18px] font-[800] text-[#000] mb-1 font-['Nunito_Sans']">
                    {t.name}
                  </h4>

                  <p className="text-gray-500 text-sm">{t.position}</p>
                </div>

                {/* Avatar popping out from bottom center */}
                <div className="absolute left-1/2 -translate-x-1/2 translate-y-1/2 bottom-0">
                  <div className="w-16 h-16 rounded-full overflow-hidden border-4 border-white shadow-lg">
                    <img
                      src={t.image}
                      alt={t.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Custom styles to match your Awards slider (dots + spacing) */}
      <style jsx global>{`
        .testimonial-swiper {
          padding-bottom: 3rem !important;
        }
        .testimonial-swiper .swiper-pagination {
          display: none !important;
        }
        .testimonial-bullet {
          width: 10px !important;
          height: 10px !important;
          background-color: #d1d5db !important; /* gray-300 */
          border-radius: 50% !important;
          opacity: 1 !important;
          cursor: pointer !important;
          transition: all 0.3s ease !important;
        }
        .testimonial-bullet:hover {
          background-color: #9ca3af !important; /* gray-400 */
          transform: scale(1.15) !important;
        }
        .testimonial-bullet-active {
          background-color: #111827 !important; /* gray-900 */
          transform: scale(1.2) !important;
        }
        .testimonial-swiper .swiper-slide {
          height: auto;
          display: flex;
        }

        @media (max-width: 768px) {
          .testimonial-swiper {
            padding-bottom: 2.5rem !important;
          }
        }
      `}</style>
    </section>
  );
};

export default Testimonial;
