import React from "react";
import { FaFacebook, FaTwitter, FaLinkedin, FaInstagram } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-rose-500 to-rose-700 text-gray-300 py-12 mt-10">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
        {/* 🔹 Brand Section */}
        <div>
          <h2 className="text-2xl font-bold text-slate-50">Talent-Bridge</h2>
          <p className="mt-2 text-slate-50">
            Connecting co-founders, skillers, and investors to build the future together.
          </p>
        </div>

        {/* 🔹 Quick Links */}
        <div>
          <h3 className="text-lg font-semibold text-slate-50 mb-3">Quick Links</h3>
          <ul className="space-y-2">
            <li><a href="#" className="text-slate-50">Home</a></li>
            <li><a href="#" className="text-slate-50">About Us</a></li>
            <li><a href="#" className="text-slate-50">Services</a></li>
            <li><a href="#" className="text-slate-50">Contact</a></li>
          </ul>
        </div>

        {/* 🔹 Social Media */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">Follow Us</h3>
          <div className="flex space-x-4">
            <a href="#" className="text-gray-100 hover:text-white text-xl"><FaFacebook /></a>
            <a href="#" className="text-gray-100 hover:text-white text-xl"><FaTwitter /></a>
            <a href="#" className="text-gray-100 hover:text-white text-xl"><FaLinkedin /></a>
            <a href="#" className="text-gray-100 hover:text-white text-xl"><FaInstagram /></a>
          </div>
        </div>

        {/* 🔹 Newsletter Subscription */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">Stay Updated</h3>
          <p className="text-gray-100 mb-2">Subscribe to our newsletter.</p>
          <div className="flex">
            <input
              type="email"
              placeholder="Your email"
              className="w-full px-3 py-2 bg-gray-100 text-white border border-gray-100 rounded-l-md focus:outline-none"
            />
            <button className="bg-rose-600 px-4 py-2 text-white rounded-r-md hover:bg-rose-500">
              Subscribe
            </button>
          </div>
        </div>
      </div>

      {/* 🔹 Copyright Section */}
      <div className="border-t border-gray-100 mt-8 pt-4 text-center text-gray-100 text-sm">
        &copy; {new Date().getFullYear()} Talent-Bridge. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
