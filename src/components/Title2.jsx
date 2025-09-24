import { motion } from "framer-motion";
import React from "react";

const Title2 = () => {
  return (
    <div className=" flex flex-col mt-10 border-t-8 border-y-8 border-y-yellow-400 uppercase mx-auto my-auto w-fit border-dashed border-spacing-60">
      <motion.h1
        className="text-4xl text-3d text-start font-extrabold md:text-8xl leading-snug tracking-wider font-righteous"
        initial={{ y: -40, rotate: -15, opacity: 0 }}
        animate={{ y: 0, rotate: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 100, damping: 7, delay: 0.2 }}
      >
        The <br />
        SpiritStack
      </motion.h1>

      <motion.p
        className="mt-4 text-lg md:text-2xl font-luckiest text-yellow-300 drop-shadow-md pb-3"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 100, damping: 8, delay: 0.5 }}
      >
        Learn the High-Flying, Shaker-Swingin’ Tricks of the Trade!
      </motion.p>
    </div>
  );
};

export default Title2;
