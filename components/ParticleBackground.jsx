"use client";

import { useCallback } from "react";
import Particles from "@tsparticles/react";
import { loadFull } from "tsparticles";

export default function ParticleBackground() {
  const particlesInit = useCallback(async (engine) => {
    await loadFull(engine);
  }, []);

  const options = {
    fullScreen: {
      enable: false,
    },

    background: {
      color: {
        value: "#0f172a",
      },
    },

    particles: {
      number: {
        value: 60,
      },

      color: {
        value: "#ffffff",
      },

      links: {
        enable: true,
        color: "#ffffff",
        opacity: 0.3,
        distance: 150,
      },

      move: {
        enable: true,
        speed: 2,
      },

      size: {
        value: 3,
      },
    },
  };

  (async () => {
  await loadFull(Particles);

  await Particles.load({
    id: "tsparticles",
    options,
  });
})();

  return (
    <Particles
      id="tsparticles"
      className="fixed inset-0 z-10"
      options={options}
      particlesInit={particlesInit}
    />
  );
}
