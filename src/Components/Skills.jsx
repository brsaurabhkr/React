const skills = [
  "Java", "React.js", "Node.js","Express.js","MongoDB",
  "MySQL", "AWS", "Tailwind CSS","Javascript","Git","Github","VS Code"
];

const Skills = () => {
  return (
    <section id="skills" className="py-24 px-6">
      <h2 className="text-3xl font-bold text-center mb-12">Skills</h2>

      <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
        {skills.map((skill, i) => (
          <div
            key={i}
            className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-6 text-center hover:scale-105 transition"
          >
            {skill}
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
