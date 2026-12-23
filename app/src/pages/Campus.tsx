import { Footer } from "../Components/Footer"

export const Campus = () => {
  return (
    <div className="container mx-auto">

      {/* 1. Page Banner */}
      <div className="bg-[#172554] text-white px-6 py-20 md:px-40 flex flex-col gap-5">
        <h1 className="text-[11px] font-bold tracking-[2.3px] text-[#f97316]">
          CAMPUS
        </h1>

        <h1 className="text-4xl md:text-6xl font-bold">
          Our Campus
        </h1>

        <h3 className="text-sm max-w-2xl leading-7">
          Purposeful spaces that support learning, creativity, wellbeing and discovery.
        </h3>
      </div>


      {/* 2. Introduction */}
      <section className="text-[#172554] px-6 py-16 md:px-40 flex flex-col gap-5">

        <h1 className="text-[11px] font-bold tracking-[2.3px] text-[#f97316]">
          OUR ENVIRONMENT
        </h1>

        <h2 className="text-3xl md:text-5xl font-bold max-w-3xl leading-tight">
          Spaces to learn, create and connect
        </h2>

        <p className="max-w-2xl leading-8 text-slate-600">
          A positive learning environment plays an important role in student
          development. Our campus vision focuses on creating comfortable,
          accessible and engaging spaces that support academic and
          extracurricular activities.
        </p>

      </section>


      {/* 3. Infrastructure */}
      <section className="px-6 py-16 md:px-40 bg-slate-50">

        <div className="mb-10 flex flex-col gap-4">

          <h1 className="text-[11px] font-bold tracking-[2.3px] text-[#f97316]">
            INFRASTRUCTURE
          </h1>

          <h2 className="text-3xl md:text-5xl font-bold text-[#172554]">
            A Learning Environment Designed for Tomorrow
          </h2>

          <p className="max-w-2xl leading-8 text-slate-600">
            Our infrastructure vision focuses on providing comfortable,
            accessible and engaging spaces that support academic and
            extracurricular activities.
          </p>

        </div>


        {/* Infrastructure Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">

          {/* Smart Classrooms */}
          <div className="bg-white rounded-xl p-7 shadow-sm border border-slate-100 hover:shadow-lg transition">
            <div className="text-3xl mb-5">🖥️</div>

            <h3 className="text-xl font-semibold text-[#172554] mb-3">
              Smart Classrooms
            </h3>

            <p className="text-sm leading-7 text-slate-600">
              Technology-enabled learning environments designed to make
              lessons more interactive and engaging.
            </p>
          </div>


          {/* Science Laboratories */}
          <div className="bg-white rounded-xl p-7 shadow-sm border border-slate-100 hover:shadow-lg transition">
            <div className="text-3xl mb-5">🔬</div>

            <h3 className="text-xl font-semibold text-[#172554] mb-3">
              Science Laboratories
            </h3>

            <p className="text-sm leading-7 text-slate-600">
              Practical learning environments that encourage experimentation,
              observation and scientific curiosity.
            </p>
          </div>


          {/* Computer Laboratory */}
          <div className="bg-white rounded-xl p-7 shadow-sm border border-slate-100 hover:shadow-lg transition">
            <div className="text-3xl mb-5">💻</div>

            <h3 className="text-xl font-semibold text-[#172554] mb-3">
              Computer Laboratory
            </h3>

            <p className="text-sm leading-7 text-slate-600">
              Opportunities to explore technology, digital literacy and
              essential computing skills.
            </p>
          </div>


          {/* Library */}
          <div className="bg-white rounded-xl p-7 shadow-sm border border-slate-100 hover:shadow-lg transition">
            <div className="text-3xl mb-5">📚</div>

            <h3 className="text-xl font-semibold text-[#172554] mb-3">
              Library
            </h3>

            <p className="text-sm leading-7 text-slate-600">
              A learning space that encourages reading, research and
              independent exploration.
            </p>
          </div>


          {/* Sports Facilities */}
          <div className="bg-white rounded-xl p-7 shadow-sm border border-slate-100 hover:shadow-lg transition">
            <div className="text-3xl mb-5">⚽</div>

            <h3 className="text-xl font-semibold text-[#172554] mb-3">
              Sports Facilities
            </h3>

            <p className="text-sm leading-7 text-slate-600">
              Spaces that encourage physical fitness, teamwork and
              sporting excellence.
            </p>
          </div>


          {/* Creative Spaces */}
          <div className="bg-white rounded-xl p-7 shadow-sm border border-slate-100 hover:shadow-lg transition">
            <div className="text-3xl mb-5">🎨</div>

            <h3 className="text-xl font-semibold text-[#172554] mb-3">
              Creative Learning Spaces
            </h3>

            <p className="text-sm leading-7 text-slate-600">
              Environments that support artistic expression, innovation
              and collaborative activities.
            </p>
          </div>

        </div>

      </section>


      {/* 4. Facilities */}
      <section className="px-6 py-20 md:px-40">

        <div className="mb-10">

          <h1 className="text-[11px] font-bold tracking-[2.3px] text-[#f97316] mb-4">
            FACILITIES
          </h1>

          <h2 className="text-3xl md:text-5xl font-bold text-[#172554] mb-5">
            Everything Students Need to Learn and Grow
          </h2>

          <p className="max-w-2xl leading-8 text-slate-600">
            We believe that a supportive school environment contributes
            to the overall development of every student.
          </p>

        </div>


        {/* Facilities List */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

          {[
            "Digital Classrooms",
            "Library and Reading Resources",
            "Science Laboratories",
            "Computer Laboratory",
            "Sports and Recreation",
            "Transportation",
            "Health and Wellness Support",
            "Safe and Secure Campus",
            "Student Support Services",
            "Activity and Creative Spaces"
          ].map((facility, index) => (

            <div
              key={facility}
              className="flex items-center gap-4 rounded-lg border border-slate-200 p-5 hover:border-[#f97316] hover:shadow-md transition"
            >

              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-orange-50 text-[#f97316] text-sm font-bold">
                {String(index + 1).padStart(2, "0")}
              </span>

              <h3 className="text-sm md:text-base font-medium text-[#172554]">
                {facility}
              </h3>

            </div>

          ))}

        </div>

      </section>


      {/* 6. Closing Section */}
      <section className="bg-[#e5edf5] px-6 py-16 md:px-40 text-[#172554] text-center flex flex-col items-center gap-5 mb-5">

        <h2 className="text-3xl md:text-4xl font-bold">
          A Place to Learn, Grow and Thrive
        </h2>

        <p className="max-w-2xl text-sm leading-7 text-slate-600">
          Every space, activity and experience contributes to a
          meaningful educational journey. Discover the opportunities
          that make school life special.
        </p>

        <a
          href="/contact"
          className="mt-3 rounded-lg bg-[#f97316] px-8 py-3 text-sm font-semibold text-white hover:bg-orange-600 transition"
        >
          Get in Touch
        </a>

      </section>
      <Footer />
    </div>
  )
}
