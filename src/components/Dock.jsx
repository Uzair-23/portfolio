"use client";

import React from "react";
import { portfolioData } from "@/data/portfolio-content";
import AppIcon from "@/components/AppIcon";

/**
 * Dock Component
 *
 * Implements the frosted glass bottom dock on the iOS home screen.
 * Displays prioritized quick-launch applications with authentic Apple glassmorphism.
 *
 * @param {Object} props
 * @param {Function} [props.onAppClick] - Click handler when an internal app in dock is tapped
 */
export default function Dock({ onAppClick }) {
  // Filter apps configured to sit on the dock
  const dockApps = portfolioData.apps.filter((app) => app.dock === true);

  return (
    <div className="w-full px-2.5 pb-2 pt-1">
      <nav
        aria-label="Dock"
        className="relative mx-auto flex flex-row items-center justify-between gap-x-2 px-3.5 py-2.5 backdrop-blur-xl bg-white/20 dark:bg-black/30 border border-white/25 dark:border-white/10 shadow-2xl shadow-black/40 rounded-[2rem] w-full max-w-[290px]"
      >
        {dockApps.map((app) => (
          <AppIcon
            key={app.id}
            app={app}
            isDock={true}
            showLabel={false}
            onClick={onAppClick}
          />
        ))}
      </nav>
    </div>
  );
}
