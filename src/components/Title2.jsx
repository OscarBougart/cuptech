import { motion, useAnimation } from "framer-motion";
import React from "react";

const Title2 = ({ size = "text-2xl md:text-3xl", center = false }) => {
  const yellowControls = useAnimation();
  const redControls = useAnimation();

  return (
    
    <div className={`flex uppercase my-auto border-spacing-60 ${center ? "justify-center items-center w-full" : "w-fit"}`}>
      <a href="#techniques">
      <motion.h1
        className={`${size} font-ranchers text-red-700 tracking-wider flex items-center gap-2 cursor-pointer`}
        initial={{ x: -120, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 120, damping: 8 }}
      >
        <motion.span
          className="text-yellow-500"
          animate={yellowControls}
          onHoverStart={() => {
            yellowControls.start({
              color: ["#facc15", "#f87171", "#facc15"],
              transition: { duration: 0.8, repeat: Infinity },
            });
          }}
          onHoverEnd={() => {
            yellowControls.start({
              color: "#facc15", 
              transition: { duration: 0.4 } // smooth transition back
            });
          }}
        >
          The
        </motion.span>

        <motion.span
          className="text-red-700"
          animate={redControls}
          onHoverStart={() => {
            redControls.start({
              color: ["#f87171", "#facc15", "#f87171"],
              transition: { duration: 0.8, repeat: Infinity },
            });
          }}
          onHoverEnd={() => {
            redControls.start({
              color: "#f87171",
              transition: { duration: 0.4 } // smooth transition back
            });
          }}
        >
          SpiritStack
        </motion.span>
      </motion.h1>
      </a>
    </div>
  );
};

export default Title2;
