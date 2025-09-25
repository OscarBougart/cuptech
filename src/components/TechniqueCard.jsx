export default function TechniqueCard({
  name,
  level,
  description,
  tools = [],
  tips = [],
  onBack,
}) {
  return (
    <div
      className="
        relative bg-amber-50 border-4 border-yellow-700 rounded-2xl
        shadow-[8px_8px_0_#134E4A] z-[10001] w-[90vw] max-w-[1400px]
        h-[95vh] overflow-y-auto mx-auto
      "
    >
      {/* === Header Bar === */}
      <div className="flex justify-between items-center bg-yellow-100 border-b-4 border-yellow-700 px-8 py-6 rounded-t-2xl">
        <div>
          <h3 className="text-3xl font-luckiest text-red-900 tracking-wider drop-shadow-md">
            {name}
          </h3>
          <p className="text-lg font-righteous text-yellow-900 italic">{level}</p>
        </div>
        {onBack && (
          <button
            onClick={onBack}
            className="
              bg-yellow-400 border-4 border-red-800 rounded-xl px-6 py-3
              font-luckiest text-red-900 text-xl shadow-[4px_4px_0_#8B1E00]
              hover:shadow-[6px_6px_0_#8B1E00] active:shadow-none hover:bg-yellow-300
              transition-all duration-150 cursor-pointer
            "
          >
            ⟵ Back
          </button>
        )}
      </div>

      {/* === Content Area === */}
      <div className="p-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* === Left Column: Description === */}
          <div>
            <div className="text-base font-righteous text-gray-800 leading-relaxed space-y-2">
              {description.split("\n").map((line, idx) => (
                <p key={idx}>{line}</p>
              ))}
            </div>
          </div>

          {/* === Right Column: Tools + Tips === */}
          <div className="grid grid-cols-1 gap-6">
            {tools.length > 0 && (
              <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 border-4 border-yellow-700 rounded-xl p-6 shadow-[4px_4px_0_#134E4A]">
                <h4 className="text-xl font-luckiest text-yellow-900 drop-shadow-md mb-3">
                  Tools Needed
                </h4>
                <ul className="list-disc list-inside space-y-1 text-yellow-800 font-righteous text-base">
                  {tools.map((tool, i) => (
                    <li key={i}>{tool}</li>
                  ))}
                </ul>
              </div>
            )}

            {tips.length > 0 && (
              <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 border-4 border-yellow-700 rounded-xl p-6 shadow-[4px_4px_0_#134E4A]">
                <h4 className="text-xl font-luckiest text-yellow-900 drop-shadow-md mb-3">
                  Tips
                </h4>
                <ul className="list-disc list-inside space-y-1 text-yellow-800 font-righteous text-base">
                  {tips.map((tip, i) => (
                    <li key={i}>{tip}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
