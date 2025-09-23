"use client";
import { useState, useEffect, useRef } from "react";
import Image from "next/image";

// Define project type
interface Project {
  title: string;
  img: string;
  desc: string;
}

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const gridRef = useRef<HTMLDivElement | null>(null); // ref type

  const projects: Project[] = [
    {
      title: "Portfolio Website",
      img: "/project1.jpg",
      desc: "A modern personal portfolio built with Next.js, Tailwind CSS, and custom components.",
    },
    {
      title: "Pet Adoption Centre",
      img: "/project2.jpg",
      desc: "A Java Swing based desktop application where users can adopt pets, give pets for adoption, visit a training center, and shop for accessories. Includes file handling for data persistence.",
    },
    {
      title: "Library System",
      img: "/project3.jpg",
      desc: "A GUI-based library management system with file handling and role-based features for students, librarians, and clerks.",
    },
  ];

  // Detect outside click
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (gridRef.current && !gridRef.current.contains(event.target as Node)) {
        setSelectedProject(null); // deselect when clicking outside
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <section id="projects" className="py-20 px-8 bg-white">
      <div className="max-w-6xl mx-auto">
        {/* Section Title */}
        <h2
          className="text-5xl font-bold mb-12 text-center"
          style={{ color: "#5d7968" }}
        >
          Projects
        </h2>

        {/* Projects Grid */}
        <div ref={gridRef} className="grid md:grid-cols-3 gap-8">
          {projects.map((p, i) => (
            <div
              key={i}
              className={`rounded-xl overflow-hidden shadow-md border cursor-pointer transition-transform ${
                selectedProject?.title === p.title
                  ? "scale-105 border-[#5d7968]"
                  : "hover:scale-105 border-gray-200"
              }`}
              onClick={() =>
                setSelectedProject(
                  selectedProject?.title === p.title ? null : p
                )
              }
            >
              <Image
                src={p.img}
                alt={p.title}
                width={500}
                height={300}
                className="object-cover w-full h-60"
              />
              <div className="p-6">
                <h3
                  className="text-xl font-semibold mb-2"
                  style={{ color: "#5d7968" }}
                >
                  {p.title}
                </h3>
                {selectedProject?.title === p.title && (
                  <p className="text-gray-700 text-sm leading-relaxed">
                    {p.desc}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
