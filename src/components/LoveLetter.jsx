import { useEffect, useState } from "react";

import { motion } from "framer-motion";

const letter = `
Happy Birthday, my love.

Thank you for being the brightest part of my life.

Thank you for every smile, every laugh, every late-night conversation, and every beautiful memory we've shared together.

No matter how many birthdays pass, I hope I can keep celebrating them with you.

You are my favorite person, my safe place, and my greatest blessing.

I love you more than words can ever explain.

❤️
`;

export default function LoveLetter() {
  const [text, setText] = useState("");

  useEffect(() => {
    let index = 0;

    const interval = setInterval(() => {
      setText(letter.slice(0, index));

      index++;

      if (index > letter.length) {
        clearInterval(interval);
      }
    }, 25);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="section">
      <motion.div
        className="glass letter-card"
        initial={{
          opacity: 0,
          y: 100
        }}
        whileInView={{
          opacity: 1,
          y: 0
        }}
        transition={{
          duration: 1
        }}
      >
        <p className="letter-small">
          To My Favorite Person ❤️
        </p>

        <h1 className="letter-title">
          Happy Birthday
        </h1>

        <div className="letter-content">
          {text}
          <span className="cursor">|</span>
        </div>
      </motion.div>
    </section>
  );
}