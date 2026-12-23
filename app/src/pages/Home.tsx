import SchoolImage from "../assets/hero.png";
import { Link } from "react-router-dom";
import { Footer } from "../Components/Footer"
// import { Navbar } from "../Components/Navbar"

export const Home = () => {
  return(
    <div>
      {/* HERO */}
<section className="relative flex flex-col p-10 md:p-20 lg:p-40 bg-[#172554] text-[#eaeaff] h-auto md:h-140 justify-center items-start gap-4 overflow-hidden">

  {/* Right-side image */}
  <img
    src={SchoolImage}
    alt="Students"
    className="hidden md:block absolute right-0 bottom-0 h-full object-contain object-bottom opacity-70 pointer-events-none "
    style={{
      maskImage: "linear-gradient(to right, transparent, black 25%)",
      WebkitMaskImage: "linear-gradient(to right, transparent, black 25%)"
    }}
  />

  {/* Text content */}
  <div className="relative z-10">
    <div className="text-4xl md:text-6xl font-bold mb-2">
      Inspiring Young Minds.
    </div>

    <div className="text-4xl md:text-6xl font-bold text-[#e78441]">
      Building Global Leaders.
    </div>

    <p className="text-lg md:text-xl mt-5">
      Discover a learning environment where curiosity is encouraged,<br />
      creativity is nurtured, and every student is inspired to achieve their <br />
      full potential.
    </p>
  </div>

  <div className="relative z-10 flex flex-col md:flex-row items-center gap-4 mt-5">
    <Link to="/admissions" className="text-center cursor-pointer bg-[#f97316] text-white hover:bg-[#e78441] transition-colors duration-300 w-60 px-10 py-3 rounded-lg">
      Apply Now &#10230;
    </Link>

    <Link to="/campus" className="text-center cursor-pointer  text-white hover:bg-[#305c9a5d] w-60 px-10 py-3 rounded-lg border border-white">
      Explore Our School
    </Link>
  </div>

</section>

      {/* WELCOME */}
            <section className="bg-white py-10 md:py-20" id="about">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 md:grid-cols-2 md:px-10">
          <div>
            <span className="mb-4 block text-[11px] font-bold uppercase tracking-[2.3px] text-[#f97316]">
              Welcome to Raynott
            </span>
      
            <h2 className="mb-6 text-3xl md:text-4xl leading-[1.13] tracking-tight text-[#172554] md:text-[44px]">
              A place to question, create <span className="text-[#f97316]">&amp; grow.</span>
            </h2>
      
            <p className="mb-4 leading-7 text-slate-600">
              At Raynott International School, we create a learning environment that inspires students to discover their abilities, embrace challenges and develop a lifelong love for learning.
            </p>
            <p className="mb-6 leading-7 text-slate-600">
              Our approach combines academic learning, practical experiences, creativity, collaboration and character development to nurture well-rounded individuals.
            </p>
      
            <Link to="/about"
              className="inline-flex items-center gap-2 font-bold text-[#172554] hover:text-[#f97316]"
            >
              Discover our story <span aria-hidden="true" className="text-[#f97316]">→</span>
            </Link>
              <hr className="mt-2 h-2 w-40 text-[#f97316] font-extrabold" />
          </div>
      
          <div className="relative h-80 md:h-107.5">
            <img
              src="https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=900&q=85"
              className="h-full w-full object-cover"
              alt="Teacher engaging students in a classroom"
            />
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-10 mb-10 text-center" id="why">
        <div>
          <h1 className="mb-4 block text-[11px] font-bold uppercase tracking-[2.3px] text-[#f97316]">WHY RAYNOTT</h1>
          <h1 className="text-3xl md:text-4xl block font-semibold tracking-tight leading-[1.13] text-[#172554] md:text-[44px]">Learning that goes beyond textbooks</h1>
        </div>
        <div className="flex flex-col md:flex-row gap-10 px-6 md:px-10 mt-10 mx-auto max-w-7xl">
          <div className="bg-[#f8fafc] px-5 border border-gray-200 py-5 rounded-lg shadow-lg w-full hover:shadow-xl hover:scale-105">
            <h1 className="text-[#172554] font-bold mb-2">Student-Centred</h1>
            <p className="text-slate-600 text-sm items-start">Every learner receives individual attention and opportunities to thrive.</p>
          </div>
          <div className="bg-[#f8fafc] px-5 border border-gray-200 py-5 rounded-lg shadow-lg w-full hover:shadow-xl hover:scale-105">
            <h1 className="text-[#172554] font-bold mb-2">Modern Campus</h1>
            <p className="text-slate-600 text-sm items-start">Purpose-built spaces that make learning engaging, safe and inspiring.</p>
          </div>
          <div className="bg-[#f8fafc] px-5 border border-gray-200 py-5 rounded-lg shadow-lg w-full hover:shadow-xl hover:scale-105">
            <h1 className="text-[#172554] font-bold mb-2">Future-Ready</h1>
            <p className="text-slate-600 text-sm items-start">Technology and project-based learning for a changing world.</p>
          </div>
          <div className="bg-[#f8fafc] px-5 border border-gray-200 py-5 rounded-lg shadow-lg w-full hover:shadow-xl hover:scale-105">
            <h1 className="text-[#172554] font-bold mb-2">Holistic Growth</h1>
            <p className="text-slate-600 text-sm items-start">A balanced focus on academics, values, sports and the arts.</p>  
          </div>
        </div>
      </section>


 {/*ACADEMICS */}
      <section className="bg-[#e5edf5] py-10 md:py-20 text-center" id="academics">
        <div>
          <h1 className="mb-4 block text-[11px] font-bold uppercase tracking-[2.3px] text-[#f97316]">Our Academics</h1>
          <h1 className="text-3xl md:text-4xl block font-semibold tracking-tight leading-[1.13] text-[#172554] md:text-[44px]">Learning opportunities for every stage</h1>
        </div>
        
      <div className="mx-auto mt-10 grid max-w-7xl grid-cols-1 gap-6 px-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 md:px-10">

        <div className="group rounded-2xl border border-slate-200 bg-[#f8fafc] p-5 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-orange-200 hover:shadow-xl">
          <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-xl bg-violet-50 text-3xl font-black text-violet-300">
            01
          </div>

          <h2 className="mb-2 text-lg font-bold text-[#172554]">
            Pre-Primary
          </h2>

          <p className="text-sm leading-6 text-slate-600">
            Play, discovery and early learning experiences.
          </p>

          <Link to="/academics" className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-orange-600 transition-all group-hover:gap-3">
            Explore programme <span>→</span>
          </Link>
        </div>
        <div className="group rounded-2xl border border-slate-200 bg-[#f8fafc] p-5 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-orange-200 hover:shadow-xl">
          <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-xl bg-violet-50 text-3xl font-black text-violet-300">
            02
          </div>

          <h2 className="mb-2 text-lg font-bold text-[#172554]">
            Primary
          </h2>

          <p className="text-sm leading-6 text-slate-600">
            Building essential skills and confidence.
          </p>

          <Link to="/academics" className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-orange-600 transition-all group-hover:gap-3">
            Explore programme <span>→</span>
          </Link>
        </div>
        <div className="group rounded-2xl border border-slate-200 bg-[#f8fafc] p-5 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-orange-200 hover:shadow-xl">
          <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-xl bg-violet-50 text-3xl font-black text-violet-300">
            03
          </div>
          <h2 className="mb-2 text-lg font-bold text-[#172554]">
            Middle School
          </h2>
          <p className="text-sm leading-6 text-slate-600">
            Exploring subjects and independent thinking.
          </p>
          <Link to="/academics" className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-orange-600 transition-all group-hover:gap-3">
            Explore programme <span>→</span>
          </Link>
        </div>
        <div className="group rounded-2xl border border-slate-200 bg-[#f8fafc] p-5 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-orange-200 hover:shadow-xl">
          <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-xl bg-violet-50 text-3xl font-black text-violet-300">
            04
          </div>

          <h2 className="mb-2 text-lg font-bold text-[#172554]">
            Secondary
          </h2>
          <p className="text-sm leading-6 text-slate-600">
            Strengthening knowledge and study skills.
          </p>
          <Link to="/academics" className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-orange-600 transition-all group-hover:gap-3">
            Explore programme <span>→</span>
          </Link>
        </div>
        <div className="group rounded-2xl border border-slate-200 bg-[#f8fafc] p-5 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-orange-200 hover:shadow-xl">
          <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-xl bg-violet-50 text-3xl font-black text-violet-300">
            05
          </div>

          <h2 className="mb-2 text-lg font-bold text-[#172554]">
            Senior Secondary
          </h2>

          <p className="text-sm leading-6 text-slate-600">
            Preparing for future academic pathways.
          </p>

          <Link to="/academics" className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-orange-600 transition-all group-hover:gap-3">
            Explore programme <span>→</span>
          </Link>
        </div>
      </div>
      </section>

      <section className="flex flex-col md:flex-row" id="campus">
          <div className="flex flex-col md:flex-row gap-10 p-10 md:p-20 lg:px-40">
              <img className="w-full md:w-1/2 h-auto object-cover" src="https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1000&q=85" alt="Modern school campus" />
            <div className="campus-copy">
              <span className="mb-4 block text-[11px] font-bold uppercase tracking-[2.3px] text-[#f97316]">Our Campus</span>
              <h2 className="text-3xl md:text-4xl block font-semibold tracking-tight leading-[1.13] text-[#172554] md:text-[44px]">A learning environment designed for tomorrow</h2>
              <p className="text-[16px] mt-4 text-[#172554]">Purposeful spaces support curiosity, collaboration and exploration beyond the classroom.</p>
              <div className="facility-list p-2 flex flex-col gap-2 mt-2">
                <div className="flex items-center gap-2">
                  <span className="text-sm rounded-full p-2  border border-gray-300 text-[#f97316]">01</span>
                  <div>
                    <p className="text-sm text-[#172554]"><strong>Smart Classrooms</strong></p>
                  <p className="text-xs text-[#172554]">Interactive technology-enabled learning</p>
                  </div>
                </div>
                <hr className="text-gray-300"/>
                <div className="flex items-center gap-2">
                  <span className="text-sm rounded-full p-2  border border-gray-300 text-[#f97316]">01</span>
                  <div>
                    <p className="text-sm text-[#172554]"><strong>Science & Computer Labs</strong></p>
                  <p className="text-xs text-[#172554]">Hands-on discovery and digital skills</p>
                  </div>
                </div>
                <hr className="text-gray-300"/>
                <div className="flex items-center gap-2">
                  <span className="text-sm rounded-full p-2  border border-gray-300 text-[#f97316]">01</span>
                  <div>
                    <p className="text-sm text-[#172554]"><strong>Library & Reading Spaces</strong></p>
                  <p className="text-xs text-[#172554]">Resources for independent exploration</p>
                  </div>
                </div>
                <hr className="text-gray-300"/>
                <div className="flex items-center gap-2">
                  <span className="text-sm rounded-full p-2  border border-gray-300 text-[#f97316]">01</span>
                  <div>
                    <p className="text-sm text-[#172554]"><strong>Sports & Creative Spaces</strong></p>
                  <p className="text-xs text-[#172554]">Room to move, make and perform</p>
                  </div>
                </div>
                <hr className="text-gray-300"/>
              </div>
              <Link to="/campus"
              className="inline-flex items-center gap-2 font-bold text-[#172554] mt-2 hover:text-[#f97316]"
            >
              Explore our facilities <span aria-hidden="true" className="text-[#f97316]">→</span>
            </Link>
              <hr className="mt-2 h-2 w-40 text-[#f97316] font-extrabold" />
            </div>
          </div>
        </section>

        {/* Student Life */}
        
<section className="py-10 mb-10 text-center" id="student-life">

  {/* Heading */}
  <div>
    <h1 className="mb-4 block text-[11px] font-bold uppercase tracking-[2.3px] text-[#f97316]">
      Student Life
    </h1>

    <h2 className="text-3xl md:text-4xl block font-semibold tracking-tight leading-[1.13] text-[#172554] md:text-[44px]">
      More than academics
    </h2>

    <p className="text-[16px] mt-4 text-[#172554] px-6 md:px-0">
      Purposeful spaces support curiosity, collaboration and exploration beyond the classroom.
    </p>
  </div>

  {/* Image Grid */}
  <Link to="/student-life">
  <div className="mx-auto grid max-w-6xl grid-cols-1 md:grid-cols-2 gap-4 p-6">

    {/* 01 - Student Life */}
    <div className="relative overflow-hidden rounded-xl">
      <img
        className="h-53.75 md:h-112.5 w-full object-cover transition-transform duration-500 hover:scale-110"
        src="https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=900&q=85"
        alt="Student Life"
      />

      <div className="absolute bottom-4 left-4 flex items-center gap-3">
        <span className="flex items-center justify-center rounded-full border border-white p-2 text-xs text-white">
          01
        </span>
        <h3 className="text-base font-medium text-white">
          Student Life
        </h3>
      </div>
    </div>

    {/* Right Side Grid */}
    <div className="grid grid-cols-1 gap-4">

      {/* 02 and 03 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

        {/* 02 - Arts & Culture */}
        <div className="relative overflow-hidden rounded-xl">
          <img
            className="h-53.75 w-full object-cover transition-transform duration-500 hover:scale-110"
            src="https://images.unsplash.com/photo-1494809610410-160faaed4de0?auto=format&fit=crop&w=900&q=85"
            alt="Arts and Culture"
          />

          <div className="absolute bottom-3 left-3 flex items-center gap-2">
            <span className="rounded-full border border-white p-2 text-xs text-white">
              02
            </span>
            <h3 className="text-base font-medium text-white">
              Arts & Culture
            </h3>
          </div>
        </div>

        {/* 03 - Science & Innovation */}
        <div className="relative overflow-hidden rounded-xl">
          <img
            className="h-53.75 w-full object-cover transition-transform duration-500 hover:scale-110"
            src="https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=900&q=85"
            alt="Science and Innovation"
          />

          <div className="absolute bottom-3 left-3 flex items-center gap-2">
            <span className="rounded-full border border-white p-2 text-xs text-white">
              03
            </span>
            <h3 className="text-base font-medium text-white">
              Science & Innovation
            </h3>
          </div>
        </div>

      </div>

      {/* 04 - Clubs & Communities */}
      <div className="relative overflow-hidden rounded-xl">
        <img
          className="h-53.75 md:h-54.75 w-full object-cover transition-transform duration-500 hover:scale-110"
          src="https://images.unsplash.com/photo-1523580846011-d3a5bc25702b?auto=format&fit=crop&w=900&q=85"
          alt="School students"
        />

        <div className="absolute bottom-3 left-3 flex items-center gap-2">
          <span className="rounded-full border border-white p-2 text-xs text-white">
            04
          </span>
          <h3 className="text-base font-medium text-white">
            Clubs & Communities
          </h3>
        </div>
      </div>

    </div>
  </div>
  </Link>
</section>

{
/* NEWS AND UPDATES */}
<section className="py-10 md:py-20 bg-white" id="news">
  <div className="mx-auto max-w-7xl px-6 md:px-10 ">
    {/* Section Heading */}
    <div className="text-center">
      <span className="mb-4 block text-[11px] font-bold uppercase tracking-[2.3px] text-[#f97316]">
        LATEST UPDATES
      </span>
      <h2 className="text-3xl md:text-4xl leading-[1.13] tracking-tight text-[#172554] md:text-[44px]">
        What's Happening at Raynott?
      </h2>
      <p className="mx-auto mt-4 max-w-3xl text-slate-600">
        Stay connected with our vibrant school community. Discover the latest news, upcoming events, and important announcements from Raynott International School.
      </p>
    </div>

    {/* News Cards */}
    <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
      {/* Card 1 */}
      <div className="group overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:shadow-xl">
        <div className="overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&w=800&q=85"
            alt="School Event"
            className="h-56 w-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
        </div>
        <div className="p-6">
          <div className="mb-4 flex items-center justify-between">
            <span className="rounded-full bg-orange-100 px-3 py-1 text-xs font-semibold text-orange-600">
              Events
            </span>
            <span className="text-xs text-slate-500">24 December 2026</span>
          </div>
          <h3 className="mb-2 text-lg font-bold text-[#172554]">
            Annual Sports Day Celebration
          </h3>
          <p className="mb-4 text-sm leading-6 text-slate-600">
            A day of friendly competition, teamwork, and athletic achievement for our students.
          </p>
          <Link to="/updates" className="font-bold text-[#f97316] hover:text-[#f97316] text-sm">
            Read More &#10230;
          </Link>
        </div>
      </div>

      {/* Card 2 */}
      <div className="group overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:shadow-xl">
        <div className="overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=85"
            alt="Science Fair"
            className="h-56 w-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
        </div>
        <div className="p-6">
          <div className="mb-4 flex items-center justify-between">
            <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-600">
              News
            </span>
            <span className="text-xs text-slate-500">24 December 2026</span>
          </div>
          <h3 className="mb-2 text-lg font-bold text-[#172554]">
            Science Fair Inspires Young Innovators
          </h3>
          <p className="mb-4 text-sm leading-6 text-slate-600">
            Our students showcased their creativity and scientific curiosity at the annual science fair.
          </p>
          <Link to="/updates" className="font-bold text-[#f97316] hover:text-[#f97316] text-sm">
            Read More &#10230;
          </Link>
        </div>
      </div>

      {/* Card 3 */}
      <div className="group overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:shadow-xl">
        <div className="overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&w=800&q=85"
            alt="Community Outreach"
            className="h-56 w-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
        </div>
        <div className="p-6">
          <div className="mb-4 flex items-center justify-between">
            <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-600">
              Announcement
            </span>
            <span className="text-xs text-slate-500">24 December 2026</span>
          </div>
          <h3 className="mb-2 text-lg font-bold text-[#172554]">
            Community Service Initiative
          </h3>
          <p className="mb-4 text-sm leading-6 text-slate-600">
            Fostering a sense of social responsibility and community engagement in our students.
          </p>
          <Link to="/updates" className="font-bold text-[#f97316] hover:text-[#f97316] text-sm">
            Read More &#10230;
          </Link>
        </div>
      </div>
    </div>

    {/* "Discover All" Button */}
    <Link to="/updates"
              className="flex justify-end items-center gap-2 font-bold text-center text-[#172554] mt-2 hover:text-[#f97316]"
            >
              
        Discover News & Events <span aria-hidden="true" className="text-[#f97316]">→</span>
            </Link>
              <div className="flex justify-end "><hr className="mt-2 h-2 w-50 text-[#f97316] font-extrabold" /></div>
  </div>
</section>

{/* ADMISSIONS CTA */}
<section className="bg-[#e5edf5] py-10 md:py-20">
  <div className="mx-auto max-w-7xl px-6 md:px-10 text-center">
    <h2 className="text-3xl md:text-4xl font-bold leading-tight text-[#172554]">
      Give Your Child a Bright Beginning
    </h2>
    <p className="mx-auto mt-4 max-w-3xl text-slate-600">
      Discover an inspiring learning environment where curiosity, creativity and confidence grow. Take the first step towards your child's educational journey with Raynott International School.
    </p>
    <div className="mt-8 flex flex-col md:flex-row items-center justify-center gap-4">
      <Link
        to="/admissions"
        className="w-full md:w-auto rounded-lg bg-[#f97316] px-8 py-3 font-bold text-white hover:bg-[#e78441] transition-colors"
      >
        Explore Admissions
      </Link>
      <Link
        to="/contact"
        className="w-full md:w-auto rounded-lg border border-[#172554] px-8 py-3 font-bold text-[#172554] hover:bg-[#172554] hover:text-white transition-colors"
      >
        Enquire Now
      </Link>
    </div>
  </div>
</section>

        <Footer />
      </div>)}