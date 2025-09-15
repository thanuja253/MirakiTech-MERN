import React from "react";
import {
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaLinkedinIn,
} from "react-icons/fa";
import { MdLocationOn, MdEmail } from "react-icons/md";

export default function Footer() {
  return (
    <footer className="bg-[#0B142D] text-white py-12 px-6">
      <div className="container mx-auto max-w-7xl">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-[27.80%_20.023%_30.21%_19.896%] gap-8 mb-12">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="mb-6">
              <img
                src="/mirakiTransperantLogo.png"
                alt="Miraki Technologies"
                className="h-14 mb-4"
              />
              <p className="text-[#A8A7B5] text-[18px] leading-relaxed mb-4">
                Driving Innovation, Redefining <br></br> Possibilities, Powering
                Success!
              </p>
              <div className="flex items-center text-[#A8A7B5] mb-4">
                <MdEmail className="w-5 h-5 mr-2" />
                <a
                  href="mailto:growbusiness@mirakitech.com"
                  className="text-[18px] hover:text-[#A8A7B5] transition-colors"
                >
                  growbusiness@mirakitech.com
                </a>
              </div>
              {/* Social Media Icons */}
              <div className="flex space-x-4">
                <a
                  href="#"
                  className="w-10 h-10 rounded-full flex items-center justify-center transition-colors text-[#A8A7B5]"
                >
                  <FaFacebookF className="w-5 h-5" />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 rounded-full flex items-center justify-center transition-colors text-[#A8A7B5]"
                >
                  <FaInstagram className="w-5 h-5" />
                </a>
                <a
                  href="#"
                  className="w-10 h-10  rounded-full flex items-center justify-center transition-colors text-[#A8A7B5]"
                >
                  <FaYoutube className="w-5 h-5" />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 rounded-full flex items-center justify-center transition-colors text-[#A8A7B5]"
                >
                  <FaLinkedinIn className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className=" mb-6 text-[#fff] text-[20px] font-[700]">
              Quick Links
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="#"
                  className=" hover:text-white transition-colors text-[18px] text-[#A8A7B5] font-[400]"
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-white transition-colors text-[18px] text-[#A8A7B5] font-[400]"
                >
                  Careers
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-white transition-colors text-[18px] text-[#A8A7B5] font-[400]"
                >
                  Blogs
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-white transition-colors text-[18px] text-[#A8A7B5] font-[400]"
                >
                  Contact Us
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-white transition-colors text-[18px] text-[#A8A7B5] font-[400]"
                >
                  Buzz
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-[#fff] text-[20px] font-[700] mb-6 ">
              Services
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="#"
                  className="hover:text-white transition-colors text-[18px] text-[#A8A7B5] font-[400]"
                >
                  AI & ML
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-white transition-colors text-[18px] text-[#A8A7B5] font-[400]"
                >
                  Enterprise Digital Resilience
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-white transition-colors text-[18px] text-[#A8A7B5] font-[400]"
                >
                  Product Engineering
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-white transition-colors text-[18px] text-[#A8A7B5] font-[400]"
                >
                  Workload Automation
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-white transition-colors text-[18px] text-[#A8A7B5] font-[400]"
                >
                  SAP Services
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-white transition-colors text-[18px] text-[#A8A7B5] font-[400]"
                >
                  Cloud
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Information */}
          <div>
            <div className="space-y-6">
              {/* Canada */}
              <div>
                <div className="flex items-center mb-2">
                  <MdLocationOn className="w-[30px] h-[25px] mr-2" />
                  <span className="text-[21px] font-[600] text-[#CED0D5]">
                    Canada
                  </span>
                </div>
                <p className="text-[18px] font-[600] text-[#CED0D5] ml-7">
                  +1- 718 928 2191
                </p>
              </div>

              {/* India */}
              <div>
                <div className="flex items-center mb-2">
                  <MdLocationOn className="w-[30px] h-[25px] mr-2" />
                  <span className="text-[21px] font-[600] text-[#CED0D5]">
                    India
                  </span>
                </div>
                <p className="text-gray-300 text-sm ml-7">+91-9154904675</p>
              </div>

              {/* UAE */}
              <div>
                <div className="flex items-center mb-2">
                  <MdLocationOn className="w-[30px] h-[25px] mr-2" />
                  <span className="text-[21px] font-[600] text-[#CED0D5]">
                    UAE
                  </span>
                </div>
                <p className="text-gray-300 text-sm ml-7">+971 585-868-611</p>
              </div>

              {/* USA */}
              <div>
                <div className="flex items-center mb-2">
                  <MdLocationOn className="w-[30px] h-[25px] mr-2" />
                  <span className="text-[21px] font-[600] text-[#CED0D5]">
                    USA
                  </span>
                </div>
                <p className="text-gray-300 text-sm ml-7">+1-307 285 8699</p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="border-t border-gray-700 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-[#fff] text-[18px]">
              Copyrights © 2025 Miraki Tech
            </div>
            <div className="flex space-x-6 text-sm">
              <span className="text-[#fff] text-[18px] font-[300]">
                All Rights Reserved
              </span>
              <span className="text-gray-300">|</span>
              <a
                href="#"
                className="text-[#fff] text-[18px] font-[300] hover:text-white transition-colors"
              >
                Terms and Conditions
              </a>
              <span className="text-gray-300">|</span>
              <a
                href="#"
                className="text-[#fff] text-[18px] font-[300] hover:text-white transition-colors"
              >
                Privacy Policy
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
