"use client"
import React from 'react';

const Partners = () => {
  const partners = [
    {
      name: "Facebook Marketing Partner",
      logo: "https://cdn.mirakitech.com/contact-us/cont-fb.png",
      alt: "Facebook Marketing Partner",
      width: 143,
      height: 60
    },
    {
      name: "HubSpot",
      logo: "https://cdn.mirakitech.com/contact-us/cont-hubspot.jpg",
      alt: "HubSpot",
      width: 148,
      height: 60
    },
    {
      name: "CleverTap",
      logo: "https://cdn.mirakitech.com/contact-us/cont-clever-tap.png",
      alt: "CleverTap",
      width: 154,
      height: 69
    },
    {
      name: "Microsoft",
      logo: "https://cdn.mirakitech.com/contact-us/cont-microsoft.png",
      alt: "Microsoft",
      width: 147,
      height: 60
    },
    {
      name: "Google Partner",
      logo: "https://cdn.mirakitech.com/contact-us/cont-google.png",
      alt: "Google Partner",
      width: 114,
      height: 49
    },
    {
      name: "AWS",
      logo: "https://cdn.mirakitech.com/contact-us/cont-aws.png",
      alt: "AWS",
      width: 89,
      height: 53
    }
  ];

  return (
    <div className="bg-[#F3F6FC] py-3 mt-16">
      <div className="max-w-6xl mx-auto px-4">
        <h2
          className="text-center mb-12"
          style={{
            color: 'var(--e-global-color-a7933dd)',
            fontFamily: '"Nunito Sans", Sans-serif',
            fontSize: '27px',
            fontWeight: 700
          }}
        >
          Together, We Propel Your Growth: Our Partners
        </h2>

        <div className="overflow-x-auto">
          <div className="flex gap-6" style={{ minHeight: '130px' }}>
            {partners.map((partner, index) => (
              <div
                key={index}
                className="bg-white shadow-sm hover:shadow-md transition-shadow duration-200 flex items-center justify-center"
                style={{
                  width: '220px',
                  height: '80px',
                  padding: '5px',
                  borderRadius: 0
                }}
              >
                <img
                  src={partner.logo}
                  alt={partner.alt}
                  className="object-contain"
                  style={{ width: `${partner.width + 20}px`, height: `${partner.height }px` }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Partners;
