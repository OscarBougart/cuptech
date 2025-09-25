import React, { useState, useEffect } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import vintagebartenderdrawing from "../assets/vintagebartenderdrawing.png";
import starSVG from "../assets/4stars.svg";

const Header = () => {
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const [stars, setStars] = useState([]);

  useEffect(() => {
    // generate stars once
    const generatedStars = Array.from({ length: 30 }).map(() => ({
      top: Math.random() * 100,
      left: Math.random() * 100,
      size: 16 + Math.random() * 24,
      floatDuration: 4 + Math.random() * 3,
      floatDelay: Math.random() * 3,
      depth: Math.random() * 0.5 + 0.5,
    }));
    setStars(generatedStars);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMouse({
        x: e.clientX / window.innerWidth - 0.5,
        y: e.clientY / window.innerHeight - 0.5,
      });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 50, damping: 20 });
  const springY = useSpring(y, { stiffness: 50, damping: 20 });

  useEffect(() => {
    x.set(mouse.x * 10); // subtle horizontal parallax
    y.set(mouse.y * 10); // subtle vertical parallax
  }, [mouse.x, mouse.y, x, y]);

  return (
    <header className="relative py-20 h-[35rem] rounded-2xl overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 mt rounded-b-2xl bg-red-700 border-b-4 border-black" />

      {/* Stars Layer */}
      <motion.div
        className="absolute inset-0 overflow-hidden pointer-events-none"
        style={{ x: springX, y: springY }}
      >
        {stars.map((star, i) => (
          <motion.img
            key={i}
            src={starSVG}
            alt="star"
            className="absolute opacity-80"
            style={{
              top: `${star.top}%`,
              left: `${star.left}%`,
              width: `${star.size}px`,
              height: `${star.size}px`,
            }}
            animate={{
              y: ["0px", `-${star.size / 2}px`, "0px"], // subtle vertical float
            }}
            transition={{
              duration: star.floatDuration,
              repeat: Infinity,
              repeatType: "mirror",
              ease: "easeInOut",
              delay: star.floatDelay,
            }}
          />
        ))}
      </motion.div>

      {/* Main Section */}
      <motion.section
        className="relative flex flex-col md:flex-row justify-between items-center px-8 md:px-20 py-12 gap-12 z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5 }}
      >
        <div className="flex flex-col justify-center items-center md:items-start text-center md:text-left space-y-6 md:space-y-8 z-10">
          <h2 className="text-4xl md:text-5xl tracking-wide font-luckiest text-yellow-300 drop-shadow-lg">
            Elevate Your Mixology Expertise
          </h2>
          <p className="text-lg md:text-xl font-righteous leading-relaxed text-yellow-100 drop-shadow-md max-w-md">
            Learn practical skills and explore approachable cocktail techniques
            designed for bartenders and enthusiasts of all experience levels.
          </p>

          <a
            href="#techniques"
            className="
              inline-block 
              bg-yellow-400 
              text-red-800 
              px-8
              py-5
              rounded-2xl 
              text-xl 
              font-luckiest 
              shadow-[4px_4px_0_#5A0F00] 
              hover:bg-yellow-300 
              hover:shadow-[6px_6px_0_#5A0F00] 
              active:bg-yellow-500 
              active:translate-y-[2px] 
              active:shadow-[2px_2px_0_#5A0F00] 
              transition-all 
              duration-150
            "
          >
            Enter the Stack
          </a>
        </div>

        <div className="relative bg-amber-50 border-4 border-yellow-700 rounded-2xl shadow-[6px_6px_0_#5A0F00] p-4 z-10">
          <img
            src={vintagebartenderdrawing}
            alt="Vintage bartender drawing"
            className="w-full h-[20rem] rounded-xl"
          />
        </div>
      </motion.section>
    </header>
  );
};

export default Header;
