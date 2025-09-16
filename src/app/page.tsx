"use client";

const HomePage = () => {
  return (
    <div className="flex flex-col md:flex-row items-center gap-8">
      {/* Left Side Text */}
      <div className="flex-1">
        <h1 className="text-4xl font-bold mb-4 text-yellow-800">Welcome to My Website I Am Rizwan Hassan</h1>
        <p className="text-lg text-green-700">
          This is the home page of our simple Next.js 15 website with Tailwind
          CSS.
        </p>
      </div>

      {/* Right Side Image */}
      <div className="flex-1 ">
        <img
          src="/1.jpg"
          alt="Home Image"
          className="rounded-lg shadow-lg w-60"
        />
      </div>
    </div>
  );
};

export default HomePage;
