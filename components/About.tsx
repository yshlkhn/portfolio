export default function About() {
  return (
    <section
      id="about"
      className="py-20 px-8 bg-white text-center"
    >
      <div className="max-w-4xl mx-auto">
        {/* Title */}
        <h2
          className="text-5xl font-bold mb-8"
          style={{ color: "#5d7968" }}
        >
          About Me
        </h2>

        {/* Paragraph */}
        <p className="text-lg leading-relaxed text-gray-700 mb-10">
          Hi, I’m <span className="font-semibold" style={{ color: "#5d7968" }}>Eshal</span>, 
          a Computer Science student and tech enthusiast passionate about 
          building impactful digital experiences. I specialize in developing 
          modern web applications with <span className="font-medium" style={{ color: "#5d7968" }}>Next.js</span> and 
          <span className="font-medium" style={{ color: "#5d7968" }}> Tailwind CSS</span>, 
          and I enjoy exploring <span className="italic">UI/UX design</span>, 
          software testing, and content creation.
        </p>

        {/* Highlights in grid */}
        <div className="grid md:grid-cols-3 gap-8 text-left">
          <div className="p-6 rounded-2xl shadow-md border border-gray-100">
            <h3 className="text-xl font-semibold mb-3" style={{ color: "#5d7968" }}>
              Developer
            </h3>
            <p className="text-gray-700">
              Experience in web development, Java GUI applications, 
              and full-stack projects, with a strong foundation in 
              OOP and problem-solving.
            </p>
          </div>

          <div className="p-6 rounded-2xl shadow-md border border-gray-100">
            <h3 className="text-xl font-semibold mb-3" style={{ color: "#5d7968" }}>
              Community Builder
            </h3>
            <p className="text-gray-700">
              Media lead at GDSC, project lead at Firnas.tech, and 
              facilitator at Society for Youth — empowering young 
              girls in tech and education.
            </p>
          </div>

          <div className="p-6 rounded-2xl shadow-md border border-gray-100">
            <h3 className="text-xl font-semibold mb-3" style={{ color: "#5d7968" }}>
              Creator
            </h3>
            <p className="text-gray-700">
              Passionate about digital content, filmmaking, and design — 
              blending creativity with technology to tell meaningful stories.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
