// Stars.jsx
import React, { useState, useEffect } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import starSVG from "../assets/4stars.svg"; // your star SVG

const Stars = ({ count = 30, maxSize = 40, parallaxStrength = 10 }) => {
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const [stars, setStars] = useState([]);

  // Generate stars once
  useEffect(() => {
    const generatedStars = Array.from({ length: count }).map(() => ({
      top: Math.random() * 100,
      left: Math.random() * 100,
      size: 16 + Math.random() * (maxSize - 16),
      floatDuration: 4 + Math.random() * 3,
      floatDelay: Math.random() * 3,
      depth: Math.random() * 0.5 + 0.5,
      rotation: Math.random() * 360,
      twinkleDuration: 1 + Math.random() * 2, // random twinkle speed
      twinkleDelay: Math.random() * 3,        // random twinkle delay
    }));
    setStars(generatedStars);
  }, [count, maxSize]);

  // Mouse tracking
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

  // Smooth parallax
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 50, damping: 20 });
  const springY = useSpring(y, { stiffness: 50, damping: 20 });

  useEffect(() => {
    x.set(mouse.x * parallaxStrength);
    y.set(mouse.y * parallaxStrength);
  }, [mouse.x, mouse.y, x, y, parallaxStrength]);

  return (
    <motion.div
      className="absolute inset-0 overflow-hidden pointer-events-none"
      style={{ x: springX, y: springY }}
    >
      {stars.map((star, i) => (
        <motion.img
          key={i}
          src={starSVG}
          alt="star"
          className="absolute"
          style={{
            top: `${star.top}%`,
            left: `${star.left}%`,
            width: `${star.size}px`,
            height: `${star.size}px`,
            rotate: star.rotation,
          }}
          animate={{
            y: ["0px", `-${star.size / 2}px`, "0px"], // float
            rotate: [star.rotation, star.rotation + 5, star.rotation - 5, star.rotation], // subtle rotation
            opacity: [0.5, 1, 0.5], // twinkle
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
  );
};

export default Stars;
