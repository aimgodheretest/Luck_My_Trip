import React from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Journey from "../components/Journey";
import JackpotSection from "../components/JackpotSection";
import Testimonials from "../components/Testimonial";
import { dummyReviews } from "../components/DummyReviews.jsx";
import SpinLuckSection from "../components/SpinLuckSection.jsx";
import Footer from "../components/Footer.jsx";

function Home() {
  return (
    <div className="bg-gradient-to-b from-blue-100 to-blue-10">
      <Navbar />
      <Hero />
      <Journey />
      <JackpotSection />
      <div className="min-h-screen flex flex-col items-center justify-center">
        <Testimonials reviews={dummyReviews} />
      </div>
      <SpinLuckSection />
      <div className="flex flex-col max-h-screen justify-between">
        <Footer />
      </div>
    </div>
  );
}

export default Home;
