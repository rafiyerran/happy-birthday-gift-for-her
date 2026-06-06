import Particles from "@tsparticles/react"
import { loadAll } from "@tsparticles/all"
import { useCallback } from "react";

export default function FloatingParticles() {

  const particlesInit = useCallback(async (engine) => {
    await loadAll(engine);
  }, []);

  return (
    <Particles
  id="particles"
  init={particlesInit}
  className="particles-bg"
  style={{
    position: "fixed",
    top: 0,
    left: 0,
    width: "100vw",
    height: "100vh",
    zIndex: -1,
    pointerEvents: "none",
  }}
  options={{
        fullScreen: {
          enable: false
        },

        background: {
          color: {
            value: "#050816"
          }
        },

        fpsLimit: 60,

        particles: {
          number: {
            value: 80
          },

          color: {
            value: [
              "#ff7ab8",
              "#ffffff",
              "#ffd6ea"
            ]
          },

          links: {
            enable: true,
            distance: 150,
            color: "#ff7ab8",
            opacity: 0.15,
            width: 1
          },

          move: {
            enable: true,
            speed: 1
          },

          opacity: {
            value: 0.5
          },

          size: {
            value: {
              min: 1,
              max: 4
            }
          }
        },

        interactivity: {
          events: {
            onHover: {
              enable: true,
              mode: "grab"
            }
          },

          modes: {
            grab: {
              distance: 200,
              links: {
                opacity: 0.5
              }
            }
          }
        }
      }}
    />
  );
}