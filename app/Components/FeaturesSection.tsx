import React from "react";
import { FaRocket, FaShieldAlt, FaUsers } from "react-icons/fa";

const features = [
  {
    icon: <FaRocket size={30} />,
    title: "Fast Development",
    description: "Build and deploy applications quickly with our easy-to-use tools.",
  },
  {
    icon: <FaShieldAlt size={30} />,
    title: "Secure",
    description: "Your data is safe with top-notch security and encryption standards.",
  },
  {
    icon: <FaUsers size={30} />,
    title: "Collaboration",
    description: "Work seamlessly with your team and scale your projects efficiently.",
  },
];

const FeaturesSection: React.FC = () => {
  return (
    <section className="bg-gray-900 text-white py-20 px-6 md:px-16 lg:px-24">
      <div className="max-w-7xl mx-auto text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Why Choose Softhood
        </h2>
        <p className="text-gray-300 text-lg md:text-xl">
          Powerful features to help you build modern apps faster and more efficiently.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-7xl mx-auto">
        {features.map((feature, index) => (
          <div
            key={index}
            className="flex flex-col items-center text-center p-6 bg-black/30 rounded-xl hover:bg-black/50 transition"
          >
            <div className="mb-4 text-primary">{feature.icon}</div>
            <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
            <p className="text-gray-300">{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FeaturesSection;
