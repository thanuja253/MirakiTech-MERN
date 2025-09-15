"use client"
import React, { useState, useRef } from 'react';
import Partners from './Partners';
import Awards from './Awards';
import ReCAPTCHA from "react-google-recaptcha";
import Select, { components as RSComponents } from 'react-select';
import Flag from 'react-world-flags';
import callingCodes from 'country-calling-code';

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    jobTitle: '',
    service: '',
    mobile: '',
    message: '',
    recaptcha: ''
  });

  const recaptchaRef = useRef<ReCAPTCHA>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.recaptcha) {
      alert("Please complete the reCAPTCHA");
      return;
    }

    // Handle form submission
    console.log('Form submitted:', formData);

    // Reset form and reCAPTCHA
    setFormData({
      name: '',
      email: '',
      company: '',
      jobTitle: '',
      service: '',
      mobile: '',
      message: '',
      recaptcha: ''
    });
    recaptchaRef.current?.reset();
  };

  return (
    <div className="px-2">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white rounded-3xl shadow-2xl">
          <div className="pl-12 pr-12 py-7">
            <div className="flex rounded-2xl overflow-hidden">
              {/* Left Panel - Contact Information */}
              <div
                className="w-1/3 p-3 relative rounded-2xl"
                style={{
                  background: 'radial-gradient(at bottom right, #0A142A 15%, #224590 89%)'
                }}
              >
                {/* M Logo */}
                <div className="absolute opacity-30" style={{ bottom: '36px', right: '0px', zIndex: 1 }}>
                  <img
                    src="https://cdn.mirakitech.com/contact-us/logo-m.png"
                    alt="MirakiTech Logo"
                    style={{
                      width: '220px',
                      height: '280px',
                      maxWidth: '100%',
                      border: 'none',
                      borderRadius: '0',
                      boxShadow: 'none'
                    }}
                  />
                </div>

                <div className="relative z-10" style={{ padding: '20px', marginTop: '10px', marginBottom: '30px' }}>
                  <h2
                    className="text-white mb-6"
                    style={{
                      color: '#FFFFFF',
                      fontFamily: '"Nunito Sans", Sans-serif',
                      fontSize: '28px',
                      fontWeight: 700,
                      
                      lineHeight: '37px'
                    }}
                  >
                    Contact Information
                  </h2>

                  <p
                    className="text-white mb-8"
                    style={{
                      display: 'block',
                      marginBlockStart: '1em',
                      marginBlockEnd: '1em',
                      marginInlineStart: '0px',
                      marginInlineEnd: '0px',
                      unicodeBidi: 'isolate',
                      color: '#D6D6D6',
                      fontFamily: '"Nunito Sans", Sans-serif',
                      fontSize: '18px',
                      
                      lineHeight: '28px'
                    }}
                  >
                    Ready to transform your business with cutting-edge AI technology? Contact us now to discuss how our AI-based IT services and solutions can revolutionize your operations.
                  </p>

                  <div className="mt-6 space-y-4">
                    <div className="flex items-center">
                      <svg className="w-5 h-5 text-white mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                      <span
                        className="text-white"
                        style={{
                          fontFamily: '"Nunito Sans", Sans-serif',
                          fontSize: '19px',
                          fontWeight: 500
                        }}
                      >
                        growbusiness@mirakitech.com
                      </span>
                    </div>

                    <div className="flex items-center">
                      <svg className="w-5 h-5 text-white mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                      <span
                        className="text-white"
                        style={{
                          color: '#fff',
                          padding: '10px 20px',
                          borderRadius: '5px',
                          display: 'inline-flex',
                          alignItems: 'center',
                          fontFamily: '"Nunito Sans", Sans-serif',
                          fontSize: '19px',
                          fontWeight: 500
                        }}
                      >
                        +91-9154904675
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Panel - Form */}
              <div className="w-2/3 p-5 rounded-r-2xl">
                <h2 className="text-2xl font-bold text-black mb-4">
                  Get a Free Quote Now
                </h2>

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-2 gap-4">
                    {/* Left Column */}
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium mb-2" style={{ color: '#000000', fontFamily: '"Nunito Sans", sans-serif', fontSize: '14px' }}>
                          Your Name<span style={{ color: 'red' }}>*</span>
                        </label>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          placeholder="Enter Name"
                          className="w-full px-4 py-3 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          style={{
                            width: '100%',
                            height: '47px',
                            color: '#000000',
                            marginBottom: '15px',
                            backgroundColor: '#EEEEEE',
                            borderRadius: '4px'
                          }}
                          required
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium mb-2" style={{ color: '#000000', fontFamily: '"Nunito Sans", sans-serif', fontSize: '14px' }}>
                          Company Name<span style={{ color: 'red' }}>*</span>
                        </label>
                        <input
                          type="text"
                          name="company"
                          value={formData.company}
                          onChange={handleInputChange}
                          placeholder="Company Name"
                          className="w-full px-4 py-3 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          style={{
                            width: '100%',
                            height: '47px',
                            color: '#000000',
                            marginBottom: '15px',
                            backgroundColor: '#EEEEEE',
                            borderRadius: '4px'
                          }}
                          required
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium mb-2" style={{ color: '#000000', fontFamily: '"Nunito Sans", sans-serif', fontSize: '14px' }}>
                          Looking for<span style={{ color: 'red' }}>*</span>
                        </label>
                        <div className="relative">
                          <select
                            name="service"
                            value={formData.service}
                            onChange={handleInputChange}
                            className="w-full px-4 py-3 border border-gray-300 rounded appearance-none"
                            style={{
                              width: '100%',
                              height: '47px',
                              color: '#000000',
                              marginBottom: '15px',
                              outline: 'none',
                              backgroundColor: '#EEEEEE',
                              borderRadius: '4px',
                              paddingLeft: '20px',
                              paddingRight: '25px',
                              fontFamily: '"Nunito Sans", Sans-serif',
                              fontSize: '12px'
                            }}
                            required
                          >
                            <option value="" style={{ color: '#000000', fontFamily: '"Nunito Sans", Sans-serif', fontSize: '12px' }}>Select Service</option>
                            <option value="ai" style={{ color: '#000000', fontFamily: '"Nunito Sans", Sans-serif', fontSize: '12px' }}>AI</option>
                            <option value="enterprise-digital-resilience" style={{ color: '#000000', fontFamily: '"Nunito Sans", Sans-serif', fontSize: '12px' }}>Enterprise Digital Resilience</option>
                            <option value="product-engineering" style={{ color: '#000000', fontFamily: '"Nunito Sans", Sans-serif', fontSize: '12px' }}>Product Engineering</option>
                            <option value="workload-automation" style={{ color: '#000000', fontFamily: '"Nunito Sans", Sans-serif', fontSize: '12px' }}>Workload Automation</option>
                            <option value="sap-service" style={{ color: '#000000', fontFamily: '"Nunito Sans", Sans-serif', fontSize: '12px' }}>SAP Service</option>
                            <option value="cloud" style={{ color: '#000000', fontFamily: '"Nunito Sans", Sans-serif', fontSize: '12px' }}>Cloud</option>
                          </select>
                          <div className="absolute right-0 flex items-center pr-1 pointer-events-none" style={{ top: '14px' }}>
                            <svg className="w-3 h-3 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                            </svg>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Right Column */}
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium mb-2" style={{ color: '#000000', fontFamily: '"Nunito Sans", sans-serif', fontSize: '14px' }}>
                          Your Email<span style={{ color: 'red' }}>*</span>
                        </label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          placeholder="sample@gmail.com"
                          className="w-full px-4 py-3 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          style={{
                            width: '100%',
                            height: '47px',
                            color: '#000000',
                            marginBottom: '15px',
                            backgroundColor: '#EEEEEE',
                            borderRadius: '4px'
                          }}
                          required
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium mb-2" style={{ color: '#000000', fontFamily: '"Nunito Sans", sans-serif', fontSize: '14px' }}>
                          Job Title<span style={{ color: 'red' }}>*</span>
                        </label>
                        <input
                          type="text"
                          name="jobTitle"
                          value={formData.jobTitle}
                          onChange={handleInputChange}
                          placeholder="Job Title"
                          className="w-full px-4 py-3 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          style={{
                            width: '100%',
                            height: '47px',
                            color: '#000000',
                            marginBottom: '15px',
                            backgroundColor: '#EEEEEE',
                            borderRadius: '4px'
                          }}
                          required
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium mb-2" style={{ color: '#000000', fontFamily: '"Nunito Sans", sans-serif', fontSize: '14px' }}>
                          Mobile Number<span style={{ color: 'red' }}>*</span>
                        </label>
                        <div className="flex">
                          <div className="w-[250px] mr-2">
                            {/* Country select with flags */}
                            <Select
                              classNamePrefix="phone-country"
                              options={callingCodes
                                .filter((c: any) => c && Array.isArray(c.countryCodes) && c.countryCodes.length > 0 && c.country)
                                .map((c: any) => ({
                                  value: `+${c.countryCodes[0]}`,
                                  label: c.country,
                                  code: c.isoCode2 || ''
                                }))}
                              defaultValue={{ value: '+91', label: 'India', code: 'IN' }}
                              isSearchable
                              styles={{
                                control: (base) => ({
                                  ...base,
                                  minHeight: 47,
                                  height: 47,
                                  backgroundColor: '#EEEEEE',
                                  borderColor: '#D1D5DB',
                                  boxShadow: 'none',
                                  '&:hover': { borderColor: '#D1D5DB', backgroundColor: '#EEEEEE' }
                                }),
                                valueContainer: (base) => ({ ...base, padding: '2px 8px 2px 6px' }),
                                singleValue: (base) => ({ ...base, paddingRight: 12 }),
                                dropdownIndicator: (base) => ({ ...base, color: '#000', paddingLeft: 8, paddingRight: 2 }),
                                indicatorSeparator: () => ({ display: 'none' }),
                                menu: (base) => ({ ...base, width: 340 }),
                                option: (base) => ({
                                  ...base,
                                  color: '#000',
                                  backgroundColor: '#fff'
                                })
                              }}
                              components={{
                                DropdownIndicator: (props) => (
                                  <RSComponents.DropdownIndicator {...props}>
                                    <span style={{ fontSize: 8, lineHeight: 1, color: '#000' }}>▼</span>
                                  </RSComponents.DropdownIndicator>
                                )
                              }}
                              formatOptionLabel={(country, { context }) => {
                                const showName = context === 'menu';
                                return (
                                  <div className="flex items-center">
                                    {country.code ? (
                                      <Flag code={country.code} className="w-4 h-4 mr-1" />
                                    ) : (
                                      <span className="w-4 h-4 mr-1" />
                                    )}
                                    {showName ? (
                                      <>
                                        <span className="text-black">{country.label}</span>
                                        <span className="ml-2 text-gray-600">{country.value}</span>
                                      </>
                                    ) : (
                                      <span className="text-black">{country.value}</span>
                                    )}
                                  </div>
                                );
                              }}
                            />
                          </div>
                          <input
                            type="tel"
                            name="mobile"
                            value={formData.mobile}
                            onChange={handleInputChange}
                            placeholder="Enter Mobile Number"
                            className="flex-1 px-4 py-3 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            style={{
                              height: '47px',
                              color: '#000000',
                              marginBottom: '15px',
                              backgroundColor: '#EEEEEE',
                              borderRadius: '4px'
                            }}
                            required
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Message - Full width */}
                  <div>
                    <label className="block text-sm font-medium mb-2" style={{ color: '#000000', fontFamily: '"Nunito Sans", sans-serif', fontSize: '14px' }}>
                      Your Message
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Type here..."
                      rows={3}
                      className="w-full px-4 py-3 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                      style={{
                        width: '100%',
                        height: '110px',
                        color: '#000000',
                        marginBottom: '15px',
                        backgroundColor: '#EEEEEE',
                        borderRadius: '4px',
                        paddingLeft: '20px',
                        paddingTop: '15px',
                        boxShadow: 'none',
                        border: '1px solid #e7e7e7'
                      }}
                    />
                  </div>

                  {/* reCAPTCHA */}
                  <div className="space-y-2 pb-2">
                    <ReCAPTCHA
                      ref={recaptchaRef}
                      sitekey="6LeIxAcTAAAAAJcZVRqyHh71UMIEGNQ_MXjiZKhI"
                      onChange={(token) => {
                        setFormData(prev => ({
                          ...prev,
                          recaptcha: token || ''
                        }));
                      }}
                      onExpired={() => {
                        setFormData(prev => ({
                          ...prev,
                          recaptcha: ''
                        }));
                      }}
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="text-white font-medium transition-all duration-300"
                    style={{
                      width: '41.7%',
                      fontSize: '15px',
                      fontWeight: 500,
                      borderRadius: '5px',
                      color: '#ffffff',
                      backgroundColor: '#0A142A',
                      padding: '10px 56px',
                      border: '0 solid #000',
                      cursor: 'pointer',
                      display: 'inline-block',
                      textAlign: 'center',
                      whiteSpace: 'nowrap',
                      verticalAlign: 'middle',
                      userSelect: 'none',
                      transition: 'all .4s ease'
                    }}
                  >
                    Submit
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* We're Here for You Section */}
      <div className="max-w-6xl mx-auto mt-16 ">
        <div className="text-center">
          <h2
            className="mb-8"
            style={{
              color: '#000000',
              fontFamily: '"Nunito Sans", Sans-serif',
              fontSize: '30px',
              fontWeight: 700,
              lineHeight: '37px'
            }}
            
          >
            We're Here for You - Reach Out Anytime!
          </h2>
          <div className="relative">
            <img
              src="https://cdn.mirakitech.com/contact-us/cont-globe.png"
              alt="Global Contact Map"
              className="mx-auto max-w-full h-auto"
            />
          </div>
        </div>
      </div>

      {/* Locations Section */}
      <div className="max-w-6xl mx-auto mt-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Canada Card */}
          <div className="bg-white p-8 transition-all duration-200 hover:bg-[#F3F6FC] group">
            <div className="flex flex-col h-full">
              <div className="mb-4">
                <img
                  src="https://cdn.mirakitech.com/contact-us/cont-ca.png"
                  alt="Canada Flag"
                  className="w-12 h-12 rounded-lg"
                />
              </div>
              <h3
                style={{
                  color: '#000000',
                  fontFamily: '"Nunito Sans", Sans-serif',
                  fontSize: '18px',
                  fontWeight: 600,
                  lineHeight: '29px'
                }}
                className="mb-4"
              >
                Canada
              </h3>
              <p
                style={{
                  color: '#7a7a7a',
                  fontFamily: '"Nunito Sans", Sans-serif',
                  fontSize: '18px',
                  fontWeight: 400,
                  lineHeight: '29px'
                }}
                className="mb-6"
              >
                Suite #V41,407 Iroquois Shore Rd, Unit 8, Oakville, ON L6H 1M3
              </p>
              <div className="group flex items-center gap-3 mt-auto">
                <span className="w-8 h-8 rounded-full flex items-center justify-center transition-colors group-hover:bg-white">
                  <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="#6EA8FF" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </span>

                <a
                  href="tel:+17189282191"
                  style={{
                    color: '#354FAD',
                    fontFamily: "Nunito Sans, sans-serif",
                    fontSize: '19px',
                    lineHeight: '29px'
                  }}
                  className="hover:text-blue-900 transition-colors"
                >
                  +1- 718 928 2191
                </a>
              </div>
            </div>
          </div>

          {/* India Card */}
          <div className="bg-white p-8 transition-all duration-200 hover:bg-[#F3F6FC] group">
            <div className="flex flex-col h-full">
              <div className="mb-4">
                <img
                  src="https://cdn.mirakitech.com/contact-us/cont-in.png"
                  alt="India Flag"
                  className="w-12 h-12 rounded-lg"
                />
              </div>
              <h3
                style={{
                  color: '#000000',
                  fontFamily: '"Nunito Sans", Sans-serif',
                  fontSize: '18px',
                  lineHeight: '29px'
                }}
                className="mb-4"
              >
                India
              </h3>
              <p
                style={{
                  color: '#7a7a7a',
                  fontFamily: '"Nunito Sans", Sans-serif',
                  fontSize: '18px',
                  fontWeight: 400,
                  lineHeight: '29px'
                }}
                className="mb-6"
              >
                VSSR Square, Hi-Tech City<br />Hyderabad, Telangana<br />T:+919154904675
              </p>
              <div className="group flex items-center gap-3 mt-auto">
                <span className="w-8 h-8 rounded-full flex items-center justify-center transition-colors group-hover:bg-white">
                  <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="#6EA8FF" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </span>
                <a
                  href="tel:+919154904675"
                  style={{
                    color: '#354FAD',
                    fontFamily: '"Nunito Sans", Sans-serif',
                    fontSize: '19px',
                    lineHeight: '29px'
                  }}
                  className="hover:text-blue-900 transition-colors"
                >
                  +91-9154904675
                </a>
              </div>
            </div>
          </div>

          {/* UAE Card */}
          <div className="bg-white p-8 transition-all duration-200 hover:bg-[#F3F6FC] group">
            <div className="flex flex-col h-full">
              <div className="mb-4">
                <img
                  src="https://cdn.mirakitech.com/contact-us/cont-ae.png"
                  alt="UAE Flag"
                  className="w-12 h-12 rounded-lg"
                />
              </div>
              <h3
                style={{
                  color: '#000000',
                  fontFamily: '"Nunito Sans", Sans-serif',
                  fontSize: '18px',
                  fontWeight: 600,
                  lineHeight: '29px'
                }}
                className="mb-4"
              >
                UAE
              </h3>
              <p
                style={{
                  color: '#7a7a7a',
                  fontFamily: '"Nunito Sans", Sans-serif',
                  fontSize: '18px',
                  fontWeight: 400,
                  lineHeight: '29px'
                }}
                className="mb-6"
              >
                Miraki Technologies LLC FZ, Meydan Grandstand, 6th floor, Meydan Road, Nad Al Sheba, Dubai, U.A.E
              </p>
              <div className="group flex items-center gap-3 mt-auto">
                <span className="w-8 h-8 rounded-full flex items-center justify-center transition-colors group-hover:bg-white">
                  <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="#6EA8FF" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </span>
                <a
                  href="tel:+971585868611"
                  style={{
                    color: '#354FAD',
                    fontFamily: '"Nunito Sans", Sans-serif',
                    fontSize: '19px',
                    lineHeight: '29px'
                  }}
                  className="hover:text-blue-900 transition-colors"
                >
                  +971 585-868-611
                </a>
              </div>
            </div>
          </div>

          {/* USA Card */}
          <div className="bg-white p-8 transition-all duration-200 hover:bg-[#F3F6FC] group">
            <div className="flex flex-col h-full">
              <div className="mb-4">
                <img
                  src="https://cdn.mirakitech.com/contact-us/cont-us.png"
                  alt="USA Flag"
                  className="w-12 h-12 rounded-lg"
                />
              </div>
              <h3
                style={{
                  color: '#000000',
                  fontFamily: '"Nunito Sans", Sans-serif',
                  fontSize: '18px',
                  fontWeight: 600,
                  lineHeight: '29px'
                }}
                className="mb-4"
              >
                USA
              </h3>
              <p
                style={{
                  color: '#7a7a7a',
                  fontFamily: '"Nunito Sans", Sans-serif',
                  fontSize: '18px',
                  fontWeight: 400,
                  lineHeight: '29px'
                }}
                className="mb-6"
              >
                20 M GOULD ST STE R<br />SHERIDAN, WY - 82801<br />T:+1 307 285 8699
              </p>
              <div className="group flex items-center gap-3 mt-auto">
                <span className="w-8 h-8 rounded-full flex items-center justify-center transition-colors group-hover:bg-white">
                  <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="#6EA8FF" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </span>
                <a
                  href="tel:+13072858699"
                  style={{
                    color: '#354FAD',
                    fontFamily: 'Nunito Sans, Sans-serif',
                    fontSize: '19px',
                    lineHeight: '29px'
                  }}
                  className="hover:text-blue-900 transition-colors"
                >
                  +1-307 285 8699
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Partners Section */}
      <Partners />

      {/* Awards Section */}
      <Awards />
    </div >
  );
};

export default ContactForm;
