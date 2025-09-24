import React from "react";
import { motion } from "framer-motion";
import CocktailDrawing from "../assets/cocktaildrawing.svg";


const Header = () => {
  return (
    <header className="relative py-20 h-[35rem] rounded-2xl">
      {/* === Background: Red Grainy === */}
      <div id="home" className="absolute inset-0 rounded-b-2xl bg-red-grain border-b-4 border-black" />

      {/* Main Section */}
      <motion.section
        className="relative flex flex-col md:flex-row justify-between items-center px-8 md:px-20 py-12 gap-12"
        initial={{ opacity: 0 }}        // Start fully transparent
        animate={{ opacity: 1 }}        // Fade to fully visible
        transition={{ duration: 1.5 }}  // Smooth fade in
      >
        {/* Text + CTA */}
        <div className="flex flex-col justify-center items-center md:items-start text-center md:text-left space-y-6 md:space-y-8">
          <h2 className="text-3xl md:text-5xl font-luckiest text-yellow-100 drop-shadow-lg">
            Elevate Your Mixology Expertise
          </h2>
          <p className="text-lg md:text-xl font-righteous leading-relaxed text-yellow-100 drop-shadow-md max-w-md">
            Learn practical skills and explore approachable cocktail techniques
            designed for bartenders and enthusiasts of all experience levels.
          </p>

          <a
            href="#techniques"
            className="inline-block bg-yellow-300 text-red-800 px-8 py-4 rounded-2xl text-xl font-luckiest shadow-[4px_4px_0_#5A0F00] hover:shadow-[6px_6px_0_#5A0F00] transition-all duration-150 hover:bg-yellow-200"
          >
            Enter the Stack
          </a>
        </div>

        {/* SVG Illustration */}
        <div className="w-full md:w-1/2 flex  text-red-500 items-center justify-center">
          <img
            src={CocktailDrawing}
            alt="Cocktails line art"
            className="w-full h-auto max-w-[400px]"
          />
        </div>
      </motion.section>
    </header>
  );
};

export default Header;
