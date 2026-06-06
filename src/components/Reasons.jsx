import { motion } from "framer-motion";

const reasons = [
  {
    emoji: "🌹",
    title: "Your Smile",
    text: "It brightens every room."
  },
  {
    emoji: "✨",
    title: "Your Soul",
    text: "Beautiful and genuine."
  },
  {
    emoji: "🌸",
    title: "Your Kindness",
    text: "You make everyone feel loved."
  },
  {
    emoji: "😂",
    title: "Your Laughter",
    text: "My favorite sound."
  },
  {
    emoji: "💪",
    title: "Your Strength",
    text: "You inspire me."
  },
  {
    emoji: "❤️",
    title: "Simply You",
    text: "You are enough."
  }
];

export default function Reasons() {
  return (
    <section className="min-h-screen py-20 px-10">

      <h1 className="text-5xl text-center text-white mb-12">
        Why I Love You ❤️
      </h1>

      <div className="grid md:grid-cols-3 gap-8">

        {reasons.map((reason, index) => (
          <motion.div
            key={index}
            whileHover={{
              scale: 1.05
            }}
            className="bg-white/10 backdrop-blur-lg p-8 rounded-3xl text-center"
          >
            <div className="text-5xl mb-5">
              {reason.emoji}
            </div>

            <h2 className="text-white text-2xl mb-4">
              {reason.title}
            </h2>

            <p className="text-pink-100">
              {reason.text}
            </p>

          </motion.div>
        ))}

      </div>

    </section>
  );
}