import { Link } from "react-router"

export const Navbar = () => {

  return(
    <div className="">
      <div className="flex justify-between items-center p-1 text-xs bg-[#172554] text-white px-40">
        <h1>Applications are open for the 2027-2028 Academic School Year!</h1>
        <div className="flex items-center gap-4">
          <Link to="/admissions">Online Admission</Link>
          <Link to="/fees">Fees</Link>
          <Link to="/login">Login</Link>
        </div>
      </div>
      
      <nav className="flex justify-center items-center p-3 gap-5 text-[#172554] bg-white">
        <Link to="/" className="flex items-center gap-2 mr-30">
          <div className="text-2xl font-bold bg-[#f97316] text-white px-2 rounded-md">R</div>
          <div>
            <h1 className="text-lg font-bold">RAYNOTT</h1>
            <h2 className="text-xs text-gray-500 mr-10">INTERNATIONAL SCHOOL</h2>
          </div>
        </Link>
        <ul className="flex items-center gap-6 ">
          <li><Link to="/" className="hover:text-[#f97316] ">Home</Link></li>
          <li><Link to="/about" className="hover:text-[#f97316]">About Us </Link></li>
          <li><Link to="/academics" className="hover:text-[#f97316]">Academics</Link></li>
          <li><Link to="/admissions" className="hover:text-[#f97316]">Admission</Link></li>
          <li><Link to="/campus" className="hover:text-[#f97316]">Campus</Link></li>
          <li className="relative group">
            <Link to="/student-life" className="group-hover:text-[#f97316] flex items-center gap-1 py-3">Student Life
              <span className="text-xs">⌵</span>
            </Link>
            <div className="absolute left-0 top-full hidden group-hover:block bg-white shadow-lg rounded-md w-52 py-2 z-50">
              <Link to="/student-life" className="block px-4 py-2 hover:bg-orange-50 hover:text-orange-500">Student Life </Link>
              <Link to="/student-life/activities" className="block px-4 py-2 hover:bg-orange-50 hover:text-orange-500">Activities </Link>
              <Link to="/student-life/achievements" className="block px-4 py-2 hover:bg-orange-50 hover:text-orange-500">Achievements </Link>
              <Link to="/student-life/gallery" className="block px-4 py-2 hover:bg-orange-50 hover:text-orange-500">Gallery </Link>
            </div>
         </li>
          <li className="relative group">
            <Link to="/updates" className="group-hover:text-[#f97316] flex items-center gap-1 py-3">Updates
              <span className="text-xs">⌵</span>
            </Link>
            <div className="absolute left-0 top-full hidden group-hover:block bg-white shadow-lg rounded-md w-52 py-2 z-50">
              <Link to="/student-life" className="block px-4 py-2 hover:bg-orange-50 hover:text-orange-500">News & Updates</Link>
              <Link to="/student-life/activities" className="block px-4 py-2 hover:bg-orange-50 hover:text-orange-500">Parent Corner </Link>
              <Link to="/student-life/achievements" className="block px-4 py-2 hover:bg-orange-50 hover:text-orange-500">Student Corner </Link>
            </div>
         </li>
          <li><Link to="/careers" className="hover:text-[#f97316]">Careers</Link></li>
          <li><Link to="/contact" className="hover:text-[#f97316]">Contact</Link></li>
          <li><Link to="/admissions" className="bg-[#f97316] text-white px-3 py-1 rounded-md">Apply Now</Link></li>
        </ul>
      </nav>
    </div>
  )
}