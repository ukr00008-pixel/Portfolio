"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { Folder, Github, ExternalLink } from "lucide-react"

const projects = [
  {
    title: "Notes Taking App",
    description:
      "A full-stack web application for storing, accessing, updating and deleting notes (CRUD operations). Built with the MERN stack technology, featuring DaisyUI for styling and toaster for pop-up notifications.",
    tech: ["MongoDB", "Express.js", "React", "Node.js", "DaisyUI"],
    github: "https://github.com/ukr00008-pixel",
  },
  {
    title: "Result Management System",
    description:
      "A Python program to store, display, remove, and edit student scores using binary file handling. Utilized the pickle module for efficient data serialization and deserialization.",
    tech: ["Python", "Pickle Module", "Binary File Handling", "OOP"],
    github: "https://github.com/ukr00008-pixel",
  },
]

export function ProjectsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="projects" className="py-24 px-6 relative">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="text-primary">03.</span> Projects
          </h2>
          <div className="w-24 h-1 bg-primary rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
              className="group relative"
            >
              <div className="h-full p-6 rounded-xl border border-border bg-card/50 hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10 hover:-translate-y-1">
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="p-3 rounded-lg bg-primary/10">
                    <Folder className="text-primary" size={28} />
                  </div>
                  <div className="flex items-center gap-3">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted-foreground hover:text-primary transition-colors"
                      aria-label="View on GitHub"
                    >
                      <Github size={20} />
                    </a>
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted-foreground hover:text-primary transition-colors"
                      aria-label="View project"
                    >
                      <ExternalLink size={20} />
                    </a>
                  </div>
                </div>

                {/* Content */}
                <h3 className="text-xl font-semibold text-foreground mb-3 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-muted-foreground text-sm mb-6 leading-relaxed">
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mt-auto">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-1 text-xs font-mono text-primary/80 bg-primary/5 rounded"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Decorative orbit */}
                <div className="absolute -z-10 top-4 right-4 w-32 h-32 rounded-full border border-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute -z-10 top-8 right-8 w-24 h-24 rounded-full border border-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* View More Button */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="text-center mt-12"
        >
          <a
            href="https://github.com/ukr00008-pixel"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors"
          >
            <span>View more on GitHub</span>
            <ExternalLink size={16} />
          </a>
        </motion.div>
      </div>
    </section>
  )
}
