import React from "react";

const Hero = () => {
  return (
    <section className="py-4 relative overflow-hidden">
      <div className="container mx-auto px-4 relative z-10">
        {/* Heading */}
        <h1 className="text-center text-[7rem] font-bold mb-4 pb-[5.5rem] leading-none">
          <span className="text-red-500">WIN </span>
          <span className="text-blue-900">&nbsp;YOUR DREAM </span>
          <span className="text-red-500">&nbsp;TRIP</span>
        </h1>

        {/* Hero Image + Destinations */}
        <div className="flex flex-col md:flex-row justify-center items-center relative">
          <div className="relative mx-auto max-h-[28rem] z-20">
            {/* Confetti Layer */}
            <div className="absolute inset-0 z-10 h-[21rem] pointer-events-none overflow-hidden">
              <img
                src="../src/assets/gold-confetti.png"
                alt="Celebration confetti"
                className="w-full h-[21rem] object-cover opacity-80"
              />
            </div>

            {/* World Map */}
            <img
              src="../src/assets/Header-Globe.png"
              alt="Travel Map"
              className="rounded-full mx-auto absolute"
            />

            {/* Girl Image */}
            <img
              src="../src/assets/Home-page-Girl.png"
              alt="Person with arms spread"
              className="relative transform z-10"
            />

            {/* Destination Cards */}
            {/* Baku */}
            <div className="absolute w-[260px] h-[220px] top-1/2 left-20 transform -translate-x-1/2 bg-white rounded-lg shadow-lg p-2">
              <img
                src="../src/assets/shanghai-urban-architecture-1.png"
                alt="Baku"
                className="rounded-lg w-full h-[170px] object-cover"
              />
              <div className="text-red-500 text-center font-bold py-1">
                BAKU
              </div>
            </div>

            {/* Dubai */}
            <div className="absolute w-[260px] h-[220px] bottom-[65%] right-1/3 transform translate-x-1/3 bg-white rounded-lg shadow-lg p-2 z-30">
              <img
                src="../src/assets/shanghai-urban-architecture-1.png"
                alt="Dubai"
                className="rounded-lg w-full h-[170px] object-cover"
              />
              <div className="text-green-500 text-center font-bold py-1">
                DUBAI
              </div>
            </div>

            {/* Thailand */}
            <div className="absolute w-[260px] h-[220px] bottom-[60px] right-20 transform translate-x-1/2 translate-y-1/4 bg-white rounded-lg shadow-lg p-2 z-30">
              <img
                src="../src/assets/shanghai-urban-architecture-1.png"
                alt="Thailand"
                className="rounded-lg w-full h-[170px] object-cover"
              />
              <div className="text-yellow-500 text-center font-bold py-1">
                THAILAND
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
