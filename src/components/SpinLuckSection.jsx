import React from "react";

const SpinLuckSection = () => {
  return (
    <section className="py-16">
      <div className="container mx-auto px-4 text-center flex flex-col md:flex-row justify-center items-center gap-8">
        {/* Left Content */}
        <div>
          <h2 className="text-5xl sm:text-7xl md:text-8xl font-bold text-green-500 mb-4">
            SPIN LUCK
          </h2>

          <div className="flex flex-col sm:flex-row items-center sm:items-start justify-center sm:justify-start">
            {/* Price */}
            <div className="mb-6 w-44 text-center sm:text-left">
              <span className="text-red-500 text-2xl sm:text-4xl font-bold">
                Rs.
                <span className="text-6xl sm:text-8xl">49</span>
              </span>
            </div>

            {/* Description */}
            <div className="mb-6 w-56 text-left p-4">
              <p className="text-lg sm:text-xl text-gray-700 mb-8">
                iPhone 16, Premium Luggage &amp; More!
              </p>
            </div>
          </div>
        </div>

        {/* Right Image */}
        <div className="relative mb-8">
          <img
            src="./src/assets/Spin-to-win.png"
            alt="Gift Box"
            className="mx-auto max-h-[16rem] sm:max-h-[18rem] md:max-h-[20rem]"
          />
        </div>
      </div>
    </section>
  );
};

export default SpinLuckSection;
