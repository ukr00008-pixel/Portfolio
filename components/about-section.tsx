"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { GraduationCap, MapPin, Calendar } from "lucide-react"

const education = [
  {
    school: "FET Gurukul Kangri, Haridwar",
    degree: "B.Tech CSE",
    period: "2024 - 2028",
    description: "Pursuing B.Tech from FET GKV Haridwar, and also part of NCC from GKV.",
  },
  {
    school: "Kendriya Vidyalaya, Bangalore",
    degree: "High School",
    period: "Completed",
    description: "Completed high schooling from Kendriya Vidyalaya ASC Centre Bangalore.",
  },
]

export function AboutSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="about" className="py-24 px-6 relative">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="text-primary">01.</span> About Me
          </h2>
          <div className="w-24 h-1 bg-primary rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              I&apos;m a passionate computer science student with a keen interest in 
              building digital solutions. Currently pursuing my B.Tech at FET Gurukul 
              Kangri, Haridwar, I&apos;m dedicated to expanding my knowledge in software 
              development and exploring new technologies.
            </p>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              My journey in tech has been shaped by hands-on experience through hackathons, 
              internships, and self-driven projects. I was among the top 2% in the NPTEL 
              course &quot;The Joy of Computing using Python,&quot; which led to a winter 
              internship opportunity at IIT Ropar.
            </p>
            <div className="flex items-center gap-2 text-muted-foreground">
              <MapPin size={18} className="text-primary" />
              <span>Siwan, Bihar, India</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="space-y-6"
          >
            <h3 className="text-xl font-semibold text-foreground flex items-center gap-2">
              <GraduationCap className="text-primary" size={24} />
              Education
            </h3>
            {education.map((edu, index) => (
              <motion.div
                key={edu.school}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                className="p-6 rounded-xl border border-border bg-card/50 hover:border-primary/50 transition-colors"
              >
                <div className="flex items-start justify-between mb-2">
                  <h4 className="font-semibold text-foreground">{edu.school}</h4>
                  <span className="flex items-center gap-1 text-sm text-primary">
                    <Calendar size={14} />
                    {edu.period}
                  </span>
                </div>
                <p className="text-primary/80 text-sm mb-2">{edu.degree}</p>
                <p className="text-muted-foreground text-sm">{edu.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
