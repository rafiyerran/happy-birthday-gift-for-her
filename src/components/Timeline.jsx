import { motion } from "framer-motion";

const timelineEvents = [
  {
    date: "The First Message 💬",
    text: "A simple conversation that quietly changed my life forever."
  },
  {
    date: "Our First Date ☕",
    text: "I was excited, nervous, and already wishing the day would never end."
  },
  {
    date: "The Day We Met 🎮",
    text: "The moment a beautiful face became my favorite person."
  },
  {
    date: "Countless Memories 📸",
    text: "From silly jokes to late-night talks, every moment became a memory I treasure."
  },
  {
    date: "The Tough Days 🤝",
    text: "Not every day was perfect, but every challenge reminded me how much you mean to me."
  },
  {
    date: "Today ❤️",
    text: "After everything we've shared, I still choose you, every single day."
  },
  {
    date: "Tomorrow ✨",
    text: "And if life allows me, I want to keep making memories with you for many more birthdays to come."
  }
];

export default function Timeline() {
  return (
    <section className="section">

      <h1 className="title">
        Our Journey Together ✨
      </h1>

      <div className="timeline-container">

        {timelineEvents.map((event, index) => (
          <motion.div
            key={index}
            className="timeline-card glass"
            initial={{
              opacity: 0,
              x: index % 2 === 0 ? -100 : 100
            }}
            whileInView={{
              opacity: 1,
              x: 0
            }}
            viewport={{ once: true }}
            transition={{
              duration: 0.8
            }}
          >
            <h2>{event.date}</h2>

            <p>{event.text}</p>

          </motion.div>
        ))}

      </div>

    </section>
  );
}