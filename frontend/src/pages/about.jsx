import React from "react";

export const About = () => {
  return (
    <section className="bg-white py-16">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
            About Us
          </h1>
          <p className="mt-4 text-gray-600 text-lg">
            We are building the future with AI-powered solutions.
          </p>
        </div>

        {/* Content */}
        <div className="grid md:grid-cols-2 gap-12 items-center">

          {/* Image */}
          <div>
            <img
              src="https://images.unsplash.com/photo-1551434678-e076c223a692"
              alt="About AI Company"
              className="rounded-xl shadow-md"
            />
          </div>

          {/* Text */}
          <div>
            <h2 className="text-2xl font-semibold text-gray-900">
              Who We Are
            </h2>
            <p className="mt-4 text-gray-600">
              We are an AI-driven company focused on helping businesses automate,
              scale, and grow using cutting-edge technologies. From AI automation
              to digital marketing, we provide end-to-end solutions.
            </p>

            <h2 className="text-2xl font-semibold text-gray-900 mt-8">
              Our Mission
            </h2>
            <p className="mt-4 text-gray-600">
              Our mission is to empower businesses with smart AI tools that
              increase efficiency, reduce costs, and unlock new growth
              opportunities.
            </p>

            <h2 className="text-2xl font-semibold text-gray-900 mt-8">
              Why Choose Us
            </h2>
            <ul className="mt-4 space-y-2 text-gray-600">
              <li>✔ AI-first approach</li>
              <li>✔ Complete digital solutions</li>
              <li>✔ Scalable & modern tech</li>
              <li>✔ Focus on real business results</li>
            </ul>
          </div>

        </div>

      </div>
    </section>
  );
};