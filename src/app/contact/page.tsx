"use client";

const ContactPage = () => {
  return (
    <div className="flex flex-col md:flex-row items-center gap-8">
      {/* Left Side Text */}
      <div className="flex-1">
        <h1 className="text-3xl font-bold mb-4">Contact Me</h1>
        <p className="text-lg text-gray-700">
          You can reach out to me anytime through email or social media.
        </p>
        <p>0️⃣3️⃣2️⃣7️⃣-7️⃣2️⃣7️⃣6️⃣0️⃣1️⃣9️⃣</p>
        <p>💬rizwanhassan335@gmail.com</p>
      </div>

      {/* Right Side Image */}
      <div className="flex-1">
        <img
          src="/3.jpg"
          alt="Contact Image"
          className="rounded-lg shadow-lg w-60"
        />
      </div>
    </div>
  );
};

export default ContactPage;
