import React from "react";

/**
 * IosFrame Component
 * Phase 2 – Core Viewport Engine
 *
 * Implements the responsive "Picture-in-Picture" iPhone hardware shell:
 *
 * 1. Desktop Canvas:
 *    - Centered flex container filling the viewport with ambient dark backdrop.
 *
 * 2. Hardware Wrapper:
 *    - Desktop (≥ 768px): Aspect ratio locked to 374/666 (realistic 6.5" iPhone display).
 *      Scales dynamically with `h-[min(780px,92vh)]` so the top dynamic island / notch
 *      and bottom bezel are always 100% visible inside the browser window.
 *    - Mobile (< 768px): 100vw × 100dvh native web app view.
 *
 * 3. Screen Canvas Insets:
 *    - Matches the exact transparent cutout of `iphone-frame.png`:
 *      Top: 3.9%, Bottom: 3.9%, Left: 9.1%, Right: 9.1%.
 *    - `overflow-hidden` with `rounded-[34px]` ensures the background video and child views
 *      never leak or bleed outside the frame.
 */
export default function IosFrame({ children }) {
  return (
    <div className="flex h-screen w-screen items-center justify-center overflow-hidden bg-neutral-950 p-2 sm:p-4">
      {/* Hardware Wrapper */}
      <div
        className={[
          "relative flex items-center justify-center",
          /* Mobile Viewport (<768px): Fills 100vw x 100dvh */
          "h-full w-full max-h-[100dvh]",
          /* Desktop / Tablet (≥768px): Realistic 6.5" iPhone aspect ratio (374/666) */
          "md:h-[min(780px,92vh)] md:w-auto md:aspect-[374/666]",
        ].join(" ")}
      >
        {/* iPhone Frame Bezel & Button Overlay (Desktop Only) */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/iphone-frame.png"
          alt="iPhone Frame"
          aria-hidden="true"
          className="absolute inset-0 hidden h-full w-full object-contain pointer-events-none z-20 md:block select-none drop-shadow-2xl"
        />

        {/* Screen Canvas (Active Screen Area inside the Bezel) */}
        <div
          className={[
            "relative h-full w-full overflow-hidden",
            /* Desktop Insets: Matches transparent inner screen cutout of iphone-frame.png */
            "md:absolute md:top-[3.9%] md:bottom-[3.9%] md:left-[9.1%] md:right-[9.1%] md:h-auto md:w-auto",
            /* Inner screen corner radius matching realistic bezel curve */
            "md:rounded-[34px]",
          ].join(" ")}
          style={{ zIndex: 10 }}
        >
          {/* Background Video — strictly contained inside the screen canvas */}
          <video
            autoPlay
            loop
            muted
            playsInline
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover -z-10 select-none pointer-events-none"
            src="/bg-video.mp4"
          />

          {/* App / View Content Layer */}
          <div className="relative z-10 h-full w-full overflow-hidden">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
