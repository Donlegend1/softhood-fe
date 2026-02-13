import React from "react";

const Banner: React.FC = () => {
  return (
    <section className="bg-black text-white py-20 px-6 md:px-16 lg:px-24 flex flex-col-reverse md:flex-row items-center gap-10">
      {/* Text content */}
      <div className="flex-1 flex flex-col gap-6">
        <h1 className="text-4xl md:text-5xl font-bold leading-tight">
          Welcome to Softhood
        </h1>
        <p className="text-lg md:text-xl text-gray-300">
          Build modern applications faster and easier with our tools and
          services. Join thousands of developers accelerating their workflow.
        </p>
        <div className="flex gap-4 mt-4">
          <a
            href="/register"
            className="px-6 py-3 bg-white text-black font-semibold rounded-lg hover:bg-gray-200 transition"
          >
            Get Started
          </a>
          <a
            href="/about"
            className="px-6 py-3 border border-white rounded-lg hover:bg-white/10 transition"
          >
            Learn More
          </a>
        </div>
      </div>

      {/* Illustration / Image */}
      <div className="flex-1 flex justify-center md:justify-end">
        <img
          src="/assets/banner.jpeg" // replace with your image
          alt="Banner Illustration"
          className="w-full max-w-md"
        />
      </div>
    </section>
  );
};

export default Banner;
