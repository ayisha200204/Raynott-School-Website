
import { useState, type FormEvent } from "react"
import { Home, Mail, Phone } from "lucide-react"
import { Footer } from "../Components/Footer"

export const Contacts = () => {

  const [errors, setErrors] = useState<Record<string, string>>({})
  const [done, setDone] = useState(false)

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    const data = new FormData(e.currentTarget)
    const err: Record<string, string> = {}

    const fields = ["parent", "student", "email", "phone", "class"]

    fields.forEach((field) => {
      const value = String(data.get(field) ?? "").trim()

      if (!value) {
        err[field] = "This field is required."
      }

      if (
        field === "email" &&
        value &&
        !/^\S+@\S+\.\S+$/.test(value)
      ) {
        err.email = "Enter a valid email address."
      }

      if (
        field === "phone" &&
        value &&
        !/^[0-9+()\s-]{7,15}$/.test(value)
      ) {
        err.phone = "Enter a valid phone number."
      }
    })

    setErrors(err)
    setDone(Object.keys(err).length === 0)
  }

  const inputStyle =
    "mt-2 w-full rounded-lg border border-[#172554]/30 bg-white px-4 py-3 text-sm outline-none transition focus:border-[#f97316] focus:ring-2 focus:ring-orange-100"

  return (
    <div className="container mx-auto">

      {/* Page Banner */}
      <div className="bg-[#172554] text-white px-6 py-20 md:px-40 flex flex-col gap-5">

        <h1 className="text-[11px] uppercase font-bold tracking-[2.3px] text-[#f97316]">
          Get in Touch
        </h1>

        <h1 className="text-4xl md:text-6xl font-bold">
          Contact Us
        </h1>

        <h3 className="text-sm">
          Our team is happy to help with admissions, academics and school activities.
        </h3>

      </div>


      {/* Contact Information */}
      <div className="grid grid-cols-1 md:grid-cols-3 px-6 py-16 md:px-40 gap-5 text-center text-[#172554]">

        {/* Address */}
        <div className="p-6 flex flex-col gap-5 items-center justify-start bg-gray-100 rounded-xl shadow-lg">

          <Home size={28} />

          <h2 className="text-[11px] font-bold tracking-[2.3px] text-[#f97316]">
            Address
          </h2>

          <p className="text-sm">
            123 Main St, Anytown, USA
          </p>

        </div>


        {/* Email */}
        <div className="p-6 flex flex-col gap-5 items-center justify-start bg-gray-100 rounded-xl shadow-lg">

          <Mail size={28} />

          <h2 className="text-[11px] font-bold tracking-[2.3px] text-[#f97316]">
            Email Us
          </h2>

          <p className="text-sm">
            info@raynott.com <br />
            admission@raynott.com
          </p>

        </div>


        {/* Phone */}
        <div className="p-6 flex flex-col gap-5 items-center justify-start bg-gray-100 rounded-xl shadow-lg">

          <Phone size={28} />

          <h2 className="text-[11px] font-bold tracking-[2.3px] text-[#f97316]">
            Call Us
          </h2>

          <p className="text-sm">
            +1 123 456 7890 <br />
            +1 2456 7890 1234
          </p>

        </div>

      </div>


      {/* Enquiry Form Section */}
      <section className="px-6 py-16 md:px-40 bg-gray-50">

        <div className="mx-auto max-w-4xl">

          {/* Form Heading */}
          <div className="text-center mb-10">

            <h2 className="text-[11px] font-bold uppercase tracking-[2.3px] text-[#f97316] mb-3">
              Get Started
            </h2>

            <h3 className="text-3xl md:text-4xl font-bold text-[#172554] mb-4">
              Send Us an Enquiry
            </h3>

            <p className="text-sm text-gray-600">
              Have questions about admissions or our academic programmes?
              Fill out the form below and get in touch with our team.
            </p>

          </div>


          {/* Form */}
          <form
            onSubmit={submit}
            noValidate
            className="rounded-2xl border border-gray-200 bg-white p-6 shadow-md md:p-10"
          >

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">

              {/* Parent Name */}
              <div>
                <label htmlFor="parent" className="text-sm font-medium text-[#172554]">
                  Parent Name *
                </label>

                <input
                  id="parent"
                  name="parent"
                  type="text"
                  placeholder="Enter parent name"
                  className={inputStyle}
                  aria-invalid={!!errors.parent}
                />

                {errors.parent && (
                  <p className="mt-1 text-xs text-red-600">
                    {errors.parent}
                  </p>
                )}
              </div>


              {/* Student Name */}
              <div>
                <label htmlFor="student" className="text-sm font-medium text-[#172554]">
                  Student Name *
                </label>

                <input
                  id="student"
                  name="student"
                  type="text"
                  placeholder="Enter student name"
                  className={inputStyle}
                  aria-invalid={!!errors.student}
                />

                {errors.student && (
                  <p className="mt-1 text-xs text-red-600">
                    {errors.student}
                  </p>
                )}
              </div>


              {/* Email */}
              <div>
                <label htmlFor="email" className="text-sm font-medium text-[#172554]">
                  Email Address *
                </label>

                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="example@email.com"
                  className={inputStyle}
                  aria-invalid={!!errors.email}
                />

                {errors.email && (
                  <p className="mt-1 text-xs text-red-600">
                    {errors.email}
                  </p>
                )}
              </div>


              {/* Phone */}
              <div>
                <label htmlFor="phone" className="text-sm font-medium text-[#172554]">
                  Phone Number *
                </label>

                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  placeholder="Enter phone number"
                  className={inputStyle}
                  aria-invalid={!!errors.phone}
                />

                {errors.phone && (
                  <p className="mt-1 text-xs text-red-600">
                    {errors.phone}
                  </p>
                )}
              </div>


              {/* Class Selection */}
              <div className="sm:col-span-2">

                <label htmlFor="class" className="text-sm font-medium text-[#172554]">
                  Class Interested In *
                </label>

                <select
                  id="class"
                  name="class"
                  defaultValue=""
                  className={inputStyle}
                  aria-invalid={!!errors.class}
                >
                  <option value="" disabled>
                    Select Class
                  </option>

                  <option value="Pre-Primary">Pre-Primary</option>
                  <option value="Primary">Primary</option>
                  <option value="Middle School">Middle School</option>
                  <option value="Secondary School">Secondary School</option>
                  <option value="Senior Secondary">Senior Secondary</option>

                </select>

                {errors.class && (
                  <p className="mt-1 text-xs text-red-600">
                    {errors.class}
                  </p>
                )}

              </div>


              {/* Message */}
              <div className="sm:col-span-2">

                <label htmlFor="message" className="text-sm font-medium text-[#172554]">
                  Message
                </label>

                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  placeholder="Write your message here..."
                  className={inputStyle + " resize-none"}
                />

              </div>

            </div>


            {/* Submit Button */}
            <button
              type="submit"
              className="mt-7 rounded-lg bg-[#172554] px-8 py-3 text-sm font-semibold text-white transition hover:bg-[#f97316] focus:outline-none focus:ring-2 focus:ring-orange-300"
            >
              Send Enquiry
            </button>


            {/* Success Message */}
            {done && (
              <p role="status" className="mt-5 text-sm text-green-700">
                Your form has been validated successfully!
              </p>
            )}

          </form>

        </div>

      </section>


      {/* Footer */}
      <Footer />

    </div>
  )
}
