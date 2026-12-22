
export const Campus = () => {
  return (
    <div className="container mx-auto">

      {/* Page Banner */}
      <div className="bg-[#172554] text-white px-6 py-20 md:px-40 flex flex-col gap-5">
        <h1 className="text-[11px] font-bold tracking-[2.3px] text-[#f97316]">
          CAMPUS
        </h1>
        <h1 className="text-4xl md:text-6xl font-bold">
          Our Campus
        </h1>
        <h3 className="text-sm">
Purposeful spaces that support learning, creativity, wellbeing and discovery.        </h3>
      </div>

      <div className="text-[#172554] px-6 py-16 md:px-40 flex flex-col gap-5">
        <h1 className="text-[11px] font-bold tracking-[2.3px] text-[#f97316]">
          OUR ENVIRONMENT
        </h1>
        <h1 className="text-4xl md:text-5xl font-bold">
          Spaces to learn, create and connect
        </h1>
        <p className="max-w-2xl leading-8 text-slate-600">
          Keep only facilities confirmed by the school and replace sample imagery with approved campus photographs.
        </p>
      </div>
    </div>
  )
}