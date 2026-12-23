export const Achievements = () => {
    return (
        <div className="container mx-auto">
            {/* Page Banner */}
            <div className="bg-[#172554] text-white px-6 py-20 md:px-40 flex flex-col gap-5">
                <h1 className="text-[11px] font-bold tracking-[2.3px] text-[#f97316]">
                    ACHIEVEMENTS
                </h1>
                <h1 className="text-4xl md:text-6xl font-bold">
                    Our Achievements
                </h1>
                <h3 className="text-sm">
                    A collection of our students' achievements and accomplishments.        </h3>
            </div>
            <div className="grid grid-cols-3 gap-5 mt-10 px-6 py-20 md:px-40">
                <div className="bg-[#e5edf5] p-4 rounded-md">
                    <h2 className="text-2xl font-bold text-[#172554] mb-4">
                        Achievement 1
                    </h2>
                    <p className="text-[#172554]">
                        <span className="font-bold">
                            Date: 2023-08-01
                        </span>
                        <br />
                        <span className="font-bold">
                            Location: New York, USA
                        </span>
                        <br />
                        <span className="font-bold">
                            Event: World Championship
                        </span>
                        <br />
                        <span className="font-bold">
                            Achievement: 1st Place
                        </span>
                    </p>
                    <img src="/achievements/1.jpg" alt="Achievement 1" className="w-full h-40 object-cover rounded-md" />
                </div>
                <div className="bg-[#e5edf5] p-4 rounded-md">
                    <h2 className="text-2xl font-bold text-[#172554] mb-4">
                        Achievement 2
                    </h2>
                    <p className="text-[#172554]">
                        <span className="font-bold">
                            Date: 2023-08-01
                        </span>
                        <br />
                        <span className="font-bold">
                            Location: New York, USA
                        </span>
                        <br />
                        <span className="font-bold">
                            Event: World Championship
                        </span>
                        <br />
                        <span className="font-bold">
                            Achievement: 1st Place
                        </span>
                    </p>
                    <img src="/achievements/1.jpg" alt="Achievement 1" className="w-full h-40 object-cover rounded-md" />
                </div>
                <div className="bg-[#e5edf5] p-4 rounded-md">
                    <h2 className="text-2xl font-bold text-[#172554] mb-4">
                        Achievement 3
                    </h2>
                    <p className="text-[#172554]">
                        <span className="font-bold">
                            Date: 2023-08-01
                        </span>
                        <br />
                        <span className="font-bold">
                            Location: New York, USA
                        </span>
                        <br />
                        <span className="font-bold">
                            Event: World Championship
                        </span>
                        <br />
                        <span className="font-bold">
                            Achievement: 1st Place
                        </span>
                    </p>
                    <img src="/achievements/1.jpg" alt="Achievement 1" className="w-full h-40 object-cover rounded-md" />
                </div>
            </div>
        </div>
 

    )
}