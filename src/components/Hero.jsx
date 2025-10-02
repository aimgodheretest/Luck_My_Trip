import React from "react";

const Hero = () => {
  return (
    <section className="py-4 relative overflow-hidden">
      <div className="container mx-auto px-4 relative z-10">
        {/* Heading */}
        <h1 className="text-center text-4xl sm:text-6xl lg:text-[7rem] font-bold mb-4 pb-10 lg:pb-[5.5rem] leading-none">
          <span className="text-red-500">WIN </span>
          <span className="text-blue-900">&nbsp;YOUR DREAM </span>
          <span className="text-red-500">&nbsp;TRIP</span>
        </h1>

        {/* Hero */}
        <div className="flex flex-col justify-center items-center relative">
          <div className="relative mx-auto max-h-[28rem] z-20 w-full sm:w-[30rem] flex flex-col items-center">
            {/* Confetti */}
            <div className="absolute inset-0 z-10 h-[12rem] sm:h-[21rem] pointer-events-none overflow-hidden">
              <img
                src="../src/assets/gold-confetti.png"
                alt="Confetti"
                className="w-full h-full object-cover opacity-80"
              />
            </div>

            {/* Globe behind girl */}
            <img
              src="../src/assets/Header-Globe.png"
              alt="Globe"
              className="absolute top-0 left-1/2 -translate-x-1/2 w-[70%] sm:w-[85%] z-0"
            />

            {/* Girl in front */}
            <img
              src="../src/assets/Home-page-Girl.png"
              alt="Girl"
              className="relative z-10 w-[60%] sm:w-auto mx-auto"
            />

            {/* === Vertical Destinations (Desktop) === */}
            <div className="hidden sm:flex flex-col gap-6 absolute top-1/2 right-0 transform -translate-y-1/2 z-30">
              {/* Baku */}
              <div className="w-52 md:w-[260px] bg-white rounded-lg shadow-lg p-2">
                <img
                  src="../src/assets/shanghai-urban-architecture-1.png"
                  alt="Baku"
                  className="rounded-lg w-full h-40 md:h-[170px] object-cover"
                />
                <div className="text-red-500 text-center font-bold py-1">
                  BAKU
                </div>
              </div>
              {/* Dubai */}
              <div className="w-52 md:w-[260px] bg-white rounded-lg shadow-lg p-2">
                <img
                  src="../src/assets/shanghai-urban-architecture-1.png"
                  alt="Dubai"
                  className="rounded-lg w-full h-40 md:h-[170px] object-cover"
                />
                <div className="text-green-500 text-center font-bold py-1">
                  DUBAI
                </div>
              </div>
              {/* Thailand */}
              <div className="w-52 md:w-[260px] bg-white rounded-lg shadow-lg p-2">
                <img
                  src="../src/assets/shanghai-urban-architecture-1.png"
                  alt="Thailand"
                  className="rounded-lg w-full h-40 md:h-[170px] object-cover"
                />
                <div className="text-yellow-500 text-center font-bold py-1">
                  THAILAND
                </div>
              </div>
            </div>
          </div>

          {/* === Stacked Destinations (Mobile) === */}
          <div className="flex flex-col gap-4 mt-40 w-full max-w-xs sm:hidden">
            <div className="bg-white rounded-lg shadow-lg p-2">
              <img
                src="../src/assets/shanghai-urban-architecture-1.png"
                alt="Baku"
                className="rounded-lg w-full h-28 object-cover"
              />
              <div className="text-red-500 text-center font-bold py-1">
                BAKU
              </div>
            </div>
            <div className="bg-white rounded-lg shadow-lg p-2">
              <img
                src="../src/assets/shanghai-urban-architecture-1.png"
                alt="Dubai"
                className="rounded-lg w-full h-28 object-cover"
              />
              <div className="text-green-500 text-center font-bold py-1">
                DUBAI
              </div>
            </div>
            <div className="bg-white rounded-lg shadow-lg p-2">
              <img
                src="../src/assets/shanghai-urban-architecture-1.png"
                alt="Thailand"
                className="rounded-lg w-full h-28 object-cover"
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
