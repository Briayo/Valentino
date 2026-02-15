import { motion } from "framer-motion"
import { useEffect, useState } from "react"

export default function ClinicClosedOverlay() {
  const [timeLeft, setTimeLeft] = useState(getTimeRemaining())

  function getNextValentine() {
    const now = new Date()

    // Get current year in Nigerian time
    const nigeriaNow = new Date(
      now.toLocaleString("en-US", { timeZone: "Africa/Lagos" })
    )

    let year = nigeriaNow.getFullYear()

    // Feb 14 at midnight (00:00) Nigerian time
    let nextVal = new Date(
      `${year}-02-14T00:00:00`
    )

    // Convert properly to Nigerian time
    nextVal = new Date(
      new Date(nextVal).toLocaleString("en-US", {
        timeZone: "Africa/Lagos"
      })
    )

    if (nigeriaNow >= nextVal) {
      year += 1
      nextVal = new Date(
        new Date(`${year}-02-14T00:00:00`).toLocaleString("en-US", {
          timeZone: "Africa/Lagos"
        })
      )
    }

    return nextVal
  }

  function getTimeRemaining() {
    const total = getNextValentine() - new Date()

    const days = Math.floor(total / (1000 * 60 * 60 * 24))
    const hours = Math.floor((total / (1000 * 60 * 60)) % 24)
    const minutes = Math.floor((total / 1000 / 60) % 60)
    const seconds = Math.floor((total / 1000) % 60)

    return { days, hours, minutes, seconds }
  }

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft(getTimeRemaining())
    }, 1000)

    return () => clearInterval(interval)
  }, [])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed inset-0 z-[999] overflow-hidden"
    >
      {/* Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src="/valentine-bg.mp4" type="video/mp4" />
      </video>

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-6 text-white">
        
        <motion.h1
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-4xl md:text-6xl font-serif italic leading-tight"
        >
          Valentine's Day is Over 💔
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-6 text-lg md:text-2xl font-light max-w-xl"
        >
          Clinic is Closed.  
          See you next year.
        </motion.p>

        {/* Countdown */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.3 }}
          className="mt-12 grid grid-cols-4 gap-6 text-center"
        >
          <TimeBox label="Days" value={timeLeft.days} />
          <TimeBox label="Hours" value={timeLeft.hours} />
          <TimeBox label="Minutes" value={timeLeft.minutes} />
          <TimeBox label="Seconds" value={timeLeft.seconds} />
        </motion.div>

        <p className="mt-6 text-xs uppercase tracking-widest text-rose-400">
          Countdown based on Nigerian Time (WAT)
        </p>

      </div>
    </motion.div>
  )
}

function TimeBox({ label, value }) {
  return (
    <div className="bg-white/10 backdrop-blur-md px-6 py-4 rounded-2xl shadow-xl border border-white/20">
      <div className="text-3xl md:text-4xl font-bold">
        {String(value).padStart(2, "0")}
      </div>
      <div className="text-xs uppercase tracking-widest mt-1 opacity-70">
        {label}
      </div>
    </div>
  )
}
