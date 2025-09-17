export default function TechniqueCard({ name, level, description }) {
  return (
    <div className="
      bg-amber-50
      border-4 border-yellow-700
      rounded-2xl
      p-8
      shadow-[8px_8px_0_#8B1E00] 
      transition-all duration-200
      w-[90vw]
      max-w-[1200px]
      h-[80vh]
      overflow-y-auto
      mx-auto
      cursor-pointer
    ">
      {/* Title */}
      <h3 className="
        text-3xl 
        font-luckiest 
        text-ls-10 
        drop-shadow-md
        tracking-wider
      ">
        {name}
      </h3>

      {/* Level */}
      <p className="
        text-lg 
        font-righteous 
        text-yellow-700 
        italic 
        mt-1
      ">
        {level}
      </p>

      {/* Description with line breaks */}
      <div className="mt-4 text-gray-700 text-base leading-relaxed">
        {description.split('\n').map((line, idx) => (
          <p key={idx} className="mb-2">{line}</p>
        ))}
      </div>
    </div>
  );
}
