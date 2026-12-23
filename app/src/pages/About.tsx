import { Footer } from "../Components/Footer";
import SchoolImage from "../assets/hero.png";


export const About = () => {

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
<section className="px-6 py-16 md:px-40">

  <div className="flex flex-col md:flex-row items-center gap-10">

    {/* Left Side - Text */}
    <div className="flex flex-col gap-5 text-[#172554] md:w-1/2">

      <h1 className="text-[11px] font-bold tracking-[2.3px] text-[#f97316]">
        WHO WE ARE
      </h1>

      <h2 className="text-4xl md:text-5xl font-bold">
        Introduction
      </h2>

      <p className="leading-8 text-slate-600">
        Raynott International School is committed to providing quality
        education through innovative teaching methodologies, modern
        infrastructure and holistic development programmes.

        We focus on nurturing confident, responsible, creative and
        independent learners who are prepared to meet the challenges
        of tomorrow. We believe in the power of education to transform
        lives and create a positive impact.

        At Raynott International School, we aim to create a welcoming
        environment where learners develop knowledge, confidence,
        leadership and a love of lifelong learning.
      </p>

    </div>

    {/* Right Side - Image */}
    <div className="w-full md:w-1/2">
      <img
        src={SchoolImage}
        alt="Students at Raynott International School"
        className="w-full h-72 md:h-105 object-cover rounded-2xl"
      />
    </div>

  </div>

</section>

      
   <Footer />
    </div>
  );
};
