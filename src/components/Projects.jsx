function Projects() {
  return (
    <section id="projects" className=" py-20 bg-slate-900 px-6 scroll-mt-24">
      <h2 className="text-3xl font-bold text-center mb-12 text-cyan-400">
        Projects
      </h2>

      <div className="grid md:grid-cols-1 gap-8 max-w-6xl mx-auto">

        {/* Stylenza Project */}
        <div className="bg-slate-800 p-8 rounded-xl shadow-lg hover:scale-[1.02] transition duration-300">
  <h3 className="text-2xl font-semibold mb-3 text-white">
    Stylenza – MERN E-Commerce Platform
  </h3>

  <p className="text-gray-400 mb-6">
    A production-ready full-stack e-commerce application built using the MERN stack.
    Designed to handle complete shopping workflows with secure authentication,
    payment processing, and admin-level product management.
  </p>

  {/* Features */}
  <ul className="list-disc list-inside text-gray-300 space-y-2 mb-6">
    <li>JWT-based user authentication & protected routes</li>
    <li>Product catalog with dynamic filtering & search</li>
    <li>Cart management & complete order workflow</li>
    <li>Stripe payment gateway integration</li>
    <li>Admin dashboard for product & order management</li>
    <li>Responsive UI optimized for all screen sizes</li>
  </ul>

  {/* Tech Stack */}
  <div className="flex flex-wrap gap-3 mb-6">
    {["React", "Node.js", "Express", "MongoDB", "Stripe API", "Tailwind CSS"].map((tech, index) => (
      <span
        key={index}
        className="bg-slate-700 text-sm px-3 py-1 rounded-full text-cyan-400"
      >
        {tech}
      </span>
    ))}
  </div>

  {/* Links */}
  {/* Links */}
<div className="space-y-3">

  <div className="flex gap-6">
    <a
      href="https://stylenza-frontend.vercel.app"
      target="_blank"
      className="text-cyan-400 font-medium hover:underline"
    >
      User Panel Link →
    </a>

    <a
      href="https://stylenza-admin.vercel.app"
      target="_blank"
      className="text-cyan-400 font-medium hover:underline"
    >
      Admin Dashboard Link →
    </a>
  </div>

  <a
    href="https://github.com/Wraja7"
    target="_blank"
    className="text-cyan-400 font-medium hover:underline"
  >
    GitHub Repository →
  </a>

</div>
</div>

        {/* React Currency Converter */}
       <div className="bg-slate-800 p-8 rounded-xl shadow-lg hover:scale-[1.02] transition duration-300">
  <h3 className="text-2xl font-semibold mb-3 text-white">
    React Currency Converter
  </h3>

  <p className="text-gray-400 mb-6">
    A responsive currency conversion application that fetches real-time
    exchange rates using external APIs.
  </p>

  <ul className="list-disc list-inside text-gray-300 space-y-2 mb-6">
    <li>Real-time API integration</li>
    <li>Dynamic UI updates on currency change</li>
    <li>Optimized state management in React</li>
    <li>Responsive design</li>
  </ul>

  <div className="flex flex-wrap gap-3 mb-6">
    {["React", "REST API", "JavaScript", "Tailwind CSS"].map((tech, index) => (
      <span
        key={index}
        className="bg-slate-700 text-sm px-3 py-1 rounded-full text-cyan-400"
      >
        {tech}
      </span>
    ))}
  </div>

  <a
    href="https://wraja7.github.io/currency-converter/"
    target="_blank"
    className="text-cyan-400 font-medium hover:underline"
  >
    Live Demo →
  </a>
</div>

        {/* Todo App */}
       <div className="bg-slate-800 p-8 rounded-xl shadow-lg hover:scale-[1.02] transition duration-300">
  <h3 className="text-2xl font-semibold mb-3 text-white">
    Todo Application
  </h3>

  <p className="text-gray-400 mb-6">
    A task management application built with React, featuring persistent
    state management using Context API.
  </p>

  <ul className="list-disc list-inside text-gray-300 space-y-2 mb-6">
    <li>Global state management using Context API</li>
    <li>Local storage persistence</li>
    <li>CRUD functionality for tasks</li>
    <li>Clean and intuitive UI</li>
  </ul>

  <div className="flex flex-wrap gap-3 mb-6">
    {["React", "Context API", "JavaScript", "Local Storage"].map((tech, index) => (
      <span
        key={index}
        className="bg-slate-700 text-sm px-3 py-1 rounded-full text-cyan-400"
      >
        {tech}
      </span>
    ))}
  </div>
   <a
    href="https://wraja7.github.io/todo-app/"
    target="_blank"
    className="text-cyan-400 font-medium hover:underline"
  >
    Live Demo →
  </a>

</div>

      </div>
    </section>
  );
}

export default Projects;