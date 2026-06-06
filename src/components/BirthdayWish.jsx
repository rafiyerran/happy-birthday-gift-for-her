import Confetti from "react-confetti";
import { motion } from "framer-motion";
import { useState } from "react";

export default function BirthdayWish() {

  const [celebrate, setCelebrate] =
    useState(false);

  return (
    <section className="section birthday-section">

      {celebrate && <Confetti />}

      <motion.h1
        className="birthday-title"
        initial={{
          opacity: 0,
          y: 50
        }}
        whileInView={{
          opacity: 1,
          y: 0
        }}
      >
        Happy Birthday ❤️
      </motion.h1>

      <p className="birthday-message">
        Thank you for being my favorite
        person, my happiness, and my
        greatest blessing.

        <br />
        <br />

        I hope today brings you as much joy
        as you bring into my life every day.
      </p>

      <button
        className="celebrate-btn"
        onClick={() => setCelebrate(true)}
      >
        🎉 Celebrate 🎉
      </button>

    </section>
  );
}