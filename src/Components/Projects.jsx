const projects = [
   {
    title: "Portfolio",
    desc: "My Portfolio",
    tech: "React",
    link: "#"
  },
  {
    title: "Online Grocery Store",
    desc: "Full-stack MERN application with admin panel.",
    tech: "React • Node • MongoDB",
    link: "#"
  }
  
];

const Projects = () => {
  return (
    <section id="projects" className="py-24 px-6 bg-black/20">
      <h2 className="text-3xl font-bold text-center mb-12">Projects</h2>

      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8">
        {projects.map((p, i) => (
          <div
            key={i}
            className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-6 hover:scale-[1.02] transition"
          >
            <h3 className="text-xl font-semibold">{p.title}</h3>
            <p className="text-gray-400 mt-3">{p.desc}</p>
            <p className="mt-2 text-sm text-blue-400">{p.tech}</p>

            <a
              href={p.link}
              className="inline-block mt-4 text-blue-500 hover:underline"
            >
              View Project →
            </a>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
