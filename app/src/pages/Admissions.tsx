
export const Admissions = () => {
  return (
    <div className="container mx-auto">

      {/* Page Banner */}
      <div className="bg-[#172554] text-white px-6 py-20 md:px-40 flex flex-col gap-5">
        <h1 className="text-[11px] font-bold tracking-[2.3px] text-[#f97316]">
         JOIN RAYNOTT
        </h1>
        <h1 className="text-4xl md:text-6xl font-bold">
          Admissions
        </h1>
        <h3 className="text-sm">
Begin your child's inspiring educational journey with us.        </h3>
      </div>


      <div className="text-[#172554] px-6 py-16 md:px-40 flex flex-col gap-5">
        <h1 className="text-[11px] font-bold tracking-[2.3px] text-[#f97316]">
          HOW TO APPLY
        </h1>
        <h1 className="text-4xl md:text-5xl font-bold">
          A simple admission journey
        </h1>
        <p className="max-w-2xl leading-8 text-slate-600">
          Confirm class-wise eligibility, admission dates, fee details and required documents with the school.
        </p>
      </div>
    </div>
  )
}