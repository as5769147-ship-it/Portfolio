
import React from "react";
import profile from "/img.jpg";
function Home() {
  return (
    <section className="flex flex-col md:flex-row items-center justify-center text-center md:text-left py-16 px-6">

      <img src={profile} alt="profile" 
        className="w-60 h-60 md:w-60 md:h-60 rounded-full border-2 border-blue-500 shadow-lg mb-6 md:mb-0 md:mr-10"
      />
      <div>
        <h1 className="text-4xl md:text-5xl font-bold mb-3">Hi, I'm Ajit Kumar Sharma 👋</h1>
        <p className="text-lg text-gray-400 mb-6">React Developer | MERN Stack | Frontend Specialist</p>
        <a
          href="/projects"
          className="bg-blue-500 px-6 py-3 rounded-full font-semibold hover:bg-yellow-300 transition-all"
        >
          View My Projects
        </a>
      </div>
    </section>
  );
}

export default Home;