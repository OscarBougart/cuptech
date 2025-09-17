import { techniques } from "../data/techniques";
import TechniqueCard from "./TechniqueCard";

export default function Techniques() {
  return (
    <section className="py-20 bg-amber-100">
      <h2 className="text-4xl font-bold text-center text-brown-800 mb-10 uppercase tracking-widest">
        Bartending Technic
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {techniques.map(t => (
          <TechniqueCard key={t.id} {...t} />
        ))}
      </div>
    </section>
  );
}