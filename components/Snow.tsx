"use client";

import { useEffect, useState } from "react";
import Snowfall from "react-snowfall";

/* Seasonal snowfall over every page. Fixed, behind clicks (pointer-events:
   none), light enough not to fight the content. Remove this component from
   app/layout.tsx when the season ends. Respects reduced-motion. */
export default function Snow() {
  /* Decided after mount so server and client render the same thing. */
  const [on, setOn] = useState(false);
  useEffect(() => {
    setOn(!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches);
  }, []);
  if (!on) return null;
  return (
    <Snowfall
      color="#ffffff"
      snowflakeCount={90}
      radius={[0.6, 2.4]}
      speed={[0.4, 1.4]}
      wind={[-0.4, 0.8]}
      style={{ position: "fixed", inset: 0, width: "100vw", height: "100vh", zIndex: 9999, pointerEvents: "none", opacity: 0.85 }}
    />
  );
}
