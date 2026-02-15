"use client";

import Navbar from "./components/navbar";
import MatrixRain from "./components/matrix";
import { motion } from "framer-motion";

const projects = [
  {
    title: "Project One",
    description:
      "A brief description of what this project does and the problem it solves.",
    tags: ["React", "TypeScript", "Tailwind"],
    link: "#",
  },
  {
    title: "Project Two",
    description:
      "Another project description. Keep these to one or two sentences.",
    tags: ["Next.js", "Node.js", "MongoDB"],
    link: "#",
  },
  {
    title: "Project Three",
    description:
      "Short and clear. What did you build and why does it matter?",
    tags: ["Python", "FastAPI", "PostgreSQL"],
    link: "#",
  },
];

const skills = [
  "JavaScript",
  "TypeScript",
  "React",
  "Next.js",
  "Tailwind CSS",
  "Node.js",
  "Git",
  "REST APIs",
];

export default function Home() {
  return (
    <main className="bg-black text-white font-mono">
      <MatrixRain />
      <Navbar />

      {/* Hero */}
      <section className="relative z-10 min-h-screen flex items-center py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="text-green-400/60 text-sm mb-6 tracking-widest uppercase"
          >
            Welcome
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl md:text-7xl font-bold leading-tight tracking-tight text-green-300/90 animate-glow"
          >
            Your Name
          </motion.h1>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl md:text-3xl font-bold text-gray-700 mt-4 tracking-wide"
          >
            I build things for the web.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-gray-500 text-base mt-8 max-w-xl leading-relaxed"
          >
            A frontend developer who loves building clean, performant
            web experiences. Currently focused on React and the modern
            JavaScript ecosystem.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex gap-4 mt-10"
          >
            <a
              href="#projects"
              className="px-6 py-3 bg-green-400/10 border border-green-400/20 hover:bg-green-400/20 hover:border-green-400/40 text-green-300/90 rounded transition-all duration-300 text-sm font-medium animate-glow-box hover:shadow-[0_0_40px_rgba(74,222,128,0.25)]"
            >
              View My Work
            </a>
            <a
              href="#contact"
              className="px-6 py-3 border border-gray-800 hover:border-green-400/20 text-gray-500 hover:text-green-300/70 rounded transition-all duration-300 text-sm"
            >
              Get In Touch
            </a>
          </motion.div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="relative z-10 py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <p className="text-green-400/50 text-sm mb-2 tracking-widest uppercase">
              Featured Work
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-green-300/90 animate-glow">
              Projects
            </h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {projects.map((project, index) => (
              <motion.a
                key={project.title}
                href={project.link}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group block rounded border border-gray-800/60 bg-black/60 backdrop-blur-sm overflow-hidden hover:border-green-400/30 hover:shadow-[0_0_40px_rgba(74,222,128,0.12)] transition-all duration-500"
              >
                {/* Terminal-style header bar */}
                <div className="flex items-center gap-2 px-4 py-3 border-b border-gray-800/60">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500/40" />
                  <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/40" />
                  <span className="w-2.5 h-2.5 rounded-full bg-green-500/40" />
                </div>

                {/* Card content */}
                <div className="p-6">
                  <h3 className="text-lg font-bold text-gray-200 group-hover:text-green-300/90 transition-colors duration-300 tracking-wide">
                    {project.title}
                  </h3>
                  <p className="text-gray-600 mt-3 text-sm leading-relaxed">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mt-4">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs px-2 py-1 rounded bg-green-400/5 text-green-400/50 border border-green-400/10"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="relative z-10 py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <p className="text-green-400/50 text-sm mb-2 tracking-widest uppercase">
              Background
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-green-300/90 animate-glow">
              About Me
            </h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-12">
            {/* Left column — bio */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              viewport={{ once: true }}
              className="md:col-span-3"
            >
              <p className="text-gray-500 leading-relaxed">
                Hello! I&apos;m [Your Name], a developer who enjoys turning
                ideas into real, usable products. My interest in web
                development started back when I first tried customizing a
                Tumblr theme — turns out hacking together HTML and CSS to
                make something look cool was a gateway drug.
              </p>
              <p className="text-gray-500 leading-relaxed mt-4">
                Fast-forward to today, and I&apos;ve had the privilege of
                building software for a{" "}
                <span className="text-green-300/70">startup</span>, a{" "}
                <span className="text-green-300/70">freelance client</span>,
                and{" "}
                <span className="text-green-300/70">personal projects</span>{" "}
                that keep me learning. My main focus these days is building
                accessible, performant web apps with modern tools.
              </p>
            </motion.div>

            {/* Right column — skills */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
              className="md:col-span-2"
            >
              <h3 className="text-green-300/70 font-bold mb-4 text-sm tracking-widest uppercase">
                Technologies
              </h3>
              <div className="grid grid-cols-2 gap-2">
                {skills.map((skill) => (
                  <div
                    key={skill}
                    className="flex items-center gap-2 text-gray-500 text-sm"
                  >
                    <span className="w-1 h-1 rounded-full bg-green-400/40" />
                    {skill}
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="relative z-10 py-24 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-green-400/50 text-sm mb-4 tracking-widest uppercase"
          >
            What&apos;s Next
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-green-300/90 mb-6 animate-glow"
          >
            Let&apos;s Connect
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-gray-500 max-w-lg mx-auto leading-relaxed"
          >
            Currently looking for new opportunities. Whether you have a
            question, a project idea, or just want to say hello — my inbox
            is always open.
          </motion.p>
          <motion.a
            href="mailto:your@email.com"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            viewport={{ once: true }}
            className="inline-block mt-10 px-8 py-4 bg-green-400/10 border border-green-400/20 hover:bg-green-400/20 hover:border-green-400/40 text-green-300/90 rounded transition-all duration-300 font-medium animate-glow-box hover:shadow-[0_0_40px_rgba(74,222,128,0.25)]"
          >
            Say Hello
          </motion.a>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 py-8 px-6 border-t border-gray-800/30">
        <div className="max-w-5xl mx-auto text-center">
          <p className="text-gray-800 text-sm">
            Built with Next.js &amp; Tailwind CSS
          </p>
        </div>
      </footer>
    </main>
  );
}