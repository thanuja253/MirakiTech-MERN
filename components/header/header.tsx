"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";

const Header = () => {
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [activeServiceTab, setActiveServiceTab] = useState(
    "Enterprise Digital Resilience"
  );
  const [activeInsightTab, setActiveInsightTab] = useState("Blogs");
  const [activeCareerTab, setActiveCareerTab] = useState("Job Opening");
  const [activeAboutTab, setActiveAboutTab] = useState("About Us");
  const [platformDropdownOpen, setPlatformDropdownOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false); // <-- New state for scroll
  const [isHeaderHovered, setIsHeaderHovered] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeMobileSubmenu, setActiveMobileSubmenu] = useState<string | null>(
    null
  );
  const [showPhoneMenu, setShowPhoneMenu] = useState(false); // Add phone state

  const dropdownTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const handleMouseEnter = (dropdown: string) => {
    if (dropdownTimeoutRef.current) {
      clearTimeout(dropdownTimeoutRef.current);
    }
    setActiveDropdown(dropdown);
  };

  const handleMouseLeave = () => {
    dropdownTimeoutRef.current = setTimeout(() => {
      setActiveDropdown(null);
    }, 150);
  };

  useEffect(() => {
    return () => {
      if (dropdownTimeoutRef.current) {
        clearTimeout(dropdownTimeoutRef.current);
      }
    };
  }, []);

  // Scroll handling effect
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      setIsScrolled(scrollPosition > 0);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Check initial scroll position

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  type ServiceCategory = {
    sections: string[];
    quote: string;
    backgroundImage: string;
    platforms?: { title: string; items: string[] };
  };

  const servicesData: Record<string, ServiceCategory> = {
    "AI & ML": {
      sections: ["Predictive Analytics", "Generative AI", "Machine Learning"],
      quote:
        "Automate insights and elevate performance with our top-notch AI & ML, preparing your business for an intelligent future.",
      backgroundImage: "/images/bg-imgs/M-bg-logo-1.png",
    },
    "Workload Automation": {
      sections: [
        "Workload Automation Consulting",
        "Mainframe Workload Automation",
        "Managed Workload Automation",
        "Workload Automation Migration",
        "Workload Automation Support",
        "Training & Education",
      ],
      quote:
        "Equipped with first-rate workload automation solutions from world-class brands, our experts bring you unprecedented efficiency and peace of mind.",
      backgroundImage: "/images/bg-imgs/M-bg-logo-1.png",
    },
    "Enterprise Digital Resilience": {
      sections: [
        "Enterprise Observability",
        "Enterprise Security",
        "Managed Services",
        "Support",
      ],
      platforms: {
        title: "Technology Platforms",
        items: ["Datadog", "Splunk", "Dynatrace", "New Relic"],
      },
      quote:
        "As a premier partner to leading Digital Resilience solution giants, we help businesses minimize disruptions and maximize performance.",
      backgroundImage: "/images/bg-imgs/M-bg-logo-1.png",
    },
    "SAP Services": {
      sections: [
        "S/4 HANA Implementations",
        "SAP AMS Support",
        "SAP Automation",
        "SAP CX",
      ],
      quote:
        "Transform your business with SAP solutions delivered by experts who understand your industry, driving innovation and efficiency!",
      backgroundImage: "/images/bg-imgs/M-bg-logo-1.png",
    },
    "Product Engineering": {
      sections: [
        "Enterprise Application Development",
        "Managed Application Support",
        "Mobile Engineering",
        "Quality Engineering & Assurance",
        "UI/UX Engineering",
      ],
      quote:
        "We empower you with 'ultra-tailored' IT solutions and services for every aspect of your business, from digital resilience to product engineering, automation, and beyond – to help you stand atop your game.",
      backgroundImage: "/images/bg-imgs/M-bg-logo-1.png",
    },
    Cloud: {
      sections: [
        "Cloud Consulting",
        "Cloud Migration",
        "DevSecOps",
        "Managed Cloud Services",
      ],
      quote:
        "We deploy transformative cloud solutions to help you become more agile, continuously reinvent and reimagine every aspect of your business.",
      backgroundImage: "/images/bg-imgs/M-bg-logo-1.png",
    },
  };

  const industriesData = {
    sections: [
      "Energy & Utility",
      "Fintech, Banking, Financial Services & Insurance",
      "Deep-Tech, SaaS, ISV & Communications",
      "Manufacturing, Automotive & Chemicals",
      "Retail, e-commerce & Distribution",
      "Oil, Gas & Mining",
      "Pharma, Healthcare & Life Sciences",
      "Non-profit, Government, Education & Startups",
      "Travel, Logistics & Hospitality",
    ],
    quote:
      "Delivering world-class IT services across industries, we empower businesses with automation, resilience, SAP and innovation tailored to their unique requirements.",
    backgroundImage: "/images/bg-imgs/M-bg-logo-1.png",
  };

  const insightsData = {
    Blogs: {
      content: "Quench your thirst for knowledge",
      hasExplore: true,
      quote:
        "Get access to powerful insights that educate, inspire and drive innovation—explore perspectives, trends and strategies shaping the future of IT.",
      backgroundImage: "/images/bg-imgs/M-bg-logo-1.png",
    },
    Buzz: {
      content: "What's Buzzing at MirakiTech? Your Insider Scoop!",
      hasExplore: true,
      quote:
        "Stay in the loop with our latest happenings—celebrating milestones, innovations, and everything that makes our journey exciting and impactful!",
      backgroundImage: "/images/bg-imgs/M-bg-logo-1.png",
    },
    "Success Stories": {
      content: "Stories that Inspire You and Motivate Us!",
      hasExplore: true,
      quote:
        "Real results, real impact—explore our success stories showcasing how we solve complex challenges and drive business transformation.",
      backgroundImage: "/images/bg-imgs/M-bg-logo-1.png",
    },
  };

  const careersData = {
    "Job Opening": {
      content: "Get your dream job and make tech magic with us!",
      hasExplore: true,
      quote:
        "Exciting opportunities await! Explore our latest job openings and take the next step in your career with a team that values innovation, growth, and excellence.",
      backgroundImage: "/images/bg-imgs/M-bg-logo-1.png",
    },
    "Life at Miraki": {
      content: "The Vibes of MirakiTech : Explore Life Beyond The Desk",
      hasExplore: true,
      quote:
        "Join a team where innovation thrives, culture is vibrant and growth knows no limits. Experience a dynamic work environment that inspires and empowers.",
      backgroundImage: "/images/bg-imgs/M-bg-logo-1.png",
    },
  };

  const aboutData = {
    "About Us": {
      content:
        "We're a passionate community of problem-solvers, solving your most complex tech challenges with unparalleled creativity and dedication!",
      hasExplore: true,
      quote:
        "Driving digital transformation with disruptive tech solutions, we empower businesses and industries to innovate, scale, and thrive in a rapidly evolving world.",
      backgroundImage: "/images/bg-imgs/M-bg-logo-1.png",
    },
    CSR: {
      content:
        "Giving Back, Moving Forward, Bringing a Difference & Creating Hope!",
      hasExplore: true,
      quote:
        "Creating a lasting impact through innovation and responsibility—we drive positive change, empowering communities, sustainability, and a better future for all.",
      backgroundImage: "/images/bg-imgs/M-bg-logo-1.png",
    },
    "Contact Us": {
      content:
        "Just a Few Clicks, and You're Ready to Unleash Innovation and Ignite Growth!",
      hasExplore: true,
      quote:
        "We're always within reach to tackle your toughest tech challenges—connect with us for expert solutions and seamless support.",
      backgroundImage: "/images/bg-imgs/M-bg-logo-1.png",
    },
  };

  // Updated QuoteSection component with better right-side spacing
  const QuoteSection: React.FC<{ quote: string; backgroundImage: string; width?: string }> = ({ quote, backgroundImage, width = "w-100" }) => (
    <div className={`${width} pl-0 pr-0`}>
      {" "}
      {/* Changed pr-4 to pr-0 */}
      {/* Background image - moved further right */}
      <div
        className="absolute top-7 right-0 w-120 h-70 opacity-100 bg-contain bg-center bg-no-repeat rounded-lg"
        style={{
          backgroundImage: `url(${backgroundImage})`,
        }}
      />
      {/* Quote content container with increased right margin */}
      <div className="relative ml-8 mr-16">
        {" "}
        {/* Increased mr-12 to mr-16 */}
        {/* Opening quote icon */}
        <div className="absolute -top-4 -left-7">
          <svg
            width="24"
            height="18"
            viewBox="0 0 32 24"
            fill="none"
            className="text-gray-300"
          >
            <path
              d="M0 12.8V24h11.2V12.8H5.6c0-3.093 2.507-5.6 5.6-5.6V0C5.027 0 0 5.027 0 12.8zm19.2 0V24H32V12.8h-5.6c0-3.093 2.507-5.6 5.6-5.6V0c-6.173 0-12.8 5.027-12.8 12.8z"
              fill="currentColor"
            />
          </svg>
        </div>
        {/* Quote content */}
        <div className="pt-1 pb-0 text-[#6A5C5C] font-semibold leading-relaxed px-2">
          {quote}
        </div>
        {/* Closing quote icon */}
        <div className="absolute -bottom-2 -right-8">
          {" "}
          {/* Changed from -right-6 to -right-8 */}
          <svg
            width="24"
            height="18"
            viewBox="0 0 32 24"
            fill="none"
            className="text-gray-300 transform rotate-180"
          >
            <path
              d="M0 12.8V24h11.2V12.8H5.6c0-3.093 2.507-5.6 5.6-5.6V0C5.027 0 0 5.027 0 12.8zm19.2 0V24H32V12.8h-5.6c0-3.093 2.507-5.6 5.6-5.6V0c-6.173 0-12.8 5.027-12.8 12.8z"
              fill="currentColor"
            />
          </svg>
        </div>
      </div>
    </div>
  );

  const renderServiceDropdown = () => (
    <div
      className="fixed top-full left-0 w-full bg-white shadow-lg z-50 border-t border-gray-100"
      style={{ top: "64px" }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex">
          {/* Left sidebar with service tabs */}
          <div className="w-80 py-12">
            {Object.keys(servicesData).map((service) => (
              <button
                key={service}
                onClick={() => {
                  setActiveServiceTab(service);
                  setPlatformDropdownOpen(false);
                }}
                className={`w-full text-left py-3 px-6 mb-4 transition-all duration-200 flex items-center justify-between group border-b rounded-sm border-b-[#00000042] ${
                  activeServiceTab === service
                    ? "bg-gradient-to-r from-[#0552FB] to-[#1DB1EC] text-white"
                    : "text-black hover:bg-gradient-to-r hover:from-[#0552FB] hover:to-[#1DB1EC] hover:text-white"
                }`}
              >
                <span className="text-[15px] font-[700]">{service}</span>
                <svg
                  className={`w-4 h-4 transition-colors ${
                    activeServiceTab === service
                      ? "text-white"
                      : "text-gray-400 group-hover:text-white"
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M14 5l7 7-7 7M5 12h16"
                  />
                </svg>
              </button>
            ))}
          </div>

          {/* Right content area */}
          <div className="flex-1 p-12 overflow-hidden">
            {activeServiceTab && servicesData[activeServiceTab] && (
              <>
                <h3 className="text-2xl font-bold text-gray-900 mb-8">
                  {activeServiceTab}
                </h3>

                <div className="flex justify-between">
                  <div className="flex-1 max-w-md">
                    {/* Main sections */}
                    <div className="mb-4">
                      {servicesData[activeServiceTab].sections.map(
                        (section, index) => (
                          <div key={index} className="mb-3 pb-2">
                            <a
                              href="#"
                              className="hover:text-blue-500 transition-colors text-[16px] text-[#000] font-[600] block py-1"
                            >
                              {section}
                            </a>
                          </div>
                        )
                      )}
                    </div>

                    {/* Technology platforms as a dropdown */}
                    {servicesData[activeServiceTab].platforms && (
                      <div>
                        <div
                          className="flex items-center mb-1 cursor-pointer"
                          onClick={() =>
                            setPlatformDropdownOpen(!platformDropdownOpen)
                          }
                          onMouseEnter={() => setPlatformDropdownOpen(true)}
                          onMouseLeave={() => setPlatformDropdownOpen(false)}
                        >
                          <h4 className="font-[700] text-black text-[20px] mb-0">
                            {servicesData[activeServiceTab].platforms.title}
                          </h4>
                          <button
                            type="button"
                            className="ml-2 border border-gray-300 rounded p-1 flex items-center justify-center hover:border-red-500"
                            style={{ height: 24, width: 24 }}
                          >
                            <svg
                              className={`w-3 h-3 transition-transform duration-200 ${
                                platformDropdownOpen
                                  ? "rotate-180 text-red-500"
                                  : "text-gray-500"
                              }`}
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M19 9l-7 7-7-7"
                              />
                            </svg>
                          </button>
                        </div>

                        {/* Expandable content area */}
                        <div
                          className={`transition-all duration-300 ease-in-out overflow-hidden ${
                            platformDropdownOpen
                              ? "max-h-96 opacity-100"
                              : "max-h-0 opacity-0"
                          }`}
                          onMouseEnter={() => setPlatformDropdownOpen(true)}
                          onMouseLeave={() => setPlatformDropdownOpen(false)}
                        >
                          <div className="mt-2 ">
                            {servicesData[activeServiceTab].platforms.items.map(
                              (item, index) => (
                                <a
                                  key={index}
                                  href="#"
                                  className="block px-4 py-3 text-black font-[600] hover:text-blue-500  transition-colors text-[16px] first:rounded-t-lg last:rounded-b-lg"
                                >
                                  {item}
                                </a>
                              )
                            )}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Quote section with services-specific width */}
                  <QuoteSection
                    quote={servicesData[activeServiceTab].quote}
                    backgroundImage={
                      servicesData[activeServiceTab].backgroundImage
                    }
                    width="w-130" // Services dropdown quote width
                  />
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );

  const renderIndustryDropdown = () => (
    <div
      className="fixed top-full left-0 w-full bg-white shadow-lg z-50 border-t border-gray-100"
      style={{ top: "64px" }}
    >
      <div className="max-w-7xl mx-auto p-8">
        <div className="flex justify-between">
          <div className="flex-1 max-w-4xl">
            <div className="grid grid-cols-2 gap-6">
              {industriesData.sections.map((industry, index) => (
                <a
                  key={index}
                  href="#"
                  className="py-3 text-gray-700 hover:bg-gradient-to-r hover:from-[#0552FB] hover:to-[#1DB1EC] hover:text-white transition-all duration-200 flex items-center justify-between group border-b border-b-[#0000005e] last:border-b-0 px-4 rounded-md"
                >
                  <span className="text-black group-hover:text-white text-[16px] font-[600] transition-colors ">
                    {industry}
                  </span>
                  <svg
                    className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-all text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M14 5l7 7-7 7M5 12h16"
                    />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Quote section with industries-specific width */}
          <QuoteSection
            quote={industriesData.quote}
            backgroundImage={industriesData.backgroundImage}
            width="w-80" // Industries dropdown quote width
          />
        </div>
      </div>
    </div>
  );

  type TabData = Record<string, { content: string; hasExplore: boolean; quote: string; backgroundImage: string }>; 
  const renderTabDropdown = (
    data: TabData,
    activeTab: string,
    setActiveTab: (tab: string) => void,
    menuType: "insights" | "careers" | "about"
  ) => (
    <div
      className="fixed top-full left-0 w-full bg-white shadow-lg z-50 border-t border-gray-100"
      style={{ top: "64px" }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex">
          {/* Left sidebar with tabs */}
          <div className="w-80 py-12">
            {Object.keys(data).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`w-full text-left py-3 px-6 mb-4 transition-all duration-200 flex items-center justify-between group border-b rounded-md border-b-[#00000042] ${
                  activeTab === tab
                    ? "bg-gradient-to-r from-[#0552FB] to-[#1DB1EC] text-white"
                    : "text-black hover:bg-gradient-to-r hover:from-[#0552FB] hover:to-[#1DB1EC] hover:text-white"
                }`}
              >
                <span className="text-[15px] font-[700]">{tab}</span>
                <svg
                  className={`w-4 h-4 transition-colors ${
                    activeTab === tab
                      ? "text-white"
                      : "text-gray-400 group-hover:text-white"
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M14 5l7 7-7 7M5 12h16"
                  />
                </svg>
              </button>
            ))}
          </div>

          {/* Right content area */}
          <div className="flex-1 p-12">
            {activeTab && data[activeTab] && (
              <>
                <h3 className="text-2xl font-bold text-gray-900 mb-8">
                  {activeTab}
                </h3>

                <div className="flex justify-between">
                  <div className="flex-1 max-w-md">
                    <div className="mb-6">
                      <p className=" text-[16px] font-[600] text-black mb-6 text-sm">
                        {data[activeTab].content}
                      </p>
                      {data[activeTab].hasExplore && (
                        <a
                          href="#"
                          className="inline-flex items-center px-6 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
                        >
                          Explore
                          <svg
                            className="ml-2 w-4 h-4"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M9 5l7 7-7 7"
                            />
                          </svg>
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Quote section with menu-specific widths */}
                  <QuoteSection
                    quote={data[activeTab].quote}
                    backgroundImage={data[activeTab].backgroundImage}
                    width={
                      menuType === "insights"
                        ? "w-142"
                        : menuType === "careers"
                        ? "w-135"
                        : menuType === "about"
                        ? "w-84"
                        : "w-72"
                    }
                  />
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );

  // Add this helper function for mobile menu
  const renderMobileMenu = () => (
    <div
      className={`lg:hidden fixed inset-y-0 left-0 w-[80%] z-50 bg-white transform transition-transform duration-300 ease-in-out ${
        isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
      }`}
    >
      {/* Header section */}
      <div className="flex justify-between items-center px-4 py-4">
        <Link href="/">
          <Image
            src="/miraki-blue-logo.png"
            alt="MirakiTech Logo"
            width={150}
            height={40}
            priority
          />
        </Link>
        <button
          onClick={() => setIsMobileMenuOpen(false)}
          className="p-2 hover:text-blue-600 transition-colors"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
      </div>

      {/* Scrollable menu content */}
      <div className="overflow-y-auto h-[calc(100vh-76px)]">
        {/* Services */}
        <div>
          <button
            onClick={() =>
              setActiveMobileSubmenu(
                activeMobileSubmenu === "services" ? null : "services"
              )
            }
            className="w-full px-6 py-4 flex justify-between items-center hover:bg-gray-50"
          >
            <span className="text-base font-semibold text-gray-900">
              Services
            </span>
            <svg
              className={`w-4 h-4 transition-transform duration-200 ${
                activeMobileSubmenu === "services" ? "rotate-180" : ""
              }`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </button>
          {activeMobileSubmenu === "services" && (
            <div className="bg-gray-50">
              {Object.entries(servicesData).map(([service, data]) => (
                <div
                  key={service}
                  className="border-t border-gray-100 first:border-t-0"
                >
                  <a
                    href="#"
                    className="block px-6 py-3 text-sm text-gray-800 hover:bg-gray-100 font-medium"
                  >
                    {service}
                  </a>
                  {data.sections.map((section, index) => (
                    <a
                      key={index}
                      href="#"
                      className="block px-10 py-2 text-sm text-gray-600 hover:bg-gray-100"
                    >
                      {section}
                    </a>
                  ))}
                  {/* Add Technology Platforms submenu for Enterprise Digital Resilience */}
                  {service === "Enterprise Digital Resilience" &&
                    data.platforms && (
                      <div className="px-10 py-2">
                        <div className="font-medium text-sm text-gray-800 mb-2">
                          {data.platforms.title}
                        </div>
                        {data.platforms.items.map((platform, index) => (
                          <a
                            key={index}
                            href="#"
                            className="block py-2 text-sm text-gray-600 hover:bg-gray-100 pl-4"
                          >
                            {platform}
                          </a>
                        ))}
                      </div>
                    )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Industries */}
        <div className="">
          <button
            onClick={() =>
              setActiveMobileSubmenu(
                activeMobileSubmenu === "industries" ? null : "industries"
              )
            }
            className="w-full px-6 py-4 flex justify-between items-center"
          >
            <span className="text-base font-semibold text-gray-900">
              Industries
            </span>
            <svg
              className={`w-4 h-4 transition-transform ${
                activeMobileSubmenu === "industries" ? "rotate-180" : ""
              }`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </button>
          {activeMobileSubmenu === "industries" && (
            <div className="bg-gray-50">
              {industriesData.sections.map((industry) => (
                <a
                  key={industry}
                  href="#"
                  className="block px-6 py-3 text-sm text-gray-800 hover:bg-gray-100"
                >
                  {industry}
                </a>
              ))}
            </div>
          )}
        </div>

        {/* Insights */}
        <div className="">
          <button
            onClick={() =>
              setActiveMobileSubmenu(
                activeMobileSubmenu === "insights" ? null : "insights"
              )
            }
            className="w-full px-6 py-4 flex justify-between items-center"
          >
            <span className="text-base font-semibold text-gray-900">
              Insights
            </span>
            <svg
              className={`w-4 h-4 transition-transform ${
                activeMobileSubmenu === "insights" ? "rotate-180" : ""
              }`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </button>
          {activeMobileSubmenu === "insights" && (
            <div className="bg-gray-50">
              {Object.keys(insightsData).map((insight) => (
                <a
                  key={insight}
                  href="#"
                  className="block px-6 py-3 text-sm text-gray-800 hover:bg-gray-100"
                >
                  {insight}
                </a>
              ))}
            </div>
          )}
        </div>

        {/* Careers */}
        <div className="">
          <button
            onClick={() =>
              setActiveMobileSubmenu(
                activeMobileSubmenu === "careers" ? null : "careers"
              )
            }
            className="w-full px-6 py-4 flex justify-between items-center"
          >
            <span className="text-base font-semibold text-gray-900">
              Careers
            </span>
            <svg
              className={`w-4 h-4 transition-transform ${
                activeMobileSubmenu === "careers" ? "rotate-180" : ""
              }`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </button>
          {activeMobileSubmenu === "careers" && (
            <div className="bg-gray-50">
              {Object.keys(careersData).map((career) => (
                <a
                  key={career}
                  href="#"
                  className="block px-6 py-3 text-sm text-gray-800 hover:bg-gray-100"
                >
                  {career}
                </a>
              ))}
            </div>
          )}
        </div>

        {/* About */}
        <div className="">
          <button
            onClick={() =>
              setActiveMobileSubmenu(
                activeMobileSubmenu === "about" ? null : "about"
              )
            }
            className="w-full px-6 py-4 flex justify-between items-center"
          >
            <span className="text-base font-semibold text-gray-900">About</span>
            <svg
              className={`w-4 h-4 transition-transform ${
                activeMobileSubmenu === "about" ? "rotate-180" : ""
              }`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </button>
          {activeMobileSubmenu === "about" && (
            <div className="bg-gray-50">
              {Object.keys(aboutData).map((about) => (
                <a
                  key={about}
                  href="#"
                  className="block px-6 py-3 text-sm text-gray-800 hover:bg-gray-100"
                >
                  {about}
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );

  // Add floating call button for transparent state
  const FloatingCallButton: React.FC<{ isScrolled: boolean; isHeaderHovered: boolean }> = ({ isScrolled, isHeaderHovered }) => (
    <a
      href="tel:+1234567890"
      className={`lg:hidden fixed right-4 bottom-4 w-12 h-12 rounded-full flex items-center justify-center z-50 ${
        isScrolled || isHeaderHovered ? "bg-blue-600" : "bg-white"
      } shadow-lg`}
    >
      <svg
        className={`w-6 h-6 ${
          isScrolled || isHeaderHovered ? "text-white" : "text-blue-600"
        }`}
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
        />
      </svg>
    </a>
  );

  // Add overlay for mobile menu
  const renderMobileMenuOverlay = () => (
    <div
      className={`lg:hidden fixed inset-0 bg-black bg-opacity-50 z-40 transition-opacity duration-300 ${
        isMobileMenuOpen ? "opacity-100" : "opacity-0 pointer-events-none"
      }`}
      onClick={() => setIsMobileMenuOpen(false)}
    />
  );

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 w-full transition-all duration-300 z-40
        ${
          isMobileMenuOpen
            ? "bg-white"
            : isScrolled || isHeaderHovered
            ? "bg-white shadow-sm"
            : "bg-transparent"
        }`}
        onMouseEnter={() => !isMobileMenuOpen && setIsHeaderHovered(true)}
        onMouseLeave={() => !isMobileMenuOpen && setIsHeaderHovered(false)}
      >
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex-shrink-0">
              <Link href="/" className="flex items-center">
                <Image
                  src={
                    isScrolled || isHeaderHovered
                      ? "/miraki-blue-logo.png"
                      : "/mirakiTransperantLogo.png"
                  }
                  alt="MirakiTech Logo"
                  width={150}
                  height={40}
                  priority
                />
              </Link>
            </div>

            {/* Mobile icons wrapper */}
            <div className="lg:hidden flex items-center space-x-4">
              {/* Call Icon */}
              <a
                href="tel:+1234567890"
                className={`p-2 ${
                  isScrolled || isHeaderHovered ? "text-black" : "text-white"
                }`}
              >
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  />
                </svg>
              </a>

              {/* Hamburger button */}
              <button className="p-2" onClick={() => setIsMobileMenuOpen(true)}>
                <svg
                  className={`w-6 h-6 ${
                    isScrolled || isHeaderHovered ? "text-black" : "text-white"
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              </button>
            </div>

            {/* Desktop Navigation - hide on mobile */}
            <nav className="hidden lg:flex items-center space-x-8">
              {/* Services */}
              <div
                className="relative"
                onMouseEnter={() => handleMouseEnter("services")}
                onMouseLeave={handleMouseLeave}
              >
                <button
                  className={`flex items-center space-x-1 px-3 py-2 transition-colors text-lg font-semibold
                  ${
                    isScrolled || isHeaderHovered
                      ? "text-black hover:text-blue-600"
                      : "text-white"
                  }`}
                >
                  <span>Services</span>
                  <svg
                    className={`w-4 h-4 ${
                      isScrolled || isHeaderHovered
                        ? "text-black"
                        : "text-white"
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>

                {activeDropdown === "services" && renderServiceDropdown()}
              </div>

              {/* Industries */}
              <div
                className="relative"
                onMouseEnter={() => handleMouseEnter("industries")}
                onMouseLeave={handleMouseLeave}
              >
                <button
                  className={`flex items-center space-x-1 px-3 py-2 transition-colors text-lg font-semibold
                  ${
                    isScrolled || isHeaderHovered
                      ? "text-black hover:text-blue-600"
                      : "text-white"
                  }`}
                >
                  <span>Industries</span>
                  <svg
                    className={`w-4 h-4 ${
                      isScrolled || isHeaderHovered
                        ? "text-black"
                        : "text-white"
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>

                {activeDropdown === "industries" && renderIndustryDropdown()}
              </div>

              {/* Insights */}
              <div
                className="relative"
                onMouseEnter={() => handleMouseEnter("insights")}
                onMouseLeave={handleMouseLeave}
              >
                <button
                  className={`flex items-center space-x-1 px-3 py-2 transition-colors text-lg font-semibold
                ${
                  isScrolled || isHeaderHovered
                    ? "text-black hover:text-blue-600"
                    : "text-white"
                }`}
                >
                  <span>Insights</span>
                  <svg
                    className={`w-4 h-4 ${
                      isScrolled || isHeaderHovered
                        ? "text-black"
                        : "text-white"
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>

                {activeDropdown === "insights" &&
                  renderTabDropdown(
                    insightsData,
                    activeInsightTab,
                    setActiveInsightTab,
                    "insights"
                  )}
              </div>

              {/* Careers */}
              <div
                className="relative"
                onMouseEnter={() => handleMouseEnter("careers")}
                onMouseLeave={handleMouseLeave}
              >
                <button
                  className={`flex items-center space-x-1 px-3 py-2 transition-colors text-lg font-semibold
                ${
                  isScrolled || isHeaderHovered
                    ? "text-black hover:text-blue-600"
                    : "text-white"
                }`}
                >
                  <span>Careers</span>
                  <svg
                    className={`w-4 h-4 ${
                      isScrolled || isHeaderHovered
                        ? "text-black"
                        : "text-white"
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>

                {activeDropdown === "careers" &&
                  renderTabDropdown(
                    careersData,
                    activeCareerTab,
                    setActiveCareerTab,
                    "careers"
                  )}
              </div>

              {/* About */}
              <div
                className="relative"
                onMouseEnter={() => handleMouseEnter("about")}
                onMouseLeave={handleMouseLeave}
              >
                <button
                  className={`flex items-center space-x-1 px-3 py-2 transition-colors text-lg font-semibold
                ${
                  isScrolled || isHeaderHovered
                    ? "text-black hover:text-blue-600"
                    : "text-white"
                }`}
                >
                  <span>About</span>
                  <svg
                    className={`w-4 h-4 ${
                      isScrolled || isHeaderHovered
                        ? "text-black"
                        : "text-white"
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>

                {activeDropdown === "about" &&
                  renderTabDropdown(
                    aboutData,
                    activeAboutTab,
                    setActiveAboutTab,
                    "about"
                  )}
              </div>

              {/* Contact Us Button */}
              <a
                href="/contact"
                className={`px-4 py-2 rounded-lg transition-colors flex items-center
                ${
                  isScrolled || isHeaderHovered
                    ? "border border-gray-300 text-gray-700 hover:bg-gray-50"
                    : "border border-white text-white hover:bg-white/10"
                }`}
              >
                Call Now
                <svg
                  className="ml-2 w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </a>
            </nav>
          </div>
        </div>

        {/* Mobile Menu */}
        {renderMobileMenu()}
        {renderMobileMenuOverlay()}
        <FloatingCallButton
          isScrolled={isScrolled}
          isHeaderHovered={isHeaderHovered}
        />
      </header>
    </>
  );
};

export default Header;
