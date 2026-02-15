function Skills() {
  const skillGroups = {
    "Frontend": [
      "React.js",
      "JavaScript (ES6+)",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
    ],
    "Backend": [
      "Node.js",
      "Express.js",
      "REST APIs",
    ],
    "Databases": [
      "MongoDB",
      "MySQL",
    ],
    "Programming & CS": [
      "C++",
      "Data Structures",
    ],
    "Tools & Deployment": [
      "Git",
      "GitHub",
      "Vercel",
      "Postman",
    ],
  };

  return (
    <section id="skills" className="py-20 px-80 bg-slate-950 scroll-mt-24">
      <h2 className="text-3xl font-bold text-center mb-16 text-cyan-400">
        Technical Skills
      </h2>

      <div className="max-w-6xl mx-auto space-y-12">
        {Object.entries(skillGroups).map(([category, skills]) => (
          <div key={category}>
            <h3 className="text-xl font-semibold mb-6 text-white">
              {category}
            </h3>

            <div className="flex flex-wrap gap-4">
              {skills.map((skill, index) => (
                <span
                  key={index}
                  className="bg-slate-800 px-4 py-2 rounded-full text-gray-300 hover:bg-cyan-500 hover:text-white transition duration-300"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;