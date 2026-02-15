import { FaGithub, FaLinkedin } from "react-icons/fa";
import { MdEmail } from "react-icons/md";

function Contact() {
  return (
    <section
      id="contact"
      className="py-24 bg-slate-900 px-6 scroll-mt-24"
    >
      <div className="max-w-4xl mx-auto text-center">

        {/* Heading */}
        <h2 className="text-3xl font-bold mb-6 text-cyan-400">
          Get In Touch
        </h2>

        {/* Short Intro */}
        <p className="text-gray-400 mb-10 max-w-xl mx-auto leading-relaxed">
          I’m currently open to internship and junior developer opportunities.
          If you’d like to collaborate or discuss a project, feel free to reach out.
        </p>

        {/* Contact Card */}
        <div className="bg-slate-800 p-10 rounded-2xl shadow-lg">

          {/* Email */}
          <a
            href="mailto:raja.verma0408@gmail.com"
            className="flex items-center justify-center gap-3 text-lg text-gray-300 hover:text-cyan-400 transition mb-8"
          >
            <MdEmail className="text-2xl" />
            raja.verma0408@gmail.com
          </a>

          {/* Social Icons */}
          <div className="flex justify-center gap-10 text-3xl">
            <a
              href="https://github.com/Wraja7"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-slate-700 p-4 rounded-full text-gray-300 hover:bg-cyan-500 hover:text-white transition duration-300"
            >
              <FaGithub />
            </a>

            <a
              href="https://linkedin.com/in/raja-verma7"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-slate-700 p-4 rounded-full text-gray-300 hover:bg-cyan-500 hover:text-white transition duration-300"
            >
              <FaLinkedin />
            </a>
          </div>
        </div>

        {/* Footer Text */}
        <p className="text-gray-500 mt-10 text-sm">
          © {new Date().getFullYear()} Raja Verma. All rights reserved.
        </p>

      </div>
    </section>
  );
}

export default Contact;