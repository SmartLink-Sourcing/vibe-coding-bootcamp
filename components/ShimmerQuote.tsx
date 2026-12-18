"use client";

import { useState } from "react";

const BACKGROUNDS = ["#FFFFFF", "#FDF2F0", "#EEF2FF", "#ECFDF5", "#FEF9C3"];

export default function ShimmerQuote({ text }: { text: string }) {
  const [index, setIndex] = useState(0);

  function changeBackground() {
    const next = (index + 1) % BACKGROUNDS.length;
    setIndex(next);
    document.body.style.background = BACKGROUNDS[next];
  }

  return (
    <div className="text-center max-w-4xl">
      <div className="accent-bar mx-auto mb-8" />
      <p className="text-3xl md:text-5xl lg:text-6xl font-bold leading-tight shimmer-text">
        &bdquo;{text}&ldquo;
      </p>
      <div className="accent-bar mx-auto mt-8" />
      <button
        type="button"
        onClick={changeBackground}
        className="mt-10 rounded-full bg-[#E8503E] px-6 py-3 text-base font-semibold text-white transition hover:bg-[#d04332] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E8503E] focus-visible:ring-offset-2"
      >
        Hintergrundfarbe wechseln
      </button>
    </div>
  );
}
