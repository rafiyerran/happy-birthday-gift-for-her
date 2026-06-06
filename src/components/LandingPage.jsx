import { motion } from "framer-motion";

const floatingHearts = Array.from({ length: 20 });

export default function LandingPage({ onOpen }) {
  return (
    <div className="landing">

      {floatingHearts.map((_, index) => (
        <motion.div
          key={index}
          className="floating-heart"
          initial={{
            y: 100,
            opacity: 0
          }}
          animate={{
            y: -800,
            opacity: [0, 1, 0],
            x: Math.random() * 200 - 100
          }}
          transition={{
            duration: 10 + Math.random() * 5,
            repeat: Infinity,
            delay: Math.random() * 5
          }}
          style={{
            left: `${Math.random() * 100}%`
          }}
        >
          ❤️
        </motion.div>
      ))}

      <motion.div
        className="gift-container"
        initial={{
          scale: 0
        }}
        animate={{
          scale: 1
        }}
        transition={{
          duration: 1
        }}
      >
        <motion.div
          className="gift-box"
          animate={{
            y: [0, -10, 0],
            rotate: [0, 3, -3, 0]
          }}
          transition={{
            repeat: Infinity,
            duration: 3
          }}
          onClick={onOpen}
        >
          🎁
        </motion.div>

        <motion.h1
          className="gift-title"
          initial={{
            opacity: 0
          }}
          animate={{
            opacity: 1
          }}
          transition={{
            delay: 1
          }}
        >
          Happy Birthday My Love ❤️
        </motion.h1>

        <p className="gift-subtitle">
          Click the gift to begin our story
        </p>
      </motion.div>
    </div>
  );
}