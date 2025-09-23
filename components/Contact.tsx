export default function Contact() {
  return (
    <section id="contact" className="py-20 px-8 bg-white">
      <div className="max-w-4xl mx-auto text-center">
        {/* Section Heading */}
        <h2
          className="text-5xl font-bold mb-6"
          style={{ color: "#5d7968" }}
        >
          Let’s Connect
        </h2>

        {/* Message */}
        <p className="text-md text-gray-700 mb-10">
          I’m always excited to collaborate, share ideas, or work on new projects.  
          Feel free to reach out — let’s build something amazing together 
        </p>

        {/* Email Highlight */}
        <div className="mb-10">
          <a
            href="mailto:eshalk745@gmail.com"
            className="inline-block px-6 py-3 rounded-xl shadow-md border border-gray-200 hover:shadow-lg transition-all"
            style={{ color: "#5d7968", borderColor: "#5d7968" }}
          >
            eshalk745@gmail.com
          </a>
        </div>

        {/* Social Links */}
        <div className="flex justify-center space-x-6">
          <a
            href="#"
            target="_blank"
            className="px-4 py-2 rounded-full border border-gray-200 hover:scale-110 transition-transform"
            style={{ color: "#5d7968", borderColor: "#5d7968" }}
          >
            LinkedIn
          </a>
          <a
            href="#"
            target="_blank"
            className="px-4 py-2 rounded-full border border-gray-200 hover:scale-110 transition-transform"
            style={{ color: "#5d7968", borderColor: "#5d7968" }}
          >
            GitHub
          </a>
          <a
            href="#"
            target="_blank"
            className="px-4 py-2 rounded-full border border-gray-200 hover:scale-110 transition-transform"
            style={{ color: "#5d7968", borderColor: "#5d7968" }}
          >
            Twitter
          </a>
        </div>
      </div>
    </section>
  );
}
