
import { Navbar } from "./Components/Navbar"
import { BrowserRouter, Route, Routes } from "react-router"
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

export const routeMap = {
  home: "/",
  about: "/about",
  academics: "/academics",
  admissions: "/admissions",
  campus: "/campus",
  studentLife: "/student-life",
  updates: "/updates",
  careers: "/careers",
  contact: "/contact",
  gallery: "/student-life/gallery",

}
export const App = () => {
  return <BrowserRouter>
    <Navbar />
    <Routes>
      <Route path={routeMap.home} element={<Home />} />
      <Route path={routeMap.about} element={<About />} />
      <Route path={routeMap.academics} element={<Academics />} />
      <Route path={routeMap.admissions} element={<Admissions />} />
      <Route path={routeMap.campus} element={<Campus />} />
      <Route path={routeMap.studentLife} element={<StudentLife />} />
      <Route path={routeMap.updates} element={<Updates />} />
      <Route path={routeMap.careers} element={<Careers />} />
      <Route path={routeMap.contact} element={<Contacts />} />
      <Route path={routeMap.gallery} element={<Gallery />} />
    </Routes>
    </BrowserRouter>
  
}