import { useEffect } from "react";

export default function CursorFlowers() {
  useEffect(() => {

    const move = (e) => {

      const flower =
        document.createElement("div");

      flower.className =
        "cursor-flower";

      flower.innerHTML = "🌸";

      flower.style.left =
        `${e.clientX}px`;

      flower.style.top =
        `${e.clientY}px`;

      document.body.appendChild(flower);

      setTimeout(() => {
        flower.remove();
      }, 1000);
    };

    window.addEventListener(
      "mousemove",
      move
    );

    return () =>
      window.removeEventListener(
        "mousemove",
        move
      );

  }, []);

  return null;
}