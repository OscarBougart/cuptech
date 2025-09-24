export default function TechniqueCard({
  name,
  level,
  description,
  tools = [],
  tips = [],
}) {
  return (
    <div
      className="
        relative
        bg-white
        border-4 border-yellow-700
        rounded-2xl
        p-8
        shadow-[8px_8px_0_#8B1E00] 
        transition-all duration-200
        z-[10001]
        w-[90vw]
        max-w-[1200px]
        h-[80vh]
        overflow-y-auto
        mx-auto
      "
    >
      {/* === Header (Name + Level) === */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
        <h3
        className="
          text-3xl 
          font-luckiest 
          text-ls-10 
          drop-shadow-md
          tracking-wider
        "
      >
        {name}
      </h3>
        <p className="text-lg font-righteous text-yellow-700 italic">
          {level}
        </p>
      </div>

      {/* === Description === */}
      <div className="mt-6 text-base font-righteous text-gray-700 leading-relaxed space-y-2">
        {description.split("\n").map((line, idx) => (
          <p key={idx}>{line}</p>
        ))}
      </div>

      {/* === Tools + Tips Grid === */}
      {(tools.length > 0 || tips.length > 0) && (
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Tools */}
          {tools.length > 0 && (
            <div className="bg-yellow-50 border-4 border-yellow-700 rounded-xl p-6 shadow-[4px_4px_0_#8B1E00]">
              <h4 className="text-xl font-luckiest text-yellow-800 drop-shadow-md mb-3">
                Tools Needed
              </h4>
              <ul className="list-disc list-inside space-y-1 text-yellow-700 font-righteous text-base">
                {tools.map((tool, i) => (
                  <li key={i}>{tool}</li>
                ))}
              </ul>
            </div>
          )}

          {/* Tips */}
          {tips.length > 0 && (
            <div className="bg-yellow-50 border-4 border-yellow-700 rounded-xl p-6 shadow-[4px_4px_0_#8B1E00]">
              <h4 className="text-xl font-luckiest text-yellow-800 drop-shadow-md mb-3">
                Tips
              </h4>
              <ul className="list-disc list-inside space-y-1 text-yellow-700 font-righteous text-base">
                {tips.map((tip, i) => (
                  <li key={i}>{tip}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
