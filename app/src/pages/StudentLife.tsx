
export const StudentLife = () => {
  return (
    <div className="container mx-auto">

      {/* Page Banner */}
      <div className="bg-[#172554] text-white px-6 py-20 md:px-40 flex flex-col gap-5">
        <h1 className="text-[11px] font-bold tracking-[2.3px] text-[#f97316]">
          STUDENT LIFE
        </h1>
        <h1 className="text-4xl md:text-6xl font-bold">
          Beyond the Classroom
        </h1>
        <h3 className="text-sm">

Friendship, discovery and experiences that build confidence and character.        </h3>
      </div>

      <div className="text-[#172554] px-6 py-16 md:px-40 flex flex-col gap-5">
        <h1 className="text-[11px] font-bold tracking-[2.3px] text-[#f97316]">
          BEYOND LESSONS
        </h1>
        <h1 className="text-4xl md:text-5xl font-bold">
          Find your interests. Discover your strengths.
        </h1>
        <p className="max-w-2xl leading-8 text-slate-600">
          A vibrant student experience gives learners opportunities to participate, collaborate and develop confidence.
        </p>
      </div>
    </div>
  )
}