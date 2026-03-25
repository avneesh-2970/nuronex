import { useEffect, useState } from "react";

export const Hero = () => {
  const text = "Grow Your Business";
  const [displayText, setDisplayText] = useState("");

  useEffect(() => {
    let index = 0;
    let isDeleting = false;

    const interval = setInterval(() => {
      if (!isDeleting) {
        setDisplayText(text.slice(0, index + 1));
        index++;

        if (index === text.length) {
          isDeleting = true;
        }
      } else {
        setDisplayText(text.slice(0, index - 1));
        index--;

        if (index === 0) {
          isDeleting = false;
        }
      }
    }, 100);

    return () => clearInterval(interval);
  }, []);

  return (
    <section id = "navbar" className="bg-white w-full">
      <div className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-10 items-center">

        {/* Left */}
        <div>
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900">
            AI Solutions to{" "}
            <span className="text-purple-600 border-r-4 border-purple-600 pr-2 animate-pulse">
              {displayText}
            </span>
          </h1>

          <p className="mt-6 text-lg text-gray-600">
            We help businesses automate, create AI videos, build apps & scale with smart marketing.
          </p>

          <div className="mt-8 flex gap-4">
            <button
              onClick={() => {
                document.getElementById("contact").scrollIntoView({
                  behavior: "smooth",
                });
              }} className="bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700">
              Get Started
            </button>

            <button
              onClick={() => {
                document.getElementById("contact").scrollIntoView({
                  behavior: "smooth",
                });
              }}

              className="border px-6 py-3 rounded-lg hover:bg-gray-100">
              Book Demo
            </button>
          </div>
        </div>

        {/* Right */}
        <div className="flex justify-center">
          <img
            src="https://mir-s3-cdn-cf.behance.net/project_modules/1400/22485e125647865.611d46d6e82ee.jpg"
            alt="AI"
            className="w-full max-w-md rounded-lg"
          />
        </div>

      </div>
    </section>
  );
};  