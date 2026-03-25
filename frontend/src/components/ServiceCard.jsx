import React from "react";

export const ServiceCard = () => {
  const services = [
    {
      title: "AI Automation",
      desc: "Automate your business processes using smart AI solutions.",
      icon: "🤖",
    },
    {
      title: "AI Video Creation",
      desc: "Create high-quality AI-generated videos for ads & content.",
      icon: "🎬",
    },
    {
      title: "Web Development",
      desc: "Modern, fast, and scalable websites for your business.",
      icon: "🌐",
    },
    {
      title: "App Development",
      desc: "Build powerful mobile apps for Android & iOS.",
      icon: "📱",
    },
    {
      title: "Digital Marketing",
      desc: "Grow your brand with SEO and performance marketing.",
      icon: "📈",
    },
    {
      title: "Designing Services",
      desc: "Creative UI/UX, branding, and visual design solutions.",
      icon: "🎨",
    },
  ];

  return (
    <section className="bg-gray-50 py-20">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900">
            Our Services
          </h2>
          <p className="mt-4 text-gray-600 text-lg">
            We provide AI-powered solutions to scale your business
          </p>
        </div>

        {/* Cards */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition duration-300 hover:-translate-y-2"
            >
              <div className="text-4xl mb-4">{service.icon}</div>

              <h3 className="text-xl font-semibold text-gray-900">
                {service.title}
              </h3>

              <p className="mt-2 text-gray-600">
                {service.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};