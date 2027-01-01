import { defineSound } from "./engine";

/** Two quick, light glass ticks for copying a value to the clipboard. */
export const copySound = defineSound({
  name: "Copy",
  duration: 0.16,
  room: 0.08,
  build: (v) => {
    v.click({ freq: 3200, q: 2, decay: 0.004, gain: 0.16 });
    v.tone({ freq: 1200, decay: 0.045, gain: 0.34 });
    v.click({ freq: 3600, q: 2, at: 0.04, decay: 0.004, gain: 0.12 });
    v.tone({ freq: 1400, at: 0.04, decay: 0.06, gain: 0.28 });
  },
});
