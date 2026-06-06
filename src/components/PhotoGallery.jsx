import { motion } from "framer-motion";
import photo1 from "../assets/photos/1.jpg";
import photo2 from "../assets/photos/2.jpg";
import photo3 from "../assets/photos/3.jpg";
import photo4 from "../assets/photos/4.jpg";
import photo5 from "../assets/photos/5.jpg";
import photo6 from "../assets/photos/6.jpg";

const photos = [
  photo1,
  photo2,
  photo3,
  photo4,
  photo5,
  photo6
];

export default function PhotoGallery() {
  return (
    <section className="section">

      <h1 className="title">
        Our Beautiful Memories 📸
      </h1>

      <div className="gallery-grid">

        {photos.map((photo, index) => (
          <motion.div
            key={index}
            className="polaroid glass"
            initial={{
              opacity: 0,
              scale: 0.8
            }}
            whileInView={{
              opacity: 1,
              scale: 1
            }}
            transition={{
              duration: 0.5,
              delay: index * 0.1
            }}
            whileHover={{
              scale: 1.05,
              rotate: 2
            }}
          >
            <img
              src={photo}
              alt=""
              className="gallery-image"
            />

            <p>
              Memory #{index + 1} ❤️
            </p>

          </motion.div>
        ))}

      </div>

    </section>
  );
}