import React from "react";
import abstractCocktails from "../assets/abstractcocktails.svg";

const AboutContact = () => {
  return (
    <div
      id="aboutcontact"
      className="mx-auto max-w-screen-2xl px-6 py-28 border-t-[1rem]"
      style={{
        backgroundImage: `url('src/assets/bgretro9.svg')`,
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
        backgroundSize: "cover",
      }}
    >
      {/* === About Section === */}
      <section className="relative rounded-2xl bg-yellow-300 border-4 border-black shadow-[6px_6px_0_#5A0F00] flex flex-col md:flex-row items-stretch gap-12 px-0 md:px-0 min-h-[45rem]">
  {/* Left Side: Title + Image */}
  <div className="md:w-1/2 flex flex-col justify-start items-center relative overflow-hidden">
    {/* Title on top */}
    <h2 className="text-5xl md:text-7xl font-luckiest text-red-700 mt-20 text-left ml-20 drop-shadow-lg z-10">
      About SpiritStack
    </h2>

    {/* Image below */}
    <div className="w-full flex-1 relative mt-2 md:mt-6">
      <img
        src={abstractCocktails}
        alt="SpiritStack illustration"
        className="absolute inset-0 w-full h-full object-cover object-bottom"
      />
    </div>
  </div>

  {/* Right Side: Paragraphs */}
  <div className="w-full md:w-1/2 flex flex-col justify-center items-center md:items-start text-center md:text-left space-y-6 px-8 md:px-16">
    <p className="text-lg md:text-md font-righteous text-red-700 leading-relaxed max-w-md">
      <span className="font-bold">SpiritStack</span> is your playful, hand-crafted guide to mastering bartending techniques. Whether you’re a seasoned bartender looking to sharpen your skills or a curious home enthusiast mixing your first cocktail, SpiritStack makes learning fun, visual, and stress-free.
    </p>

    <p className="text-lg md:text-md font-righteous text-red-700 leading-relaxed max-w-md">
      Our colorful, <span className="font-bold">bento-box style lessons</span> break techniques down into beginner, intermediate, and expert sections. Each module is short, approachable, and packed with tips you can actually use behind the bar (or in your kitchen).
    </p>

    <p className="text-lg md:text-md font-righteous text-red-700 leading-relaxed max-w-md">
      We believe great cocktails aren’t just about recipes — they’re about <span className="font-bold">craft and confidence.</span> SpiritStack gives you the tools to explore, practice, and master techniques that will elevate every drink you create.
    </p>
  </div>
</section>


      <section className=" py-20 rounded-2xl bg-orange-300 border-4 border-black shadow-[6px_6px_0_#5A0F00] flex flex-col md:flex-row  gap-12 mt-16">
        {/* === Text Left (Centered Vertically) === */}
        <div
          id="contact"
          className="w-full md:w-1/2  flex flex-col justify-center  items-center text-center md:text-left gap-6"
        >
          <h2 className="text-4xl md:text-6xl font-luckiest text-red-700 drop-shadow-lg">
            Get in Touch
          </h2>
          <p className="text-lg md:text-xl font-righteous text-red-600 leading-relaxed max-w-md">
            Questions, collaborations, or just want to say hi? Fill out the form
            below or reach us on social media!
          </p>
        </div>

        {/* === Form Right === */}
        <div className="w-full md:w-1/2 flex flex-col justify-center items-center md:items-start text-center md:text-left gap-8">
          <form className="flex flex-col gap-4 w-full max-w-md">
            <input
              type="text"
              placeholder="Your Name"
              className="px-4 py-3 rounded-xl border-2 border-black font-righteous text-red-700 bg-yellow-50 focus:outline-none focus:ring-2 focus:ring-red-500"
            />
            <input
              type="email"
              placeholder="Your Email"
              className="px-4 py-3 rounded-xl border-2 border-black font-righteous text-red-700 bg-yellow-50 focus:outline-none focus:ring-2 focus:ring-red-500"
            />
            <textarea
              placeholder="Your Message"
              className="px-4 py-3 rounded-xl border-2 border-black font-righteous text-red-700 resize-none h-32 bg-yellow-50 focus:outline-none focus:ring-2 focus:ring-red-500"
            />
            <button
              type="submit"
              className="bg-red-900 text-yellow-300 px-6 py-3 rounded-2xl font-luckiest shadow-[4px_4px_0_#5A0F00] hover:shadow-[6px_6px_0_#5A0F00] transition-all duration-150 hover:bg-red-800"
            >
              Send Message
            </button>
          </form>
        </div>
      </section>
    </div>
  );
};

export default AboutContact;
