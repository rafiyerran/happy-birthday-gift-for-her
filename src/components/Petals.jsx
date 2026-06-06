import { useEffect, useState } from "react";

export default function Petals() {
  const [petals, setPetals] = useState([]);

  useEffect(() => {
    const interval = setInterval(() => {
      const id = Date.now();

      setPetals((prev) => [
        ...prev,
        {
          id,
          left: Math.random() * 100,
          size: 15 + Math.random() * 20,
          duration: 8 + Math.random() * 8,
          drift: Math.random() * 150 - 75
        }
      ]);

      setTimeout(() => {
        setPetals((prev) =>
          prev.filter((petal) => petal.id !== id)
        );
      }, 16000);
    }, 350);

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      {petals.map((petal) => (
        <div
          key={petal.id}
          className="sakura-petal"
          style={{
            left: `${petal.left}%`,
            fontSize: `${petal.size}px`,
            animationDuration: `${petal.duration}s`,
            "--drift": `${petal.drift}px`
          }}
        >
          🌸
        </div>
      ))}
    </>
  );
}