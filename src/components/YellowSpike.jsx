
const YellowSpike = () => {
  return (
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
  )
}

export default YellowSpike