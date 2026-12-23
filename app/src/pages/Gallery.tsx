export const Gallery = () => {
    return (
        <div className="container mx-auto">
            {/* Page Banner */}
            <div className="bg-[#172554] text-white px-6 py-20 md:px-40 flex flex-col gap-5">
                <h1 className="text-[11px] font-bold tracking-[2.3px] text-[#f97316]">
                    GALLERY
                </h1>
                <h1 className="text-4xl md:text-6xl font-bold">
                    Our Gallery
                </h1>
                <h3 className="text-sm">
                    A collection of our students' work, events and activities.        </h3>
            </div>
                  {/* 2. Introduction */}
      <section className="text-[#172554] px-6 py-16 md:px-40 flex flex-col gap-5">

        <h1 className="text-[11px] font-bold tracking-[2.3px] text-[#f97316]">
          OUR GALLERY
        </h1>

        <h2 className="text-3xl md:text-5xl font-bold max-w-3xl leading-tight">
         Moments That Inspire
        </h2>

        <p className="max-w-2xl leading-8 text-slate-600">
Explore the experiences, celebrations and achievements that make school life memorable.

        </p>

      </section>
            <div className="grid grid-cols-3 gap-5 px-6 py-10 md:px-40">
                <img src="/gallery/1.jpg" alt="Gallery 1" className="w-full p-10 object-cover rounded-md bg-[#e5edf5] " />
                <img src="/gallery/1.jpg" alt="Gallery 2" className="w-full p-10 object-cover rounded-md bg-[#e5edf5] " />
                <img src="/gallery/1.jpg" alt="Gallery 3" className="w-full p-10 object-cover rounded-md bg-[#e5edf5] " />
                <img src="/gallery/1.jpg" alt="Gallery 4" className="w-full p-10 object-cover rounded-md bg-[#e5edf5] " />
                <img src="/gallery/1.jpg" alt="Gallery 5" className="w-full p-10 object-cover rounded-md bg-[#e5edf5] " />

            </div>
        </div>
 

    )
}