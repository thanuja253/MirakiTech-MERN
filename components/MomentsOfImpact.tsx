"use client"
import React, { useEffect, useState } from 'react';
import Image from 'next/image';

const MomentsOfImpact = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const slides = [
    {
      title: (
        <p>
          Spreading Balachandrika:{" "}
          <span className="block">Empowering Rural Kids</span>
        </p>
      ),
      content: "As part of our CSR initiatives, we proudly support Balachandrika, a non-profit organization dedicated to empowering underprivileged children in rural areas by providing them with the platform and resources they need to grow. This partnership aims to discover, encourage, and inspire the rural talent that needs a spotlight. Our goal is to ensure every child has access to opportunities for growth and success, no matter where they come from.",
      image: "https://cdn.mirakitech.com/about/csr/impact-child.png"
    },
    
    {
      title: (<p>Empowering Young Minds: An{""}<span className="block"></span> Effort to Bridge the Education Gap</p>),
      content: "We believe education is the cornerstone of a brighter future. In the year 2023, we sponsored the education of 30 underprivileged children from a rural village in Telangana. Alongside this, we distributed over 1,000 books to community schools. By bridging the knowledge gap, we aim to empower young minds to realize their true potential and contribute meaningfully to society.",
      image: "https://cdn.mirakitech.com/about/csr/impact-minds.png"
    },
    {
      title: (<p>Rooting for a Greener Future: Our {""}<span className="block"></span> Commitment to Sustainability",</p>),
      content:"Sustainability is at the heart of our CSR efforts. In early 2024, we organized a tree plantation drive in Hyderabad, where our employees planted over 500 saplings in a degraded area near the city's outskirts. We are committed to creating a greener, healthier planet for future generations. Together with our employees and partners, we are making strides toward a sustainable tomorrow.",
      image: "https://cdn.mirakitech.com/about/csr/impact-growth.png"
    },
    {
      title: (<p>Spreading Warmth and Hope:{""}<span className="block"></span> Touching Lives with Kindness",</p>),
      content: "MirakiTech is dedicated to uplifting communities in need. In December 2023, we organized a charity drive for an orphanage in Hyderabad, where we donated essentials, including warm clothing and food supplies, to over 80 children. Fundraising campaigns further enable us to extend our reach and impact.",
      image: "https://cdn.mirakitech.com/about/csr/impact-support.png"
    },
    {
      title: (<p>Together for a Cleaner Tomorrow:<span className="block"></span> An Employee-driven CSR,</p>),
      content: "Our employees are the driving force behind many of our CSR initiatives. In November 2024, a team of 60 volunteers from MirakiTech participated in a community clean-up drive at different public places in Hyderabad. The team collected over 1000 kilograms of plastic waste, making a visible difference to the local environment. At MirakiTech, making an impact is a team effort, and our employees’ dedication is proof of that.",
      image: "https://cdn.mirakitech.com/about/csr/impact-clean.png"
    }
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  // Auto-advance slides continuously; pause on hover
  useEffect(() => {
    if (isHovered) return;
    const intervalId = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 3500);
    return () => clearInterval(intervalId);
  }, [isHovered, slides.length]);

  const altText = typeof slides[currentSlide].title === 'string' ? (slides[currentSlide].title as string) : 'Moments of Impact';

  return (
    <div className="bg-gray-100 pt-12 pb-16">
      <div className="max-w-7xl mx-auto px-2">
        {/* Section Title */}
        <h2 className="text-4xl font-bold text-black -mb-7 text-left -ml-4" style={{
          color: '#000000',
          fontFamily: '"Nunito Sans", Sans-serif',
          fontSize: '37px',
          fontWeight: 700,
          lineHeight: '47px'
        }}>
          Some Moments Of Impact
        </h2>

        {/* Carousel Content */}
        <div className="flex items-center gap-4 relative -ml-8 pl-8" onMouseEnter={() => setIsHovered(true)} onMouseLeave={() => setIsHovered(false)}>
          {/* Left Navigation Arrow */}
          <button
            onClick={prevSlide}
            className="w-12 h-12 rounded-full bg-white border border-gray-300 flex items-center justify-center hover:bg-gray-50 transition-colors shadow-sm absolute left-0 z-10"
            aria-label="Previous slide"
          >
            <svg className="w-6 h-6 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={3}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          {/* Right Navigation Arrow */}
          <button
            onClick={nextSlide}
            className="w-12 h-12 rounded-full bg-white border border-gray-300 flex items-center justify-center hover:bg-gray-50 transition-colors shadow-sm absolute right-2 z-10"
            aria-label="Next slide"
          >
            <svg className="w-6 h-6 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={3}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>

          {/* Left Column - Text Content */}
          <div className="flex-1 max-w-2xl flex flex-col justify-center ml-12 mr-6 relative" style={{ width: '448px' }}>
            {/* Decorative double quotes top-left */}
            <div className="absolute left-[-10px] pointer-events-none select-none" style={{ top: '-20px' }}>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="#E5E7EB"
                className="opacity-60"
                style={{ width: '60px', height: 'auto', verticalAlign: 'middle' }}
              >
                <path d="M7.17 6.17A6 6 0 0 0 6 12h4v6H4a8 8 0 0 1 3.17-11.83zm10 0A6 6 0 0 0 16 12h4v6h-6a8 8 0 0 1 3.17-11.83z" />
              </svg>
            </div>
            <h3 
              style={{
                boxSizing: 'border-box',
                color: 'rgb(0, 0, 0)',
                display: 'block',
                fontFamily: '"Nunito Sans", Sans-serif',
                fontSize: '28px',
                fontWeight: 700,
                lineHeight: '43px',
                marginBlockEnd: '0px',
                marginBlockStart: '0px',
                marginBottom: '0px',
                marginInlineEnd: '0px',
                marginInlineStart: '0px',
                marginLeft: '0px',
                marginRight: '0px',
                WebkitFontSmoothing: 'antialiased',
                marginTop: '0px'
              }}
            >
              {slides[currentSlide].title}
            </h3>
            
            <div style={{ marginBottom: '8px' }}></div>
            
            <p 
              style={{
                color: '#434343',
                margin: '0px 20px 0px 0px',
                fontFamily: '"Nunito Sans", Sans-serif',
                fontSize: '18px',
                lineHeight: '30px',
                WebkitFontSmoothing: 'antialiased',
                width: '448px',
                height: '180px'
              }}
            >
              {slides[currentSlide].content}
            </p>

          </div>

          {/* Right Column - Image */}
          <div className="flex-shrink-0 ml-4 mr-28">
            <Image
              src={slides[currentSlide].image}
              alt={altText}
              width={480}
              height={420}
              priority
              style={{
                height: '420px',
                maxWidth: '100%',
                border: 'none',
                borderRadius: '12px',
                boxShadow: 'none',
                objectFit: 'cover'
              }}
            />
            
            {/* Pagination Dots - Positioned below image */}
            <div className="flex justify-start space-x-2 mt-2 -ml-6">
              {slides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`w-2 h-2 rounded-full transition-colors ${
                    index === currentSlide ? 'bg-black' : 'bg-gray-400'
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MomentsOfImpact;
