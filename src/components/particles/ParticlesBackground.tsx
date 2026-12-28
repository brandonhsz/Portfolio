"use client";

import Particles, { ParticlesProvider } from "@tsparticles/react";
import type { Engine } from "@tsparticles/engine";
import { loadSlim } from "@tsparticles/slim";
import { particlesConfig } from "./particles.config";

// Module-level so the init callback stays stable across renders, as ParticlesProvider requires.
const init = async (engine: Engine) => {
  await loadSlim(engine);
};

export default function ParticlesBackground() {
  return (
    <ParticlesProvider init={init}>
      <Particles id="tsparticles" options={particlesConfig} />
    </ParticlesProvider>
  );
}
