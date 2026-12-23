import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, MessageCircle, X } from "lucide-react";

export const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <div className="relative">
      <div className="flex justify-between items-center p-2 text-xs bg-[#172554] text-white px-4 md:px-10 lg:px-40">
        <h1 className="hidden md:block">
          Applications are open for the 2027-2028 Academic School Year!
        </h1>
        <div className="flex items-center gap-4">
          <Link to="/admissions">Online Admission</Link>
          <Link to="/updates/parent-corner">Parent Login</Link>
          <Link to="/updates/student-corner">Student Login</Link>
          {/* <Link to="/login/staff">Staff Login</Link> */}
        </div>
      </div>

      <nav className="flex justify-between items-center p-3 md:gap-5 text-[#172554] bg-white md:px-10 lg:px-40">
        <Link to="/" className="flex items-center gap-2">
          <div className="text-2xl font-bold bg-[#f97316] text-white px-2 rounded-md">
            R
          </div>
          <div>
            <h1 className="text-lg font-bold">RAYNOTT</h1>
            <h2 className="text-xs text-gray-500">
              INTERNATIONAL SCHOOL
            </h2>
          </div>
        </Link>
        <div className="hidden md:flex items-center gap-6">
          <NavLinks />
        </div>
        <div className="md:hidden">
          <button onClick={toggleMenu} className="text-[#172554]">
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {isMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-white shadow-lg md:hidden z-50">
          <div className="flex flex-col items-center gap-4 p-4">
            <NavLinks />
          </div>
        </div>
      )}
    </div>
  );
};

const NavLinks = () => (
  <>
    <Link to="/" className="hover:text-[#f97316]">
      Home
    </Link>
    <div className="relative group">
      <Link
        to="/about"
        className="group-hover:text-[#f97316] flex items-center gap-1"
      >
        About Us <span className="text-xs">⌵</span>
      </Link>
      <div className="absolute left-0 top-full hidden group-focus-within:block group-hover:block bg-white shadow-lg rounded-md w-52 py-2 z-50">
        <Link
          to="/about"
          className="block px-4 py-2 hover:bg-orange-50 hover:text-orange-500"
        >
          Overview
        </Link>
        <Link
          to="/about/mission-vision"
          className="block px-4 py-2 hover:bg-orange-50 hover:text-orange-500"
        >
          Mission & Vision
        </Link>
        <Link
          to="/about/leadership-messages/"
          className="block px-4 py-2 hover:bg-orange-50 hover:text-orange-500"
        >
          Leadership Messages
        </Link>
      </div>
    </div>
    <Link to="/academics" className="hover:text-[#f97316]">
      Academics
    </Link>
    <Link to="/admissions" className="hover:text-[#f97316]">
      Admissions
    </Link>
    <Link to="/campus" className="hover:text-[#f97316]">
      Campus
    </Link>
    <div className="relative group">
      <Link
        to="/student-life"
        className="group-hover:text-[#f97316] flex items-center gap-1"
      >
        Student Life <span className="text-xs">⌵</span>
      </Link>
      <div className="absolute left-0 top-full hidden group-focus-within:block group-hover:block bg-white shadow-lg rounded-md w-52 py-2 z-50">
        <Link
          to="/student-life"
          className="block px-4 py-2 hover:bg-orange-50 hover:text-orange-500"
        >
          Activities
        </Link>
        <Link
          to="/student-life/achievements"
          className="block px-4 py-2 hover:bg-orange-50 hover:text-orange-500"
        >
          Achievements
        </Link>
        <Link
          to="/student-life/gallery"
          className="block px-4 py-2 hover:bg-orange-50 hover:text-orange-500"
        >
          Gallery
        </Link>
      </div>
    </div>
    <div className="relative group">
      <Link
        to="/updates"
        className="group-hover:text-[#f97316] flex items-center gap-1"
      >
        Updates <span className="text-xs">⌵</span>
      </Link>
      <div className="absolute left-0 top-full hidden group-hover:block bg-white shadow-lg rounded-md w-52 py-2 z-50">
        <Link
          to="/updates"
          className="block px-4 py-2 hover:bg-orange-50 hover:text-orange-500"
        >
          News & Updates
        </Link>
        <Link
          to="/updates/parent-corner"
          className="block px-4 py-2 hover:bg-orange-50 hover:text-orange-500"
        >
          Parent Corner
        </Link>
        <Link
          to="/updates/student-corner"
          className="block px-4 py-2 hover:bg-orange-50 hover:text-orange-500"
        >
          Student Corner
        </Link>
      </div>
    </div>
    <Link to="/careers" className="hover:text-[#f97316]">
      Careers
    </Link>
    <Link to="/contact" className="hover:text-[#f97316]">
      Contact
    </Link>
    <a
      href="https://web.whatsapp.com/login/" 
      target="_blank" 
      rel="noopener noreferrer"
      className=" text-green-500 hover:bg-green-50  p-2 rounded-md"
    >
      <MessageCircle size={24} />
    </a>
    <Link
      to="/admissions"
      className="bg-[#f97316] text-white px-3 py-1 rounded-md"
    >
      Apply Now
    </Link>
  </>
);