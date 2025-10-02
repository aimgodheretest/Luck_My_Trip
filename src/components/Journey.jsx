import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

// Import your images as modules
import DubaiImg from "../assets/portrait-beautiful-young-asian-woman-relaxing-around-outdoor-swimming-pool-with-city-view.jpg";
import ThailandImg from "../assets/portrait-beautiful-young-asian-woman-relaxing-around-outdoor-swimming-pool-with-city-view.jpg";
import BakuImg from "../assets/portrait-beautiful-young-asian-woman-relaxing-around-outdoor-swimming-pool-with-city-view.jpg";
import BaliImg from "../assets/portrait-beautiful-young-asian-woman-relaxing-around-outdoor-swimming-pool-with-city-view.jpg";
import PatayaImg from "../assets/portrait-beautiful-young-asian-woman-relaxing-around-outdoor-swimming-pool-with-city-view.jpg";

const Journey = () => {
  const slides = [
    {
      country: "Dubai",
      price: "599",
      tickets: "2500",
      holiday: "Dubai Holiday (2 night)",
      img: DubaiImg,
    },
    {
      country: "Thailand",
      price: "499",
      tickets: "2500",
      holiday: "Thailand Holiday (2 night)",
      img: ThailandImg,
    },
    {
      country: "Baku",
      price: "599",
      tickets: "2500",
      holiday: "Baku Holiday (2 night)",
      img: BakuImg,
    },
    {
      country: "Bali",
      price: "699",
      tickets: "2000",
      holiday: "Bali Holiday (2 night)",
      img: BaliImg,
    },
    {
      country: "Pataya",
      price: "799",
      tickets: "1500",
      holiday: "Pataya Holiday (2 night)",
      img: PatayaImg,
    },
  ];

  return (
    <section className="py-8 relative overflow-hidden">
      <div className="container mx-auto px-4 relative z-10">
        <h2 className="text-3xl md:text-6xl text-red-500 text-center mb-4 pt-12 font-bold">
          Start Your JourneY
        </h2>
        <p className="text-xl md:text-4xl text-center font-bold py-2">
          Get ready for the adventure of a lifetime!
        </p>
      </div>

      {/* Swiper Slider */}
      <div className="relative w-full px-4">
        <Swiper
          modules={[Autoplay, Navigation]}
          spaceBetween={20}
          slidesPerView={1}
          loop={true}
          navigation={true}
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          breakpoints={{
            640: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          className="pb-12"
        >
          {slides.map((slide, i) => (
            <SwiperSlide key={i}>
              <div className="relative h-[400px] rounded-lg overflow-hidden shadow-lg">
                {/* Background Image */}
                <img
                  src={slide.img}
                  alt={slide.country}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/40"></div>

                {/* Slide Content */}
                <div className="absolute inset-0 flex flex-col md:flex-row justify-between p-6 text-white z-10">
                  {/* Left Info */}
                  <div className="flex flex-col justify-between">
                    <div className="text-4xl md:text-5xl font-extrabold text-yellow-400">
                      WIN
                    </div>
                    <div className="flex items-center space-x-2 bg-white text-black rounded-lg px-3 py-2">
                      <div className="text-xs font-bold text-center">
                        <div>Buy</div>
                        <div>Rs</div>
                      </div>
                      <div className="text-3xl md:text-4xl font-bold text-red-600">
                        {slide.price}
                      </div>
                      <div className="text-xs font-bold text-center">
                        <div>From</div>
                        <div>India</div>
                      </div>
                    </div>
                    <div className="text-xs md:text-sm mt-2">
                      Draw Date: 20 February 2025 or earlier if the campaign is
                      sold out
                    </div>
                  </div>

                  {/* Right Info */}
                  <div className="flex flex-col items-end text-right">
                    <div className="text-3xl md:text-4xl font-bold uppercase">
                      {slide.country}
                    </div>
                    <div className="text-sm md:text-lg italic">
                      {slide.holiday}
                    </div>
                    <div className="mt-2 text-sm font-bold">Total Tickets</div>
                    <div className="text-2xl md:text-3xl font-extrabold text-yellow-400">
                      {slide.tickets}
                    </div>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default Journey;
