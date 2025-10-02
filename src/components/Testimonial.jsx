import React, { useState } from "react";
import Card from "./Card";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

const Testimonials = ({ reviews = [] }) => {
  const [index, setIndex] = useState(0);

  if (reviews.length === 0) {
    return <p className="text-center py-10">No reviews available.</p>;
  }

  const leftShiftHandler = () => {
    setIndex(index === 0 ? reviews.length - 1 : index - 1);
  };

  const rightShiftHandler = () => {
    setIndex(index === reviews.length - 1 ? 0 : index + 1);
  };

  const surpriseHandler = () => {
    let randomIndex;
    do {
      randomIndex = Math.floor(Math.random() * reviews.length);
    } while (randomIndex === index);
    setIndex(randomIndex);
  };

  return (
    <section className="py-20 bg-gray-100 w-full flex flex-col items-center">
      <h2 className="text-3xl md:text-5xl font-bold text-red-500 text-center mb-30">
        Feedback From Our Prize Winners
      </h2>

      <div className="w-full max-w-3xl flex flex-col items-center">
        <Card review={reviews[index]} />

        {/* Navigation Arrows */}
        <div className="flex gap-6 mt-8 text-3xl text-violet-400 font-bold">
          <button
            onClick={leftShiftHandler}
            className="hover:text-violet-500 transition"
          >
            <FiChevronLeft />
          </button>
          <button
            onClick={rightShiftHandler}
            className="hover:text-violet-500 transition"
          >
            <FiChevronRight />
          </button>
        </div>

        {/* Surprise Me Button */}
        <button
          onClick={surpriseHandler}
          className="mt-6 bg-violet-400 hover:bg-violet-500 text-white font-bold px-10 py-2 rounded-md transition"
        >
          Surprise Me
        </button>
      </div>
    </section>
  );
};

export default Testimonials;
