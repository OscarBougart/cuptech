import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import TechniqueCard from "./TechniqueCard";
import { techniques } from "../data/techniques";
import Title from "./Title";

// 🎨 Cuphead-style colors depending on level
const levelThemes = {
  Beginner: {
    bg: "bg-yellow-300",
    border: "border-yellow-700",
    shadow: "shadow-[6px_6px_0_#5A0F00]",
  },
  Intermediate: {
    bg: "bg-orange-300",
    border: "border-orange-700",
    shadow: "shadow-[6px_6px_0_#5A0F00]",
  },
  Advanced: {
    bg: "bg-red-300",
    border: "border-red-700",
    shadow: "shadow-[6px_6px_0_#5A0F00]",
  },
};

// 🔲 Weighted Bento sizes
const sizeClasses = [
  "col-span-1 row-span-1",
  "col-span-1 row-span-1",
  "col-span-2 row-span-1",
  "col-span-2 row-span-1",
  "col-span-1 row-span-2",
  "col-span-1 row-span-2",
  "col-span-2 row-span-2",
];

export default function BentoBox() {
  const [selected, setSelected] = useState(null);

  return (
    <div id="techniques"
      className="
        mx-auto rounded-lg max-w-8xl px-6 py-28
        bg-[linear-gradient(to_bottom,rgba(139,30,0,0.95),rgba(139,30,0,0.95)),url('src/assets/bgretro3.svg')]
        bg-no-repeat bg-center bg-cover
        "
    >
      <div className="relative w-full mb-20 flex justify-center">
        <div className="relative z-10 md:w-3/4 rounded-full bg-ls-2 border-4 border-yellow-500 py-6 flex justify-center items-center shadow-[6px_6px_0_#8B1E00]">
          <Title size="text-6xl md:text-8xl" center />
        </div>
      </div>

      {/* === Grid of Techniques === */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-6 gap-6">
        {techniques.map((tech, idx) => {
          const theme = levelThemes[tech.level] || levelThemes.Beginner;
          const size =
            sizeClasses[Math.floor(Math.random() * sizeClasses.length)];

          return (
            <motion.div
              key={tech.id || idx}
              onClick={() => setSelected(tech)}
              className={` ${theme.bg} ${theme.border} ${theme.shadow} ${size} rounded-2xl p-6 cursor-pointer flex flex-col justify-between hover:scale-105 transition-transform`}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{
                rotate: [0, 3, -3, 3, -3, 0],
                transition: { duration: 0.6 },
              }}
            >
              <h3 className="text-xl font-luckiest text-red-700 mb-2">
                {tech.name}
              </h3>
              <p className="text-sm font-righteous text-yellow-800 italic mb-2">
                {tech.level}
              </p>
            </motion.div>
          );
        })}
      </div>

      {/* === Fullscreen Modal === */}
      <AnimatePresence>
        {selected && (
          <motion.div
            key="modal"
            className="fixed inset-0 bg-black/70 backdrop-blur-md z-[9999] flex items-center justify-center"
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
                className="absolute top-10 right-10 bg-yellow-400 border-4 border-brown-800 rounded-xl px-6 py-3 font-luckiest text-brown-800 text-xl shadow-[4px_4px_0_#8B1E00] hover:shadow-[6px_6px_0_#8B1E00] active:shadow-none hover:bg-yellow-300 transition-all duration-150 cursor-pointer"
              >
                ⟵ Back
              </motion.button>

              <TechniqueCard
                name={selected.name}
                level={selected.level}
                description={selected.description}
                tools={selected.tools}
                tips={selected.tips}
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
