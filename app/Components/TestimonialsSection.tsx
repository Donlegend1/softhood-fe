import React from "react";

const testimonials = [
  {
    name: "Alice Johnson",
    role: "Frontend Developer",
    feedback:
      "Softhood has completely transformed my workflow! Fast, easy, and reliable.",
  },
  {
    name: "Michael Lee",
    role: "Product Manager",
    feedback:
      "The collaboration features are amazing. My team can work together seamlessly.",
  },
  {
    name: "Sara Williams",
    role: "Designer",
    feedback:
      "I love the simplicity and clean UI. It makes building apps enjoyable.",
  },
];

const TestimonialsSection: React.FC = () => {
  return (
    <section className="bg-black text-white py-20 px-6 md:px-16 lg:px-24">
      <div className="max-w-7xl mx-auto text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          What Our Users Say
        </h2>
        <p className="text-gray-300 text-lg md:text-xl">
          Hear from some of the developers and teams using Softhood.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-7xl mx-auto">
        {testimonials.map((t, index) => (
          <div
            key={index}
            className="bg-gray-900 p-6 rounded-xl flex flex-col justify-between hover:bg-gray-800 transition"
          >
            <p className="text-gray-300 italic mb-6">"{t.feedback}"</p>
            <div className="mt-auto">
              <h3 className="font-semibold text-white">{t.name}</h3>
              <p className="text-gray-400 text-sm">{t.role}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TestimonialsSection;
