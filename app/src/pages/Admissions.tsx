
import { useState } from "react";
import axios from 'axios';
import { Footer } from "../Components/Footer";

export const Admissions = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const [formData, setFormData] = useState({
    studentName: '',
    dateOfBirth: '',
    gender: '',
    classApplyingFor: '',
    previousSchool: '',
    parentName: '',
    phoneNumber: '',
    email: '',
    residentialAddress: '',
    additionalRequirements: '',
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
      const response = await axios.post('http://localhost:5000/api/admissions/enquire', formData);
      setFormStatus({ loading: false, success: response.data.message, error: '' });
      // Reset form
      setFormData({
        studentName: '',
        dateOfBirth: '',
        gender: '',
        classApplyingFor: '',
        previousSchool: '',
        parentName: '',
        phoneNumber: '',
        email: '',
        residentialAddress: '',
        additionalRequirements: '',
      });
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || 'An unexpected error occurred. Please try again.';
      setFormStatus({ loading: false, error: errorMessage, success: '' });
    }
  };

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <div>
      {/* ADMISSION BANNER */}
      <section className="container mx-auto">
         <div className="bg-[#172554] text-white px-6 py-20 md:px-40 flex flex-col gap-5">
        <h1 className="text-[11px] font-bold tracking-[2.3px] text-[#f97316]">
         JOIN RAYNOTT
        </h1>
        <h1 className="text-4xl md:text-6xl font-bold">
          Admissions
        </h1>
        <h3 className="text-sm  ">
Begin your child's inspiring educational journey with us.        </h3>
      </div>
      </section>


      {/* ADMISSION PROCEDURE */}
      <section id="procedure" className="py-10 md:py-20 bg-white">

         <div className="text-[#172554] px-6 py-16 md:px-40 flex flex-col gap-5">
        <h1 className="text-[11px] font-bold tracking-[2.3px] text-[#f97316]">
          HOW TO APPLY
        </h1>
        <h1 className="text-4xl md:text-5xl font-bold">
          A simple admission journey
        </h1>
        <p className="max-w-2xl leading-8 text-slate-600">
          Confirm class-wise eligibility, admission dates, fee details and required documents with the school.
        </p>
      </div>
          <div className="px-6  md:px-40 mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {[
              { title: "Submit an Online Enquiry", description: "Start by filling out our simple online enquiry form." },
              { title: "Connect with the Admissions Team", description: "Our team will contact you to guide you through the next steps." },
              { title: "Review Eligibility", description: "We'll review the applicant's eligibility for the desired class." },
              { title: "Complete the Application", description: "Fill out the detailed application form with all necessary information." },
              { title: "Submit Required Documents", description: "Provide all the required documents for verification." },
              { title: "Assessment or Interaction", description: "Attend a friendly assessment or interaction session." },
              { title: "Receive Admission Confirmation", description: "Successful applicants will receive an admission offer." },
            ].map((step, index) => (
              <div key={index} className="group rounded-lg border border-slate-200 bg-slate-50 p-6 shadow-sm transition-all duration-300 hover:shadow-md">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#172554] text-white text-lg font-bold">
                  {index + 1}
                </div>
                <h3 className="mb-2 text-lg font-bold text-[#172554]">{step.title}</h3>
                <p className="text-sm text-slate-600">{step.description}</p>
              </div>
            ))}
          </div>
      
      </section>

      {/* ELIGIBILITY & AGE CRITERIA */}
      <section className="py-10 md:py-20 bg-[#e5edf5]">
        <div className="mx-auto max-w-7xl px-6 md:px-10 grid grid-cols-1 md:grid-cols-2 gap-10">
          <div>
            <h3 className="text-2xl font-bold text-[#172554] mb-4">Eligibility Criteria</h3>
            <p className="text-slate-600">
              Admission eligibility depends on the class applied for and the school's admission requirements. Our admissions team will provide detailed information based on the specific grade level.
            </p>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-[#172554] mb-4">Age Criteria</h3>
            <p className="text-slate-600">
              For information on age requirements for each class, please contact our admissions team. They will provide the most accurate and up-to-date information based on our school's policies.
            </p>
          </div>
        </div>
      </section>

      {/* CLASS-WISE ADMISSIONS */}
      <section className="py-10 md:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-6 md:px-10 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-[#172554]">Admissions Across All Levels</h2>
          <p className="mx-auto mt-4 max-w-3xl text-slate-600">
            We welcome students from Pre-Primary to Senior Secondary, offering a seamless educational journey.
          </p>
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {['Pre-Primary', 'Primary', 'Middle School', 'Secondary', 'Senior Secondary'].map((level) => (
              <div key={level} className="rounded-lg border border-slate-200 bg-slate-50 p-6 shadow-sm">
                <h3 className="font-bold text-lg text-[#172554]">{level}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* REQUIRED DOCUMENTS */}
      <section className="py-10 md:py-20 bg-[#e5edf5]">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-[#172554]">Required Documents</h2>
            <p className="mx-auto mt-4 max-w-3xl text-slate-600">
              Please prepare the following documents to ensure a smooth application process.
            </p>
          </div>
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              'Birth Certificate',
              'Previous Academic Records',
              'Transfer Certificate',
              'Recent Passport-Size Photographs',
              'Parent/Guardian Identification',
              'Any additional documents requested',
            ].map((doc) => (
              <div key={doc} className="flex items-center gap-4 rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
                <div className="flex-shrink-0 h-8 w-8 rounded-full bg-green-100 text-green-600 flex items-center justify-center">✓</div>
                <p className="font-medium text-slate-700">{doc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ONLINE ADMISSION ENQUIRY FORM */}
      <section id="enquiry-form" className="py-10 md:py-20">
        <div className="mx-auto max-w-4xl px-6 md:px-10">
          <div className="text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-[#172554]">Online Admission Enquiry</h2>
            <p className="mx-auto mt-4 max-w-3xl text-slate-600">
              Have questions? Fill out the form below, and our admissions team will get in touch with you shortly.
            </p>
          </div>
          <form className="mt-10 space-y-6" onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <input type="text" name="studentName" value={formData.studentName} onChange={handleInputChange} placeholder="Student Name" className="w-full p-3 rounded-md border border-slate-300" required />
              <input type="date" name="dateOfBirth" value={formData.dateOfBirth} onChange={handleInputChange} placeholder="Date of Birth" className="w-full p-3 rounded-md border border-slate-300" required />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <select name="gender" value={formData.gender} onChange={handleInputChange} className="w-full p-3 rounded-md border border-slate-300" required>
                <option value="">Select Gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
              </select>
              <select name="classApplyingFor" value={formData.classApplyingFor} onChange={handleInputChange} className="w-full p-3 rounded-md border border-slate-300" required>
                <option value="">Class Applying For</option>
                <option value="Pre-Primary">Pre-Primary</option>
                <option value="Primary">Primary</option>
                <option value="Middle School">Middle School</option>
                <option value="Secondary">Secondary</option>
                <option value="Senior Secondary">Senior Secondary</option>
              </select>
            </div>
            <input type="text" name="previousSchool" value={formData.previousSchool} onChange={handleInputChange} placeholder="Previous School (if applicable)" className="w-full p-3 rounded-md border border-slate-300" />
            <input type="text" name="parentName" value={formData.parentName} onChange={handleInputChange} placeholder="Parent/Guardian Name" className="w-full p-3 rounded-md border border-slate-300" required />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <input type="tel" name="phoneNumber" value={formData.phoneNumber} onChange={handleInputChange} placeholder="Phone Number" className="w-full p-3 rounded-md border border-slate-300" required />
              <input type="email" name="email" value={formData.email} onChange={handleInputChange} placeholder="Email Address" className="w-full p-3 rounded-md border border-slate-300" required />
            </div>
            <textarea name="residentialAddress" value={formData.residentialAddress} onChange={handleInputChange} placeholder="Residential Address" rows={3} className="w-full p-3 rounded-md border border-slate-300" required></textarea>
            <textarea name="additionalRequirements" value={formData.additionalRequirements} onChange={handleInputChange} placeholder="Additional Requirements or Questions" rows={3} className="w-full p-3 rounded-md border border-slate-300"></textarea>
            <div>
              <label className="block text-sm font-medium text-slate-700">Upload Documents (Optional)</label>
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
                {formStatus.loading ? 'Submitting...' : 'Submit Enquiry'}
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


      {/* FAQ */}
      <section className="py-10 md:py-20 bg-[#e5edf5]">
        <div className="mx-auto max-w-4xl px-6 md:px-10">
          <div className="text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-[#172554]">Frequently Asked Questions</h2>
          </div>
          <div className="mt-10 space-y-4">
            {[
              { q: "How can I apply for admission?", a: "You can start by filling out our online enquiry form. Our admissions team will then guide you through the subsequent steps." },
              { q: "Which documents are required?", a: "Required documents typically include the student's birth certificate, previous academic records, transfer certificate (if applicable), and recent photographs. A full list is provided during the application process." },
              { q: "How can I enquire about fees?", a: "For detailed information on our fee structure, please contact the admissions office directly. They will provide a comprehensive breakdown." },
              { q: "Can parents visit the campus?", a: "Yes, we encourage campus visits! Please schedule an appointment through our contact page to ensure we can provide you with a guided tour." },
              { q: "How can I contact the admissions team?", a: "You can reach our admissions team via the contact form on our website, by email, or by phone. All details are on our Contact Us page." },
              { q: "How can I check admission status?", a: "To check the status of your application, please get in touch with the admissions office. They will provide you with the latest updates." },
            ].map((faq, index) => (
              <div key={index} className="border border-slate-200 rounded-lg bg-white">
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full flex justify-between items-center p-5 text-left font-semibold text-[#172554]"
                >
                  {faq.q}
                  <span>{openFaq === index ? '-' : '+'}</span>
                </button>
                {openFaq === index && (
                  <div className="p-5 pt-0 text-slate-600">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};