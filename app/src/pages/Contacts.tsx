
export const Contacts = () => {
  return (
    <div className="container mx-auto">

      {/* Page Banner */}
      <div className="bg-[#172554] text-white px-6 py-20 md:px-40 flex flex-col gap-5">
        <h1 className="text-[11px] font-bold tracking-[2.3px] text-[#f97316]">
          ABOUT US
        </h1>
        <h1 className="text-4xl md:text-6xl font-bold">
          About Raynott
        </h1>
        <h3 className="text-sm">
          Discover a school community built around curiosity, character and lifelong learning.
        </h3>
      </div>

      {/* Introduction */}
      <div className="text-[#172554] px-6 py-16 md:px-40 flex flex-col gap-5">
        <h1 className="text-[11px] font-bold tracking-[2.3px] text-[#f97316]">
          WHO WE ARE
        </h1>
        <h1 className="text-4xl md:text-5xl font-bold">
          Introduction
        </h1>
        <p className="max-w-2xl leading-8 text-slate-600">
          Raynott International School aims to create a welcoming environment
          where learners develop knowledge, confidence, leadership and a love
          of lifelong learning.
        </p>
      </div>
    </div>
  )
}