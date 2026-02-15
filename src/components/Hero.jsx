

function Hero() {
  return (
    <section className="min-h-screen flex flex-col justify-center items-center text-center px-6 relative overflow-hidden">

      {/* Subtle background glow */}
      <div className="absolute w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl -z-10"></div>

      {/* Small Role Badge */}
      <span className="mb-6 px-4 py-1 text-sm bg-slate-800 text-cyan-400 rounded-full border border-cyan-500/30">
        Full Stack Developer (MERN)
      </span>

      {/* Main Heading */}
      <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
        Hi, I'm{" "}
        <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
          Raja Verma
        </span>
      </h1>

      {/* Subtitle */}
      <h2 className="text-xl md:text-2xl text-gray-400 mb-6">
        React • Node.js • MongoDB • REST APIs
      </h2>

      {/* Description */}
      <p className="max-w-2xl text-gray-300 mb-10 leading-relaxed">
        I build scalable, production-ready web applications with strong
        frontend–backend integration. Passionate about clean architecture,
        authentication workflows, and delivering real-world solutions.
      </p>

      {/* Buttons */}
      <div className="flex gap-6 flex-wrap justify-center">
        <a
          href="#projects"
          className="bg-cyan-500 px-8 py-3 rounded-lg font-medium hover:bg-cyan-600 transition duration-300"
        >
          View Projects
        </a>

        <a
          href="/raja_verma_resume.pdf"
          target="_blank"
          className="border border-cyan-500 px-8 py-3 rounded-lg font-medium text-cyan-400 hover:bg-cyan-500 hover:text-white transition duration-300"
        >
          Download Resume
        </a>
      </div>
    </section>
  );
}

export default Hero;