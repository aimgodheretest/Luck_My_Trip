import React from "react";
import { FaQuoteLeft, FaQuoteRight } from "react-icons/fa";

const Card = ({ review }) => {
  return (
    <div className="flex flex-col md:relative bg-white rounded-md shadow-lg p-6 md:p-10">
      <div className="absolute md:top-[-6rem] top-[-4rem] left-1/2 transform -translate-x-1/2 z-10">
        <img
          className="aspect-square rounded-full w-[120px] h-[100px] md:w-[140px] md:h-[140px] z-[25] mx-auto"
          src={review.image}
          alt={review.name}
        />
        <div className="w-[120px] h-[120px] md:w-[140px] md:h-[140px] bg-violet-500 rounded-full absolute top-[-6px] left-[10px] z-[-10]"></div>
      </div>

      <div className="text-center mt-6 md:mt-20">
        <p className="tracking-wider font-bold text-xl md:text-2xl capitalize">
          {review.name}
        </p>
        <p className="text-violet-300 uppercase text-sm md:text-base">
          {review.job}
        </p>
      </div>

      <div className="text-violet-400 mx-auto mt-5 text-xl md:text-2xl">
        <FaQuoteLeft />
      </div>

      <div className="text-center mt-4 text-gray-600 text-sm md:text-base">
        {review.text}
      </div>

      <div className="text-violet-400 mx-auto mt-5 text-xl md:text-2xl">
        <FaQuoteRight />
      </div>
    </div>
  );
};

export default Card;
