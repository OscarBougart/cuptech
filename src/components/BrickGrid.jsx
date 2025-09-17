import { useState } from "react";
import { techniques } from "../data/techniques";
import { motion, AnimatePresence } from "framer-motion";
import TechniqueCard from "./TechniqueCard";
import Footer from "./Footer";

export default function BrickPyramid() {
  const [selected, setSelected] = useState(null);

  const generatePyramid = (items) => {
    const rows = [];
    let remaining = items.length;
    let rowCount = 1;
    let midPoint = Math.ceil(items.length / 2);

    while (remaining > 0) {
      const count = Math.min(rowCount, remaining);
      rows.push(count);
      remaining -= count;
      rowCount = rowCount < midPoint ? rowCount + 1 : rowCount - 1;
    }

    return rows;
  };

  const pyramidRows = generatePyramid(techniques);
  let techIndex = 0;

  return (
    <div className="flex flex-col min-h-screen bg-red-grain fill='%238B1E00'">
      <section className="relative flex-1 flex flex-col justify-end items-end py-10">
        {/* === Animated Cuphead-style Title === */}
        <div className="absolute top-5 border-t-8 border-y-8 border-y-yellow-400 left-7 p-5 uppercase mx-auto my-auto w-fit border-dashed border-spacing-60">
          <motion.h1
            className="text-4xl text-3d text-start font-extrabold md:text-8xl leading-snug tracking-wider font-righteous"
            initial={{ y: -40, rotate: -15, opacity: 0 }}
            animate={{ y: 0, rotate: 0, opacity: 1 }}
            transition={{ type: "spring", stiffness: 100, damping: 7, delay: 0.2 }}
          >
            The <br />SpiritStack
          </motion.h1>

          {/* Subheading Quote */}
          <motion.p
            className="mt-4 text-lg md:text-2xl font-luckiest text-yellow-300 drop-shadow-md"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ type: "spring", stiffness: 100, damping: 8, delay: 0.5 }}
          >
            Learn the High-Flying, Shaker-Swingin’ Tricks of the Trade!
          </motion.p>
        </div>

        <div className="mx-40 h5 absolute right-2 top-[12rem]">
          <p>Click a brick to reveal the secrets!</p>
        </div>

        <div
          className="absolute left-44 bottom-15 w-[20rem] h-[15rem] flex items-center justify-center bg-center bg-contain bg-no-repeat"
          style={{
            backgroundImage: `url('src/assets/spikyyellow.png')`,
            backgroundSize: "100% 100%",
          }}
        >
          <p className="font-luckiest text-center text-lg sm:text-xl md:text-xs tracking-wider text-ls-9 leading-snug px-4">
            Step 1: Pick a Technique
            <br /> Step 2: Master the Move
            <br /> Step 3: Show off your Skills
          </p>
        </div>

        {/* === Brick Pyramid Grid === */}
        <div className="flex flex-col items-end w-full max-w-5xl mr-4 px-2 sm:px-4">
          {pyramidRows.map((count, rowIndex) => {
            const rowTechs = techniques.slice(techIndex, techIndex + count);
            techIndex += count;

            return (
              <motion.div
                key={rowIndex}
                className="flex justify-end flex-wrap sm:flex-nowrap -mr-6"
                initial={{ x: 100, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: rowIndex * 0.07, type: "spring", stiffness: 100 }}
              >
                {rowTechs.map((t, i) => (
                  <motion.div
                    key={t.id}
                    onClick={() => setSelected(t)}
                    className="bg-ls-1 px-4 sm:px-6 border border-2 text-black border-ls-8 py-3 sm:py-4 rounded-l-3xl cursor-pointer hover:bg-ls-6 transition-colors flex items-center justify-center -mr-6 first:mr--2"
                    whileHover={{ backgroundColor: "#118ab2", color: "#F8F9FA" }}
                    transition={{ duration: 0.1 }}
                  >
                    <h3 className="font-unbounded font-light tracking-wider px-5 sm:text-lg whitespace-nowrap">
                      {t.name}
                    </h3>
                  </motion.div>
                ))}
              </motion.div>
            );
          })}
        </div>

        {/* === Fullscreen Modal === */}
        <AnimatePresence>
          {selected && (
            <motion.div
              key="modal"
              className="fixed inset-0 bg-black/70 backdrop-blur-md z-50 flex items-center justify-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelected(null)}
            >
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 1, opacity: 0 }}
                transition={{ type: "spring", stiffness: 260, damping: 20 }}
                className="relative"
                onClick={(e) => e.stopPropagation()}
              >
                <motion.button
                  onClick={() => setSelected(null)}
                  whileHover={{ scale: 1.1, rotate: -2 }}
                  whileTap={{ scale: 0.95, rotate: 1 }}
                  className="
                    absolute top-10 right-10 
                    z-50
                    bg-yellow-400 
                    border-4 border-brown-800
                    rounded-xl
                    px-6 py-3
                    font-luckiest
                    text-brown-800
                    text-xl
                    shadow-[4px_4px_0_#8B1E00]
                    hover:shadow-[6px_6px_0_#8B1E00]
                    active:shadow-none
                    hover:bg-yellow-300
                    transition-all duration-150
                    cursor-pointer
                    after:content-[''] after:absolute after:inset-[-12px] after:rounded-xl after:bg-transparent
                  "
                >
                  ⟵ Back
                </motion.button>

                {selected.image && (
                  <img
                    src={selected.image}
                    alt={selected.name}
                    className="w-full h-60 rounded mb-4"
                  />
                )}

                <TechniqueCard
                  name={selected.name}
                  level={selected.level}
                  description={selected.description}
                />
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* Footer pu<Footer />shed to the bottom */}
      
    </div>
  );
}
