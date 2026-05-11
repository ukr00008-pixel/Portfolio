"use client"

import { motion } from "framer-motion"

interface AtomicOrbitProps {
  size?: number
  className?: string
}

export function AtomicOrbit({ size = 300, className = "" }: AtomicOrbitProps) {
  const orbits = [
    { radius: size * 0.3, duration: 4, delay: 0 },
    { radius: size * 0.45, duration: 6, delay: 0.5 },
    { radius: size * 0.6, duration: 8, delay: 1 },
  ]

  return (
    <div className={`relative ${className}`} style={{ width: size, height: size }}>
      {/* Nucleus */}
      <motion.div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary"
        style={{ width: size * 0.15, height: size * 0.15 }}
        animate={{
          scale: [1, 1.2, 1],
          boxShadow: [
            "0 0 20px rgba(56, 189, 248, 0.5)",
            "0 0 40px rgba(56, 189, 248, 0.8)",
            "0 0 20px rgba(56, 189, 248, 0.5)",
          ],
        }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Orbit paths */}
      {orbits.map((orbit, index) => (
        <div key={index}>
          {/* Orbit ring */}
          <div
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-primary/20"
            style={{ width: orbit.radius * 2, height: orbit.radius * 2 }}
          />

          {/* Electron */}
          <motion.div
            className="absolute left-1/2 top-1/2"
            style={{
              width: size * 0.06,
              height: size * 0.06,
            }}
            animate={{
              rotate: 360,
            }}
            transition={{
              duration: orbit.duration,
              repeat: Infinity,
              ease: "linear",
              delay: orbit.delay,
            }}
          >
            <motion.div
              className="absolute rounded-full bg-accent"
              style={{
                width: size * 0.06,
                height: size * 0.06,
                left: orbit.radius - size * 0.03,
                top: -size * 0.03,
              }}
              animate={{
                boxShadow: [
                  "0 0 10px rgba(20, 184, 166, 0.8)",
                  "0 0 20px rgba(20, 184, 166, 1)",
                  "0 0 10px rgba(20, 184, 166, 0.8)",
                ],
              }}
              transition={{ duration: 1, repeat: Infinity, ease: "easeInOut" }}
            />
          </motion.div>
        </div>
      ))}
    </div>
  )
}
