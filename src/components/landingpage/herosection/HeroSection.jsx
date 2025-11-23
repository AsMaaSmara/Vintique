import React from "react";
import { Link } from "react-router-dom";
// Sample JSON data for dynamic content
const heroContent = {
  title: "Luxury Watches, Timeless Style",
  description:
    "Explore India's finest collection of watches. Elevate your style with precision and elegance.",
  slogan: "Crafted for the Moment",
  buttonText: "Shop Now",
  videoUrl:
    "https://videos.pexels.com/video-files/4254119/4254119-uhd_2732_1440_24fps.mp4", // Replace with your own video
  imageUrl:
    "https://media.istockphoto.com/id/1359180038/photo/wristwatch.jpg?s=612x612&w=0&k=20&c=AWkZ-gaLo601vG5eiQcsjYRjCjDxZdGL7v-jWvvAjEM=", // Replace with your own image
};

const HeroSection = () => {
  return (
    <section className="relative w-full h-screen overflow-hidden">
      {/* Video Background */}
      <video
        className="absolute top-0 left-0 object-cover w-full h-full opacity-60"
        autoPlay
        loop
        muted
      >
        <source src={heroContent.videoUrl} type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Overlay */}
      <div className="absolute top-0 left-0 w-full h-full bg-black opacity-60"></div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-between h-full px-6 text-center lg:flex-row md:px-16 lg:px-32 lg:text-left">
        <div className="max-w-lg text-white">
          <h1 className="mb-4 text-4xl font-bold leading-tight sm:text-5xl">
            {heroContent.title}
          </h1>
          <p className="mb-6 text-lg sm:text-xl">{heroContent.description}</p>
          <p className="mb-6 text-xl italic text-yellow-400">
            {heroContent.slogan}
          </p>
          <Link to="/watches">
            <button className="px-6 py-3 text-lg text-white transition duration-300 bg-yellow-500 rounded-full hover:bg-yellow-600">
              {heroContent.buttonText}
            </button>
          </Link>
        </div>

        <div className="hidden mt-8 lg:block lg:w-1/4 lg:mt-0">
          <img
            src={heroContent.imageUrl}
            alt="Luxury Watch"
            className="transition-transform duration-300 transform rounded-lg shadow-xl hover:scale-105"
          />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
