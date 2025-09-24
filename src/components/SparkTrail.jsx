// SparkTrail.jsx
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

// 🔹 Cuphead-style spark colors
const sparkColors = ["#FFD700", "#FF7F11", "#FF4500", "#FFB347", "#FF6347"];

export default function SparkTrail() {
  const [sparks, setSparks] = useState([]);

  useEffect(() => {
    const handleMouseMove = (e) => {
      const newSpark = {
        id: Date.now(),
        x: e.clientX,
        y: e.clientY,
        size: Math.random() * 4 + 2,
        color: sparkColors[Math.floor(Math.random() * sparkColors.length)],
      };
      setSparks((prev) => [...prev, newSpark]);

      // remove spark after 0.6s
      setTimeout(() => {
        setSparks((prev) => prev.filter((s) => s.id !== newSpark.id));
      }, 600);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-50">
      {sparks.map((spark) => (
        <motion.div
          key={spark.id}
          className="absolute rounded-full"
          style={{
            width: spark.size,
            height: spark.size,
            backgroundColor: spark.color,
            left: spark.x - spark.size / 2,
            top: spark.y - spark.size / 2,
          }}
          initial={{ opacity: 1, scale: 1 }}
          animate={{ opacity: 0, scale: 0.5 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        />
      ))}
    </div>
  );
}
