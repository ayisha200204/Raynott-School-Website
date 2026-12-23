
import { Navbar } from "./Components/Navbar"
import { BrowserRouter, Route, Routes } from "react-router-dom"
import { Home } from "./pages/Home"
import { About } from "./pages/About"
import { Academics } from "./pages/Academics"
import { Admissions } from "./pages/Admissions"
import { Campus } from "./pages/Campus"
import { StudentLife } from "./pages/StudentLife"
import { Updates } from "./pages/Updates"
import { Careers } from "./pages/Careers"
import { Contacts } from "./pages/Contacts"
import { Gallery } from "./pages/Gallery"
import { VisionMission } from "./pages/vision-mission"
import { LeadershipMessages } from "./pages/leadership"
import { Achievements } from "./pages/Achievements"
import { ParentCorner } from "./pages/ParentCorner"
import { StudentCorner } from "./pages/StudentCorner"

export const routeMap = {
  home: "/",
  about: "/about",
  missionVision: "/about/mission-vision",
  leadershipMessages: "/about/leadership-messages",
  academics: "/academics",
  admissions: "/admissions",
  campus: "/campus",
  studentLife: "/student-life",
  gallery: "/student-life/gallery",
  achievements: "/student-life/achievements",
  updates: "/updates",
  parent: "/updates/parent-corner",
  student: "/updates/student-corner",
  // staff: "/login/staff",
  careers: "/careers",
  contact: "/contact",

}
export const App = () => {
  return <BrowserRouter>
    <Navbar />
    <Routes>
      <Route path={routeMap.home} element={<Home />} />
      <Route path={routeMap.about} element={<About />} />
      <Route path={routeMap.missionVision} element={<VisionMission />} />
      <Route path={routeMap.leadershipMessages} element={<LeadershipMessages />} />
      <Route path={routeMap.academics} element={<Academics />} />
      <Route path={routeMap.admissions} element={<Admissions />} />
      <Route path={routeMap.campus} element={<Campus />} />
      <Route path={routeMap.studentLife} element={<StudentLife />} />
      <Route path={routeMap.updates} element={<Updates />} />
      <Route path={routeMap.careers} element={<Careers />} />
      <Route path={routeMap.contact} element={<Contacts />} />
      <Route path={routeMap.gallery} element={<Gallery />} />
      <Route path={routeMap.achievements} element={<Achievements />} />
      <Route path={routeMap.parent} element={<ParentCorner />} />
      <Route path={routeMap.student} element={<StudentCorner />} />
    </Routes>
    </BrowserRouter>
  
}