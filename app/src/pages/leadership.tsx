import { Footer } from "../Components/Footer";

export const LeadershipMessages = () => {

  const messages = [
    {
      role: "Chairman's Message",
      message:
        "Education is not simply about acquiring knowledge; it is about developing the confidence, character and capabilities needed to shape a better future. At Raynott International School, we aspire to create an environment where every child feels encouraged to explore, learn and achieve.",
      name: "Chairman",
    },
    {
      role: "Director's Message",
      message:
        "Our commitment is to create meaningful educational opportunities through innovation, quality learning and continuous improvement. We believe that every student deserves the guidance, resources and encouragement needed to discover their potential.",
      name: "Director",
    },
    {
      role: "Principal's Message",
      message:
        "Every child brings unique talents, dreams and possibilities. Our responsibility as educators is to guide students with care, inspire curiosity and help them develop the knowledge and values needed for life.",
      name: "Principal",
    },
  ];

  return (
    <div className="container mx-auto">

      {/* Page Banner */}
      <div className="bg-[#172554] text-white px-6 py-20 md:px-40 flex flex-col gap-5">
        <h1 className="text-[11px] font-bold tracking-[2.3px] text-[#f97316]">
          LEADERSHIP
        </h1>
        <h1 className="text-4xl md:text-6xl font-bold">
          Leadership Messages
        </h1>
        <h3 className="text-sm">
Thoughts and commitments that reflect our approach to education
            and student development.        </h3>
      </div>

      {/* Leadership Messages */}
      <section className="px-6 md:px-40 py-16">
       
        <div className="grid grid-cols-1 gap-6">
          {messages.map((item) => (
            <div
              key={item.role}
              className="bg-gray-50 border border-slate-200 rounded-xl p-7 md:p-10"
            >
              <span className="text-[#f97316] text-2xl font-serif">
                “
              </span>

              <h2 className="text-xl font-bold text-[#172554] mb-4">
                {item.role}
              </h2>

              <p className="text-slate-600 leading-8 italic">
                {item.message}
              </p>

              <div className="mt-6 pt-5 border-t border-slate-200">
                <p className="font-bold text-[#172554]">
                  — {item.name}
                </p>
                <p className="text-xs text-slate-500 mt-1">
                  Raynott International School
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
          <Footer />
    </div>
  );
};
