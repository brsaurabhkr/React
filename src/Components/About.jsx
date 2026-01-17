import { motion } from "framer-motion";

const About = () => {
  return (
    <section id="about" className="py-24 px-6">
      <motion.div
        className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12 items-center"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-bold mb-6">About Me</h2>

          <p className="text-gray-400 leading-relaxed">
            I am an <span className="text-white font-medium">MCA (Cloud Computing)</span> student
            with strong interest in building scalable web applications and
            backend systems. I enjoy working with both frontend and backend
            technologies to create clean, user-friendly solutions.
          </p>

          <p className="text-gray-400 leading-relaxed mt-4">
            I have hands-on experience with <span className="text-white">Java</span>,
            <span className="text-white"> React</span>, <span className="text-white"> Node.js</span>,
            and databases like <span className="text-white">MongoDB</span> and
            <span className="text-white"> MySQL</span>. I am also exploring
            <span className="text-white"> AWS Cloud</span> services to build
            production-ready applications.
          </p>

          <p className="text-gray-400 leading-relaxed mt-4">
            Currently, I am seeking an <span className="text-white font-medium">
            entry-level role</span> where I can learn, grow, and contribute as a
            <span className="text-white"> Java / MERN Stack Developer</span>.
          </p>
        </motion.div>

        {/* Right Stats Cards */}
        <motion.div
          className="grid grid-cols-2 gap-6"
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          {[
            { value: "10+", label: "Projects" },
            { value: "MCA", label: "Cloud Computing" },
            { value: "Java", label: "Core Strength" },
            { value: "AWS", label: "Learning" },
          ].map((item, i) => (
            <motion.div
              key={i}
              className="bg-white/5 border border-white/10 rounded-xl p-6 text-center"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <h3 className="text-3xl font-bold text-blue-500">{item.value}</h3>
              <p className="text-gray-400 mt-2">{item.label}</p>
            </motion.div>
          ))}
        </motion.div>

      </motion.div>
    </section>
  );
};

export default About;
