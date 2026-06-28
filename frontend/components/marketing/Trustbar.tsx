"use client";

import React, { useEffect } from "react";

const Trustbar = () => {
  // Expanded list of partners
  const partners = [
    "TechCrunch", "Forbes", "The Verge", "Wired", "Bloomberg", 
    "Entrepreneur", "Fast Company", "Inc", "Harvard Business Review",
    "Business Insider", "Fortune", "CNBC", "Mashable", "VentureBeat",
    "The Next Web", "Adweek", "TechRadar", "Digital Trends"
  ];

  // Duplicate partners for infinite loop effect
  const duplicatedPartners = [...partners, ...partners];

  useEffect(() => {
    // Auto-scroll animation for carousel
    const scrollContainer = document.querySelector('.partner-carousel');
    let scrollAmount = 0;
    const scrollSpeed = 1; // Adjust speed here

    const scroll = () => {
      scrollAmount += scrollSpeed;
      if (scrollAmount >= scrollContainer.scrollWidth / 2) {
        scrollAmount = 0;
      }
      scrollContainer.scrollLeft = scrollAmount;
      requestAnimationFrame(scroll);
    };

    const animationId = requestAnimationFrame(scroll);
    return () => cancelAnimationFrame(animationId);
  }, []);

  return (
    <div className="bg-gradient-to-r from-rose-500 to-rose-700 text-gray-300 py-12 mt-10 overflow-hidden relative">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full bg-rose-400 opacity-10 animate-blob animation-delay-2000"></div>
        <div className="absolute top-1/3 right-1/4 w-72 h-72 rounded-full bg-rose-600 opacity-10 animate-blob animation-delay-4000"></div>
        <div className="absolute bottom-1/4 left-1/3 w-60 h-60 rounded-full bg-rose-500 opacity-10 animate-blob"></div>
      </div>

      <div className="mx-auto max-w-7xl px-4 relative z-10">
        {/* Stats section with animation */}
        <div className="mt-16 flex flex-wrap justify-around gap-6 text-center">
          <div className="px-6 py-3 transform transition-all hover:scale-105">
            <p className="text-7xl font-bold text-slate-100 mb-1 font-serif">10K+</p>
            <p className="text-lg font-bold text-slate-100 tracking-wider">HAPPY USERS</p>
          </div>
          <div className="px-6 py-3 transform transition-all hover:scale-105">
            <p className="text-7xl font-bold text-slate-100 mb-1 font-serif">50+</p>
            <p className="text-lg font-bold text-slate-100 tracking-wider">COUNTRIES</p>
          </div>
          <div className="px-6 py-3 transform transition-all hover:scale-105">
            <p className="text-7xl font-bold text-slate-100 mb-1 font-serif">99%</p>
            <p className="text-lg font-bold text-slate-100 tracking-wider">SATISFACTION</p>
          </div>
        </div>

        {/* Animated divider */}
        <div className="flex justify-center my-20">
          <div className="w-64 h-0.5 bg-gradient-to-r from-transparent via-rose-300 to-transparent animate-pulse"></div>
        </div>

        {/* Header with animation */}
        <div className="text-center mb-12 mt-10">
          <span className="inline-block px-3 py-1 text-xs font-semibold text-rose-600 bg-rose-100 rounded-full mb-3 animate-bounce">
            TRUSTED BY
          </span>
          <h3 className="text-2xl md:text-4xl font-bold text-white py-10 font-serif tracking-tight">
            Featured in leading publications worldwide
          </h3>
        </div>

        {/* Auto-scrolling carousel */}
        <div className="relative overflow-hidden py-6">
          <div className="partner-carousel flex items-center w-full overflow-x-hidden whitespace-nowrap">
            {duplicatedPartners.map((partner, index) => (
              <div 
                key={index}
                className="inline-block mx-8 text-white text-xl md:text-2xl font-medium opacity-90 hover:opacity-100 transition-all duration-300 hover:text-rose-200"
              >
                {partner}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Custom animations */}
      <style jsx>{`
        @keyframes blob {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        .animate-blob {
          animation: blob 7s infinite ease-in-out;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
        .partner-carousel {
          mask-image: linear-gradient(
            to right,
            transparent,
            black 20%,
            black 80%,
            transparent
          );
          -webkit-mask-image: linear-gradient(
            to right,
            transparent,
            black 20%,
            black 80%,
            transparent
          );
        }
      `}</style>
    </div>
  );
};

export default Trustbar;