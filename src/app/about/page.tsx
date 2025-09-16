"use client";

const AboutPage = () => {
  return (
    <div className="flex flex-col md:flex-row items-center gap-8">
      {/* Left Side Text */}
      <div className="flex-1">
        <h1 className="text-3xl font-bold mb-4 text-yellow-800">About Me</h1>
        <p className="text-lg text-blue-700">
          I am an AI Developer who loves building intelligent applications
          using modern web technologies and machine learning. My focus is
          on creating smart solutions that make life easier.
        </p>
      </div>

      {/* Right Side Image */}
      <div className="flex-1">
        <img
          src="/2.jpg"
          alt="About Image"
          className="rounded-lg shadow-lg w-70"
        />
      </div>
    </div>
  );
};

export default AboutPage;
