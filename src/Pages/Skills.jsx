
import React from "react";

function Skills() {
  const skills = ["HTML", "CSS", "JavaScript", "React", "Node.js", "MongoDB", "TailwindCSS", "Git","Express.js"];
  return (
    <section className="p-10 bg-gray-900">
      <h2 className="text-3xl font-bold mb-6 text-blue-400">Skills</h2>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
        {skills.map((skill, i) => (
          <div key={i} className="p-4 bg-gray-800 rounded-xl text-center shadow-md hover:bg-gray-700">
            {skill}
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;