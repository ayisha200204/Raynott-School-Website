
import { useState } from 'react';
import axios from 'axios';
import { Footer } from "../Components/Footer";

export const Careers = () => {

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phoneNumber: '',
    position: '',
    qualification: '',
    experience: '',
    coverMessage: '',
  });

  const [formStatus, setFormStatus] = useState({
    loading: false,
    error: '',
    success: '',
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus({ loading: true, error: '', success: '' });

    try {
      const response = await axios.post('http://localhost:5000/api/careers/apply', formData);
      setFormStatus({ loading: false, success: response.data.message, error: '' });
      // Reset form
      setFormData({
        fullName: '',
        email: '',
        phoneNumber: '',
        position: '',
        qualification: '',
        experience: '',
        coverMessage: '',
      });
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || 'An unexpected error occurred. Please try again.';
      setFormStatus({ loading: false, error: errorMessage, success: '' });
    }
  };
  return (
    <div>
      {/* CAREERS BANNER */}
      <div className="bg-[#172554] text-white px-6 py-20 md:px-40 flex flex-col gap-5">
        <span className="block text-[11px] font-bold uppercase tracking-[2.3px] text-[#f97316]">
          JOIN OUR TEAM
        </span>
        <h1 className="text-4xl md:text-6xl font-bold">
          Build Your Career with Raynott
        </h1>
        <p className="max-w-3xl">
          Join an inspiring educational community where passionate individuals contribute to learning, growth, and the development of future generations.
        </p>
      </div>

      {/* WHY WORK WITH US? */}
      <section className="py-10 md:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#172554]">Why Work With Us?</h2>
            <p className=" mt-4 max-w-3xl text-slate-600">
              Be part of a dynamic and supportive team dedicated to excellence in education.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {[
              { title: "Collaborative Environment", description: "Work alongside passionate educators and staff in a supportive, team-oriented culture." },
              { title: "Professional Development", description: "We invest in our team's growth with continuous training and development opportunities." },
              { title: "Meaningful Contribution", description: "Make a real difference in the lives of students and shape the leaders of tomorrow." },
              { title: "Opportunities for Growth", description: "Advance your career with opportunities for leadership and new responsibilities." },
              { title: "Supportive Community", description: "Join a welcoming community that values every member's contribution and well-being." },
              { title: "Innovative Teaching", description: "Engage with modern teaching methodologies and a forward-thinking curriculum." },
            ].map((item) => (
              <div key={item.title} className="rounded-lg border border-slate-200 bg-slate-50 p-6 text-center shadow-sm transition-all duration-300 hover:shadow-md">
                <h3 className="mb-2 text-lg font-bold text-[#172554]">{item.title}</h3>
                <p className="text-sm text-slate-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CAREER OPPORTUNITIES */}
      <section className="py-10 md:py-20 bg-[#e5edf5]">
        <div className="mx-auto max-w-7xl px-6 md:px-10 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-[#172554]">Career Opportunities</h2>
          <p className="mx-auto mt-4 max-w-3xl text-slate-600">
            We are always looking for talented individuals to join our team in various roles. While specific vacancies may not always be open, we welcome enquiries for the following areas:
          </p>
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {[
              'Teaching',
              'Academic Coordination',
              'Administration',
              'Student Support',
              'IT Support',
            ].map((area) => (
              <div key={area} className="rounded-lg border border-slate-300 bg-white p-6 shadow-sm">
                <h3 className="font-bold text-lg text-[#172554]">{area}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* APPLICATION FORM */}
      <section id="application-form" className="py-10 md:py-20 bg-white">
        <div className="mx-auto max-w-4xl px-6 md:px-10">
          <div className="text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-[#172554]">Submit Your Application</h2>
            <p className="mx-auto mt-4 max-w-3xl text-slate-600">
              Interested in joining our team? Fill out the form below to submit your application.
            </p>
          </div>
          <form className="mt-10 space-y-6" onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <input type="text" name="fullName" value={formData.fullName} onChange={handleInputChange} placeholder="Full Name" className="w-full p-3 rounded-md border border-slate-300" required />
              <input type="email" name="email" value={formData.email} onChange={handleInputChange} placeholder="Email Address" className="w-full p-3 rounded-md border border-slate-300" required />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <input type="tel" name="phoneNumber" value={formData.phoneNumber} onChange={handleInputChange} placeholder="Phone Number" className="w-full p-3 rounded-md border border-slate-300" required />
              <select name="position" value={formData.position} onChange={handleInputChange} className="w-full p-3 rounded-md border border-slate-300" required>
                <option value="">Position Interested In</option>
                <option value="Teaching">Teaching</option>
                <option value="Academic Coordination">Academic Coordination</option>
                <option value="Administration">Administration</option>
                <option value="Student Support">Student Support</option>
                <option value="IT Support">IT Support</option>
              </select>
            </div>
            <input type="text" name="qualification" value={formData.qualification} onChange={handleInputChange} placeholder="Educational Qualification" className="w-full p-3 rounded-md border border-slate-300" required />
            <input type="text" name="experience" value={formData.experience} onChange={handleInputChange} placeholder="Relevant Experience (in years)" className="w-full p-3 rounded-md border border-slate-300" />
            <textarea name="coverMessage" value={formData.coverMessage} onChange={handleInputChange} placeholder="Short Cover Message" rows={4} className="w-full p-3 rounded-md border border-slate-300" required></textarea>
            <div>
              <label className="block text-sm font-medium text-slate-700">Upload Resume (PDF/DOC/DOCX)</label>
              <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-slate-300 border-dashed rounded-md">
                <div className="space-y-1 text-center">
                  <svg className="mx-auto h-12 w-12 text-slate-400" stroke="currentColor" fill="none" viewBox="0 0 48 48" aria-hidden="true">
                    <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <div className="flex text-sm text-slate-600">
                    <label htmlFor="file-upload" className="relative cursor-pointer bg-white rounded-md font-medium text-[#f97316] hover:text-[#e78441] focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-[#f97316]">
                      <span>Upload a file</span>
                      <input id="file-upload" name="file-upload" type="file" className="sr-only" />
                    </label>
                    <p className="pl-1">or drag and drop</p>
                  </div>
                  <p className="text-xs text-slate-500">PDF, DOC, DOCX up to 10MB</p>
                </div>
              </div>
            </div>
            <div className="text-center">
              <button type="submit" disabled={formStatus.loading} className="w-full md:w-auto rounded-lg bg-[#f97316] px-8 py-3 font-bold text-white hover:bg-[#e78441] transition-colors disabled:bg-slate-400">
                {formStatus.loading ? 'Submitting...' : 'Submit Application'}
              </button>
            </div>
            {formStatus.error && 
              <div className="p-4 text-center text-sm text-red-700 bg-red-100 rounded-lg">
                {formStatus.error}
              </div>
            }
            {formStatus.success && 
              <div className="p-4 text-center text-sm text-green-700 bg-green-100 rounded-lg">
                {formStatus.success}
              </div>
            }
          </form>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-[#e5edf5] py-10 md:py-16">
        <div className="mx-auto max-w-7xl px-6 md:px-10 text-center">
          <h2 className="text-3xl md:text-4xl font-bold leading-tight text-[#172554]">
            Interested in Being Part of Our Team?
          </h2>
          <div className="mt-8">
            <a
              href="#application-form"
              className="inline-block rounded-lg bg-[#f97316] px-8 py-3 font-bold text-white hover:bg-[#e78441] transition-colors"
            >
              Apply Now
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};