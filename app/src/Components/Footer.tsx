
const col = (title: string, links: [string, string][]) => <div><h3 className="mb-4 text-base text-white">{title}</h3><ul className="space-y-2 text-sm">{links.map(([l, t]) => <li key={l}><a href={t} className="text-white/75 hover:text-orange">{l}</a></li>)}</ul></div>
export const Footer = () => {
  // const icons = [Facebook, Instagram, Youtube]
  return <footer className="bg-[#172554] text-white"><div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:grid-cols-2 lg:grid-cols-4">
    <div>
      <div className="font-heading text-lg font-bold">RAYNOTT</div>
      <p className="mt-1 text-sm text-orange">INTERNATIONAL SCHOOL</p>
      <p className="mt-3 text-sm text-white/75">A school where curiosity is encouraged and every child is supported to shine.</p></div>
    {col('Quick Links', [['Home', '/'], ['About Us', '/about'], ['Academics', '/academics'], ['Admissions', '/admissions'], ['Careers', '/careers'], ['Contact Us', '/contact']])}
    {col('Student Resources', [['Parent Corner', '/parent-corner'], ['Student Corner', '/student-corner'], ['Gallery', '/gallery'], ['News & Updates', '/news']])}
    <div><h3 className="mb-4 text-base text-white">Contact</h3><address className="space-y-2 text-sm not-italic text-white/75"><p>123 Main St, Anytown, USA</p><p>123-456-7890</p><p>contact@raynott.com</p></address>
      <div className="mt-4 flex gap-3"></div></div>
  </div><div className="border-t border-white/10 py-4 text-center text-xs text-white/60">© {new Date().getFullYear()} RAYNOTT. <a href="/contact" className="underline">Privacy Policy</a> · <a href="/contact" className="underline">Privacy Policy</a> · <a href="/contact" className="underline">Terms and Conditions</a> (pages to be supplied)</div></footer>
}
