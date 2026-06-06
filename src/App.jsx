import "./App.css";

import { useEffect, useState } from "react";

import BirthdayWish from "./components/BirthdayWish";
import CursorFlowers from "./components/CursorFlowers";
import FloatingParticles from "./components/FloatingParticles";
import FloatingSparkles from "./components/FloatingSparkles";
import LandingPage from "./components/LandingPage";
import LoveLetter from "./components/LoveLetter";
import MusicPlayer from "./components/MusicPlayer";
import Petals from "./components/Petals";
import PhotoGallery from "./components/PhotoGallery";
import Reasons from "./components/Reasons";
import Timeline from "./components/Timeline";

function App() {
  const [opened, setOpened] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  
  return (
    <div className="app">

      <FloatingParticles />
      <FloatingSparkles />
      <Petals />
      <CursorFlowers />

      <MusicPlayer active={opened} />

      {!opened ? (
        <LandingPage
        onOpen={() => {
          window.scrollTo({
            top: 0,
            behavior: "smooth"
          });
      
          setOpened(true);
        }}
      />
      ) : (
        <>
          <LoveLetter />

          <Timeline />

          <PhotoGallery />

          <Reasons />

          <BirthdayWish />
        </>
      )}

    </div>
  );
}

export default App;