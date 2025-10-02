import React from "react";
import JackpotImg from "../assets/Jackpot.png";
import LadyImg from "../assets/portrait-woman-visiting-luxurious-city-dubai-2.png";
const JackpotSection = () => {
  return (
    <section className="py-8 relative overflow-hidden">
      <div className="container mx-auto px-4 relative z-10">
        {/* Heading */}
        <p className="text-4xl text-center font-bold py-2">
          Buy a ₹599 ticket, win a luxury holiday to Dubai or Thailand
        </p>

        {/* Top Button */}
        <div className="text-center py-6 pb-16">
          <button className="bg-red-500 hover:bg-red-600 text-white font-bold py-3 px-6 rounded-md w-48 transition-colors duration-300">
            Click Here
          </button>
        </div>

        {/* Hero Container */}
        <div className="hero-container relative rounded-lg flex flex-col md:flex-row items-center md:items-end">
          {/* Text Section */}
          <div className="hero-text px-4 md:px-16 flex flex-col items-center md:items-start text-center md:text-left">
            <div>
              <img
                src={JackpotImg}
                alt="Jackpot"
                className="jackpot-image mb-4 md:mb-6"
              />
            </div>
            <p className="text-zinc-700 font-bold text-lg w-64 md:w-72 mb-4 md:mb-8">
              Enjoy a dinner experience with a international model in Dubai
            </p>
            <button className="bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-6 rounded-md w-48 mb-8 md:mb-12 transition-colors duration-300">
              Click Here
            </button>
          </div>

          {/* Hero Image */}
          <div className="relative w-full md:w-auto flex justify-center md:justify-end mt-6 md:mt-0">
            <img
              src={LadyImg}
              alt="Lady with hat"
              className="lady-image max-w-full h-auto rounded-lg"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default JackpotSection;
