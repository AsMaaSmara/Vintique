import React from "react";

const FifthSection = () => {
  return (
    <section className="relative w-full h-[80vh]">
      {/* Background Video */}
      <div className="absolute inset-0 overflow-hidden">
        <video
          className="object-cover w-full h-full opacity-50"
          autoPlay
          loop
          muted
        >
          <source
            src="https://cdn.pixabay.com/video/2022/01/13/104283-672599938_large.mp4"
            type="video/mp4"
          />
          Your browser does not support the video tag.
        </video>
      </div>

      {/* Faded Overlay */}
      <div className="absolute inset-0 bg-black opacity-40"></div>

      {/* Promotional Banner Content */}
      <div className="absolute inset-0 flex items-center justify-center px-4 text-center text-white sm:px-8">
        <div>
          <h2 className="mb-6 text-4xl font-bold sm:text-5xl">
            Big Discount! Don't Miss Out
          </h2>
          <p className="mb-6 text-lg">
            Grab huge discounts on our premium watches. Limited time offer.
          </p>
          <a
            href="/shop"
            className="px-8 py-3 text-lg font-semibold text-white transition duration-300 bg-yellow-500 rounded-full hover:bg-yellow-600"
          >
            Shop Now
          </a>
        </div>
      </div>
    </section>
  );
};

export default FifthSection;
