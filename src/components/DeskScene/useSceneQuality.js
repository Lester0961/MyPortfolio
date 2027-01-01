import { useState } from "react";

function detect() {
  const canvas = document.createElement("canvas");
  const coarse = window.matchMedia("(pointer: coarse)").matches;
  return {
    webgl: Boolean(canvas.getContext("webgl2")),
    compact: coarse || window.innerWidth < 760 || (navigator.hardwareConcurrency || 8) <= 4,
    // Dragging would fight page scrolling on touch screens, so those get tap-to-hop.
    draggable: !coarse,
  };
}

export function useSceneQuality() {
  const [quality] = useState(detect);
  return quality;
}
