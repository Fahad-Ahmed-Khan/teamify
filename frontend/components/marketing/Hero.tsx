"use client";

import { cn } from "../../lib/utils";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const skills = [
  // Business & Creative
  "UI/UX",
  "Product Management",
  "Agile",
  "Scrum",
  "Digital Marketing",
  "SEO",
  "Content Marketing",
  "Social Media",
  "Growth Hacking",
  "Sales",
  "Figma",
  "Adobe XD",
  "Prototyping",
  "User Research",
  "Copywriting",
  "Market Research",
  "Business Strategy",
  "Financial Modeling",
  "Public Speaking",
  "Project Management",
  "Blockchain",
  "NFTs",
  "WebAssembly",
  "Microservices",
  "Serverless",
  "Big Data",
  "Data Visualization",
  "Cybersecurity",
];

const Hero = () => {
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });

  useEffect(() => {
    const handleResize = () => {
      setDimensions({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const generateRandomPath = (index: number) => {
    const duration = 15 + Math.random() * 15;
    const delay = index * 0.3;

    return {
      initial: {
        x: Math.random() * dimensions.width,
        y: Math.random() * dimensions.height,
        opacity: 0.8,
      },
      animate: {
        x: [
          Math.random() * dimensions.width,
          Math.random() * dimensions.width,
          Math.random() * dimensions.width,
        ],
        y: [
          Math.random() * dimensions.height,
          Math.random() * dimensions.height,
          Math.random() * dimensions.height,
        ],
        transition: {
          duration,
          repeat: Infinity,
          repeatType: "reverse",
          ease: "linear",
          delay,
        },
      },
    };
  };

  return (
    <div className="w-full h-screen relative overflow-hidden bg-white border-b border-slate-200">
      <div className="absolute inset-0 z-0">
        {skills.map((skill, index) => {
          const motionProps = generateRandomPath(index);

          return (
            <motion.div
              key={index}
              className={cn(
                "absolute text-sm font-medium px-4 py-2 rounded-lg",
                "bg-white/90 backdrop-blur-sm border border-slate-200/50",
                "shadow-sm hover:shadow-md cursor-default",
                "text-slate-700 hover:text-primary-dark",
                "transition-all duration-200 ease-out"
              )}
              initial={motionProps.initial}
              animate={motionProps.animate}
              whileHover={{
                scale: 1.15,
                backgroundColor: "rgba(255, 255, 255, 1)",
                borderColor: "hsl(var(--primary))",
                boxShadow: "0 10px 20px -5px rgba(0, 0, 0, 0.1)",
                zIndex: 10,
                transition: { duration: 0.2 },
              }}
              whileTap={{
                scale: 0.95,
                transition: { duration: 0.1 },
              }}
            >
              {skill}
            </motion.div>
          );
        })}
      </div>

      <div className="relative z-10 h-full flex items-center justify-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className={cn(
            "max-w-2xl w-full py-10 px-8 md:px-12 rounded-xl",
            "bg-white border border-rose-700 border-dashed",
            "shadow-2xl hover:shadow-2xl transition-shadow duration-300",
            "text-center"
          )}
        >
          <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-primary to-primary/80 bg-clip-text text-transparent mb-6">
            Find&apos;s What Next
          </h1>
          <p className="text-lg text-slate-600 mb-8 max-w-lg mx-auto">
            Discover the perfect skills and talents to propel your business
            forward
          </p>
        </motion.div>
      </div>

    
    </div>
  );
};

export default Hero;
