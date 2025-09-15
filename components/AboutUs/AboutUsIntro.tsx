import React from 'react';

const AboutUsIntro = () => {
  return (
    <div className="mx-auto px-6 py-16 w-[822px] h-[336px] mb-8">
      {/* First Section - About Us */}
      <h1 className="mb-8 text-[#333333] font-nunito text-[44px] font-semibold leading-[50px] tracking-normal">
        It's time to{' '}
        <span className="text-[#FF0000]">'KNOW US'</span>{' '}
        on a closer level
      </h1>

      {/* First Paragraph */}
      <div className="mb-8">
        <p className="text-[#333333] font-nunito text-[18px] font-normal text-justify">
          Coined from the Greek term 'Meraki,' signifying the essence of infusing{' '}
          <strong>work with soul and creativity</strong>, Miraki Technologies is a change driver. 
          With 'technology' at our core and 'clients' in our hearts, we drive innovation, 
          transformation, and acceleration – ultimately, redefine your business. We empower 
          enterprises across diverse industries and scales to seamlessly embrace digital 
          transformation. Our extensive array of innovative technology solutions and services 
          ensures a smooth transition, tailored to meet the unique needs of each organization 
          we serve.
        </p>
      </div>

      {/* Second Paragraph */}
      <div className="mb-16">
        <p className="text-[#333333] font-nunito text-[18px] font-normal text-justify">
          Dedicated to enhancing your operational efficiency and maximizing value, we offer a 
          comprehensive range of services, including Enterprise Digital Resilience, Digital 
          Experience, Enterprise Automation, cloud solutions, and beyond. With our headquarters 
          strongly rooted in Canada, MirakiTech drives innovation and excellence across the globe. 
          Our strategic offices and delivery centers in India, Dubai, and the USA empower us to 
          deliver transformative solutions to clients in over 20 countries, ensuring seamless 
          collaboration and world-class service from every corner of the world.
        </p>
      </div>
    </div>
  );
};

export default AboutUsIntro;
