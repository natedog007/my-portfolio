import Navbar from "./components/navbar";

export default function Home() {
  return (
    <main className="bg-gray-950 text-white">
      <Navbar />

      {/* Hero */}
      <section className="min-h-screen flex items-center py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <p className="text-blue-400 font-mono mb-6">Hi, my name is</p>
          <h1 className="text-5xl md:text-7xl font-bold leading-tight">
            Your Name.
          </h1>
          <h2 className="text-4xl md:text-6xl font-bold text-gray-400 mt-2">
            I build things for the web.
          </h2>
          <p className="text-gray-400 text-lg mt-8 max-w-xl leading-relaxed">
            I&apos;m a frontend developer who loves building clean, performant
            web experiences. Currently focused on React and the modern
            JavaScript ecosystem.
          </p>
          <div className="flex gap-4 mt-10">
            <a
              href="#projects"
              className="px-6 py-3 bg-blue-500 hover:bg-blue-400 text-white rounded-lg transition-colors duration-200 text-sm font-medium"
            >
              View My Work
            </a>
            <a
              href="#contact"
              className="px-6 py-3 border border-gray-700 hover:border-gray-500 text-gray-300 hover:text-white rounded-lg transition-colors duration-200 text-sm font-medium"
            >
              Contact Me
            </a>
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-12">Projects</h2>
          <p className="text-gray-400">Projects will go here...</p>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-12">About</h2>
          <p className="text-gray-400">About content will go here...</p>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-12">Contact</h2>
          <p className="text-gray-400">Contact content will go here...</p>
        </div>
      </section>
    </main>
  );
}