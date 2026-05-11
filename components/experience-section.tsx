"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { Briefcase, ExternalLink } from "lucide-react"

const experiences = [
  {
    title: "Winter Internship",
    organization: "IIT Ropar",
    period: "Winter 2024",
    description:
      "Being in top 2% in NPTEL Course 'The Joy of Computing using Python', I got an opportunity of winter internship from IIT Ropar under Prof. Sudarshan Iyengar.",
    highlights: ["Python Programming", "Machine Learning Fundamentals", "Research Methodology"],
  },
  {
    title: "Hackathon Organizer",
    organization: "Jnanagni 2025",
    period: "2025",
    description:
      "Organized a coding hackathon at college level, bringing together students to collaborate and innovate through code.",
    highlights: ["Event Management", "Team Leadership", "Technical Coordination"],
  },
]

export function ExperienceSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="experience" className="py-24 px-6 relative">
      <div className="max-w-4xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="text-primary">02.</span> Experience
          </h2>
          <div className="w-24 h-1 bg-primary rounded-full" />
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-border md:-translate-x-1/2" />

          {experiences.map((exp, index) => (
            <motion.div
              key={exp.title}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 + index * 0.2 }}
              className={`relative mb-12 md:mb-16 ${
                index % 2 === 0 ? "md:pr-12 md:text-right md:mr-auto md:w-1/2" : "md:pl-12 md:ml-auto md:w-1/2"
              }`}
            >
              {/* Timeline dot */}
              <motion.div
                className={`absolute top-0 w-4 h-4 rounded-full bg-primary border-4 border-background ${
                  index % 2 === 0 ? "left-0 md:left-auto md:-right-2" : "left-0 md:-left-2"
                } md:translate-x-0 -translate-x-1/2`}
                initial={{ scale: 0 }}
                animate={isInView ? { scale: 1 } : {}}
                transition={{ duration: 0.3, delay: 0.3 + index * 0.2 }}
              />

              <div
                className={`ml-8 md:ml-0 p-6 rounded-xl border border-border bg-card/50 hover:border-primary/50 transition-all hover:shadow-lg hover:shadow-primary/5 ${
                  index % 2 === 0 ? "" : ""
                }`}
              >
                <div className={`flex items-center gap-2 mb-2 ${index % 2 === 0 ? "md:justify-end" : ""}`}>
                  <Briefcase size={18} className="text-primary" />
                  <span className="text-sm text-primary font-medium">{exp.period}</span>
                </div>

                <h3 className="text-xl font-semibold text-foreground mb-1">{exp.title}</h3>
                <p className="text-primary/80 text-sm mb-3 flex items-center gap-1">
                  {exp.organization}
                  <ExternalLink size={12} />
                </p>

                <p className="text-muted-foreground text-sm mb-4">{exp.description}</p>

                <div className={`flex flex-wrap gap-2 ${index % 2 === 0 ? "md:justify-end" : ""}`}>
                  {exp.highlights.map((highlight) => (
                    <span
                      key={highlight}
                      className="px-3 py-1 text-xs rounded-full bg-primary/10 text-primary border border-primary/20"
                    >
                      {highlight}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
