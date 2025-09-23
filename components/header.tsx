import Image from "next/image";

export default function Header() {
  return (
    <header className="absolute top-0 left-0 w-full h-[100px] bg-transparent z-40 flex items-center px-8">
      {/* Logo / Brand */}
      <div className="flex items-center">
        <h1 className="text-white text-2xl font-bold tracking-wide italic">
          yshlcosmo
        </h1>
      </div>

      {/* Navigation */}
      <nav className="ml-auto scroll-smooth">
        <ul className="flex space-x-8 text-white font-medium">
          <li>
            <a href="#home" className="hover:text-gray-300 transition-colors">
              Home
            </a>
          </li>
          <li>
            <a href="#about" className="hover:text-gray-300 transition-colors">
              About
            </a>
          </li>
          <li>
            <a href="#projects" className="hover:text-gray-300 transition-colors">
              Projects
            </a>
          </li>
          <li>
            <a href="#contact" className="hover:text-gray-300 transition-colors">
              Contact
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
