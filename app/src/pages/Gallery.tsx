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
            <div className="grid grid-cols-3 gap-5">
                <img src="/gallery/1.jpg" alt="Gallery 1" className="w-full p-10 object-cover rounded-md" />
                <img src="/gallery/2.jpg" alt="Gallery 2" className="w-full  p-10 object-cover rounded-md" />
                <img src="/gallery/3.jpg" alt="Gallery 3" className="w-full p-10 object-cover rounded-md" />
            </div>
        </div>
 

    )
}