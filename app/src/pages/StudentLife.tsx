import { Footer } from "../Components/Footer"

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


      {/* 5. Student Life */}
      <section className="px-6 py-20 md:px-40 bg-slate-50">

        <div className="mb-12">

          <h1 className="text-[11px] font-bold tracking-[2.3px] text-[#f97316] mb-4">
            STUDENT LIFE
          </h1>

          <h2 className="text-3xl md:text-5xl font-bold text-[#172554] mb-5">
            More Than Academics
          </h2>

          <p className="max-w-3xl leading-8 text-slate-600">
            School life is a journey of discovery, friendship, growth and
            unforgettable experiences. At Raynott International School,
            we believe students should have opportunities to discover
            their interests, express themselves and develop confidence
            beyond the classroom.
          </p>

        </div>


        {/* Essential Life Skills */}
        <div className="mb-16">

          <h3 className="text-2xl font-bold text-[#172554] mb-6">
            Developing Essential Life Skills
          </h3>

          <div className="flex flex-wrap gap-3">

            {[
              "Communication",
              "Leadership",
              "Teamwork",
              "Creativity",
              "Critical Thinking",
              "Problem-Solving",
              "Decision-Making",
              "Social Responsibility"
            ].map((skill) => (

              <span
                key={skill}
                className="rounded-full border border-[#172554]/20 bg-white px-5 py-3 text-sm font-medium text-[#172554] hover:bg-[#172554] hover:text-white transition"
              >
                {skill}
              </span>

            ))}

          </div>

        </div>


        {/* Clubs and Communities */}
        <div>

          <h3 className="text-2xl font-bold text-[#172554] mb-3">
            Clubs and Communities
          </h3>

          <p className="text-slate-600 leading-7 mb-7 max-w-2xl">
            Students can explore their interests, develop new skills
            and connect with others through various clubs and activities.
          </p>


          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">

            {[
              {
                name: "Science Club",
                icon: "🔬",
                desc: "Explore scientific ideas through curiosity and experimentation."
              },
              {
                name: "Literary Club",
                icon: "📖",
                desc: "Develop reading, writing and communication skills."
              },
              {
                name: "Mathematics Club",
                icon: "📐",
                desc: "Discover the fun of numbers, logic and problem-solving."
              },
              {
                name: "Art and Creativity Club",
                icon: "🎨",
                desc: "Express imagination through art and creative activities."
              },
              {
                name: "Environmental Club",
                icon: "🌱",
                desc: "Build awareness about nature and environmental responsibility."
              },
              {
                name: "Technology Club",
                icon: "💡",
                desc: "Discover technology, innovation and digital creativity."
              },
              {
                name: "Cultural Club",
                icon: "🎭",
                desc: "Celebrate culture, traditions and artistic expression."
              }
            ].map((club) => (

              <div
                key={club.name}
                className="bg-white rounded-xl p-6 border border-slate-100 shadow-sm hover:shadow-lg transition"
              >

                <div className="text-3xl mb-4">
                  {club.icon}
                </div>

                <h4 className="text-lg font-semibold text-[#172554] mb-2">
                  {club.name}
                </h4>

                <p className="text-sm text-slate-600 leading-7">
                  {club.desc}
                </p>

              </div>

            ))}

          </div>

        </div>

      </section>
      <Footer />
    </div>
  )
}