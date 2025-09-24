import React from "react";

const AboutContact = () => {
  return (
    <div id="aboutcontact"
      className="mx-auto max-w-screen-2xl px-6 py-28 border-t-[1rem]"
      style={{
        backgroundImage: `url('src/assets/bgretro9.svg')`,
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
        backgroundSize: "cover",
      }}
    >
      {/* === About Section === */}
      <section className="relative py-20 rounded-2xl bg-yellow-300 border-4 border-black shadow-[6px_6px_0_#5A0F00] flex flex-col md:flex-row items-center gap-12">
        {/* Illustration Left */}
        <div className="w-full md:w-1/2 flex justify-center">
          {/* Add your SVG or image here */}
          image
        </div>

        {/* Text Right */}
        <div className="w-full md:w-1/2 flex flex-col justify-center items-center md:items-start text-center md:text-left space-y-6">
          <h2 className="text-4xl md:text-6xl font-luckiest text-red-700 drop-shadow-lg">
            About SpiritStack
          </h2>
          <p className="text-lg md:text-xl font-righteous text-red-600 leading-relaxed max-w-md">
            SpiritStack is your playful, hand-crafted guide to mastering
            bartending techniques, flavor combinations, and creative
            presentation. We celebrate fun, color, and the artistry behind every
            cocktail.
          </p>
        </div>
      </section>


    <section className=" py-20 rounded-2xl bg-orange-300 border-4 border-black shadow-[6px_6px_0_#5A0F00] flex flex-col md:flex-row  gap-12 mt-16">
  
  {/* === Text Left (Centered Vertically) === */}
  <div id="contact" className="w-full md:w-1/2  flex flex-col justify-center  items-center text-center md:text-left gap-6">
    <h2 className="text-4xl md:text-6xl font-luckiest text-red-700 drop-shadow-lg">
      Get in Touch
    </h2>
    <p className="text-lg md:text-xl font-righteous text-red-600 leading-relaxed max-w-md">
      Questions, collaborations, or just want to say hi? Fill out the form below or reach us on social media!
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
