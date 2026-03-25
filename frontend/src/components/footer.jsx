import React from "react";
import { Link } from "react-router-dom";

export const Footer = () => {
  return (
    <footer className="bg-slate-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-6 py-12 grid gap-10 md:grid-cols-4">

        {/* Brand */}
        <div>
          <h2 className="text-2xl font-bold text-white">AI Company</h2>
          <p className="mt-4 text-sm">
            We provide AI-powered solutions to help businesses automate, grow,
            and scale faster.
          </p>
        </div>

        {/* Links */}
        <div>
          <h3 className="text-white font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2">
            <li><Link to="/" onClick={() => {
            document.getElementById("navbar").scrollIntoView({
              behavior: "smooth",
            });
          }} className="hover:text-purple-400">Home</Link></li>
            <li><Link to="/about" onClick={() => {
            document.getElementById("navbar").scrollIntoView({
              behavior: "smooth",
            });
          }} className="hover:text-purple-400">About</Link></li>
            <li><Link to="/services" onClick={() => {
            document.getElementById("navbar").scrollIntoView({
              behavior: "smooth",
            });
          }} className="hover:text-purple-400">Services</Link></li>
            {/* <li><Link to="/blog" className="hover:text-purple-400">Blog</Link></li> */}
            <li><Link to="/contact" onClick={() => {
            document.getElementById("navbar").scrollIntoView({
              behavior: "smooth",
            });
          }} className="hover:text-purple-400">Contact</Link></li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h3 className="text-white font-semibold mb-4">Services</h3>
          <ul className="space-y-2 text-sm">
            <li>AI Automation</li>
            <li>AI Videos</li>
            <li>Web Development</li>
            <li>App Development</li>
            <li>Digital Marketing</li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h3 className="text-white font-semibold mb-4">Newsletter</h3>
          <p className="text-sm mb-4">
            Subscribe to get latest updates & AI insights.
          </p>

          <div className="flex">
            <input
              type="email"
              placeholder="Enter email"
              className="w-full px-3 py-2 rounded-l-lg text-black outline-none"
            />
            <button className="bg-purple-600 px-4 py-2 rounded-r-lg hover:bg-purple-700">
              Subscribe
            </button>
          </div>
        </div>

      </div>

      {/* Bottom */}
      <div className="border-t border-gray-700 text-center py-4 text-sm">
        © {new Date().getFullYear()} AI Company. All rights reserved.
      </div>
    </footer>
  );
};