import React from "react";
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaGithub } from "react-icons/fa";

const Footer: React.FC = () => {
  return (
    <footer className="bg-black text-white py-12 px-6 md:px-16 lg:px-24 border-t border-gray-800">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between gap-8">
        {/* Logo / Brand */}
        <div className="flex flex-col gap-4">
          <h2 className="text-2xl font-bold">Softhood</h2>
          <p className="text-gray-400">
            Building modern applications with simplicity and speed.
          </p>
        </div>

        {/* Quick Links */}
        <div className="flex flex-col gap-2">
          <h3 className="font-semibold mb-2">Quick Links</h3>
          <a href="/" className="text-gray-400 hover:text-white transition">Home</a>
          <a href="#about" className="text-gray-400 hover:text-white transition">About Us</a>
          <a href="#contact" className="text-gray-400 hover:text-white transition">Contact Us</a>
        </div>

        {/* Social Media */}
        <div className="flex flex-col gap-2">
          <h3 className="font-semibold mb-2">Follow Us</h3>
          <div className="flex gap-4 mt-2">
            <a href="#" className="hover:text-gray-400 transition"><FaFacebookF /></a>
            <a href="#" className="hover:text-gray-400 transition"><FaTwitter /></a>
            <a href="#" className="hover:text-gray-400 transition"><FaLinkedinIn /></a>
            <a href="#" className="hover:text-gray-400 transition"><FaGithub /></a>
          </div>
        </div>
      </div>

      {/* Divider & Copyright */}
      <div className="border-t border-gray-800 mt-8 pt-6 text-center text-gray-500 text-sm">
        &copy; {new Date().getFullYear()} Softhood. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
