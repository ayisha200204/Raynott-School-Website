
import { Footer } from "../Components/Footer"

export const Academics = () => {

  const programmes = [
    {
      number: "01",
      title: "Pre-Primary Education",
      description:
        "A joyful introduction to learning through play, exploration, interaction and creative activities.",
      focus: [
        "Early language development",
        "Number recognition",
        "Social interaction",
        "Motor skills",
        "Creative expression",
        "Learning through play",
      ],
    },
    {
      number: "02",
      title: "Primary Education",
      description:
        "Building strong academic foundations through interactive teaching, practical activities and guided learning.",
      focus: [
        "Language and communication",
        "Mathematics",
        "Environmental awareness",
        "Reading and writing",
        "Creative activities",
        "Critical thinking",
      ],
    },
    {
      number: "03",
      title: "Middle School",
      description:
        "Encouraging independent thinking, problem-solving and deeper subject understanding.",
      focus: [
        "Subject-based learning",
        "Science and mathematics",
        "Technology awareness",
        "Research activities",
        "Collaborative projects",
        "Communication skills",
      ],
    },
    {
      number: "04",
      title: "Secondary Education",
      description:
        "Preparing students for academic challenges through structured learning, assessments and practical application.",
      focus: [
        "Subject specialisation",
        "Analytical thinking",
        "Examination preparation",
        "Project-based learning",
        "Career awareness",
        "Personal development",
      ],
    },
    {
      number: "05",
      title: "Senior Secondary Education",
      description:
        "Supporting students as they prepare for higher education and future career opportunities.",
      focus: [
        "Advanced subject learning",
        "Academic guidance",
        "Career exploration",
        "Independent research",
        "Competitive examination awareness",
        "Higher education preparation",
      ],
    },
  ]

  const methodologies = [
    {
      number: "01",
      title: "Activity-Based Learning",
      description:
        "Making learning engaging through hands-on activities and practical experiences.",
    },
    {
      number: "02",
      title: "Experiential Learning",
      description:
        "Helping students understand concepts through real-world experiences.",
    },
    {
      number: "03",
      title: "Project-Based Learning",
      description:
        "Encouraging creativity and problem-solving through meaningful projects.",
    },
    {
      number: "04",
      title: "Collaborative Learning",
      description:
        "Developing teamwork and communication through group activities.",
    },
    {
      number: "05",
      title: "Digital Learning",
      description:
        "Integrating technology and digital resources into the learning experience.",
    },
    {
      number: "06",
      title: "Individual Attention",
      description:
        "Recognising individual learning needs and supporting every student.",
    },
    {
      number: "07",
      title: "Continuous Assessment",
      description:
        "Monitoring academic progress through regular assessments and feedback.",
    },
  ]

  return (
    <div className="container mx-auto">

      {/* Page Banner */}
      <section className="bg-[#172554] text-white px-6 py-20 md:px-40 flex flex-col gap-5">

        <h1 className="text-[11px] font-bold tracking-[2.3px] text-[#f97316]">
          ACADEMICS
        </h1>

        <h1 className="text-4xl md:text-6xl font-bold">
          Academic Excellence
        </h1>

        <p className="text-sm md:text-base max-w-2xl leading-7">
          Strong foundations, meaningful enquiry and the skills needed
          for future success.
        </p>

      </section>


      {/* Introduction */}
      <section className="px-6 py-16 md:px-40 flex flex-col gap-5">

        <h2 className="text-[11px] font-bold tracking-[2.3px] text-[#f97316]">
          LEARNING STAGES
        </h2>

        <h2 className="text-3xl md:text-5xl font-bold text-[#172554]">
          Programmes for Every Stage
        </h2>

        <p className="max-w-2xl leading-8 text-slate-600">
          We provide learning opportunities designed to support students
          at every stage of their educational journey. Our academic
          programmes focus on building knowledge, developing essential
          skills and nurturing a lifelong love of learning.
        </p>

      </section>


      {/* Academic Programmes */}
      <section className="px-6 pb-20 md:px-40">

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {programmes.map((programme) => (

            <div
              key={programme.number}
              className="group rounded-xl border border-slate-200 p-6 md:p-8 shadow-sm hover:shadow-lg transition duration-300 hover:border-[#f97316]"
            >

              {/* Number */}
              <span className="text-sm font-bold text-[#f97316]">
                {programme.number}
              </span>

              {/* Title */}
              <h3 className="mt-3 mb-4 text-2xl font-bold text-[#172554]">
                {programme.title}
              </h3>

              {/* Description */}
              <p className="text-sm leading-7 text-slate-600 mb-6">
                {programme.description}
              </p>

              {/* Focus Areas */}
              <h4 className="text-sm font-bold text-[#172554] mb-4">
                Focus Areas
              </h4>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">

                {programme.focus.map((item, index) => (

                  <li
                    key={index}
                    className="flex items-start gap-2 text-sm text-slate-600"
                  >
                    <span className="text-[#f97316] font-bold">
                      ✓
                    </span>

                    {item}
                  </li>

                ))}

              </ul>

            </div>

          ))}

        </div>

      </section>


      {/* Teaching Methodologies */}
      <section className="bg-[#e5edf5] px-6 py-20 md:px-40">

        <div className="mb-12">

          <h2 className="text-[11px] font-bold tracking-[2.3px] text-[#f97316] mb-4">
            HOW WE TEACH
          </h2>

          <h2 className="text-3xl md:text-5xl font-bold text-[#172554] mb-5">
            Our Teaching Methodologies
          </h2>

          <p className="max-w-2xl text-sm leading-7 text-slate-600">
            We believe that effective education goes beyond textbooks.
            Our teaching approaches encourage curiosity, creativity,
            collaboration and active participation.
          </p>

        </div>


        {/* Methodology Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">

          {methodologies.map((method) => (

            <div
              key={method.number}
              className="rounded-xl border border-white/15 bg-white p-6 hover:bg-slate-100 text-white  transition duration-300"
            >

              <span className="text-sm font-bold text-[#f97316]">
                {method.number}
              </span>

              <h3 className="text-lg font-semibold text-[#172554] mt-4 mb-3 ">
                {method.title}
              </h3>

              <p className="text-sm leading-7 text-slate-600">
                {method.description}
              </p>

            </div>

          ))}

        </div>

      </section>


      {/* Academic Support */}
      <section className="px-6 py-20 md:px-40">

        <div className="rounded-2xl bg-[#fff7ed] p-8 md:p-14 flex flex-col md:flex-row items-center gap-8">

          {/* Left Content */}
          <div className="flex-1">

            <h2 className="text-[11px] font-bold tracking-[2.3px] text-[#f97316] mb-4">
              SUPPORTING EVERY LEARNER
            </h2>

            <h2 className="text-3xl md:text-4xl font-bold text-[#172554] mb-5">
              Academic Support
            </h2>

            <p className="text-sm leading-8 text-slate-600">
              We encourage students to achieve their best through
              academic guidance, remedial support and opportunities
              for advanced learning. We aim to create an environment
              where every learner receives the encouragement and
              support needed to reach their full potential.
            </p>

          </div>


          {/* Right Content */}
          <div className="flex-1 flex flex-col gap-4">

            {[
              "Personalised academic guidance",
              "Remedial learning support",
              "Opportunities for advanced learning",
              "Regular progress monitoring",
            ].map((item, index) => (

              <div
                key={index}
                className="flex items-center gap-4 rounded-lg bg-white p-4 shadow-sm"
              >

                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#172554] text-white text-sm">
                  ✓
                </span>

                <p className="text-sm font-medium text-[#172554]">
                  {item}
                </p>

              </div>

            ))}

          </div>

        </div>

      </section>


      {/* Footer */}
      <Footer />

    </div>
  )
}
