import React from "react";
import CocktailHandDrawn from "../assets/cocktailhanddrawn.svg";
import Stars from "../components/Stars";

const Header2 = () => {
  return (
    <header className="relative py-28 h-[35rem] rounded-2xl">
      <div
        id="home"
        className="absolute inset-0 rounded-b-2xl bg-yellow-300 border-b-4 border-black"
      />
<Stars count={40} maxSize={80} parallaxStrength={8} />
      {/* Main Section */}
      <section className="relative flex flex-col md:flex-row justify-between items-center px-8 md:px-20 py-12 gap-12">
        {/* SVG Illustration (Left) */}
        <div className="w-full md:w-1/2 flex items-center justify-center overflow-hidden h-[300px]">
          <img
            src={CocktailHandDrawn}
            alt="Hand-drawn cocktails"
            className="w-full h-auto object-cover -translate-y-16"
          />
        </div>

        {/* Text + CTA (Right) */}
        <div className="flex flex-col justify-center items-center md:items-start text-center md:text-left space-y-6 md:space-y-8">
          <h2 className="text-3xl md:text-5xl font-luckiest text-red-700 drop-shadow-lg">
            Get Inspired to Create
          </h2>
          <p className="text-lg md:text-xl font-righteous leading-relaxed text-red-600 max-w-md">
            Discover new bartending techniques, presentation methods, and ways
            to elevate your craft behind and outside the bar.
          </p>

          <a
  href="#techniques"
  className="
    inline-block 
    bg-red-800 
    text-yellow-300 
    px-8 
    py-4 
    rounded-2xl 
    text-xl 
    font-luckiest 
    shadow-[4px_4px_0_#5A0F00] 
    hover:bg-red-700 
    hover:shadow-[6px_6px_0_#5A0F00] 
    active:bg-red-900 
    active:translate-y-[2px] 
    active:shadow-[2px_2px_0_#5A0F00] 
    transition-all 
    duration-150
  "
>
  Enter the Stack
</a>

        </div>
      </section>
    </header>
  );
};

export default Header2;
