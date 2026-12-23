
import { Link } from "react-router-dom";
import { Footer } from "../Components/Footer";

export const Updates = () => {
  const newsAndEvents = [
    {
      category: "News",
      date: "24 December 2026",
      title: "Annual Science Fair Ignites Curiosity",
      description: "Our students showcased their innovative projects, demonstrating a remarkable passion for science and technology.",
      image: "https://images.unsplash.com/photo-1541829066492-1c3b10d95c43?auto=format&fit=crop&w=800&q=85",
      link: "#"
    },
    {
      category: "Events",
      date: "24 December 2026",
      title: "Sports Day: A Celebration of Team Spirit",
      description: "A day filled with friendly competition, athletic achievements, and memorable moments of sportsmanship.",
      image: "https://images.unsplash.com/photo-1576595883342-02c58a9c3c5a?auto=format&fit=crop&w=800&q=85",
      link: "#"
    },
    {
      category: "Announcement",
      date: "24 December 2026",
      title: "Community Service Initiative Launch",
      description: "We are proud to launch a new initiative aimed at fostering social responsibility among our students.",
      image: "https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&w=800&q=85",
      link: "#"
    },
    {
      category: "News",
      date: "24 December 2026",
      title: "Art Exhibition Displays Student Creativity",
      description: "The annual art exhibition was a stunning display of our students' artistic talents and creative expressions.",
      image: "https://images.unsplash.com/photo-1513364776332-acc38199fac8?auto=format&fit=crop&w=800&q=85",
      link: "#"
    },
    {
      category: "Events",
      date: "24 December 2026",
      title: "Inter-School Debate Competition",
      description: "Our debate team achieved top honors in the recent inter-school competition, showcasing their eloquence and critical thinking.",
      image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=85",
      link: "#"
    },
    {
      category: "Announcement",
      date: "24 December 2026",
      title: "Parent-Teacher Conference Schedule",
      description: "The upcoming parent-teacher conferences are scheduled for next month. Please check the portal for your schedule.",
      image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=800&q=85",
      link: "#"
    }
  ];

  return (
    <div>
      {/* PAGE BANNER */}
      <section className="bg-[#172554] text-white py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <span className="mb-4 block text-[11px] font-bold uppercase tracking-[2.3px] text-[#f97316]">
            STAY INFORMED
          </span>
          <h1 className="text-4xl md:text-6xl font-bold">
            News & Events
          </h1>
          <p className="mt-4 max-w-3xl">
            Keep up with the latest happenings, announcements, and upcoming events at Raynott International School.
          </p>
        </div>
      </section>

      {/* NEWS & EVENTS GRID */}
      <section className="py-10 md:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className=" mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#172554]">Latest Updates</h2>
            <p className=" mt-4 max-w-3xl text-slate-600">
              Explore our recent news, announcements, and event highlights.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {newsAndEvents.map((item, index) => (
              <div key={index} className="group overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:shadow-xl">
                <div className="overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-56 w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <div className="p-6">
                  <div className="mb-4 flex items-center justify-between">
                    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${item.category === 'News' ? 'bg-blue-100 text-blue-600' : item.category === 'Events' ? 'bg-orange-100 text-orange-600' : 'bg-green-100 text-green-600'}`}>
                      {item.category}
                    </span>
                    <span className="text-xs text-slate-500">{item.date}</span>
                  </div>
                  <h3 className="mb-2 text-lg font-bold text-[#172554]">
                    {item.title}
                  </h3>
                  <p className="mb-4 text-sm leading-6 text-slate-600">
                    {item.description}
                  </p>
                  <Link to={item.link} className="font-bold text-[#f97316] hover:text-[#f97316] text-sm">
                    Read More &#10230;
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};