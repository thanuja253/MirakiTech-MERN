import React from "react";
import Image from "next/image";

const OurClient = () => {
  const clientLogos = [
    {
      id: 1,
      name: "Government of India",
      logo: "https://cdn.mirakitech.com/home/india.png",
      alt: "Government of India Logo",
    },
    {
      id: 2,
      name: "IGBC",
      logo: "https://cdn.mirakitech.com/home/igbc.png",
      alt: "IGBC Logo",
    },
    {
      id: 3,
      name: "ISB",
      logo: "https://cdn.mirakitech.com/home/isb.png",
      alt: "ISB Logo",
    },
    {
      id: 4,
      name: "IDBI Trusteeship",
      logo: "https://cdn.mirakitech.com/home/idbi.png",
      alt: "IDBI Trusteeship Logo",
    },
    {
      id: 5,
      name: "Biological E Limited",
      logo: "https://cdn.mirakitech.com/home/biological.png",
      alt: "Biological E Limited Logo",
    },
    {
      id: 6,
      name: "Centro",
      logo: "https://cdn.mirakitech.com/home/centro.png",
      alt: "Centro Logo",
    },
    {
      id: 7,
      name: "Jio",
      logo: "	https://cdn.mirakitech.com/home/geca.png",
      alt: "Jio Logo",
    },
    {
      id: 8,
      name: "GECA",
      logo: "https://cdn.mirakitech.com/home/apollo.png",
      alt: "GECA Logo",
    },
    {
      id: 9,
      name: "Apollo Spectra Hospitals",
      logo: "https://cdn.mirakitech.com/home/philips.png",
      alt: "Apollo Spectra Hospitals Logo",
    },
    {
      id: 10,
      name: "Philips",
      logo: "https://cdn.mirakitech.com/home/planetone.png",
      alt: "Philips Logo",
    },
  ];

  return (
    <section
      className="w-full py-16 px-14 sm:px-6 lg:px-8"
      style={{ backgroundColor: "#F0F7FF" }}
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Title */}
        <h2 className="text-[36px] font-[800] text-left text-[#000] mb-7 lg:mb-8">
          Rest assured, you're in fine company. <span className="text-[#FF0000]">'Our Clients'</span> shape industries
        </h2>

        {/* Client Logos Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 sm:gap-8 lg:gap-10 items-center justify-items-center">
          {clientLogos.map((client) => (
            <div
              key={client.id}
              className="flex items-center justify-center p-4 sm:p-6 bg-white rounded-lg w-full h-20 sm:h-24 lg:h-28"
              style={{ boxShadow: 'none', border: 'none' }}
            >
              <Image
                src={client.logo}
                alt={client.alt}
                width={180} // fixed width for all logos
                height={0} // let height auto adjust
                className="object-none w-[180px] h-auto"
                priority={client.id <= 5}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OurClient;
