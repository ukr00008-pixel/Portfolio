"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { Trophy, Award, Medal, Star } from "lucide-react"

const awards = [
  {
    title: "NCC All India Thal Sainik Camp",
    description: "Selected for All India Thal Sainik Camp from Uttarakhand directorate, secured 8th place.",
    icon: Medal,
    highlight: "8th Place - National Level",
  },
  {
    title: "Jnanagni Robo Race",
    description: "Secured 1st position in college-level robotics competition.",
    icon: Trophy,
    highlight: "1st Position",
  },
  {
    title: "KVS 12th Class Merit",
    description: "Received merit certificate for securing top 1.5% position in Kendriya Vidyalaya Sangathan.",
    icon: Award,
    highlight: "Top 1.5%",
  },
  {
    title: "NPTEL Top Performer",
    description: "Topped in 'The Joy of Computing using Python' course and completed Cryptography course.",
    icon: Star,
    highlight: "Top 2%",
  },
]

export function AwardsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="awards" className="py-24 px-6 relative">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="text-primary">05.</span> Awards & Achievements
          </h2>
          <div className="w-24 h-1 bg-primary rounded-full" />
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {awards.map((award, index) => (
            <motion.div
              key={award.title}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
              whileHover={{ y: -8 }}
              className="group relative"
            >
              <div className="h-full p-6 rounded-xl border border-border bg-card/50 hover:border-primary/50 transition-all duration-300 text-center">
                {/* Glowing background effect on hover */}
                <div className="absolute inset-0 rounded-xl bg-gradient-to-b from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Icon */}
                <motion.div
                  className="relative inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4"
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.5 }}
                >
                  <award.icon className="text-primary" size={32} />
                </motion.div>

                {/* Highlight Badge */}
                <div className="mb-3">
                  <span className="inline-block px-3 py-1 text-xs font-semibold rounded-full bg-primary/20 text-primary">
                    {award.highlight}
                  </span>
                </div>

                {/* Content */}
                <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                  {award.title}
                </h3>
                <p className="text-muted-foreground text-sm">{award.description}</p>

                {/* Decorative stars */}
                <motion.div
                  className="absolute top-2 right-2 text-primary/20"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                >
                  <Star size={16} />
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
