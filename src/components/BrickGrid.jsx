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
    <div className="flex flex-col min-h-screen p-5 bg-red-grain fill='%238B1E00'">
      <section className="relative flex-1 flex flex-col justify-center items-end py-10">

        {/* === Animated Cuphead-style Title === */}
        <div className="flex flex-col mt-10 border-t-8 border-y-8 border-y-yellow-400 uppercase mx-auto my-auto w-fit border-dashed border-spacing-60">
          <motion.h1
            className="text-4xl text-3d text-start font-extrabold md:text-8xl leading-snug tracking-wider font-righteous"
            initial={{ y: -40, rotate: -15, opacity: 0 }}
            animate={{ y: 0, rotate: 0, opacity: 1 }}
            transition={{ type: "spring", stiffness: 100, damping: 7, delay: 0.2 }}
          >
            The <br />SpiritStack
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

        {/* === Brick Pyramid Grid === */}
        <motion.div
          className="flex flex-col items-center mx-auto max-w-5xl  mt-20 sm:px-4"
          initial={{ translateY: -300, opacity: 0 }}  // entire pyramid from top
          animate={{ translateY: 0, opacity: 1 }}
          transition={{ type: "spring", stiffness: 80, damping: 15 }}
        >
          {pyramidRows.map((count, rowIndex) => {
            const rowTechs = techniques.slice(techIndex, techIndex + count);
            techIndex += count;

            return (
              <motion.div
                key={rowIndex}
                className="flex flex-wrap sm:flex-nowrap "
                initial={{ translateY: -150, opacity: 0 }}  // each row from above
                animate={{ translateY: 0, opacity: 1 }}
                transition={{
                  delay: rowIndex * 0.07,
                  type: "spring",
                  stiffness: 100,
                  damping: 14,
                }}
              >
                {rowTechs.map((t, i) => (
                  <motion.div
                    key={t.id}
                    onClick={() => setSelected(t)}
                    className="bg-ls-1  px-4 relative sm:px-6 border-2 text-black border-ls-8 py-3 sm:py-4 rounded-3xl cursor-pointer  transition-colors items-center max-w-[180px]  flex justify-center"
                    initial={{ translateY: -50, opacity: 0 }}  // each brick from above
                    animate={{ translateY: 0, opacity: 1 }}
                    transition={{
                      delay: rowIndex * .002,  // stagger effect
                      type: "spring",
                      stiffness: 120,
                      damping: 12,
                    }}
                    whileHover={{ backgroundColor: "#118ab2", color: "#F8F9FA" }}
                    whileTap={{ scale: 0.97 }}
                  >
                    <h3 className="font-unbounded font-light tracking-wider px-5 sm:text-lg ">
                      {t.name}
                    </h3>
                  </motion.div>
                ))}
              </motion.div>
            );
          })}
        </motion.div>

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

      {/* Footer */}
      <Footer />
    </div>
  );
}
