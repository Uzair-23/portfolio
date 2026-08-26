"use client";

import React from "react";
import { motion } from "framer-motion";
import * as LucideIcons from "lucide-react";
import * as SimpleIcons from "simple-icons";

/**
 * Fallback SVG Paths for standard social icons in case simple-icons keys change
 */
const BRAND_SVG_FALLBACKS = {
  siGithub:
    "M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12",
  siLinkedin:
    "M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z",
  siX:
    "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"
};

/**
 * iOS Spring Physics — physically weighty, native-feeling transitions.
 */
const iosSpring = { type: "spring", stiffness: 300, damping: 30, mass: 0.8 };

/**
 * AppIcon Component
 *
 * Implements the authentic iOS Squircle icon with micro-interactions,
 * dynamic gradient backgrounds, and Framer Motion layoutId morphing.
 *
 * @param {Object} props
 * @param {Object} props.app - App metadata object from portfolioData.apps
 * @param {boolean} [props.isDock=false] - Whether icon is positioned in the Dock
 * @param {boolean} [props.showLabel=true] - Whether to display the app title label
 * @param {Function} [props.onClick] - Click handler for internal apps
 */
export default function AppIcon({
  app,
  isDock = false,
  showLabel = true,
  onClick
}) {
  const {
    id,
    name,
    type,
    url,
    iconType,
    iconName,
    iconSlug,
    gradient = "from-blue-500 to-indigo-600"
  } = app;

  /**
   * Render the inner icon graphic (Lucide component or Simple-Icons SVG)
   */
  const renderIconGraphic = () => {
    if (iconType === "lucide") {
      const LucideComponent = LucideIcons[iconName] || LucideIcons.HelpCircle;
      return (
        <LucideComponent
          className="h-7 w-7 text-white transition-transform group-hover:scale-105"
          strokeWidth={2}
        />
      );
    }

    if (iconType === "simple-icons") {
      const simpleIcon = SimpleIcons[iconSlug];
      const svgPath = simpleIcon ? simpleIcon.path : BRAND_SVG_FALLBACKS[iconSlug];

      if (svgPath) {
        return (
          <svg
            role="img"
            viewBox="0 0 24 24"
            className="h-6 w-6 fill-white transition-transform group-hover:scale-105"
          >
            <path d={svgPath} />
          </svg>
        );
      }

      const FallbackLucide = LucideIcons.Globe;
      return <FallbackLucide className="h-7 w-7 text-white" />;
    }

    return null;
  };

  /**
   * Visual Squircle Shape
   */
  const IconVisual = (
    <div
      className={[
        "relative flex items-center justify-center select-none overflow-hidden",
        /* iOS Squircle Geometry (Dock items slightly more compact to fit 4 apps comfortably) */
        isDock ? "w-[50px] h-[50px] rounded-[22%]" : "w-[58px] h-[58px] rounded-[22%]",
        /* Gradient Background */
        `bg-gradient-to-br ${gradient}`,
        /* Apple-style Soft Shadow */
        "shadow-lg shadow-black/25 ring-1 ring-white/15",
        /* Glass gloss reflection overlay */
        "before:absolute before:inset-0 before:rounded-[22%] before:bg-gradient-to-b before:from-white/30 before:to-transparent before:pointer-events-none"
      ].join(" ")}
    >
      {renderIconGraphic()}
    </div>
  );

  /**
   * Label underneath icon
   */
  const Label = showLabel && (
    <span className="mt-1.5 w-full text-center text-xs font-medium tracking-tight text-white drop-shadow-[0_1.5px_3px_rgba(0,0,0,0.95)] [text-shadow:0_1px_3px_rgba(0,0,0,0.9)] truncate select-none">
      {name}
    </span>
  );

  const motionProps = {
    whileHover: isDock ? { scale: 1.1, y: -4 } : { scale: 1.05 },
    whileTap: { scale: 0.92, filter: "brightness(0.8)" },
    transition: iosSpring,
    /* touch-action: manipulation eliminates the 300ms tap delay on mobile */
    style: { touchAction: "manipulation" },
    className:
      "relative z-20 group flex flex-col items-center justify-center outline-none cursor-pointer focus-visible:ring-2 focus-visible:ring-white/50 rounded-xl"
  };

  if (type === "external") {
    return (
      <motion.a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={name}
        {...motionProps}
      >
        {IconVisual}
        {Label}
      </motion.a>
    );
  }

  return (
    <motion.button
      type="button"
      layoutId={app.id}
      aria-label={name}
      /* onTap is Framer Motion's cross-platform tap handler — works on mouse AND touch */
      onTap={() => onClick && onClick(app)}
      {...motionProps}
    >
      {IconVisual}
      {Label}
    </motion.button>
  );
}






