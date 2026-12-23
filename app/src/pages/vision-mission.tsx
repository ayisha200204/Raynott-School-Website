import { Footer } from "../Components/Footer";

export const VisionMission = () => {
  const coreValues = [
    {
      title: "Excellence",
      description: "Encouraging students to give their best in every endeavour.",
    },
    {
      title: "Integrity",
      description: "Developing honesty, responsibility and ethical values.",
    },
    {
      title: "Creativity",
      description: "Promoting imagination, innovation and independent thinking.",
    },
    {
      title: "Respect",
      description: "Building an environment of kindness, inclusion and mutual understanding.",
    },
    {
      title: "Responsibility",
      description: "Encouraging students to become accountable and socially responsible individuals.",
    },
    {
      title: "Collaboration",
      description: "Developing teamwork, communication and cooperation.",
    },
  ];

 
  return (
    <div className="container mx-auto">

      {/* Page Banner */}
      <div className="bg-[#172554] text-white px-6 py-20 md:px-40 flex flex-col gap-5">
        <h1 className="text-[11px] font-bold tracking-[2.3px] text-[#f97316]">
          OUR VALUES
        </h1>
        <h1 className="text-4xl md:text-6xl font-bold">
          Vision, Mission and Philosophy
        </h1>
       
      </div>
      
      {/* Core Values */}
      <section className="bg-[#f8fafc] py-16 px-6 md:px-40">
        <div className="mb-10">
          <h2 className="text-[11px] font-bold tracking-[2.3px] text-[#f97316]">
            WHAT GUIDES US
          </h2>
          <h1 className="text-4xl md:text-5xl text-[#172554] font-bold mt-3">
            Our Core Values
          </h1>
          <p className="text-slate-600 mt-4 max-w-2xl leading-7">
            The values that shape our learning community and guide every
            student's journey.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {coreValues.map((value, index) => (
            <div
              key={value.title}
              className="bg-white border border-slate-200 rounded-xl p-6 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
            >
              <span className="text-[#f97316] text-sm font-bold">
                0{index + 1}
              </span>
              <h2 className="text-xl font-bold text-[#172554] mt-3 mb-2">
                {value.title}
              </h2>
              <p className="text-slate-600 leading-7">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </section>
       {/* Educational Philosophy */}
      <section className="px-6 md:px-40 py-16">
        <div className="bg-[#172554] text-white rounded-2xl p-8 md:p-12">
          <h2 className="text-[11px] font-bold tracking-[2.3px] text-[#f97316]">
            HOW WE LEARN
          </h2>
          <h1 className="text-3xl md:text-4xl font-bold mt-3 mb-6">
            Our Educational Philosophy
          </h1>
          <p className="text-slate-200 leading-8 mb-4">
            We believe every child is unique and deserves an environment
            where their individual abilities are recognised and nurtured.
          </p>
          <p className="text-slate-200 leading-8">
            Our educational philosophy focuses on active participation,
            experiential learning, creativity and the development of
            essential life skills.
          </p>
        </div>
      </section>

      {/* Vision, Mission and Philosophy */}
      <section className="px-6 md:px-40 mb-16 ">

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-8">
          <div className="bg-gray-100 rounded-xl p-6">
            <h2 className="text-[#172554] font-semibold mb-3">Our Vision</h2>
            <p className="text-slate-600 leading-7">
              To create an inspiring educational environment where every
              student develops knowledge, confidence, leadership and a
              passion for lifelong learning.
            </p>
          </div>

          <div className="bg-gray-100 rounded-xl p-6">
            <h2 className="text-[#172554] font-semibold mb-3">Our Mission</h2>
            <p className="text-slate-600 leading-7">
              To deliver meaningful education through academic excellence,
              innovation, character development, technology and
              extracurricular opportunities.
            </p>
          </div>

          <div className="bg-gray-100 rounded-xl p-6">
            <h2 className="text-[#172554] font-semibold mb-3">
              Our Philosophy
            </h2>
            <p className="text-slate-600 leading-7">
              To foster a learning environment that encourages curiosity,
              character and lifelong learning. We believe in the power of
              education to transform lives and create a positive impact.
            </p>
          </div>
        </div>
      </section>


     

          <Footer />
    </div>
  );
};
