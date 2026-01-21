import { motion } from "framer-motion"

export default function FloatingBlobs() {
  return (
    <div className="absolute inset-0 overflow-hidden">

      <motion.div
        className="absolute w-72 h-72 bg-indigo-500/30 dark:bg-purple-600/40 rounded-full blur-3xl transition-colors duration-700"
        animate={{
          x: [0, 200, -100, 0],
          y: [0, -150, 100, 0],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <motion.div
        className="absolute bottom-0 right-0 w-96 h-96 bg-pink-500/30 dark:bg-rose-600/40 rounded-full blur-3xl transition-colors duration-700"
        animate={{
          x: [0, -200, 100, 0],
          y: [0, 150, -100, 0],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <motion.div
        className="absolute top-1/2 left-1/2 w-80 h-80 bg-violet-500/20 dark:bg-fuchsia-600/30 rounded-full blur-3xl transition-colors duration-700"
        animate={{
          x: [0, -150, 150, 0],
          y: [0, 100, -100, 0],
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
    </div>
  )
}
