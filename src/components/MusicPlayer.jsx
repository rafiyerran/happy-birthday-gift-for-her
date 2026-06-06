import { FaPause, FaPlay } from "react-icons/fa";
import { useEffect, useState } from "react";

import { Howl } from "howler";
import song from "../assets/music/birthday-song.mp3";

export default function MusicPlayer({ active }) {
  const [playing, setPlaying] = useState(false);

  const [sound] = useState(
    new Howl({
      src: [song],
      loop: true,
      volume: 0.5
    })
  );

  useEffect(() => {
    if (active && !playing) {
      sound.play();
      setPlaying(true);
    }
  }, [active]);

  const toggleMusic = () => {
    if (playing) {
      sound.pause();
    } else {
      sound.play();
    }

    setPlaying(!playing);
  };

  return (
    <div className="music-player glass">
      <div className="music-info">
        <div className="album-cover">
          ❤️
        </div>

        <div>
          <h4>Our Song</h4>
          <p>Forever Us</p>
        </div>
      </div>

      <button onClick={toggleMusic}>
        {playing ? <FaPause /> : <FaPlay />}
      </button>
    </div>
  );
}