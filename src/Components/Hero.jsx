import { motion } from "framer-motion";
import profile from "../assets/profile.jpg";

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center px-6">
      <motion.div
        className="max-w-5xl grid md:grid-cols-2 gap-12 items-center"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >

        {/* Left Content */}
        <div>
          <h1 className="text-4xl md:text-6xl font-bold">
            Hi, I'm{" "}
            <span className="bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
              Saurabh Kumar
            </span>
          </h1>

          <p className="mt-6 text-gray-400">
            MCA (Cloud Computing) • Java • MERN Stack Developer
          </p>

          <div className="mt-8 flex gap-4">
            <a
              href="#projects"
              className="px-6 py-3 bg-blue-600 rounded-lg hover:bg-blue-700 transition"
            >
              View Projects
            </a>
            <a
              href="/resume.pdf"
              className="px-6 py-3 border border-white/20 rounded-lg hover:bg-white/10 transition"
            >
              Resume
            </a>
          </div>
        </div>

        {/* Right Image */}
        <div className="relative flex justify-center">
          <div className="absolute w-60 h-60 bg-blue-500 blur-3xl opacity-30 rounded-full"></div>
          <img
            src={profile}
            alt="Profile"
            className="w-48 h-48 rounded-full border-4 border-white/10 relative z-10"
          />
        </div>

      </motion.div>
    </section>
  );
};

export default Hero;
